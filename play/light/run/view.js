// 12人のレースを画面にする係：走りの計算（pack.js）→ 姿勢（stride.js・fig2.js）→ 町と体（race.js）。カメラもここ。
// カメラの決まり：ゆらさない・かたむけない。いつも走る子と同じ速さで動き、切りかえは約6秒に1回。腰より下からは写さない（本人 2026-12-24「カメラの動きがちょっとめまいするかも」）
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, hash = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  // 1人ずつの走りのくせ（stride.js の STYLE）
  const GAIT = { coco: { bounce: 1.12, arm: 1.08, len: 0.95, out: 0.03 }, sora: { bounce: 0.9, arm: 0.88, head: 2, twist: 0.9 }, yuna: { knee: 1.03, elbow: -4, arm: 0.95, bounce: 0.92 }, rina: { knee: 1.07, kick: 1.05, arm: 1.12, lean: 1.5 }, toki: { len: 0.94, arm: 1.1, lean: 2 }, mata: { knee: 0.97, elbow: 5 }, tou: { len: 1.05, kick: 1.05, knee: 1.03 }, mori: { arm: 0.86, bounce: 0.88, head: -2 }, haru: { len: 1.04, arm: 1.05, out: 0.02 }, mio: { knee: 0.98, kick: 0.96, bounce: 0.95 }, biri: { out: 0.05, arm: 1.12, bounce: 1.1 }, kagami: { twist: 0.85, elbow: 3, arm: 0.92 } };
  const SKY = [[[0.030, 0.045, 0.165], [0.105, 0.125, 0.345], [0.33, 0.25, 0.47]], [[0.17, 0.19, 0.46], [0.47, 0.36, 0.64], [1, 0.66, 0.58]]];
  const lerpJ = (A, B, k) => { const o = {}; for (const n in B) { const a = A[n], b = B[n]; o[n] = typeof b === 'number' && typeof a === 'number' ? mix(a, b, k) : Array.isArray(b) && Array.isArray(a) ? b.map((v, i) => typeof v === 'number' ? mix(a[i], v, k) : v) : b; } return o; };

  // 着いている足を、世界の同じ場所にとめる：体の向き・曲がり・横の動きで出るずれを消して、ひざを計算しなおす
  function plant(m, J, at, dt) { const k = m.r.size;
    for (const s of ['L', 'R']) { const F = m.r.f[s], e = m.pl[s], b = J['ba' + s], x = at[0] + b[0] * k, z = at[2] + b[2] * k; if (F.g && m.r.on) { if (!e.on) { e.on = true; e.x = x + e.dx * k; e.z = z + e.dz * k; } e.dx = (e.x - x) / k; e.dz = (e.z - z) / k; const d = Math.hypot(e.dx, e.dz); if (d > 0.09) { e.dx *= 0.09 / d; e.dz *= 0.09 / d; } } else { e.on = false; const q = Math.exp(-dt / 0.05); e.dx *= q; e.dz *= q; }
      if (Math.abs(e.dx) + Math.abs(e.dz) < 1e-4) continue; const H = J['hi' + s], A = J['an' + s], K = J['kn' + s], l1 = Math.hypot(K[0] - H[0], K[1] - H[1], K[2] - H[2]), l2 = Math.hypot(A[0] - K[0], A[1] - K[1], A[2] - K[2]); let f = 1, d = 0, u = null; for (let i = 0; i < 5; i++) { u = [A[0] + e.dx * f - H[0], A[1] - H[1], A[2] + e.dz * f - H[2]]; d = Math.hypot(...u); if (d < (l1 + l2) * 0.9995) break; f -= 0.25; } if (f <= 0) continue;
      u = u.map((v) => v / d); const w = [K[0] - H[0], K[1] - H[1], K[2] - H[2]], c = w[0] * u[0] + w[1] * u[1] + w[2] * u[2], n = w.map((v, i) => v - u[i] * c), nl = Math.hypot(...n) || 1, a = (l1 * l1 + d * d - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)); for (let i = 0; i < 3; i++) K[i] = H[i] + u[i] * a + n[i] / nl * h; for (const q of ['an', 'he', 'ba', 'to', 'b0', 'b1', 'b2']) { const v = J[q + s]; v[0] += e.dx * f; v[2] += e.dz * f; } } }

  // 腕を、手首が場所 to へとどくように曲げる（ひざに手をつく）。ひじは外と後ろへ
  function reach(J, s, to, k) { const H = J['sh' + s], l1 = 0.25, l2 = 0.225; let u = to.map((v, i) => v - H[i]), d = Math.hypot(...u); u = u.map((v) => v / d); d = Math.min(d, (l1 + l2) * 0.995); const e = s === 'L' ? 1 : -1, p = J.left.map((v, i) => v * e * 0.8 - J.cf[i] * 0.3 + (i === 1 ? 0.3 : 0)), c = p[0] * u[0] + p[1] * u[1] + p[2] * u[2], n = p.map((v, i) => v - u[i] * c), nl = Math.hypot(...n) || 1, a = (l1 * l1 + d * d - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), el = H.map((v, i) => v + u[i] * a + n[i] / nl * h), wr = H.map((v, i) => v + u[i] * d), f = wr.map((v, i) => (v - el[i]) / l2); for (const [q, w] of [['el', el], ['wr', wr], ['ha', wr.map((v, i) => v + f[i] * 0.075)], ['fd', f]]) J[q + s] = J[q + s].map((v, i) => mix(v, w[i], k)); }
  const V0 = { onBreath: null };
  // 息：走っている間は、足の着地に合わせる。4歩で1回（2歩で吸い、2歩で吐く）→ 苦しくなると3歩で1回、速く浅く。坂で苦しい子は、合わなくなる
  // 走る人は1回の息に4歩・5歩・6歩・8歩などを使い分け、きつくなると歩数がへる（Daley・Bramble・Carrier 2013 の歩数の比から）
  function breath(m, dt, set, T, slope) { const a = m.a, r = m.r; let hard = 0.12, ds = 0;
    if (!m.go) { if (set > 0.55) m.bk += (0.44 - m.bk % 1) * Math.min(1, dt * 3); else m.bk += dt * 0.28; m.bd = 0.45; } // 「用意」で吸って、止める
    else if (m.rest || a.fin) { const q = m.rest || 0, hz = mix(1.05, 0.62, ss(q / 14)) - (a.s.st - 60) * 0.003; m.bk += dt * hz; hard = mix(1, 0.45, ss(q / 16)); m.bd = mix(1.35, 0.9, ss(q / 14)); }
    else { ds = 2 * (r.ph - (m.ph0 == null ? r.ph : m.ph0)); m.ph0 = r.ph; const kin = 1 - Math.exp(-m.run / 13), w = m.bk; m.run += dt; hard = clamp(0.35 * kin + 0.5 * a.pain + 0.35 * m.ef, 0, 1); m.bk += ds / m.bn; if (Math.floor(m.bk) > Math.floor(w)) { const h = hash(m.bk * 3.7 + m.i); m.bn = hard > 0.78 - (60 - a.s.st) * 0.004 ? 3 : 4; if (slope > 0.03 && a.pain > 0.25 && h < 0.5) m.bn -= 0.6; m.bj = 1 + (hash(m.bk + m.i * 5) - 0.5) * 0.6 * a.pain; } m.bd = mix(0.5, 1, kin) * m.bj; }
    const p = ((m.bk % 1) + 1) % 1, fi = 0.47, inn = p < fi; if (inn !== m.inn && V0.onBreath) V0.onBreath(m, inn); const x = inn ? p / fi : (p - fi) / (1 - fi); m.inn = inn; m.hard = hard; m.b = (inn ? -Math.cos(Math.PI * x) : Math.cos(Math.PI * Math.pow(x, 0.8))) * m.bd; m.mouth = m.go ? inn ? 0.10 + 0.34 * hard * Math.sin(Math.PI * x) + 0.14 * hard : 0.10 + (0.20 + 0.55 * hard) * hard * Math.sin(Math.PI * Math.pow(x, 0.7)) + 0.14 * hard : 0.03; }

  function create(st) {
    const F = root.LightJoints, S = root.LightStride, C = root.LightCourse; let L = 420, R = null, o = null, M = [], t = 0, fs = 0, shot = null, shotT = 0, lamps = [], camS = null, merge = 0, winT = 0, calm = false, cuts = [], steps = null;
    const V = { get me() { return fs; }, get shot() { return shot && shot.n; }, onStep: null, onCut: null, slow: 1, set onBreath(f) { V0.onBreath = f; },
      // 走る前。race = { o:pack, course, low }
      load(race) { R = race; o = race.o; L = R.course.L; t = 0; shot = null; camS = null; merge = 0; winT = 0; V.slow = 1; lamps = Array.from({ length: st.lamps }, () => ({ team: -1, k: 0 })); if (!race.keep) st.course(race.course, C, race.low); if (!st.man.length) st.runners(o.A.map((a) => a.id)); M = o.A.map((a, i) => { const r = S.create(GAIT[a.id], st.man[i].h); S.stand(r, 0); S.pose(r, {}); return { r, i, a, w: root.LightWeight && root.LightWeight.create(), go: false, pl: { L: { dx: 0, dz: 0 }, R: { dx: 0, dz: 0 } }, x0: 0, J: null, J0: null, rest: 0, yaw: 0, bk: hash(i), bn: 4, bj: 1, bd: 0.4, b: 0, ef: 0, run: 0, mouth: 0, hard: 0, bl: 1 + hash(i + 5) * 3, wf: 0, ws: 0, al: 0, see: 0, bend: 0, face: { smile: 0.15, sad: 0 }, back: 0 }; }); fs = 0; },
      get men() { return M; }, set calm(v) { calm = v; }, cut(n) { pick(n); }, setCut(f) { V.auto = f; },
      // set＝0 位置について 〜 1 用意、dt＝レースの時間
      step(dt, set) { t += dt; const crs = R.course; let lead = -99, tail = 1e9, mid = 0;
        for (const m of M) { const a = m.a, r = m.r; if (!m.go && (a.v > 0 || a.x > 0)) { S.go(r); m.go = true; m.x0 = r.px || 0; } if (!m.go) S.stand(r, set); else if (!m.rest) { const n = 1 + Math.floor(dt / 0.012); for (let i = 0; i < n; i++) { S.step(r, { v: a.v, a: a.a, slope: crs.slope(clamp(a.x + m.x0, 0, L)), bend: m.bend, tired: clamp(a.pain * 0.9 - a.will * 0.5, 0, 1) }, dt / n); if (r.hit && V.onStep) V.onStep(m, r.hit); if (r.hit && st.quality().refl) m.splash = r.hit; } }
          const s = a.x + (m.go ? m.x0 : 0), x = a.lat; if (a.x > lead) lead = a.x; if (a.x < tail) tail = a.x; mid += a.x / 12; m.s = s;
          const u = a.x / L, tired = clamp(a.pain * 0.9 - a.will * 0.5, 0, 1), hd = crs.head(s) + clamp((a.lv || 0) / Math.max(3, a.v), -0.16, 0.16); { // 曲がり：足もとを中心に、体全体が内がわへ傾く。角度＝atan(速さ²÷(半径×重力))。少し手前から、なめらかに変わる（本人 2026-12-24「カーブで走るとき、遠心力がおかしな」＝前の版は、外がわへ傾いていた）
            const c = crs.curv(s + a.v * 0.25), al = m.rest ? 0 : clamp(a.v * a.v * c / Math.max(0.35, 1 - c * x), -5.6, 5.6); m.al += (al - m.al) * Math.min(1, dt * 4.5); m.r.al = m.al; const see = m.rest ? 0 : clamp((crs.head(s + a.v * 0.8) - crs.head(s)) * 0.7, -0.5, 0.5); m.see += (see - m.see) * Math.min(1, dt * 4); }
          const gu = 1 + 0.28 * Math.sin(t * 1.7 + s * 0.05) + 0.16 * Math.sin(t * 4.1 + m.i), sh = Math.sqrt(1 - (a.slip || 0)), wk = Math.min(1, dt * 5); m.wf += ((a.v + crs.headwind(s) * gu) * sh - m.wf) * wk; m.ws += (crs.sidewind(s) * gu * (0.4 + 0.6 * sh) - m.ws) * wk; m.r.wf = m.wf; m.r.ws = m.ws; // 体にあたる風（前から・横から）。前の子の後ろでは弱い
          const air = Math.hypot(m.wf, m.ws); const inn = Math.atan(m.al / 9.8), bank = -clamp(inn - (m.rest ? 0 : air * m.ws * 0.0014), -0.5, 0.5); m.bend = clamp(inn / 0.35, -1, 1); // joints の bank は、＋で x の−がわ（右）へ倒れる
          if (!m.rest) m.yaw = hd; const slp = crs.slope(clamp(s, 0, L)); { m.ef += ((m.go && !a.fin ? clamp((a.v - 5.2) * 0.36 + 0.35 * ss((L - 330 - a.x) / -90) + Math.max(0, slp) * 3, 0, 1) : 0) - m.ef) * Math.min(1, dt * 2.2); } // どれだけ力を出しているか
          breath(m, dt, set, tired, slp); const b = m.b;
          const q = S.pose(r, { tired, slope: slp, bend: m.bend, dig: m.ef, br: b, wind: m.rest ? 0 : m.wf }), at = crs.at(s, x, 0, []); let J = null; q.hy = m.see; q.hd[0] -= Math.sin(-bank * 0.6); q.ch[0] -= Math.sin(-bank * 0.12); // 頭は体より立てて、進む先を見る
          if (m.w && m.go && !m.rest) root.LightWeight.body(m.w, r, q, dt); // 重さ：上半身の沈み
          if (a.fin && a.v < 0.9 && !m.rest) { m.rest = 0.001; m.J0 = null; }
          if (m.rest) { m.rest += dt; if (!m.r2) { m.r2 = S.create(GAIT[a.id], st.man[m.i].h); S.stand(m.r2, 0.0); m.y0 = m.yaw; } const k = ss(m.rest / 0.8), want = m.y0 + (V.turn ? V.turn(m) : 0); m.yaw += clamp(want - m.yaw, -2.4 * dt, 2.4 * dt); const kn = knees(m); S.stand(m.r2, 0.72 * kn); m.r2.f.L.z = 0.035 + 0.12 * kn; m.r2.f.R.z = -0.045 + 0.13 * kn; m.r2.f.L.b = 2; m.r2.f.R.b = 3; m.r2.px = 0; const q2 = rest(S.pose(m.r2, {}), m); const A = F.joints({ q, yaw: m.yaw, lo: q.lo, bank: 0 }, [0, 0, 0]), B = F.joints({ q: q2, yaw: m.yaw, lo: q2.lo, bank: 0 }, [0, 0, 0]); if (kn > 0.01) for (const e of ['L', 'R']) reach(B, e, B['kn' + e].map((v, i) => v + B.pf[i] * 0.03 + (i === 1 ? 0.075 : 0)), kn); J = k < 1 ? lerpJ(A, B, k) : B; } else { J = F.joints({ q, yaw: m.yaw, lo: q.lo, bank }, [0, 0, 0]); if (m.go) plant(m, J, at, dt); }
          // 顔と息：走るほど深く速く。苦しい時は口があき、先頭で最後の直線に入ると、少し笑う
          const hard = m.hard, mouth = clamp(m.mouth, 0, 1); m.bl -= dt; if (m.bl < -0.13) m.bl = 1.4 + hash(m.bk) * 3; const blink = m.bl < 0 ? Math.sin(clamp(-m.bl / 0.13, 0, 1) * Math.PI) : m.go && !a.fin ? 0.26 * m.ef * (0.6 + a.pain * 0.6) : 0; // 全力の時は、目を細める
          const sm = a.fin ? (o.A[0] && winTeam() === a.team ? 0.85 : 0.3) : u > 0.86 && a.rk <= 2 ? 0.35 : m.go ? 0 : 0.12, sd = a.fin ? 0 : clamp(a.pain * 0.55 + m.ef * 0.18, 0, 0.7); m.face.smile += (sm - m.face.smile) * Math.min(1, dt * 2.5); m.face.sad += (sd - m.face.sad) * Math.min(1, dt * 2);
          if (m.w) { const c = st.cam.position; root.LightWeight.soft(m.w, r, J, m.yaw, dt, clamp(1.6 - Math.hypot(at[0] - c.x, at[1] + 0.8 - c.y, at[2] - c.z) / 10, 0, 1)); } // 髪・布は全員、筋肉は近い子だけ
          const w = Math.min(0.46, m.wf * 0.044), wx = clamp(m.ws * 0.05 - m.al * 0.035, -0.3, 0.3), hx = Math.sin(m.yaw), hz = Math.cos(m.yaw), fl = Math.sin(t * 11 + m.i * 2) * 0.03 * Math.min(1, a.v / 5); m.at = at; const ow = { dt, yaw: m.yaw, weight: m.w, slope: m.rest ? 0 : r.slope, wind: [-hx * w + hz * (fl + wx), 0.02 + w * 0.08, -hz * w - hx * (fl + wx)], blink, mouth, smile: m.face.smile * (1 - mouth * 0.5), sad: m.face.sad, br: 0.3 + (q.br || 0) + b * (0.35 + hard * 0.6), s, v: a.v, tail: 0.45, glow: 0.75 + 0.25 * b * 0.4 + (a.rk === 1 && m.go ? 0.5 : 0) + a.will * 0.6 }; st.put(m.i, J, at, ow); m.p = at;
          if (m.splash) { const f = st.man[m.i].bone(m.splash + 'Foot'); if (a.v > 3.5) st.splash(f.x, at[1], f.z, null, a.v / 7); m.splash = null; } }
        V.lead = lead; V.mid = mid; V.tail = tail; fs = lead;
        const top = o.order[0]; for (let i = 0; i < lamps.length; i++) { const z = -39 + i * 13, l = lamps[i]; if (l.team < 0 && o.t > 0.3 && lead > z && z > -5) l.team = top.team; if (l.team >= 0) l.k = Math.min(1, l.k + dt * 2.4); if (winT) { l.team = winTeam(); } }
        if (o.n && !winT) { winT = t; } if (merge || V.merge) { merge = Math.min(1, merge + dt / 2.6); const T = M.filter((m) => m.a.team === winTeam()), c = [0, 0, 0]; T.forEach((m) => m.p.forEach((v, i) => { c[i] += v / 4; })); st.gather && st.gather(T.map((m) => m.i), [c[0], c[1] + 2.75, c[2]], ss(merge)); }
        camera(dt); return V; },
      draw(dt) { const d = clamp(0.04 + 0.62 * ss((fs / L - 0.3) / 0.75), 0, 1); const kd = R.course.kindAt(clamp(fs, 0, L - 1)); V.pet = mix(V.pet || 0, kd === 'hill' || fs > L - 20 ? 0.8 : kd === 'river' ? 0.4 : 0.08, Math.min(1, dt)); const hd = R.course.head(fs), hw = R.course.headwind(fs), sw = R.course.sidewind(fs); st.frame({ wind: [0.6 - Math.sin(hd) * hw + Math.cos(hd) * sw, 0.3 - Math.cos(hd) * hw - Math.sin(hd) * sw], me: fs, mid: V.mid, tail: V.tail, t, dawn: d, sky: SKY[0].map((c, i) => c.map((v, j) => mix(v, SKY[1][i][j], d))), lamps, sig: V.sig || 0, white: V.white || 0, petal: V.pet, first: o.n ? o.order[0].k : -1, dt }); } };
    // 走り終わって立つ形：前かがみで大きく息をして、少しずつ体を起こす。勝ったチームは、上を見る
    // ひざに手をつく：力を使いきった子ほど長く。勝ったチームは短い
    const knees = (m) => m.a.pain < 0.2 ? 0 : ss(m.rest / 0.9) * (1 - ss((m.rest - (m.a.team === winTeam() ? 1.5 : 3 + 5 * m.a.pain * (1.2 - m.a.s.st / 100))) / 1.3));
    function rest(q, m) { const win = m.a.team === winTeam(), deep = clamp(1.25 - m.rest * (win ? 0.5 : 0.2), 0, 1), kn = knees(m), b = m.b, D = Math.PI / 180, dir = (a) => [0, Math.cos(a * D), Math.sin(a * D)], sp = mix(4 + 17 * deep - b * 1.6 * (0.5 + deep), 58 - b * 4.5, kn); q.sp = dir(sp); q.ch = dir(sp * 1.1 - b * 3); q.hd = dir(mix(win ? mix(16, -9, ss((m.rest - 2) / 1.5)) : 6 + 10 * deep, 44 + b * 4, kn)); q.br = b * 0.9; for (const [s, k] of [['L', 1], ['R', -1]]) { const f = 0.10 + 0.16 * deep; q['a' + s] = [k * (0.17 + 0.05 * deep), -1, f]; q['f' + s] = [k * (0.02 - 0.1 * deep), -1, 0.26 + 0.3 * deep]; } return q; }
    const TAU = Math.PI * 2, winTeam = () => (o.order[0].fin ? o.order[0].team : -1), P = (n) => M[n].s == null ? 0 : M[n].s, best = () => M.filter((m) => m.i < 4).sort((a, b) => a.a.rk - b.a.rk)[0];
    // ---- カメラ。s＝だれの前後か、x＝横、y＝高さ。戻り値 { C:[s,x,y], T:[s,x,y], fh:横に見える角度 }
    const zoom = (h, d) => h * clamp(4.4 / Math.max(2, d), 0.42, 1.6); // 近いレーンの子は広く、遠いレーンの子は大きく：画面の中の大きさをそろえる
    const E = (s) => R.course.half(s) + 0.38, side = (s) => R.course.camSide(clamp(s, 0, L - 1)), br = (s) => { let n = 0; for (let q = -7; q <= 21; q += 2) n += ss(1 - Math.abs(q - 7) / 15) * (s + q >= 0 && s + q < L && R.course.kindAt(s + q) === 'bridge' ? 1 : 0); return Math.min(1, n / 7.5); }, O = (s) => R.course.half(s) + mix(2.5, 0.78, br(s)), // 橋では、らんかんの内がわへゆっくり寄る
      SH = {
      title: (k, a) => ({ C: [5.1, 0.9 + Math.sin(a * 0.12) * 0.5, 1.5], T: [0, 1.15 + Math.sin(a * 0.12) * 0.25, st.cam.aspect < 0.8 ? -0.35 : 0.7], fh: st.cam.aspect < 0.8 ? 40 : 52, low: 1 }),
      set: (k, a) => ({ C: [4.6 - a * 0.10, -3.3 + a * 0.62, 1.32], T: [-0.2, -2.2 + a * 0.62, 0.86], fh: 40 }),
      setSide: (k, a) => ({ C: [3.1, -4.75, 1.18], T: [-0.1, -2.6, 0.84], fh: 42 }),
      go: (k, a, f) => ({ C: [f + 5.0, -3.9, 1.28], T: [f - 0.3, -1.3, 0.78], fh: 44, low: 1 }),
      front: (k, a, f, m, g) => ({ C: [f + 4.9 - a * 0.1, clamp(m.a.lat * 0.5 + g * 1.3, -E(f + 5) * 0.62, E(f + 5) * 0.62), 1.28], T: [f - 1.4, m.a.lat * 0.75, 0.9], fh: 38 }),
      // ななめ前・ななめ後ろ：道のはしを、いっしょに進む。コーンとふちの灯が手前を通りすぎる
      quarter: (k, a, f, m, g) => ({ C: [f + 3.6, g * (R.course.half(f + 3.6) + 0.95), 1.12], T: [f - 0.1, m.a.lat * 0.85, 0.92], fh: st.cam.aspect < 0.8 ? 30 : 42 }),
      // 真横：道の向こうから長いレンズで。うしろの家が大きいまま流れるので、いちばん速く見える
      side: (k, a, f, m, g) => ({ C: [f + 0.7, g * O(f), 1.12], T: [f + 0.12, m.a.lat * 0.85, 0.9], fh: zoom(st.cam.aspect < 0.8 ? 27 : 44, O(f) - g * m.a.lat) }),
      chase: (k, a, f, m, g) => ({ C: [f - 3.3, g * (R.course.half(f - 3.3) + 0.7), 1.2], T: [f + 1.7, m.a.lat * 0.8, 0.9], fh: 42 }),
      wide: (k, a, f, m, g) => ({ C: [f - 11, g * 3.2, 6.8], T: [f + 6, 0, 0.8], fh: 48 }),
      water: (k, a, f, m, g) => ({ C: [f + 7 - a * 0.8, g * 13.5, 2.7], T: [f + 0.5, 0, 1.7], fh: 50 }),
      close: (k, a, f, m, g) => ({ C: [f + 2.2, g * O(f + 2.2), 1.2], T: [f + 0.02, m.a.lat, 1.0], fh: zoom(st.cam.aspect < 0.8 ? 21 : 32, O(f) - g * m.a.lat) }),
      last: (k, a, f, m, g) => ({ C: [f + 5.6, g * E(f) * 0.6 + m.a.lat * 0.3, 1.36], T: [f - 0.5, m.a.lat * 0.75, 0.94], fh: 27 }),
      goal: (k, a, f) => ({ C: [L + 6.4, -3.4, 1.36], T: [Math.min(f, L + 2.6), 0.1, 1.0], fh: 37, hard: 1 }),
      win: (k, a, f, m) => ({ C: [m.s + 4.6, m.a.lat * 0.5 - 1.5 - Math.min(a, 5) * 0.1, 1.42], T: [m.s, m.a.lat, 1.12], fh: 40 }),
      team: (k, a, f) => ({ C: [f + 6.8, -0.4, 1.7], T: [f - 1, 0, 1.72 + 0.3 * merge], fh: 56 })
    };
    const TRACK = { side: 1, close: 1, quarter: 1, chase: 1 }, HOLD = { go: 3, side: 6.4, quarter: 4.6, close: 5, chase: 4, front: 2.3, water: 2.6, wide: 2.3 }; // いっしょに走りながら横から見る絵を主に、正面と遠くは短く（測ると、流れる量が約8倍ちがう。本人「スピード感がわかりづらい」）
    const NEAR = { last: 0.78, wide: 0.85 };
    function pick(n, who, g) {
      const hi = false;
      if (TRACK[n]) g = side((who || best()).s || 0); shot = { n, hi, f: SH[n], who, g: g || (hash(cuts.length + R.course.seed) < 0.5 ? -1 : 1) }; cuts.push(n); shotT = 0; camS = null; if (V.onCut) V.onCut(n); }
    // だれを、どこから見るか：場所と順位で決める
    function auto() { const lead = V.lead, b = best(), d = shotT, n = shot && shot.n; if (o.t <= 0) { if (!shot) pick('set'); return; } if (o.t < 3.1) { if (n !== 'go') pick('go', null, -1); return; }
      if (o.n) { const top = M[o.order[0].k]; if (n === 'goal') { if (d > (V.goalHold || 1.9) && top.a.v < 4) pick('win', top); return; } if (n === 'win' && V.merge) pick('team', top); return; }
      if (lead > L - 10) { if (n !== 'goal') pick('goal'); return; } if (lead > L - 120) { if (n !== 'close' || !shot.end) { if (lead > L - 60 || (n !== 'side' && n !== 'quarter') || d > HOLD[n]) { pick(lead > L - 60 ? 'close' : 'side', M[o.order[0].k]); shot.end = lead > L - 60; } } return; } // 最後の直線は、先頭の子を真横から長く
      const s = lead, kd = R.course.kindAt(clamp(s, 0, L - 1)), u = s % C.PART; if (n && n !== 'go' && d < HOLD[n]) return; const run = cuts.filter((q) => TRACK[q]).length, other = M[o.order[Math.min(11, 2 + (run * 5) % 9)].k], who = run % 3 === 2 ? other : b, last = cuts[cuts.length - 1];
      if (kd === 'bridge' && u > 12 && u < 60 && last !== 'water' && !cuts.includes('water')) return void pick('water', null, side(s)); if (kd === 'hill' && u < 50 && !cuts.includes('wide')) return void pick('wide', b);
      if (TRACK[last] && run % 4 === 3 && last !== 'front' && cuts.filter((q) => q === 'front').length * 4 < run) return void pick('front', b); pick(['side', 'quarter', 'close', 'chase'][run % 4], who); }
    function camera(dt) { (V.auto || auto)(); if (!shot) return; shotT += dt; const m = shot.n === 'front' || shot.n === 'last' ? M[o.order[0].k] : shot.who || best(), f0 = shot.n === 'go' ? V.mid : shot.n === 'last' || shot.n === 'goal' || shot.n === 'front' ? V.lead : shot.n === 'team' ? L + 9 : shot.n === 'side' || shot.n === 'close' || shot.n === 'chase' || shot.n === 'win' ? m.s : mix(V.lead, V.mid, 0.45);
      if (!camS) camS = { f: f0, lat: m.a.lat, x: null }; const v = dt ? (V.mid - (camS.m == null ? V.mid : camS.m)) : 0; camS.m = V.mid; camS.f += v; camS.f += (f0 - camS.f) * Math.min(1, dt * 1.6); camS.lat += (m.a.lat - camS.lat) * Math.min(1, dt * 1.4);
      const c = shot.f(0, shotT, camS.f, { s: camS.f, a: { lat: camS.lat } }, shot.g), crs = R.course; if (st.cam.aspect < 0.8 && NEAR[shot.n]) c.C[0] = camS.f + (c.C[0] - camS.f) * NEAR[shot.n]; // たての画面では、近くから
      if (camS.x == null) camS.x = c.C[1]; else camS.x += (c.C[1] - camS.x) * Math.min(1, dt * 1.8); c.C[1] = camS.x; // 道のはばが変わっても、横へはゆっくり
      const A = crs.at(c.C[0], c.C[1], c.C[2], []), B = crs.at(c.T[0], c.T[1], c.T[2] + (st.cam.aspect < 0.8 && !c.low ? 0.22 : 0), []), cam = st.cam; if (camS.C && !c.hard) { const k = Math.min(1, dt * 9); for (let i = 0; i < 3; i++) { A[i] = mix(camS.C[i] + (A[i] - camS.pA[i]) , A[i], k); } } camS.pA = crs.at(c.C[0], c.C[1], c.C[2], []); camS.C = A.slice();
      cam.position.set(A[0], A[1], A[2]); cam.up.set(0, 1, 0); cam.lookAt(B[0], B[1], B[2]); const D = Math.PI / 180; if (TRACK[shot.n]) c.fh *= 1 + 0.16 * ss((V.lead - L + 125) / 22); const vf = 2 * Math.atan(Math.tan(c.fh * D / 2) / Math.max(0.42, cam.aspect)) / D; cam.fov = cam.aspect > 1 ? clamp(vf * 1.18, 20, 46) : Math.min(vf, 62); }
    return V;
  }
  root.LightView = { create, GAIT };
})(window);
