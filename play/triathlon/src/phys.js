// 世界の形。画面なし・node でも動く（test/phys.mjs）。地面＝高さの表、動かない物＝箱と円柱、動く物＝箱・コーン・玉の表。動かすのは space.js
// 重さ g と空気・水の重さ drag を世界ごとに変える：現実 9.8、トライア 5.2（ふわっと跳ぶ）、アスロンは浮く
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), CELL = 8;

// ---- 地面：fn(x, z) を、はばstep mの表にする
export function field(x0, z0, x1, z1, step, fn) {
  const nx = Math.round((x1 - x0) / step) + 1, nz = Math.round((z1 - z0) / step) + 1, h = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) h[j * nx + i] = fn(x0 + i * step, z0 + j * step);
  // 絵と同じ三角形の面で高さを出す（足が地面にうまらない）
  const at = (x, z) => { const u = clamp((x - x0) / step, 0, nx - 1.001), v = clamp((z - z0) / step, 0, nz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * nx + i, A = h[k], B = h[k + 1], C = h[k + nx], D = h[k + nx + 1]; return a + b < 1 ? A + (B - A) * a + (C - A) * b : D + (C - D) * (1 - a) + (B - D) * (1 - b); };
  const F = { x0, z0, step, nx, nz, h, at }; at.field = F; return F;
}

export function create(o) {
  const P = { g: o.g, drag: o.drag || 0, at: o.at, solids: [], props: [], grid: new Map() };
  const each = (x, z, r, f) => { const seen = P.seen = (P.seen || 0) + 1; for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) for (const s of P.grid.get(i + ',' + j) || []) if (s.seen !== seen) { s.seen = seen; f(s); } };
  // s = { x, z, hx, hz, yaw, y0, y1, slope } か { x, z, r, y0, y1 }。slope＝前（+z）のはしが何m高いか
  P.solid = (s) => { s.c = Math.cos(s.yaw || 0); s.s = Math.sin(s.yaw || 0); const R = s.r || Math.hypot(s.hx, s.hz); for (let i = Math.floor((s.x - R) / CELL); i <= Math.floor((s.x + R) / CELL); i++) for (let j = Math.floor((s.z - R) / CELL); j <= Math.floor((s.z + R) / CELL); j++) { const k = i + ',' + j; if (!P.grid.has(k)) P.grid.set(k, []); P.grid.get(k).push(s); } P.solids.push(s); return s; };
  const local = (s, x, z) => { const dx = x - s.x, dz = z - s.z; return [dx * s.c - dz * s.s, dx * s.s + dz * s.c]; }, world = (s, a, b) => [s.x + a * s.c + b * s.s, s.z - a * s.s + b * s.c];
  const top = (s, b) => s.y1 + (s.slope ? s.slope * clamp((b + s.hz) / (2 * s.hz), 0, 1) : 0);
  // 足もとの高さ：地面と、足より step 以上高くない物の上
  P.floor = (x, z, y, step) => { let h = P.at(x, z), on = null; each(x, z, 0.1, (s) => { let t; if (s.r) { if (Math.hypot(x - s.x, z - s.z) > s.r) return; t = s.y1; } else { const [a, b] = local(s, x, z); if (Math.abs(a) > s.hx || Math.abs(b) > s.hz) return; t = top(s, b); } if (t > h && t <= y + (step == null ? 0.42 : step)) { h = t; on = s; } }); P.on = on; return h; };
  // 横のかべから出す。返り＝当たった向き
  P.push = (p, r, tall, step) => { let hit = null; const y0 = p.y + (step == null ? 0.42 : step), y1 = p.y + tall; for (let n = 0; n < 2; n++) each(p.x, p.z, r + 0.1, (s) => {
    if (s.r) { if (s.y1 <= y0 || s.y0 >= y1) return; const dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz) || 1e-4, k = s.r + r - d; if (k > 0) { p.x += dx / d * k; p.z += dz / d * k; hit = [dx / d, dz / d]; } return; }
    const [a, b] = local(s, p.x, p.z); if (top(s, b) <= y0 || s.y0 >= y1) return; const ca = clamp(a, -s.hx, s.hx), cb = clamp(b, -s.hz, s.hz); let na = a - ca, nb = b - cb, d = Math.hypot(na, nb); if (d >= r) return; if (d < 1e-5) { const ea = s.hx - Math.abs(a), eb = s.hz - Math.abs(b); if (ea < eb) { na = Math.sign(a) || 1; nb = 0; d = -ea; } else { na = 0; nb = Math.sign(b) || 1; d = -eb; } } else { na /= d; nb /= d; } const [x, z] = world(s, a + na * (r - d), b + nb * (r - d)); p.x = x; p.z = z; hit = [na * s.c + nb * s.s, -na * s.s + nb * s.c]; }); return hit; };
  // カメラ：from から to へ、物と地面にかくれない所まで（0〜1）
  P.clear = (A, B) => { const n = 18; for (let i = 2; i <= n; i++) { const k = i / n, x = A[0] + (B[0] - A[0]) * k, y = A[1] + (B[1] - A[1]) * k, z = A[2] + (B[2] - A[2]) * k; let bad = y < P.at(x, z) + 0.2; if (!bad) each(x, z, 0.25, (s) => { if (s.thin || bad) return; if (y < s.y0 || y > s.y1 + Math.max(0, s.slope || 0)) return; if (s.r) { if (Math.hypot(x - s.x, z - s.z) < s.r + 0.2) bad = true; } else { const [a, b] = local(s, x, z); if (Math.abs(a) < s.hx + 0.2 && Math.abs(b) < s.hz + 0.2) bad = true; } }); if (bad) return Math.max(0.12, (i - 1.4) / n); } return 1; };

  // ---- 動く物の表。中身を動かすのは space.js（Rapier）。ここでは、置き場所・大きさ・重さだけを決める
  // o2 = { mass 重さ kg, fric すべりにくさ, bounce はね返り 0〜1, drag 空気・水の重さ, g その物だけの重力, cone, col 線の色 }
  // 重さを書かなければ、大きさから決める（箱は 1m³ で 24kg＝中が空の箱、玉は 1m² で 1.2kg＝うすい皮、コーンは 3.2kg）
  P.box = (x, y, z, hx, hy, hz, yaw, o2) => { const a = (yaw || 0) / 2, b = Object.assign({ hx, hy, hz, c: [x, y + hy, z], rot: [0, Math.sin(a), 0, Math.cos(a)], fric: 0.5, bounce: 0.1, R: Math.hypot(hx, hy, hz) }, o2); if (b.mass == null) b.mass = b.cone ? 3.2 * hx * hx * hy / 0.0144 : hx * hy * hz * 8 * 24; b.home = { c: b.c.slice(), rot: b.rot.slice() }; P.props.push(b); return b; };
  P.ball = (x, y, z, r, o2) => { const b = Object.assign({ r, c: [x, y + r, z], rot: [0, 0, 0, 1], fric: 0.7, bounce: 0.6, R: r }, o2); if (b.mass == null) b.mass = 4 * Math.PI * r * r * 1.2; b.home = { c: b.c.slice(), rot: b.rot.slice() }; P.props.push(b); return b; };
  // 自分で動く物（電車など）：f(t) → { x, y, z, hx, hy, hz, yaw }。y は底の高さ
  P.movers = []; P.mover = (f) => { P.movers.push(f); return f; };
  // 物の向き：横・上・前の3本の軸と、まん中
  P.basis = (b) => { const [x, y, z, w] = b.rot; return [[1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)], [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)], b.c]; };
  return P;
}

// ---- 道：点を通るなめらかな線
export function path(pts, close) {
  const n = pts.length, D = pts[0].length, S = [], cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), get = (i) => close ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]; let L = 0;
  for (let i = 0; i < (close ? n : n - 1); i++) for (let k = 0; k < 16; k++) { const p = []; for (let d = 0; d < D; d++) p.push(cr(get(i - 1)[d], get(i)[d], get(i + 1)[d], get(i + 2)[d], k / 16)); S.push(p); } S.push(get(close ? 0 : n - 1).slice());
  S.forEach((p, i) => { if (i) L += Math.hypot(p[0] - S[i - 1][0], p[1] - S[i - 1][1]); p.s = L; });
  const at = (s) => { s = clamp(s, 0, L); let a = 0, b = S.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (S[m].s <= s) a = m; else b = m; } const k = (s - S[a].s) / ((S[b].s - S[a].s) || 1), p = S[a].map((v, i) => v + (S[b][i] - v) * k); p.yaw = Math.atan2(S[b][0] - S[a][0], S[b][1] - S[a][1]); return p; };
  // いちばん近い所：{ d 道からの距離, s, p }
  const near = (x, z) => { let bd = 1e9, bs = 0, bp = null; for (let i = 1; i < S.length; i++) { const A = S[i - 1], B = S[i], dx = B[0] - A[0], dz = B[1] - A[1], l = dx * dx + dz * dz || 1, k = clamp(((x - A[0]) * dx + (z - A[1]) * dz) / l, 0, 1), d = (x - A[0] - dx * k) ** 2 + (z - A[1] - dz * k) ** 2; if (d < bd) { bd = d; bs = A.s + (B.s - A.s) * k; bp = A.map((v, j) => v + (B[j] - v) * k); } } return { d: Math.sqrt(bd), s: bs, p: bp }; };
  return { S, L, at, near };
}
