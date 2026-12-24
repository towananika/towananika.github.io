// 走りの形（q）から、体の全部の関節の場所を出す。画面なし・node でも動く。骨の長さ L は、身長1.6m くらいの大人の比
// 使う所：view.js（12人のレース）、fig2.js（cast/・chara/ のページ）
(function (root) {
  'use strict';
  const add = (a, b, k) => a.map((v, i) => v + b[i] * (k == null ? 1 : k)), sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = (a) => { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), mix = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const L = { shin: 0.395, thigh: 0.39, ank: 0.07, lo: 0.15, up: 0.225, neck: 0.062, head: 0.103, hip: 0.078, sh: 0.15, ua: 0.25, fa: 0.225 };
  // すねに対する足の向き。足首は、つま先が上がる側20°・のびる側36°まで（走る人の実測は、上がる側およそ25°・のびる側およそ25°）
  function foot(sd, fwd, p) { const want = norm(lerp(fwd, norm(add(sd, fwd, 0.42)), p)), c0 = dot(want, sd), c = clamp(c0, -0.342, 0.588), n = norm(cross(sd, [1, 0, 0])), t = sub(want, sd.map((x) => x * c0)), side = dot(t, n) > 0.02 ? norm(t) : n; return norm(add(side.map((x) => x * Math.sqrt(1 - c * c)), sd, c)); }
  function joints(fr, pos) {
    const q = fr.q, up = norm(q.sp), side = (u, a, dr) => { const x = [Math.cos(a), dr || 0, -Math.sin(a)], d = dot(u, x); return norm(sub(x, [u[0] * d, u[1] * d, u[2] * d])); }, pl = norm([Math.cos(q.pt || 0), q.pdrop || 0, -Math.sin(q.pt || 0)]), left = side(up, q.pt || 0, (q.pdrop || 0) * 0.6), J = {};
    J.pel = [0, 0, 0]; J.wai = add(J.pel, up, L.lo); const cu = norm(q.ch), cl = side(cu, q.tw || 0, -(q.pdrop || 0) * 0.5), cf = cross(cl, cu), hu = norm(q.hd); J.che = add(J.wai, cu, L.up);
    J.nec = add(add(J.che, norm(lerp(cu, hu, 0.4)), L.neck), cf, 0.008); J.hea = add(add(J.nec, hu, L.head * 0.92), [0, 0, 1], 0.012);
    for (const [s, k] of [['L', 1], ['R', -1]]) {
      const g = q['g' + s] || 0, a = norm(q['a' + s]), lift = Math.max(0, a[1] + 0.25); J['sh' + s] = add(add(add(J.che, cl, (L.sh - lift * 0.022) * k), cu, -0.034 + lift * 0.05 + (q.br || 0) * 0.02), cf, g); J['el' + s] = add(J['sh' + s], a, L.ua); const f = norm(q['f' + s]); J['wr' + s] = add(J['el' + s], f, L.fa); J['fd' + s] = f; J['ha' + s] = add(J['wr' + s], f, 0.075);
      J['hi' + s] = add(add(J.pel, pl, L.hip * k), up, -0.03); const th = norm(q['t' + s]), sd = norm(q['s' + s]); J['kn' + s] = add(J['hi' + s], th, L.thigh); J['an' + s] = add(J['kn' + s], sd, L.shin);
      const p = q['p' + s], y = q['y' + s] || 0, fwd = [Math.sin(y), 0, Math.cos(y)], fl = norm(sub(fwd, [sd[0] * dot(fwd, sd) * 0.3, sd[1] * dot(fwd, sd) * 0.3, sd[2] * dot(fwd, sd) * 0.3])), dir = q['d' + s] ? norm(q['d' + s]) : foot(sd, fwd, clamp(p, 0, 1)), sole = norm(cross([1, 0, 0], dir)); if (!q['d' + s] && sole[1] > 0 && Math.abs(sole[1]) > 0.02 && p < 0.2) sole.forEach((v, i) => sole[i] = -v); const so = dot(sole, sd) < 0 ? sole.map((v) => -v) : sole;
      J['fw' + s] = dir; J['so' + s] = so; J['tw' + s] = q['e' + s] ? norm(q['e' + s]) : norm(add(dir, so, -0.62 * clamp(p, 0, 1) * (sd[2] < -0.1 && sd[1] < -0.5 ? 1 : 0.25))); // つま先は、けるときに反る
      J['he' + s] = add(add(J['an' + s], dir, -0.052), so, L.ank); J['ba' + s] = add(add(J['an' + s], dir, 0.098), so, L.ank); J['to' + s] = add(J['ba' + s], J['tw' + s], 0.062); J['b0' + s] = J['he' + s]; J['b1' + s] = add(J['ba' + s], so, 0.004); J['b2' + s] = J['to' + s];
    }
    let lo = 9; for (const n of ['b0L', 'b1L', 'b2L', 'b0R', 'b1R', 'b2R']) lo = Math.min(lo, J[n][1]); if (fr.lo != null) lo = fr.lo;
    const sz = q.w >= 0 ? mix(J.anL[2], J.anR[2], q.w) : 0, cy = Math.cos(fr.yaw), sy = Math.sin(fr.yaw), cb = Math.cos(fr.bank || 0), sb = Math.sin(fr.bank || 0);
    const W = (v) => { const y = v[1] - lo, x = v[0] * cb - y * sb, y2 = v[0] * sb + y * cb, z = v[2] - sz; return [x * cy + z * sy + pos[0], y2, -x * sy + z * cy + pos[2]]; }, W0 = W([0, 0, 0]), D = (v) => sub(W(v), W0), O = {};
    const VEC = /^(so|fw|tw|fd)[LR]$/; for (const n in J) O[n] = VEC.test(n) ? D(J[n]) : W(J[n]);
    O.low = lo; O.up = D(up); O.left = D(left); O.cu = D(cu); O.cl = D(cl); O.cf = D(cf); O.pf = D(cross(left, up)); O.hu = D(hu); const hy = q.hy || 0, hz = [Math.sin(hy), 0, Math.cos(hy)], hd = dot(hu, hz); O.hf = D(norm(sub(hz, hu.map((v) => v * hd)))); O.bodyL = D([1, 0, 0]); O.ground = [pos[0], 0, pos[2]];
    return O;
  }
  root.LightJoints = { L, joints };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightJoints;
})(typeof window !== 'undefined' ? window : globalThis);
