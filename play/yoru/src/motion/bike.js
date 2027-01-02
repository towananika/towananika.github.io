// 自転車をこぐ形と、自転車の寸法。stride.js と同じ使い方。画面なし・node でも動く
//   r = create(くせ, 体の大きさ) → 毎フレーム step(r, { v, lean, stand, coast, air }, dt) → q = pose(r) → O = body(r, q, { at, yaw, bank, slope })、B = parts(r, 同じ { at, … })
//   v＝速さ（m/秒）、lean＝前かがみ 0（ハンドルの上）〜1（ひじを置くエアロ）、stand＝立ちこぎ 0〜1、coast＝足を止める、air＝空中
//   at＝ペダルの軸のま下の地面。bank＝曲がる時の傾き（ラジアン、＋は左へ）
// 体は、サドル・ペダル・ハンドルにつながったまま動く。脚と腕の角度は、その場所から逆に計算する
// 数字のもと（くわしくは README.md）：ひざ・股・足首の角度は自転車の合わせ方の標準値（Sensors 2021, 21, 4473 の表2）、体の前傾はハンドルの上40度・エアロ24度（Jongerius ほか 2022）
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = node ? require('./core.js') : root.TriCore, { D, TAU, L, clamp, mix, ss, cyc, ease, soft, add, sub, norm, lerp, reach, arm } = C;
  const STYLE = { cad: 1, sway: 1, heel: 0, knee: 0, head: 0 };
  // 寸法（m）。身長159cmの体を1とした値で、体の大きさをかけて使う。車輪だけは、だれでも同じ大きさ（700C、半径0.336m）
  const CRANK = 0.145, SEAT = 78 * D, SOLE = 0.012, FOOTX = 0.105, WHEEL = 0.336, BB = 0.268, REAR = 0.405, FRONT = 0.575;
  const GEAR = [[34, 32], [34, 28], [34, 25], [34, 22], [34, 19], [50, 25], [50, 22], [50, 19], [50, 17], [50, 15], [50, 14], [50, 13], [50, 12], [50, 11]].map(([a, b]) => a / b);
  const phase = (p) => p; // p＝ペダルの角度（0＝まっ上、0.25＝前）
  // 足の裏の傾き（度。＋はつま先が下）。前でふみこむ時はかかとが下がり、後ろで引き上げる時はつま先が下がる
  const pitch = (p, st) => 15 + 18 * Math.cos(TAU * (p - 0.75)) + (st ? st.heel : 0);
  const pedal = (p, c) => [0, CRANK * Math.cos(TAU * p), CRANK * Math.sin(TAU * p)].map((v, i) => v + c[i]);
  // 足首の場所。母指球がペダルの軸の上
  const ankle = (pd, b, yaw) => { const a = b * D, d = [Math.sin(yaw) * Math.cos(a), -Math.sin(a), Math.cos(yaw) * Math.cos(a)], so = [0, -Math.cos(a), -Math.sin(a)]; return [add(add(pd, d, -0.098), so, -(L.ank + SOLE)), d]; };
  const bend = (h, a) => 180 - Math.acos(clamp((L.thigh * L.thigh + L.shin * L.shin - Math.pow(Math.hypot(h[1] - a[1], h[2] - a[2]), 2)) / (2 * L.thigh * L.shin), -1, 1)) / D;
  // 前かがみ：腰・胸・頭の、まっすぐ立った時からの傾き（度）
  const TRUNK = { lo: [34.5, 54.2, 14], aero: [55, 75, 26], up: [45, 57, 11] };
  const lean3 = (q, a) => { const v = (x) => [0, Math.cos(x * D), Math.sin(x * D)]; q.sp = v(a[0]); q.ch = v(a[1]); q.hd = v(a[2]); };
  // サドルの高さ：ペダルがいちばん遠い時に、ひざが37度だけ曲がる高さをさがす
  const fit = (() => {
    const q = { pt: 0, tw: 0, pdrop: 0 }; lean3(q, TRUNK.lo); const h = C.hip(q, 1); let a = 0.5, b = 1; const at = (l) => { let k = 180; for (let i = 0; i < 60; i++) k = Math.min(k, bend([0, l * Math.sin(SEAT) + h[1], -l * Math.cos(SEAT) + h[2]], ankle(pedal(i / 60, [0, 0, 0]), pitch(i / 60), 0)[0])); return k; };
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (at(m) > 37) a = m; else b = m; } const pel = [0, a * Math.sin(SEAT), -a * Math.cos(SEAT)]; // BB（ペダルの軸）から見た腰
    const e = Object.assign({}, q); lean3(e, TRUNK.aero); return { pel, lo: add(pel, C.shoulder(q, 1, [0, -0.6, 0.8])), aero: add(pel, C.shoulder(e, 1, [0, -0.9, 0.3])) };
  })();
  // ハンドルの場所：ハンドルの上では、ひじが約25度だけ曲がる所。エアロでは、上腕がほぼまっすぐ下がる所。lo・aero＝その姿勢の時の左肩（BBから）、ua・fa＝腕の長さ
  function bars(lo, aero, ua, fa) { const k = (ua + fa) / (L.ua + L.fa), r = 0.422 * k, dy = -0.30 * k, hood = [0.17, lo[1] + dy, lo[2] + Math.sqrt(r * r - dy * dy - 0.03 * 0.03)], pad = add(aero, [-0.03, -ua * Math.cos(20 * D), ua * Math.sin(20 * D)]); return { hood, pad, bar: add(pad, [-0.03, 0.035, fa * 0.98]) }; }
  const G = Object.assign({ crank: CRANK, seat: add(fit.pel, [0, -0.098, -0.015]), foot: FOOTX, wheel: WHEEL, bb: BB }, bars(fit.lo, fit.aero, L.ua, L.fa)); // 自転車の寸法（BBから。左がわの値）
  // その人の肩の場所と腕の長さに、ハンドルを合わせる（hero.js が、画面に出る体を測って渡す）
  const tune = (r, lo, aero, ua, fa) => { r.G = Object.assign({}, G, bars(lo, aero, ua, fa)); };

  const create = (style, size) => ({ ph: 0.25, w: 0, cad: 0, g: 5, gt: 0, v: 0, lean: 0, st: Object.assign({}, STYLE, style), up: 0, hover: 0, stop: 1, on: 0, G, size: size || 1 });
  function step(r, m, dt) {
    const v = Math.max(0, m.v || 0), E = (k, to, t) => soft(r, k, to, t * 1.6, dt); r.v = v; r.w += v * dt / WHEEL; r.gt -= dt;
    // 変速：1分に78〜96回転におさまるように、ギアを1つずつ変える
    const rpm = (g) => v / (TAU * WHEEL * GEAR[g]) * 60, lo = 78 * r.st.cad * (m.stand > 0.5 ? 0.82 : 1), hi = 96 * r.st.cad; if (r.gt <= 0) { if (rpm(r.g) > hi && r.g < GEAR.length - 1) { r.g++; r.gt = 0.45; } else if (rpm(r.g) < lo && r.g > 0) { r.g--; r.gt = 0.45; } }
    const still = v < 0.35; E('stop', still ? 1 : 0, 0.22); const idle = m.coast || m.air || still, want = idle ? 0 : rpm(r.g) / 60;
    if (idle) { // 足を止める時は、ペダルが前と後ろで水平になる所まで回して止める（止まっている時は、左足が下）
      const to = still ? 0 : 0.25, half = still ? 1 : 0.5, d = cyc((to - r.ph) / half) * half; r.cad = Math.min(r.cad + dt * 2, d < 0.004 ? 0 : Math.max(0.12, Math.min(1.6, d * 5))); r.ph += Math.min(d, r.cad * dt); if (d < 0.004) r.cad = 0;
    } else { E('cad', want, 0.12); r.ph += r.cad * dt; }
    E('lean', clamp(m.lean || 0, 0, 1), 0.3); E('hover', m.air ? 1 : 0, 0.1); E('up', clamp(Math.max(m.stand || 0, m.air ? 0.55 : 0), 0, 1), 0.22); E('on', idle ? 0 : 1, 0.2);
  }
  // 立ちこぎでは、ふみこむ足と反対へ自転車がゆれる（ラジアン、＋は左へ）。止まると左へ少し傾ける
  const tilt = (r) => 0.07 * r.st.sway * ss(r.up) * r.on * Math.sin(TAU * (r.ph)) + 0.07 * ss(r.stop);
  const lift = (r) => BB / r.size; // BBの高さ（体の大きさでわった値）
  function local(r) { // 自転車といっしょに傾く場所 → 体の置かれる場所
    const t = tilt(r), c = Math.cos(t), s = Math.sin(t), h = lift(r); return (p) => { const x = p[0], y = p[1] + h; return [x * c + y * s, y * c - x * s, p[2]]; };
  }
  function pose(r) {
    const G = r.G, up = ss(r.up), le = ss(r.lean) * (1 - up), stop = ss(r.stop), air = ss(r.hover), q = { w: -1, hy: 0, amp: 1, roll: 0, pdrop: 0, br: 0.15 * Math.sin(r.w * 0.05), pt: 0, tw: 0, gL: 0, gR: 0 }, ph = r.ph, wv = Math.sin(TAU * ph), on = r.on, st = r.st;
    const T = (i) => mix(mix(mix(TRUNK.lo[i], TRUNK.aero[i], le), TRUNK.up[i], up), [16, 24, 4][i], stop) + (i === 2 ? st.head : 0) + (i < 2 ? 6 * air : 0); lean3(q, [T(0) + up * on * 2 * Math.cos(TAU * 2 * ph), T(1), T(2)]);
    q.pt = 0.035 * on * (1 + up) * Math.cos(TAU * ph); q.tw = -0.03 * on * (1 + 1.6 * up) * Math.cos(TAU * ph); q.pdrop = 0.03 * on * wv * (1 + up); // 骨盤と胸の小さな回り
    // 腰：すわる → 立つ → 止まってまたぐ
    const h = lift(r), seat = add(fit.pel, [0, h, 0]), rise = [0, h + fit.pel[1] + 0.02 + 0.022 * Math.cos(TAU * 2 * (ph - 0.14)) * on - 0.05 * air, mix(-0.06, -0.12, air)], foot = [0.03, 0.845, 0.03], P = lerp(lerp(seat, rise, up), foot, stop); P[0] += -0.028 * up * on * wv; r.pel = P;
    const go = local(r), inn = (p) => sub(go(p), P);
    for (const [s, k, o] of [['R', -1, 0], ['L', 1, 0.5]]) {
      const p = cyc(ph + o), yaw = k * 0.06, b = mix(pitch(p, st), 14, 1 - on) + 7 * up * on + air * 4; let pd = inn(add(pedal(p, [0, 0, 0]), [k * FOOTX, 0, 0])), [an, d] = ankle(pd, b, yaw); if (k > 0 && stop > 0) { const [a2, d2] = ankle([0.20 - P[0], SOLE * 0 - P[1], 0.10 - P[2]], 2, 0.16); an = lerp(an, a2, stop); an[1] += 0.10 * Math.sin(Math.PI * stop); d = norm(lerp(d, d2, stop)); }
      const [t, sh] = reach(C.hip(q, k), an, L.thigh, L.shin, [k * (0.05 + st.knee) + k * 0.03 * up, 0.35, 1]); q['t' + s] = t; q['s' + s] = sh; q['d' + s] = d; q['e' + s] = d; q['p' + s] = 0; q['y' + s] = yaw;
      // 手：ハンドルの上のにぎり → エアロの棒。持ちかえる時は、少し手をうかす
      const hd = lerp(G.hood, G.bar, le); hd[1] += 0.05 * Math.sin(Math.PI * le); r.hand = hd; const to = inn([k * hd[0], hd[1], hd[2]]), pole = lerp([k * 0.75, -1, -0.3], [k * 0.35, -1, 0.1], le); [q['a' + s], q['f' + s]] = arm(q, k, to, pole);
    }
    q.lo = -P[1]; return q;
  }
  const xf = (r, o, off) => C.frame({ size: o.unit ? 1 : r.size, off, bank: o.bank, slope: o.slope, yaw: o.yaw, at: o.at });
  const body = (r, q, o) => C.place(q, xf(r, o, r.pel || add(fit.pel, [0, lift(r), 0])));
  // 自転車の部品の場所（世界の中）。wheels の spin＝回った角度、crank＝左右のペダル
  function parts(r, o) {
    const G = r.G, go = local(r), M = xf(r, o), z = r.size, P = (x, y, w) => M.pt(go([x, y, w])), rad = WHEEL / z, ay = rad - BB / z, B = { size: z, radius: WHEEL, spin: r.w };
    const fr = G.hood[2] - 0.115, hy = G.hood[1] - 0.045; B.bb = P(0, 0, 0); B.rear = P(0, ay, -REAR); B.front = P(0, ay, Math.max(FRONT, (WHEEL + 0.27) / z)); B.seat = P(0, G.seat[1], G.seat[2]); B.nose = P(0, G.seat[1] - 0.005, G.seat[2] + 0.16); B.tail = P(0, G.seat[1] + 0.012, G.seat[2] - 0.10); B.tailL = P(0.068, G.seat[1] + 0.01, G.seat[2] - 0.085); B.tailR = P(-0.068, G.seat[1] + 0.01, G.seat[2] - 0.085);
    B.seatTop = P(0, G.seat[1] * 0.80, G.seat[2] * 0.80); B.headTop = P(0, hy - 0.05, fr - 0.075); B.headLow = P(0, hy - 0.17, fr - 0.035); B.stem = P(0, hy, fr);
    for (const [s, k] of [['L', 1], ['R', -1]]) { const w = r.hand || G.hood; B['wrist' + s] = P(k * w[0], w[1], w[2]); /* 手首の行き先。腕の長さがもとの体とちがう人も、ここへとどかせる */ B['bar' + s] = P(k * G.hood[0], hy, fr); B['hood' + s] = P(k * G.hood[0], G.hood[1] - 0.02, G.hood[2] + 0.02); B['lever' + s] = P(k * G.hood[0], G.hood[1] + 0.045, G.hood[2] + 0.075); B['drop1' + s] = P(k * G.hood[0], G.hood[1] - 0.12, G.hood[2] - 0.005); B['drop2' + s] = P(k * G.hood[0], G.hood[1] - 0.145, G.hood[2] - 0.12); B['pad' + s] = P(k * G.pad[0], G.pad[1] - 0.035, G.pad[2]); B['aero' + s] = P(k * G.bar[0], G.bar[1] - 0.03, G.bar[2] + 0.03); B['tip' + s] = P(k * G.bar[0], G.bar[1] + 0.03, G.bar[2] + 0.10);
      const p = r.ph + (k > 0 ? 0.5 : 0), c = pedal(p, [0, 0, 0]); B['arm' + s] = P(k * 0.055, c[1], c[2]); B['ped' + s] = P(k * FOOTX, c[1], c[2]); B['pedal' + s] = P(k * (FOOTX + 0.045), c[1], c[2]); B['bb' + s] = P(k * 0.055, 0, 0); }
    B.dir = (v) => M.dir(((t, c, s) => [v[0] * c + v[1] * s, v[1] * c - v[0] * s, v[2]])(0, Math.cos(tilt(r)), Math.sin(tilt(r)))); return B;
  }
  root.TriBike = { create, step, pose, body, parts, GEOM: G, tune, TRUNK, STYLE, GEAR, pitch, bend, tilt };
  if (node) module.exports = root.TriBike;
})(typeof window !== 'undefined' ? window : globalThis);
