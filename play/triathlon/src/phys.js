// 世界の物理。画面なし・node でも動く（phys.test.cjs）。地面＝高さの表、動かない物＝箱と円柱、動く物＝角の点をつないだ箱と、まるい玉
// 重さ g と空気・水の重さ drag を世界ごとに変える：現実 9.8、トライア 5.2（ふわっと跳ぶ）、アスロンは浮く
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), CELL = 8;

// ---- 地面：fn(x, z) を、はばstep mの表にする
export function field(x0, z0, x1, z1, step, fn) {
  const nx = Math.round((x1 - x0) / step) + 1, nz = Math.round((z1 - z0) / step) + 1, h = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) h[j * nx + i] = fn(x0 + i * step, z0 + j * step);
  // 絵と同じ三角形の面で高さを出す（足が地面にうまらない）
  const at = (x, z) => { const u = clamp((x - x0) / step, 0, nx - 1.001), v = clamp((z - z0) / step, 0, nz - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * nx + i, A = h[k], B = h[k + 1], C = h[k + nx], D = h[k + nx + 1]; return a + b < 1 ? A + (B - A) * a + (C - A) * b : D + (C - D) * (1 - a) + (B - D) * (1 - b); };
  return { x0, z0, step, nx, nz, h, at };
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

  // ---- 動く物
  // 箱：角の8つの点を、長さの変わらない棒でつなぐ。cone は下の4点と先の1点
  P.box = (x, y, z, hx, hy, hz, yaw, o2) => { const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0), q = []; const cone = o2 && o2.cone; for (let i = 0; i < (cone ? 5 : 8); i++) { const a = i === 4 && cone ? [0, 1, 0] : [i & 1 ? 1 : -1, cone ? -1 : i & 4 ? 1 : -1, i & 2 ? 1 : -1], X = a[0] * hx, Z = a[2] * hz; q.push([x + X * c + Z * s, y + hy + a[1] * hy, z - X * s + Z * c]); }
    const link = []; for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) link.push([i, j, Math.hypot(...q[i].map((v, k) => v - q[j][k]))]); const b = Object.assign({ q, o: q.map((v) => v.slice()), link, R: Math.min(Math.hypot(hx, hy, hz) * 0.8, Math.max(hx, hy, hz) * 1.05), hx, hy, hz, m: 1, awake: false, still: 0, c: [x, y + hy, z] }, o2); P.props.push(b); return b; };
  P.ball = (x, y, z, r, o2) => { const b = Object.assign({ q: [[x, y + r, z]], o: [[x, y + r, z]], link: [], r, R: r, m: 0.4, awake: false, still: 0, c: [x, y + r, z], rot: [0, 0, 0, 1] }, o2); P.props.push(b); return b; };
  const wake = (b) => { if (b.awake) return; b.awake = true; b.still = 0; for (const c of P.props) if (!c.awake && Math.hypot(c.c[0] - b.c[0], c.c[1] - b.c[1], c.c[2] - b.c[2]) < b.R + c.R + 0.25) wake(c); }; P.wake = wake;
  // who = { x, y, z, vx, vy, vz, r, tall }：遊ぶ人。ぶつかった物をおす
  P.step = (dt, who) => { const n = Math.max(1, Math.ceil(dt / 0.012)), e = dt / n; let hit = 0;
    for (let it = 0; it < n; it++) for (const b of P.props) {
      if (Math.abs(b.c[0] - who.x) + Math.abs(b.c[2] - who.z) > 60) continue;
      { const dy = clamp(b.c[1], who.y + who.r, who.y + who.tall - who.r), dx = b.c[0] - who.x, dz = b.c[2] - who.z, ey = b.c[1] - dy, d = Math.hypot(dx, ey, dz) || 1e-4, k = b.R + who.r - d; if (k > 0) { wake(b); const V = Math.hypot(who.vx, who.vy, who.vz), nx = dx / d, ny = ey / d, nz = dz / d, rel = Math.max(0, who.vx * nx + who.vy * ny + who.vz * nz), J = Math.min(k, 0.08); for (const p of b.q) { p[0] += nx * J; p[1] += Math.max(0, ny) * J; p[2] += nz * J; } b.q.forEach((p, i) => { const o3 = b.o[i], hi = b.link.length ? (p[1] > b.c[1] ? 0.7 : 1.15) : 1, w = rel * (b.kick || 0.75) * e * hi; if (!b.push || b.push < P.t) { o3[0] -= nx * w; o3[2] -= nz * w; o3[1] -= rel * 0.28 * e * hi; } }); if (rel > 0.8 && (!b.push || b.push < P.t)) { b.push = P.t + 0.25; hit = Math.max(hit, V); } } }
      if (!b.awake) continue; const g = b.g == null ? P.g : b.g, dr = Math.exp(-(P.drag + (b.drag || 0.05)) * e); let mv = 0;
      b.q.forEach((p, i) => { const o3 = b.o[i], vx = (p[0] - o3[0]) * dr, vy = (p[1] - o3[1]) * dr - g * e * e, vz = (p[2] - o3[2]) * dr; mv += Math.abs(vx) + Math.abs(vy + g * e * e) + Math.abs(vz); o3[0] = p[0]; o3[1] = p[1]; o3[2] = p[2]; p[0] += clamp(vx, -0.3, 0.3); p[1] += clamp(vy, -0.3, 0.3); p[2] += clamp(vz, -0.3, 0.3); });
      for (let k = 0; k < (b.link.length ? 5 : 1); k++) { for (const [i, j, l] of b.link) { const A = b.q[i], B = b.q[j], dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], d = Math.hypot(dx, dy, dz) || 1e-4, f = (d - l) / d * 0.5; A[0] += dx * f; A[1] += dy * f; A[2] += dz * f; B[0] -= dx * f; B[1] -= dy * f; B[2] -= dz * f; }
        b.q.forEach((p, i) => { const r = b.r || 0, h = P.floor(p[0], p[2], p[1] - r, 0.3), o3 = b.o[i]; if (p[1] - r < h) { const vy = p[1] - o3[1]; p[1] = h + r; o3[1] = p[1] + (vy < -0.004 ? vy * (b.bounce == null ? 0.25 : b.bounce) : 0); const f = b.r ? 0.995 : 0.72; o3[0] = p[0] - (p[0] - o3[0]) * f; o3[2] = p[2] - (p[2] - o3[2]) * f; } }); }
      const c = b.c, px = c[0], pz = c[2]; c[0] = c[1] = c[2] = 0; for (const p of b.q) for (let k = 0; k < 3; k++) c[k] += p[k] / b.q.length;
      { const p = { x: c[0], y: c[1] - b.R * 0.6, z: c[2] }; P.push(p, b.R * 0.7, b.R, 0.05); const dx = p.x - c[0], dz = p.z - c[2]; if (dx || dz) { for (const q of b.q) { q[0] += dx; q[2] += dz; } c[0] += dx; c[2] += dz; } }
      for (const a of P.props) if (a !== b) { const dx = b.c[0] - a.c[0], dy = b.c[1] - a.c[1], dz = b.c[2] - a.c[2], R = b.R + a.R, d2 = dx * dx + dy * dy + dz * dz; if (d2 > R * R || d2 < 1e-6) continue; const d = Math.sqrt(d2), k = (R - d) * 0.35 / d; if (!a.awake && R - d > 0.03 && mv / b.q.length / e > 0.6) wake(a); const w = a.awake ? 0.5 : 1; for (const p of b.q) { p[0] += dx * k * w; p[1] += dy * k * w; p[2] += dz * k * w; } if (a.awake) for (const p of a.q) { p[0] -= dx * k * 0.5; p[1] -= dy * k * 0.5; p[2] -= dz * k * 0.5; } }
      if (b.r) { const vx = c[0] - px, vz = c[2] - pz, a = Math.hypot(vx, vz) / b.r; if (a > 1e-5) { const l = Math.hypot(vx, vz), s = Math.sin(a / 2), Q = [vz / l * s, 0, -vx / l * s, Math.cos(a / 2)], R = b.rot; b.rot = [Q[3] * R[0] + Q[0] * R[3] + Q[1] * R[2] - Q[2] * R[1], Q[3] * R[1] - Q[0] * R[2] + Q[1] * R[3] + Q[2] * R[0], Q[3] * R[2] + Q[0] * R[1] - Q[1] * R[0] + Q[2] * R[3], Q[3] * R[3] - Q[0] * R[0] - Q[1] * R[1] - Q[2] * R[2]]; } }
      if (mv / b.q.length / e < 0.05) { b.still += e; if (b.still > 0.8 && !b.never) b.awake = false; } else b.still = 0; if (P.t != null) P.t += e / P.props.length; }
    P.t = (P.t || 0) + dt; return hit; };
  P.t = 0;
  // 箱の向き：点から、横・上・前の3本の軸を出す
  P.basis = (b) => { const q = b.q, n = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }; if (b.cone) { const X = n([q[1][0] - q[0][0], q[1][1] - q[0][1], q[1][2] - q[0][2]]), Y = n([0, 1, 2].map((k) => q[4][k] - (q[0][k] + q[1][k] + q[2][k] + q[3][k]) / 4)), Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; return [X, Y, Z, [0, 1, 2].map((k) => (q[0][k] + q[1][k] + q[2][k] + q[3][k]) / 8 + q[4][k] / 2)]; }
    const s = (bit) => [0, 1, 2].map((k) => q.reduce((a, p, i) => a + (i & bit ? p[k] : -p[k]), 0)), X = n(s(1)); let Y = s(4); const d = X[0] * Y[0] + X[1] * Y[1] + X[2] * Y[2]; Y = n(Y.map((v, i) => v - X[i] * d)); return [X, Y, [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]], b.c]; };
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
