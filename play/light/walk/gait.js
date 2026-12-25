// 歩く形。走りの stride.js と同じ骨・同じ q の形で返す。画面なし・node でも動く
// 角度の曲線は、ふつうの速さで歩く大人の平均（歩行分析の教科書の形：もも −10〜30度、ひざ 5〜60度、足が着いている間は1周の約62%）
// 着いている足は地面の同じ場所にとめて、ももとひざは足の場所から計算する（すべらない）
// r = create(くせ, 体の大きさ) → 毎フレーム step(r, 速さm/秒, dt, 坂) → pose(r, 息)
(function (root) {
  'use strict';
  const D = Math.PI / 180, TAU = Math.PI * 2, TH = 0.39, SH = 0.395, HIP = 0.078, ANK = 0.07, BALL = 0.098, HEEL = 0.052, REACH = (TH + SH) * 0.999, SD = 0.62;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, cyc = (p) => ((p % 1) + 1) % 1;
  // とちゅうの点を全部通る、なめらかな曲線
  function curve(P, t) { let i = 0; while (i < P.length - 2 && P[i + 1][0] <= t) i++; const b = P[i], c = P[i + 1], a = P[i - 1] || [2 * b[0] - c[0], b[1]], d = P[i + 2] || [2 * c[0] - b[0], c[1]], h = c[0] - b[0], u = clamp((t - b[0]) / h, 0, 1), m0 = (c[1] - a[1]) / (c[0] - a[0]) * h, m1 = (d[1] - b[1]) / (d[0] - b[0]) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m1; }
  const STYLE = { arm: 1, elbow: 0, out: 0, sp: 0, hd: 0, twist: 1, len: 1, bounce: 1 };
  const stepLen = (v) => 0.36 + 0.24 * v; // 1歩の長さ（m）。1.1m/秒で約0.62m、1分に約106歩
  const create = (style, size) => ({ ph: 0.1, k: 0, v: 0, SL: 0.6, size: size || 1, st: Object.assign({}, STYLE, style), slope: 0, hit: '', load: 1, acc: 0, on: false, set: 0, tired: 0, f: { L: {}, R: {} } });
  function step(r, v, dt, slope) { v = Math.max(0, v) / r.size; r.v = v; r.k += ((v > 0.12 ? 1 : 0) - r.k) * (1 - Math.exp(-dt / 0.22)); r.slope += ((slope || 0) - r.slope) * (1 - Math.exp(-dt / 0.3)); r.SL = stepLen(v) * r.st.len * (1 - 0.5 * Math.abs(r.slope)); const p0 = r.ph; r.ph += v * dt / (2 * r.SL); r.hit = ''; for (const [s, o] of [['right', 0], ['left', 0.5]]) if (cyc(r.ph + o) < cyc(p0 + o)) r.hit = s; }
  // 足の裏の向き b（かかとが上がるほど＋）と、着いている間の場所。p＝1周の中の時（0＝かかとが着く）
  const pitch = (p) => p < 0.09 ? -17 * (1 - ss(p / 0.09)) : p < 0.36 ? 0 : 52 * Math.pow(ss((p - 0.36) / 0.36) , 1.15);
  // 足首の場所：着く時はかかとで、けり出す時は足のうらの玉で回る。z0＝足が平らな時の、足首の場所
  function ankle(z0, b) { const a = b * D; if (a < 0) { const h = z0 - HEEL; return [h + HEEL * Math.cos(a) + ANK * Math.sin(a), ANK * Math.cos(a) - HEEL * Math.sin(a)]; } const q = z0 + BALL; return [q - BALL * Math.cos(a) + ANK * Math.sin(a), BALL * Math.sin(a) + ANK * Math.cos(a)]; }
  function ik(z, y, hz, hy) { let dz = z - hz, dy = hy - y, d = Math.hypot(dz, dy); d = clamp(d, 0.3, REACH); const f = Math.atan2(dz, dy); return { th: (f + Math.acos(clamp((TH * TH + d * d - SH * SH) / (2 * TH * d), -1, 1))) / D, kn: 180 - Math.acos(clamp((TH * TH + SH * SH - d * d) / (2 * TH * SH), -1, 1)) / D }; }
  function pose(r, br) {
    const st = r.st, k = r.k, ph = cyc(r.ph), S2 = 2 * r.SL, sl = r.slope, w = Math.cos(TAU * ph), b = br || 0;
    const Y = mix(0.862, 0.853 + 0.021 * st.bounce * Math.cos(TAU * 2 * (ph - 0.31)) - Math.max(0, sl) * 0.05, k), pt = 0.085 * st.twist * k * Math.cos(TAU * (ph - 0.98)), tw = -pt * 0.9, sp = st.sp + 2.2 * k + sl * 40, ch = sp * 0.6 - 1.2 * b, lat = -0.017 * k * Math.sin(TAU * (ph + 0.0));
    const drop = 0.05 * k * Math.sin(TAU * (ph - 0.04)), q = { w: -1, hy: 0, ph, amp: 1, roll: 0, pt, tw, pdrop: -drop, px: 0 }, dir = (x, a) => [x, -Math.cos(a), Math.sin(a)];
    const hipY = Y - 0.03, zs = 0.5 * SD * S2 * 0.98; r.load = 1;
    for (const [s, e, o] of [['R', -1, 0], ['L', 1, 0.5]]) { const p = cyc(ph + o), hz = -Math.sin(pt) * HIP * e - 0.03 * Math.sin(sp * D), F = r.f[s]; let th, kn, bd;
      const at = (P) => { const g = pitch(P), a = ankle(zs - P * S2 - 0.035, g), G = sl * a[0]; return Object.assign(ik(a[0], a[1] + G, hz, hipY), { b: g }); }; F.g = p < SD;
      if (p < SD) { const a = at(p); th = a.th; kn = a.kn; bd = a.b; F.s = p / SD; }
      else { const u = (p - SD) / (1 - SD), A = at(SD), A0 = at(SD - 0.03), Z = at(0), z1 = ankle(zs - 0.035, -17), dk = (A.kn - A0.kn) / 0.03 * (1 - SD), dt = (A.th - A0.th) / 0.03 * (1 - SD), top = Math.max(60, A.kn + 14) + Math.max(0, sl) * 90;
        kn = curve([[-0.12, A.kn - dk * 0.12], [0, A.kn], [0.32, top], [0.55, top * 0.78], [0.80, mix(top, Z.kn, 0.72)], [1, Z.kn], [1.1, Z.kn + 2]], u); th = curve([[-0.12, A.th - dt * 0.12], [0, A.th], [0.32, mix(A.th, Z.th + 6, 0.62)], [0.62, Z.th + 6 + Math.max(0, sl) * 60], [0.85, Z.th + 3], [1, Z.th], [1.1, Z.th - 2]], u); bd = mix(mix(A.b, 4, ss(u / 0.5)), -17, ss((u - 0.45) / 0.5)); F.s = 1; F.u = u; }
      // 止まっている時：まっすぐ立つ
      const S = ik(-0.02 + e * 0.012, ANK, hz, hipY); th = mix(S.th, th, k); kn = mix(S.kn, kn, k); bd = mix(0, bd, k); const a = (bd * D) - Math.atan(sl) * (p < SD ? 1 : 0.5);
      q['t' + s] = dir(e * mix(0.03, -0.045, k) - lat * 0.4, th * D); q['s' + s] = dir(e * -0.012 * k - lat * 0.4, (th - kn) * D); q['d' + s] = [Math.sin(e * 0.09) * Math.cos(a), -Math.sin(a), Math.cos(a)]; { const t = p < SD ? 1 - ss((bd - 2) / -6) : 1 - ss((p - SD) / 0.12), u = q['d' + s]; q['e' + s] = [mix(u[0], e * 0.09, t), mix(u[1], sl, t), mix(u[2], 1, t)]; } q['p' + s] = 0; q['y' + s] = e * 0.09;
      // 腕：反対の足といっしょに、小さくふる。ひじは、前へ出る時に少し曲がる
      const m = Math.cos(TAU * (p - 0.52)), ar = (m > 0 ? 17 : 21) * m * st.arm * k - 3, el = 14 + st.elbow + (m > 0 ? 17 : 5) * m * k * st.arm + 3; q['a' + s] = [e * (0.15 + st.out), -Math.cos(ar * D), Math.sin(ar * D)]; q['f' + s] = [e * -0.02, -Math.cos((ar + el) * D), Math.sin((ar + el) * D)]; q['g' + s] = 0.01 * m * k; }
    q.br = b * 0.35; q.lo = -Y; q.sp = [lat, Math.cos(sp * D), Math.sin(sp * D)]; q.ch = [-lat * 0.9, Math.cos(ch * D), Math.sin(ch * D)]; const hd = st.hd + 1.2 * k * Math.cos(TAU * 2 * (ph - 0.1)); q.hd = [lat * 0.3, Math.cos(hd * D), Math.sin(hd * D)]; return q; }
  root.LightGait = { create, step, pose, stepLen, SD };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightGait;
})(typeof window !== 'undefined' ? window : globalThis);
