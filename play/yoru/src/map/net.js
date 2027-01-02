// 道の網と、地形。画面なし・node でも動く
'use strict';
import { path } from '../phys.js';
const CELL = 8, REACH = 26, smooth = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
export { smooth };

// roads＝[{ id, pts: [[x, z], …], w 道はばの半分, rail? }]、h(x, z)＝もとの地面の高さ。pads＝平らな広場 [{ x, z, hx, hz（か r）, h }]
// reach：道のまわり何 m までを表に入れるか（大きな町は小さくすると速い。ground を使う時は 26 のまま）
export function net(roads, h, pads, reach = REACH) {
  pads = pads || []; const grid = new Map();
  roads.forEach((r, n) => { r.P = path(r.pts); r.P.S.forEach((p) => { p[2] = r.h ? r.h(p[0], p[1]) : h(p[0], p[1]); }); for (let i = 1; i < r.P.S.length; i++) { const A = r.P.S[i - 1], B = r.P.S[i], q = (v) => Math.floor(v / CELL); for (let a = q(Math.min(A[0], B[0]) - reach); a <= q(Math.max(A[0], B[0]) + reach); a++) for (let b = q(Math.min(A[1], B[1]) - reach); b <= q(Math.max(A[1], B[1]) + reach); b++) { const k = a * 4096 + b, L = grid.get(k); if (L) L.push(n, i); else grid.set(k, [n, i]); } } });
  for (const p of pads) if (p.h == null) p.h = h(p.x, p.z);
  const out = (p, x, z) => p.r ? Math.max(0, Math.hypot(x - p.x, z - p.z) - p.r) : Math.hypot(Math.max(0, Math.abs(x - p.x) - p.hx), Math.max(0, Math.abs(z - p.z) - p.hz));
  // 近くの道を全部：[{ r, d, s, h }]（reach より遠い道は入らない）
  function around(x, z) { const L = grid.get(Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)), o = []; if (!L) return o; let n = -1, b = 1e9, i = 0, t = 0; const end = () => { const A = roads[n].P.S[i - 1], B = roads[n].P.S[i]; o.push({ r: roads[n], d: Math.sqrt(b), s: A.s + (B.s - A.s) * t, h: A[2] + (B[2] - A[2]) * t }); }; // 表には、同じ道の線がつづけて入っている
    for (let j = 0; j < L.length; j += 2) { if (L[j] !== n) { if (n >= 0) end(); n = L[j]; b = 1e9; } const S = roads[n].P.S, A = S[L[j + 1] - 1], B = S[L[j + 1]], dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / (dx * dx + dz * dz || 1))), u = x - A[0] - dx * k, v = z - A[1] - dz * k, d = u * u + v * v; if (d < b) { b = d; i = L[j + 1]; t = k; } } if (n >= 0) end(); return o; }
  // どの道のまん中の線からも m より遠いか（around より速い）
  function clear(x, z, m) { const L = grid.get(Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)); if (!L) return true; for (let j = 0; j < L.length; j += 2) { const S = roads[L[j]].P.S, A = S[L[j + 1] - 1], B = S[L[j + 1]], dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / (dx * dx + dz * dz || 1))), u = x - A[0] - dx * k, v = z - A[1] - dz * k; if (u * u + v * v <= m * m) return false; } return true; }
  // 道のふちまでの距離（道の上は負）。いちばん近い道
  function near(x, z) { let b = { d: 99, r: null }; for (const q of around(x, z)) if (q.d - q.r.w < b.d) b = { d: q.d - q.r.w, r: q.r, s: q.s, h: q.h }; return b; }
  // 地面：道と広場の近くは平らにならし、はなれるほど、もとの地形にもどす
  function ground(x, z, natural, flat, fade) { let W = 0, H = 0, m = 99; const add = (d, v) => { const w = 1 / (d + 0.5) ** 3; W += w; H += w * v; m = Math.min(m, d); }; for (const q of around(x, z)) add(Math.max(0, q.d - q.r.w), q.h); for (const p of pads) { const d = out(p, x, z); if (d < REACH) add(d, p.h); } if (!W) return natural; return H / W + (natural - H / W) * smooth((m - flat) / fade); }
  const pad = (x, z) => pads.reduce((m, p) => Math.min(m, out(p, x, z)), 99);

  // 道づたいの近道：a から b へ、通る点 [[x, 高さ, z], …]
  let N = null; function nodes() { N = []; roads.forEach((r, n) => { if (r.rail) return; const c = Math.max(1, Math.round(r.P.L / 7)); let last = null; for (let i = 0; i <= c; i++) { const p = r.P.at(r.P.L * i / c), k = { x: p[0], y: p[2], z: p[1], n, e: [] }; if (last) { k.e.push(last); last.e.push(k); } N.push(k); last = k; } }); for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) if (N[i].n !== N[j].n && Math.hypot(N[i].x - N[j].x, N[i].z - N[j].z) < 5) { N[i].e.push(N[j]); N[j].e.push(N[i]); } }
  function way(a, b) { if (!N) nodes(); const pick = (q) => N.reduce((m, k) => (Math.hypot(k.x - q[0], k.z - q[1]) < Math.hypot(m.x - q[0], m.z - q[1]) ? k : m)), A = pick(a), B = pick(b), D = new Map([[A, 0]]), F = new Map(), open = new Set([A]); while (open.size) { let c = null; for (const k of open) if (!c || D.get(k) < D.get(c)) c = k; open.delete(c); if (c === B) break; for (const k of c.e) { const d = D.get(c) + Math.hypot(k.x - c.x, k.z - c.z); if (!D.has(k) || d < D.get(k) - 1e-6) { D.set(k, d); F.set(k, c); open.add(k); } } } const o = []; for (let c = B; c; c = F.get(c)) o.unshift([c.x, c.y, c.z]); return D.has(B) ? o : null; }
  return { roads, pads, around, clear, near, ground, pad, way, by: (id) => roads.find((r) => r.id === id).P };
}

// 道の横の場所：d＝まん中からの距離（右が正）
export const beside = (P, s, d) => { const p = P.at(s); return { x: p[0] + Math.cos(p.yaw) * d, z: p[1] - Math.sin(p.yaw) * d, y: p[2], yaw: p.yaw }; };

// 物を置く場所のとりあい。四角どうしが重ならないように
export function lots() {
  const L = [], pts = (b, m) => { const o = [], c = Math.cos(b.yaw), s = Math.sin(b.yaw); for (const i of [-1, -0.33, 0.33, 1]) for (const j of [-1, -0.33, 0.33, 1]) { const a = i * (b.hx + m), e = j * (b.hz + m); o.push([b.x + a * c + e * s, b.z - a * s + e * c]); } return o; }, inside = (b, [x, z], m) => { const dx = x - b.x, dz = z - b.z, c = Math.cos(b.yaw), s = Math.sin(b.yaw); return Math.abs(dx * c - dz * s) < b.hx + m && Math.abs(dx * s + dz * c) < b.hz + m; };
  return { L, pts, take: (b) => { b.yaw = b.yaw || 0; L.push(b); return b; }, free: (b, m) => { b.yaw = b.yaw || 0; const R = Math.hypot(b.hx, b.hz), P = pts(b, 0); return !L.some((q) => Math.hypot(q.x - b.x, q.z - b.z) < R + Math.hypot(q.hx, q.hz) + m && (P.some((p) => inside(q, p, m)) || pts(q, 0).some((p) => inside(b, p, m)))); }, at: (x, z, m) => L.some((q) => inside(q, [x, z], m || 0)) };
}

// 地面の格子（開発モードだけの線）：線のあいだを gap m あけ、まっすぐな所は長い線1本ですます。col(x, z, h) → 色か null
export function grid(F, land, box, gap, seg, col, o) {
  const was = F.wire; F.wire = true; o = o || {}; const [x0, z0, x1, z1] = box, at = land.at, up = o.up == null ? 0.03 : o.up;
  const run = (n, f) => { let i = 0; while (i < n) { let k = o.max || 3; for (; k > 1; k--) { if (i + k > n) continue; const A = f(i), B = f(i + k); let ok = true; for (let j = 1; j < k * 2 && ok; j++) { const t = j / (k * 2), x = A[0] + (B[0] - A[0]) * t, z = A[1] + (B[1] - A[1]) * t; if (Math.abs(at(x, z) - (at(...A) + (at(...B) - at(...A)) * t)) > 0.05 || !col(x, z, at(x, z))) ok = false; } if (ok) break; } const A = f(i), B = f(i + k), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], c = col(m[0], m[1], at(m[0], m[1])); if (c && (k > 1 || (col(...A, at(...A)) && col(...B, at(...B))))) F.line([A[0], at(...A) + up, A[1]], [B[0], at(...B) + up, B[1]], c, o.g, o.w); i += k; } };
  if (!o.only || o.only === 'x') for (let z = z0; z <= z1 + 0.01; z += gap) run(Math.round((x1 - x0) / seg), (i) => [x0 + i * seg, z]);
  if (!o.only || o.only === 'z') for (let x = x0; x <= x1 + 0.01; x += o.gapZ || gap) run(Math.round((z1 - z0) / seg), (i) => [x, z0 + i * seg]);
  F.wire = was;
}
// 地面の面だけ（線なし）。keep(x, z) が偽の所は張らない
// col(x, z, h)＝その三角の面の色
export function skin(F, L, keep, col) { const fc = F.fc; const P = (i, j) => [L.x0 + i * L.step, L.h[j * L.nx + i], L.z0 + j * L.step]; for (let j = 0; j < L.nz - 1; j++) for (let i = 0; i < L.nx - 1; i++) { if (keep && !keep(L.x0 + (i + 0.5) * L.step, L.z0 + (j + 0.5) * L.step)) continue; if (col) F.fc = col(L.x0 + (i + 0.5) * L.step, L.z0 + (j + 0.5) * L.step, L.h[j * L.nx + i]); F.tri(P(i, j), P(i, j + 1), P(i + 1, j)).tri(P(i + 1, j), P(i, j + 1), P(i + 1, j + 1)); } F.fc = fc; }
// 道の面：道はばどおりの帯を、地面のすぐ上に張る（当たりは地面のまま）
export function ribbon(F, r, at, st, up) { const L = r.P.L, n = Math.ceil(L / st), m = 4, P = (i, k) => { const o = beside(r.P, L * i / n, r.w * (k / m * 2 - 1)); return [o.x, at(o.x, o.z) + up, o.z]; }; let a = Array.from({ length: m + 1 }, (_, k) => P(0, k)); for (let i = 1; i <= n; i++) { const b = Array.from({ length: m + 1 }, (_, k) => P(i, k)); for (let k = 0; k < m; k++) F.quad(a[k], b[k], b[k + 1], a[k + 1]); a = b; }
  // 両はし：まるくふさぐ（ほかの道とつながる所に、すきまを作らない）
  for (const s of r.P.close ? [] : [0, L]) { const c = r.P.at(s), J = Math.max(2, Math.ceil(r.w / st)), v = (j, i) => { const e = r.w * j / J, t = i * Math.PI / 8, x = c[0] + Math.cos(t) * e, z = c[1] + Math.sin(t) * e; return [x, at(x, z) + up, z]; }; for (let j = 0; j < J; j++) for (let i = 0; i < 16; i++) F.quad(v(j, i), v(j, i + 1), v(j + 1, i + 1), v(j + 1, i)); } }
// 色を、k だけ明るく（負なら暗く）する。地面の高さやむらを見せるため
export const tint = (c, k) => c.map((v) => Math.max(0, Math.min(1, v * (1 + k))));
// 等高線：高さ step m ごとの線。every 本に1本を濃くする
export function contour(F, L, step, col, strong) {
  const { nx, nz, h } = L, was = F.wire; F.wire = true; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const x = L.x0 + i * L.step, z = L.z0 + j * L.step, a = h[j * nx + i], b = h[j * nx + i + 1], c = h[(j + 1) * nx + i], d = h[(j + 1) * nx + i + 1], T = [[[x, a, z], [x, c, z + L.step], [x + L.step, b, z]], [[x + L.step, b, z], [x, c, z + L.step], [x + L.step, d, z + L.step]]];
    for (const t of T) { const lo = Math.min(t[0][1], t[1][1], t[2][1]), hi = Math.max(t[0][1], t[1][1], t[2][1]); for (let n = Math.ceil(lo / step); n * step < hi; n++) { const y = n * step + 1e-4, q = []; for (let e = 0; e < 3; e++) { const A = t[e], B = t[(e + 1) % 3]; if ((A[1] < y) !== (B[1] < y)) { const k = (y - A[1]) / (B[1] - A[1]); q.push([A[0] + (B[0] - A[0]) * k, y + 0.05, A[2] + (B[2] - A[2]) * k]); } } if (q.length === 2) { const v = col(q[0][0], q[0][2], y, n); if (v) F.line(q[0], q[1], v, 0, n % 5 === 0 ? strong || 1.3 : 0.8); } } } }
  F.wire = was;
}
