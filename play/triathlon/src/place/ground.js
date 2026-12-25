// 実在の場所の地面：高さの表をほどき、道・川などの形を地面にそって張る。画面なし・node でも動く
'use strict';
import { ShapeUtils, Vector2 } from 'three';
import { field } from '../phys.js';

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
// 0.1m の数の列 [x, z, x, z, …] → [[x, z], …]
export const ring = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i] / 10, a[i + 1] / 10]); return o; };

// 高さの表（横に差分・2cm きざみ・上下のバイトを分けて入れてある）と、土地の種類の表
export function decode(D) {
  const b = bytes(D.h), n = D.nx * D.nz, v = new Int16Array(n); for (let i = 0; i < n; i++) v[i] = b[i] | (b[n + i] << 8);
  for (let j = 0; j < D.nz; j++) for (let i = 1; i < D.nx; i++) v[j * D.nx + i] += v[j * D.nx + i - 1];
  const x1 = D.x0 + (D.nx - 1) * D.st, z1 = D.z0 + (D.nz - 1) * D.st, land = field(D.x0, D.z0, x1, z1, D.st, (x, z) => v[Math.round((z - D.z0) / D.st) * D.nx + Math.round((x - D.x0) / D.st)] / 50);
  return { land, use: bytes(D.lu) };
}

// 半平面 a x + b z <= c で切る
const cut = (q, a, b, c) => { const o = []; for (let i = 0; i < q.length; i++) { const A = q[i], B = q[(i + 1) % q.length], u = a * A[0] + b * A[1] - c, v = a * B[0] + b * B[1] - c; if (u <= 0) o.push(A); if ((u < 0 && v > 0) || (u > 0 && v < 0)) { const t = u / (u - v); o.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); } } return o; };

// 形（[外の輪, 穴…]）を三角に分ける
export function triangles(rings) {
  const V = rings.map((r) => r.map(([x, z]) => new Vector2(x, z))), all = rings.flat(); if (ShapeUtils.area(V[0]) < 0) { V[0].reverse(); all.splice(0, rings[0].length, ...rings[0].slice().reverse()); }
  let n = rings[0].length; for (let i = 1; i < V.length; i++) { if (ShapeUtils.area(V[i]) > 0) { V[i].reverse(); all.splice(n, rings[i].length, ...rings[i].slice().reverse()); } n += rings[i].length; }
  return ShapeUtils.triangulateShape(V[0], V.slice(1)).map((t) => t.map((k) => all[k]));
}
// 三角を、地面の三角のマスで切って、地面の up m 上に張る。平らな所は切らない（面を減らすため）
export function drape(F, land, tris, up) {
  const { x0, z0, step: s, at } = land, put = (q) => { for (let i = 1; i < q.length - 1; i++) { const p = [q[0], q[i], q[i + 1]].map(([x, z]) => [x, at(x, z) + up, z]); F.tri(p[0], p[1], p[2]); } };
  for (const T of tris) {
    const [A, B, C] = T, X = T.map((p) => p[0]), Z = T.map((p) => p[1]), i0 = Math.floor((Math.min(...X) - x0) / s), i1 = Math.floor((Math.max(...X) - x0) / s), j0 = Math.floor((Math.min(...Z) - z0) / s), j1 = Math.floor((Math.max(...Z) - z0) / s);
    const d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(d) < 1e-6) continue; const h = [at(...A), at(...B), at(...C)];
    let flat = true; for (let j = j0; j <= j1 + 1 && flat; j++) for (let i = i0; i <= i1 + 1 && flat; i++) { const x = x0 + i * s, z = z0 + j * s, u = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (z - C[1])) / d, v = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (z - C[1])) / d, w = 1 - u - v; if (Math.min(u, v, w) < -0.35) continue; if (Math.abs(u * h[0] + v * h[1] + w * h[2] - at(x, z)) > up * 0.55) flat = false; }
    if (flat) { put(T); continue; }
    for (let j = j0; j <= j1; j++) { const z = z0 + j * s, row = cut(cut(T, 0, -1, -z), 0, 1, z + s); if (row.length < 3) continue; for (let i = i0; i <= i1; i++) { const x = x0 + i * s, q = cut(cut(row, -1, 0, -x), 1, 0, x + s); if (q.length < 3) continue; const k = x + z + s, a = cut(q, 1, 1, k), b = cut(q, -1, -1, -k); if (a.length > 2) put(a); if (b.length > 2) put(b); } }
  }
}
// 形の集まり：(x, z) が中か、ふちまで何 m か
export function shapes(list, cell = 12) {
  const M = new Map(), key = (i, j) => i * 4096 + j, add = (x0, z0, x1, z1, v, n) => { for (let i = Math.floor(x0 / cell); i <= Math.floor(x1 / cell); i++) for (let j = Math.floor(z0 / cell); j <= Math.floor(z1 / cell); j++) { const k = key(i, j); if (!M.has(k)) M.set(k, [[], []]); M.get(k)[n].push(v); } };
  for (const rs of list) { const X = rs[0].map((p) => p[0]), Z = rs[0].map((p) => p[1]); add(Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z), rs, 0); for (const r of rs) for (let i = 0; i < r.length; i++) { const A = r[i], B = r[(i + 1) % r.length], m = 6; add(Math.min(A[0], B[0]) - m, Math.min(A[1], B[1]) - m, Math.max(A[0], B[0]) + m, Math.max(A[1], B[1]) + m, [A, B], 1); } }
  const at = (x, z) => M.get(key(Math.floor(x / cell), Math.floor(z / cell))), odd = (r, x, z) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) k = !k; return k; };
  const has = (x, z) => { const c = at(x, z); return !!c && c[0].some((rs) => odd(rs[0], x, z) && !rs.slice(1).some((h) => odd(h, x, z))); };
  // 中なら負。6m より遠ければ 6（中なら -6）
  const dist = (x, z) => { const c = at(x, z); let d = 6; if (c) for (const [A, B] of c[1]) { const dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / (dx * dx + dz * dz || 1))); d = Math.min(d, Math.hypot(x - A[0] - dx * k, z - A[1] - dz * k)); } return has(x, z) ? -d : d; };
  return { has, dist };
}
// 線の集まり：(x, z) からいちばん近い線までの距離。reach より遠ければ reach
export function lines(list, reach) {
  const M = new Map(), cell = 8, f = (v) => Math.floor(v / cell); for (const S of list) for (let n = 1; n < S.length; n++) { const A = S[n - 1], B = S[n]; for (let i = f(Math.min(A[0], B[0]) - reach); i <= f(Math.max(A[0], B[0]) + reach); i++) for (let j = f(Math.min(A[1], B[1]) - reach); j <= f(Math.max(A[1], B[1]) + reach); j++) { const k = i * 4096 + j, q = M.get(k); if (q) q.push(A, B); else M.set(k, [A, B]); } }
  return (x, z) => { const q = M.get(f(x) * 4096 + f(z)); let m = reach * reach; if (q) for (let i = 0; i < q.length; i += 2) { const A = q[i], B = q[i + 1], dx = B[0] - A[0], dz = B[1] - A[1], k = Math.max(0, Math.min(1, ((x - A[0]) * dx + (z - A[1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, (x - A[0] - dx * k) ** 2 + (z - A[1] - dz * k) ** 2); } return Math.sqrt(m); };
}
