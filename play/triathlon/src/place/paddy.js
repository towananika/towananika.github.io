// 田：水の面と、まわりの土手（あぜ）、田を区切る細いあぜ。田の形は、5m ごとの土地の種類の表をなめらかにした線で決める
'use strict';
export const HALF = 2.5, GRID = [40, 25]; // 形を調べる細かさ、あぜの間（m）

export function paddy(land, use, near, soil, wet, S, mix) {
  const { nx, nz, x0, z0, step, at } = land, NX = nx * 2 - 1, NZ = nz * 2 - 1, B = new Float32Array(nx * nz), polys = [], ridges = [], banks = [];
  for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { let s = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) if (use[(j + b) * nx + i + a] === 1) s += (2 - Math.abs(a)) * (2 - Math.abs(b)); B[j * nx + i] = s / 16; }
  // f：水ぎわから内がわへ何 m か（外は負）。道・川・建物からは、土手の分だけはなす
  const memo = new Float32Array(NX * NZ).fill(NaN), f = (i, j) => { const k = j * NX + i; let v = memo[k]; if (v === v) return v; const a = i >> 1, b = j >> 1, c = i & 1, d = j & 1, m = (B[b * nx + a] + B[b * nx + a + c] + B[(b + d) * nx + a] + B[(b + d) * nx + a + c]) / 4; v = (m - 0.55) * 10; if (v > -1) { const x = x0 + i * HALF, z = z0 + j * HALF; v = Math.min(v, near(x, z) - 1.25); } return memo[k] = v; };
  const P = (x, z, up) => [x, at(x, z) + up, z], ends = new Map(), segs = [], mud = mix(S.use[2], S.pots[2], 0.35);
  wet.grp = 2; wet.fc = mix(S.use[1], S.water, 0.4);
  const fill = (q) => { polys.push(q); const p = q.map(([x, z]) => P(x, z, 0.03)); for (let k = 1; k < p.length - 1; k++) wet.tri(p[0], p[k + 1], p[k]); };
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const n = j * nx + i; if (Math.max(B[n], B[n + 1], B[n + nx], B[n + nx + 1]) < 0.5) continue; const h = [land.h[n], land.h[n + 1], land.h[n + nx], land.h[n + nx + 1]], steep = Math.max(...h) - Math.min(...h) > 0.45; if (steep) { for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) memo[(j * 2 + b) * NX + i * 2 + a] = Math.min(-0.3, f(i * 2 + a, j * 2 + b)); } }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const n = j * nx + i; if (Math.max(B[n], B[n + 1], B[n + nx], B[n + nx + 1]) < 0.5) continue; let all = true, any = false; for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) if (f(i * 2 + a, j * 2 + b) > 0) any = true; else all = false; if (!any) continue;
    const x = x0 + i * step, z = z0 + j * step; if (all) { polys.push([[x, z], [x + step, z], [x + step, z + step], [x, z + step]]); const A = P(x, z, 0.03), Q = P(x + step, z, 0.03), C = P(x, z + step, 0.03), E = P(x + step, z + step, 0.03); wet.tri(A, C, Q).tri(Q, C, E); continue; }
    for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) { const c = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => [x + (a + u) * HALF, z + (b + v) * HALF, f(i * 2 + a + u, j * 2 + b + v)]), q = [], cut = []; for (let k = 0; k < 4; k++) { const U = c[k], V = c[(k + 1) % 4]; if (U[2] > 0) q.push([U[0], U[1]]); if ((U[2] > 0) !== (V[2] > 0)) { const t = Math.max(0.02, Math.min(0.98, U[2] / (U[2] - V[2]))), o = [U[0] + (V[0] - U[0]) * t, U[1] + (V[1] - U[1]) * t]; q.push(o); cut.push(o); } }
      if (q.length < 3) continue; fill(q); const cx = c.filter((p) => p[2] > 0).reduce((s, p, _, l) => [s[0] + p[0] / l.length, s[1] + p[1] / l.length], [0, 0]); for (let k = 0; k + 1 < cut.length; k += 2) { const [U, V] = [cut[k], cut[k + 1]], l = Math.hypot(V[0] - U[0], V[1] - U[1]); if (l < 0.01) continue; let ox = (V[1] - U[1]) / l, oz = -(V[0] - U[0]) / l; if ((cx[0] - U[0]) * ox + (cx[1] - U[1]) * oz > 0) { ox = -ox; oz = -oz; } segs.push([U, V]); for (const e of [U, V]) { const key = Math.round(e[0] * 50) + ',' + Math.round(e[1] * 50), o = ends.get(key) || [0, 0]; o[0] += ox; o[1] += oz; ends.set(key, o); } } } }
  // 土手：水ぎわの泥、草のはえた上、外へのゆるい下り
  const side = (e) => { const o = ends.get(Math.round(e[0] * 50) + ',' + Math.round(e[1] * 50)), l = Math.hypot(...o) || 1; return [o[0] / l, o[1] / l]; }, FORM = [[-0.16, -0.03], [0.1, 0.13], [0.55, 0.16], [1.15, -0.02]];
  for (const [U, V] of segs) { const a = side(U), b = side(V), row = (e, n) => FORM.map(([d, y]) => P(e[0] + n[0] * d, e[1] + n[1] * d, y)), p = row(U, a), q = row(V, b); for (let k = 0; k < 3; k++) { soil.fc = k ? null : mud; soil.quad(p[k], q[k], q[k + 1], p[k + 1]); } banks.push([[U[0] + a[0] * 0.33, U[1] + a[1] * 0.33], [V[0] + b[0] * 0.33, V[1] + b[1] * 0.33]]); }
  // 田を区切る細いあぜ
  const inner = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ && f(i, j) > 0.7, strip = (x, z, dx, dz) => { const C = [[-0.42, -0.02], [-0.2, 0.13], [0.2, 0.13], [0.42, -0.02]], r = (u, v) => C.map(([d, y]) => P(u + dz * d, v + dx * d, y)), p = r(x, z), q = r(x + dx * HALF, z + dz * HALF); for (let k = 0; k < 3; k++) { soil.fc = k === 1 ? null : mud; soil.quad(p[k], q[k], q[k + 1], p[k + 1]); } ridges.push([[x, z], [x + dx * HALF, z + dz * HALF]]); };
  for (let i = 0; i < NX; i += GRID[0] / HALF) for (let j = 0; j < NZ - 1; j++) if (inner(i, j) && inner(i, j + 1)) strip(x0 + i * HALF, z0 + j * HALF, 0, 1);
  for (let j = 0; j < NZ; j += GRID[1] / HALF) for (let i = 0; i < NX - 1; i++) if (inner(i, j) && inner(i + 1, j)) strip(x0 + i * HALF, z0 + j * HALF, 1, 0);
  soil.fc = null; wet.grp = 0; wet.fc = null; return { polys, ridges, banks };
}
