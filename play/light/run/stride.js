// 走りの姿勢を、足が地面を押す力から作る。画面なし・node でも動く。fig2.js の joints() に渡す形（q）を返す
// 2026-12-24 本人「走るのが本格ではない気がする。スタートのちゃんとしてほしい。本当の踏み込みによる姿勢が表れるように」
// 考え方：
//  1. 足の裏は、着いた所から動かない。ひざと股の角度は、足の場所から逆に計算する（だからすべらない）
//  2. 加速の強さ acc で、足の着く所と体の倒れ方が決まる（強く押すほど、足は体の後ろに着き、体は前へ倒れる）
//  3. 腰は、着いている間に沈んで、けったぶんだけ浮く。浮いている間は放物線
//  4. 骨盤は出した足へ回り、胸と腕は反対へ回って、つりあう
// 使い方：r = create(くせ, 体の大きさ) → stand(r, k)（0 位置について〜1 用意） → go(r) → 毎フレーム step(r, {v, a}, dt) と pose(r, m)
(function (root) {
  'use strict';
  const D = Math.PI / 180, TAU = Math.PI * 2, TH = 0.39, SH = 0.395, HIP = 0.078, ANK = 0.07, BALL = 0.098, G = 9.8, HEEL = 0.052, TOE = 0.062;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, cyc = (p) => ((p % 1) + 1) % 1;
  const norm = (a) => { const n = Math.hypot(...a) || 1; return a.map((x) => x / n); }, m3 = (a, b, k) => norm(a.map((c, i) => mix(c, b[i], k)));
  // なめらかな曲線（とちゅうの点を全部通る）
  function curve(P, t) {
    let i = 0; while (i < P.length - 2 && P[i + 1][0] <= t) i++;
    const b = P[i], c = P[i + 1], a = P[i - 1] || [2 * b[0] - c[0], b[1]], d = P[i + 2] || [2 * c[0] - b[0], c[1]], h = c[0] - b[0], u = clamp((t - b[0]) / h, 0, 1), m0 = (c[1] - a[1]) / (c[0] - a[0]) * h, m1 = (d[1] - b[1]) / (d[0] - b[0]) * h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m1;
  }
  const STYLE = { knee: 1, kick: 1, arm: 1, elbow: 0, out: 0, lean: 0, bounce: 1, twist: 1, head: 0, len: 1 }; // 1人ずつのくせ
  const stepLen = (v) => Math.min(0.62 + 0.205 * v, 1.6 + 0.051 * v), contact = (v) => Math.min(0.95, 0.59 + 0.055 * v); // 1歩の長さ・足が着いている間に進む長さ（m）。女子800m世界選手権の決勝（Hanley 2022）は 6.46m/秒で1秒3.29歩、6.85で3.52歩＝1歩 約1.95m でほぼ止まり、そこからは歩数で速くなる。着いている時間は、走る人の実測（3.8m/秒で0.20秒、4.8で0.175、5.4で0.168）に合わせた
  const AMAX = 5.4, REACH = (TH + SH) * 0.997, BMAX = 64; // この加速（m/秒²）で acc = 1

  // 「位置について」と「用意」。足は線の手前に着いたまま、体重だけが前足へうつる。px＝腰が前へ出る長さ
  // スタートの姿勢（本人 2026-12-25「スタートの姿勢について調べて。」）。1500mは立ったままのスタートで、「位置について」の次は、みんなが止まったら、すぐ号砲（「用意」はない。400mまでの短い競走とちがう）。
  // [0] 線のすぐ後ろで、静かにまっすぐ立つ。[1] 構え：足は前後に約45cm、ひざを少し曲げ、体を前へ、重さの2/3ほどを前の足に。前の足と反対の腕を前へ、もう片方は後ろへ（NYRR の Standing Start の教え方）
  // 1人ずつの小さなちがいは STYLE の rd（sp・ch＝前への傾き、hd＝目線（＋は下）、arm・el＝腕の開き、Y＝腰の高さ）
  const ZF = 0.17, ZB = -0.27, READY = [
    { px: 0, Y: 0.845, sp: 2, ch: 3, hd: 2, bL: 2, bR: 16, tw: 0.04, pt: -0.02, arm: { aL: [-5, 0.15, 24], aR: [1, 0.15, 26] } },
    { px: 0.11, Y: 0.748, sp: 36, ch: 41, hd: 15, bL: 7, bR: 40, tw: 0.2, pt: -0.12, arm: { aL: [-56, 0.2, 92], aR: [42, 0.14, 88] } }];

  function create(style, size) { return { ph: 0.5, acc: 0, v: 0, sd: 0.3, SL: 0.62, st: Object.assign({}, STYLE, style), size: size || 1, n: 0, hit: '', set: 0, on: false, t: 0, slope: 0, tired: 0, load: 1, CL: 0, leap: null, pre: 0, abs: 0, did: -1, f: { L: { z: ZF, b: 2, g: true }, R: { z: ZB, b: 22, g: true } } }; }
  function stand(r, k) { const A = READY[0], B = READY[1], e = ss(k), px = mix(A.px, B.px, e); r.on = false; r.set = e; r.f.L.z = ZF - px; r.f.R.z = ZB - px; r.slope = 0; r.load = 1; r.f.L.b = mix(A.bL, B.bL, e); r.f.R.b = mix(A.bR, B.bR, e); r.px = px * r.size; }
  // 合図。前足（左）で押して、後ろ足（右）が前へ出る
  function go(r) { r.on = true; r.t = 0; r.ph = 0.5; r.acc = 0.9; r.f.L.g = true; r.f.R.g = false; r.f.L.len = r.f.L.z + 0.5; r.f.L.z0 = r.f.L.z; r.f.R.u0 = 0.5; r.f.L.b0 = null; }

  // 体の前への傾き（度）。演出の角度は決めず、力から出す（本人 2026-12-24「現実のように適用」）
  //  一定の速さ：約5.5m/秒まで4度（12〜20km/時で、一流の長距離選手は約3度・市民ランナーは5〜7.5度。Preece ほか 2016）、速いほど少しふえる（全力疾走で約10度。Nagahara ほか 2018）
  //  加速：体全体が atan(加速÷重力) だけ前へ（di Prampero ほか 2005）。ゆるめる時は逆　空気：押される力と、つりあうぶん　坂：上り10%で＋2.6度、下り10%で−1.7度（IJSPT 2025、−15〜＋15%の実測）
  const lean = (v, a, wind, slope) => 4 + 1.55 * Math.max(0, v - 5.5) + Math.atan(a / G) / D + Math.atan(0.0049 * wind * Math.abs(wind) / G) / D + slope * (slope > 0 ? 26 : 17);
  const landZ = (r) => -0.05 - 0.27 * Math.max(0, r.acc) + 0.16 * Math.max(0, -r.acc) + (r.CL || contact(r.v)) * 0.47; // 次に着く足の場所（腰から前へ）
  // 加速している間の形。本物の全力加速（Trounson 2023、CC0、5人・20本、3〜4歩目、秒速5.6m）では、1秒4.1歩・1歩1.38m、上半身は36〜43度前へ、ももは62度まで、上腕は−97〜1度（ほとんど体の後ろ）。
  // 大またではなく、短い歩を速く回して、低い体で後ろへ押す。男子の短い全力走なので、歩数は少し少なく（1秒3.9歩）、傾きも少し浅くする。体が起きたあとの走りには使わない
  const drive = (r) => ss(Math.max(0, r.acc) / 0.5), CAD = 3.9;
  function step(r, m, dt) {
    const v = Math.max(0, m.v) / r.size; r.t += dt; r.v = v; r.acc += (clamp((m.a || 0) / AMAX, -0.6, 1) - r.acc) * (1 - Math.exp(-dt / 0.1));
    r.slope += ((m.slope || 0) - r.slope) * (1 - Math.exp(-dt / 0.15)); r.tired = m.tired || 0; const sl = r.slope;
    // 坂：上りは歩はばが短く、足が着いている時間が長い。下りは逆（7%の上りで 歩数＋4.5%・歩はば−4.3%・浮く時間−13.7%）。つかれると、着いている時間がのびる
    r.SL = mix(stepLen(v), Math.min(stepLen(v), Math.max(0.6, v / CAD)), r.on ? drive(r) : 0) * r.st.len * (1 - 0.6 * sl) * (1 - 0.22 * clamp((Math.abs(m.bend || 0) - 0.35) / 0.65, 0, 1)); r.CL = contact(v) * (1 + 1.2 * sl) * (1 + 0.1 * r.tired); r.sd = clamp(r.CL / (2 * r.SL), 0.12, 0.42); const adv = v * dt, p0 = r.ph; r.hit = '';
    // とびこえる（m.hop：d＝ふみきる場所まで、tf＝空中の時間、id）：手前の14mで歩はばを少しずつ合わせ、ふみきりで強く押し、空中は放物線、着地はひざで受ける
    const hop = m.hop; r.pre = 0; if (r.leap) { const l = r.leap; r.sd = l.c2 / 2; r.ph += dt * (1 - l.c2) / 2 / l.tf; if (Math.floor(r.ph * 2) > l.n) { r.leap = null; r.abs = 1; r.absT = l.tf; } }
    else { const c2 = clamp(r.sd * 2, 0.05, 0.98), h0 = cyc(r.ph * 2); if (r.abs && h0 > c2) r.abs = 0;
      if (hop && hop.id !== r.did && r.on) { const d = hop.d / r.size, w = cyc(c2 - h0), n = Math.max(0, Math.round(d / r.SL - w)), all = (w + n) * r.SL; if (all > 0.12) r.SL *= clamp(d / all, 0.84, 1.18); if (n === 0 && h0 < c2) { r.pre = 1; r.preT = hop.tf; } }
      r.ph += adv / (2 * r.SL); const h1 = cyc(r.ph * 2); if (r.pre && h1 >= c2) { r.leap = { tf: hop.tf, c2, n: Math.floor(r.ph * 2) }; r.did = hop.id; r.pre = 0; } }
    for (const s of ['R', 'L']) { const o = s === 'R' ? 0 : 0.5, p = cyc(r.ph + o), q0 = cyc(p0 + o), F = r.f[s];
      if (p < q0) { F.g = true; F.out = false; F.z = landZ(r); F.z0 = F.z; F.len = r.CL; r.hit = s === 'R' ? 'right' : 'left'; r.n++; }
      if (F.g) { F.z -= adv; F.s = clamp((F.z0 - F.z) / F.len, 0, 1); if (F.out || F.z <= F.z0 - F.len || p >= Math.max(r.sd, 0.44)) { F.g = false; F.u0 = Math.min(p, 0.6); } } }
  }

  const heel = (s, acc) => (acc * 15 + 4 * (1 - ss(s / 0.25))) * (1 - ss((s - 0.3) / 0.2)) + (58 + 8 * acc) * Math.pow(ss((s - 0.34) / 0.86), 1.05); // かかとの上がり（度）
  // 足のうらの玉の場所 bz・かかとの上がり b（度）と、股の場所から、ももとひざの角度（度）を出す
  function ik(bz, bd, hz, hy, sl) {
    const al = Math.atan(sl || 0); hy -= bz * (sl || 0); // 坂では、足もとの地面の高さと向きに合わせる
    let b, dz, dy, d; do { b = bd * D - al; dz = bz - BALL * Math.cos(b) + ANK * Math.sin(b) - hz; dy = hy - (BALL * Math.sin(b) + ANK * Math.cos(b) + 0.004); d = Math.hypot(dz, dy); bd += 0.4; } while (d > REACH && dz < 0 && bd < BMAX); // 足がとどかない時は、かかとをもっと上げる
    const out = d > REACH; d = clamp(d, 0.3, REACH); const f = Math.atan2(dz, dy);
    return { th: (f + Math.acos(clamp((TH * TH + d * d - SH * SH) / (2 * TH * d), -1, 1))) / D, out, kn: 180 - Math.acos(clamp((TH * TH + SH * SH - d * d) / (2 * TH * SH), -1, 1)) / D, b };
  }
  // いまの姿勢。m：tired 0〜1（つかれ）、slope（坂。上りが＋）、dig 0〜1（どれだけ力を出しているか）、turn（曲がり）、br −1〜1（息。＋で吸う）
  // 全力（dig）：前へ倒れ、ひざと腕が大きく振れる。力が残っていない子（tired）は、ひざが上がらず、頭と肩がゆれ、腕が体の前で横へ流れる
  function pose(r, m) {
    m = m || {}; const st = r.st, v = r.v, acc = Math.max(0, r.acc), brake = Math.max(0, -r.acc), T = m.tired || 0, dg = r.on ? m.dig || 0 : 0, pw = dg * (1 - T * 0.28), dv = drive(r), X = r.on ? ss((dg - 0.62) / 0.34) * (1 - T * 0.25) * (1 - 0.6 * dv) : 0, /* 全力のしるし。本人 2026-12-25「もっと現実的からちょっとした全力走りがわかるように」＝現実の値を土台に、うで・ひざ・けりだけ1〜2割強める。傾きは強めない */ br = m.br || 0, slope = r.slope, sd = r.sd, run = clamp(v / 6.5, 0, 1.1), ph = cyc(r.ph), L0 = READY[0], L1 = READY[1], rd = st.rd || {}, S = (k) => mix(L0[k], L1[k] + (rd[k] || 0), r.set), g = r.on ? ss(r.t / 0.42) : 0;
    const tw2 = Math.cos(TAU * 2 * ph), amp = r.on ? clamp(0.35 + v / 4, 0, 1) : 0;
    let sp = lean(v * r.size, r.acc * AMAX * r.size, m.wind == null ? v * r.size : m.wind, slope) + st.lean + 15 * dv + 2.2 * tw2 * run, ch = sp * 0.93 - 3 * tw2 * run + T * 4 + pw * 1.5 - br * 2.2, hd = Math.min(sp * 0.42, 22) - 4 + T * 2.5 * (1 + Math.sin(TAU * 2 * ph) * 0.8) - br * 1.5 * (dg + T) + st.head;
    let pt = 0.17 * amp * st.twist * Math.cos(TAU * (ph - 0.8)) * (1 + acc * 0.5 + pw * 0.2), tw = -pt * (1.75 + 0.95 * pw + 0.45 * X + 0.4 * T);
    // 腰の高さ：着いている間は沈み、浮いている間は放物線
    const Ts = r.SL / Math.max(1.2, v), hp = cyc(ph * 2), c2 = clamp(sd * 2, 0.05, 0.98), tc = Ts * c2, tf = r.leap ? r.leap.tf : Ts - tc, fly = r.leap ? Math.sin(Math.PI * clamp((hp - c2) / (1 - c2), 0, 1)) : 0, vy = G * tf / 2, y0 = 0.835 - 0.085 * acc - 0.012 * T, t = (hp - c2) / (1 - c2) * tf;
    const deep = (tj) => Math.min(0.1, G * tj / 2 * tc / Math.PI * 1.1), sk0 = Math.min(0.05, vy * tc / Math.PI * 1.25 + 0.006) * st.bounce * (1 + T * 0.3), hu = ss(hp / c2), sink = r.pre ? mix(sk0, Math.max(sk0, deep(r.preT)), hu) : r.abs ? mix(Math.max(sk0, deep(r.absT)), sk0, hu) : sk0, wv = Math.sin(Math.PI * clamp(hp / c2, 0, 1)); r.load = r.on ? hp < c2 ? 1 + sink * Math.pow(Math.PI / tc, 2) / G * wv : 0 : 1; // 地面を押す力（体重の何倍か）
    let Y = hp < c2 ? y0 - sink * wv : y0 + (vy * t - G * t * t / 2) * (r.leap ? 1 : st.bounce); sp += 3 * fly; ch -= 2 * fly;
    if (g < 1) { sp = mix(S('sp'), sp, g); ch = mix(S('ch'), ch, g); hd = mix(S('hd'), hd, g); pt = mix(S('pt'), pt, g); tw = mix(S('tw'), tw, g); Y = mix(S('Y'), Y, g); }
    // 骨盤は、浮いている足の側が少し下がり、体重は着いている足の上へ
    const on = hp < c2 ? Math.sin(Math.PI * hp / c2) : 0, side = ph < 0.5 ? -1 : 1, lat = side * (0.022 * on * run + 0.03 * T * Math.sin(Math.PI * hp)) * g, pd = side * 0.07 * on * run * g;
    const q = { w: -1, hy: 0, ph, amp: 1, roll: 0, pt, tw, pdrop: pd, px: r.on ? 0 : r.px || 0 }, dir = (x, a) => [x, -Math.cos(a), Math.sin(a)];
    const thM = (25 + 5.6 * Math.min(v, 7.6)) * st.knee * (1 - T * 0.13) + acc * 6 + pw * (19 - 15 * dv) + X * 9 + slope * 90, knM = (52 + 10 * Math.min(v, 7.4)) * st.kick * (1 - T * 0.07) - acc * 24 + pw * 8 + X * 6; // 全力では、前のももが地面と平行に近くなり、かかとがおしりへつく（ひざは約133度まで曲がる＝短距離選手の実測）
    for (const [s, k, o] of [['R', -1, 0], ['L', 1, 0.5]]) {
      const F = r.f[s], p = cyc(ph + o), yw = [Math.sin(k * 0.05), 0, Math.cos(0.05)], hz = -0.03 * Math.sin(sp * D) - Math.sin(pt) * HIP * k, hy = Y - 0.03 * Math.cos(sp * D); let th, kn, foot; q['y' + s] = k * 0.05;
      const flat = (b) => [yw[0] * Math.cos(b), -Math.sin(b), Math.cos(b)];
      if (F.g) { // 着いている足
        if (r.on) F.b = r.n < 1 && s === 'L' ? mix(F.b0 = F.b0 == null ? F.b : F.b0, 62, ss((F.s || 0) / 0.95)) : heel(F.s || 0, acc) + 60 * slope * (1 - ss((F.s || 0) / 0.3));
        const a = ik(F.z, F.b, hz, hy, slope); th = a.th; kn = a.kn; foot = flat(a.b); F.th = th; F.kn = kn; F.ba = a.b; F.out = a.out && r.on && F.z < 0; q['e' + s] = [yw[0], slope - 0.02, 1]; q['p' + s] = clamp(a.b / 1.1, 0, 1);
      } else { // 浮いている足：けった形 A から、ひざを前へ、次に着く形 Z へ
        const u = F.u = clamp((p - (F.u0 || 0)) / (1 - (F.u0 || 0)), 0, 1), pz = 0.17 * amp * st.twist * Math.cos(TAU * (o - 0.8 + (k < 0 ? 0 : 0))) * (1 + acc * 0.5), Z = ik(landZ(r), heel(0, acc) + 60 * slope, -0.03 * Math.sin(sp * D) - Math.sin(pz) * HIP * k, y0 - 0.03, slope), A = { th: F.th, kn: F.kn }; if (A.th == null) { const a = ik(F.z, F.b, hz, hy, slope); A.th = F.th = a.th; A.kn = F.kn = a.kn; }
        const up = Math.max(thM, Z.th + 8), top = Math.max(knM, A.kn + 10);
        th = curve([[-0.1, A.th + 7], [0, A.th], [0.1, A.th + 1 - 6 * X], [0.3, mix(A.th, up, 0.36 - 0.05 * X)], [0.55, up * 0.94], [0.68, up], [0.84, mix(up, Z.th, 0.45)], [1, Z.th], [1.1, Z.th - 9]], u);
        kn = curve([[-0.1, A.kn - 4], [0, A.kn], [0.14, mix(A.kn, top, 0.6 - 0.12 * X)], [0.36, top], [0.56, top * 0.9], [0.76, mix(top, Z.kn, 0.55)], [0.92, Math.max(9, mix(top, Z.kn, 0.97))], [1, Z.kn], [1.1, Z.kn + 6]], u);
        if (fly) { if (p > 0.5) { th += 20 * fly; kn = Math.max(8, kn - 6 * fly); } else { th -= 9 * fly; kn += 16 * fly; } } // とんでいる間：前の足は高く前へ、後ろの足は後ろへのこす
        const b0 = F.ba == null ? F.b * D : F.ba, b1 = Z.b, need = 0.045 * Math.sin(Math.PI * clamp(u, 0, 1)); let i = 0, low, toe;
        do { const sh = (th - kn) * D, fl = sh + (88 - 36 * Math.exp(-u * 9)) * D; foot = m3(m3([yw[0] * 0.8, -Math.cos(fl), Math.sin(fl)], flat(b0), 1 - ss(u / 0.22)), flat(b1), ss((u - 0.66) / 0.34)); toe = m3([yw[0], slope - 0.02, 1], foot, ss(u / 0.16));
          const ay = hy - TH * Math.cos(th * D) - SH * Math.cos(sh), c = Math.hypot(foot[0], foot[2]), sy = -ANK * c * (foot[2] < 0 ? -1 : 1); low = Math.min(ay + sy - HEEL * foot[1], ay + sy + BALL * foot[1], ay + sy + BALL * foot[1] + TOE * toe[1]) - need - slope * (hz + TH * Math.sin(th * D) + SH * Math.sin(sh)); if (low < 0) { th += Math.min(3, -low * 90); kn += Math.min(6, -low * 180); } } while (low < -0.001 && ++i < 14); // 足が地面にもぐらない
        q['p' + s] = 0.2; q['e' + s] = toe;
      }
      q['d' + s] = foot; q['t' + s] = dir(-k * 0.05 + k * 0.03 * T, th * D); q['s' + s] = dir(-k * 0.015, (th - kn) * D);
      // 腕：反対の足といっしょに前へ。加速の間は大きく、つかれると小さく横へ
      const w0 = Math.cos(TAU * (p - 0.29)), w = w0 * (1 + 0.3 * pw * (1 - w0 * w0)), // 力をこめるほど、うでは速くふりぬけて、はしで止まる
        oz = -k * (m.bend || 0), aa = (14 + 26 * run + acc * 15 + pw * 25 + X * 12) * st.arm * (1 - T * 0.16) * (oz > 0 ? 1 + 0.22 * oz : 1 + 0.32 * oz), R = S0(r, s); // oz：曲がりの外がわの腕は大きく、内がわは小さくふる（bend＝内がわへの傾き。＋は左＝x の＋へ曲がる）
      let a = -13 - 27 * dv + aa * (1 - 0.24 * dv) * w + (w > 0 ? 3 : 0) - 4 * pw, e = 93 + st.elbow + (11 + 24 * pw) * Math.max(0, w) + 11 * Math.min(0, w) - 14 * Math.exp(-Math.pow((w + 0.1) / 0.35, 2)) - T * 6 - pw * 10 * Math.max(0, -w), out = 0.16 + 0.12 * Math.max(0, -w) + T * 0.16 + st.out + 0.12 * Math.max(0, oz) + 0.2 * fly; // 全力の時は、後ろへ引いた腕のひじが少し開く
      const ga = r.on ? ss(r.t / 0.3) : 0; a = mix(R[0], a, ga); out = mix(R[1], out, ga); e = mix(R[2], e, ga); const f = (a + e) * D; a *= D;
      q['a' + s] = [k * out, -Math.cos(a), Math.sin(a)]; q['f' + s] = [-k * mix(0.05, 0.42, clamp(0.5 + w * 0.5, 0, 1)) * mix(0.3, 1, ga), -Math.cos(f), Math.sin(f)]; q['g' + s] = w * 0.03 * run;
    }
    q.br = br * 0.9 + T * 0.7 + dg * 0.25; q.lo = -Y; q.sp = [lat, Math.cos(sp * D), Math.sin(sp * D)]; q.ch = [-lat * 0.7 + (m.turn || 0), Math.cos(ch * D), Math.sin(ch * D)]; q.hd = [lat * 0.3 + Math.sin(TAU * ph) * (0.03 * T + 0.05 * T * dg), Math.cos(hd * D), Math.sin(hd * D)];
    return q;
  }
  const S0 = (r, s) => READY[0].arm['a' + s].map((x, i) => mix(x, READY[1].arm['a' + s][i] + (r.st.rd && i !== 1 ? (i ? r.st.rd.el || 0 : (s === 'L' ? -1 : 1) * (r.st.rd.arm || 0)) : 0), r.set));
  root.LightStride = { create, stand, go, step, pose, STYLE, AMAX, stepLen, contact, lean };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightStride;
})(typeof window !== 'undefined' ? window : globalThis);
