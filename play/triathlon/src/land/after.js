// こわれたあとの土地：基本地図（base.js、地形だけ）の上に、「昔ここにあった町」がこわれ、年月で草と木におおわれた跡を、計算で置く
// 昔の町も計算で作った架空の物。本物の道・建物・森の場所は使っていない。同じ years と seed なら、いつも同じ結果
// after(20) → { pads: [[x, z, 幅, 奥行, 向き, のこった壁の高さ, 石の数]], bits: [[x0, z0, x1, z1, 幅]] 割れた道の切れはし, trees: [[x, z, 高さ, 木の数]] }（単位 m）
'use strict';
import { BASE, high, water } from './base.js';
const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const X0 = BASE.x0, Z0 = BASE.z0, X1 = X0 + (BASE.nx - 1) * BASE.st, Z1 = Z0 + (BASE.nz - 1) * BASE.st;

export function after(years = 20, seed = 7) {
  const R = mulberry(seed), dry = (x, z) => x > X0 + 4 && x < X1 - 4 && z > Z0 + 4 && z < Z1 - 4 && high(x, z) > 1.2 && !water(x, z), brook = (x, z) => BASE.stream.some((q) => { for (let i = 2; i < q.length; i += 2) { const dx = q[i] - q[i - 2], dz = q[i + 1] - q[i - 1], k = Math.max(0, Math.min(1, ((x - q[i - 2]) * dx + (z - q[i - 1]) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - q[i - 2] - dx * k, z - q[i - 1] - dz * k) < 9) return true; } return false; }), steep = (x, z) => Math.hypot(high(x + 5, z) - high(x - 5, z), high(x, z + 5) - high(x, z - 5)) / 10;
  // 昔の町：平らな土地に、まん中を2つ決め、同じ向きの通りを引く。まん中から遠いほど家は少ない
  const hub = []; for (let i = 0; i < 400 && hub.length < 2; i++) { const x = X0 + 150 + R() * (X1 - X0 - 380), z = Z0 + 130 + R() * (Z1 - Z0 - 260); if (dry(x, z) && steep(x, z) < 0.02 && hub.every((h) => Math.hypot(h[0] - x, h[1] - z) > 260)) hub.push([x, z]); }
  const a = Math.atan2(high(20, 0) - high(-20, 0), high(0, 20) - high(0, -20)) * 0.2 + 0.5, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [u * c - v * s, u * s + v * c], crowd = (x, z) => Math.max(...hub.map((h) => Math.exp(-(((h[0] - x) ** 2 + (h[1] - z) ** 2) / 150 ** 2)))), blast = [hub[0][0] - 420, hub[0][1] - 380], pads = [], bits = [], U = 58, V = 34;
  const old = (x, z) => dry(x, z) && steep(x, z) < 0.07 && crowd(x, z) > 0.12;
  for (let i = -16; i <= 16; i++) for (let j = -26; j <= 26; j++) {
    // 通り：ひびと根で切れて、短い切れはしだけがのこる。年が進むほど減る
    for (const [u0, v0, u1, v1, w] of [[i * U, j * V, (i + 1) * U, j * V, 5], [i * U, j * V, i * U, (j + 1) * V, 4]]) { const n = Math.round(Math.hypot(u1 - u0, v1 - v0) / 9); for (let k = 0; k < n; k++) { const p = at(u0 + (u1 - u0) * k / n, v0 + (v1 - v0) * k / n), q = at(u0 + (u1 - u0) * (k + 0.4 + R() * 0.6) / n, v0 + (v1 - v0) * (k + 0.4 + R() * 0.6) / n), r = R(); if (old(...p) && old(...q) && r < 0.62 * Math.exp(-years / 60)) bits.push([...p, ...q, w].map((x) => +x.toFixed(1))); } }
    for (let k = 0; k < 4; k++) for (const e of [-1, 1]) { const w = 7 + R() * 5, d = 6.5 + R() * 3.5, [x, z] = at(i * U + 9 + k * 13.5, j * V + e * (4.5 + d / 2)), r = R(), r2 = R(); if (!old(x, z) || brook(x, z) || r > crowd(x, z) * 0.95) continue;
      const far = Math.min(1, Math.hypot(x - blast[0], z - blast[1]) / 900), wall = Math.max(0, (far * 3.4 - 1 + r2 * 1.8) * Math.exp(-years / 45)); pads.push([x, z, w, d, -a, Math.min(2.8, wall)].map((v) => +v.toFixed(2)).concat(Math.round(w * d * (0.18 + wall * 0.1)))); }
  }
  // 森：生きのこった木から、毎年、近くへ種が落ちる。水に近いほど育ち、海べの砂とがれきの上では育ちにくい
  const cell = 5, G = new Map(), key = (x, z) => Math.floor(x / cell) * 4096 + Math.floor(z / cell), onPad = new Set(); for (const p of pads) for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) onPad.add(key(p[0] + u * 4, p[1] + v * 4));
  const T = [], plant = (x, z, y) => { const k = key(x, z); if (G.has(k) || !dry(x, z)) return; const h = high(x, z); if (R() > (h < 2 ? 0.35 : 0.9) * (onPad.has(k) ? 0.22 : 1)) return; G.set(k, 1); T.push([x, z, y, 0.75 + R() * 0.5]); };
  for (let i = 0; i < 130; i++) plant(X0 + R() * (X1 - X0), Z0 + R() * (Z1 - Z0), -12 - R() * 20);
  for (let y = 0; y < years; y++) for (let i = 0, n = T.length; i < n; i++) { const t = T[i]; if (y - t[2] < 7 || R() > 0.55) continue; const b = R() * 6.283, d = 5 + -Math.log(1 - R()) * 13; plant(t[0] + Math.cos(b) * d, t[1] + Math.sin(b) * d, y); }
  const trees = T.map(([x, z, y, k]) => { const h = 13 * k * (1 - Math.exp(-(years - y) / 16)); return [+x.toFixed(1), +z.toFixed(1), +h.toFixed(1), Math.max(0, Math.floor(h / 2))]; }).filter((t) => t[2] > 0.8);
  return { years, pads, bits, trees };
}
