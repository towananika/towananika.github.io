// 腕と脚の肌：もとの体（VRM）の面に、光の駅伝と同じ、運動する人の腕と脚の直し（leg-src.js）をかけたもの。服の下から出る肌と、タイツに使う
import fs from 'node:fs'; import { leg } from '../../../light/run/chara/leg-src.js'; import { clamp, mix } from './field.mjs'; import { normals } from './field.mjs';
const ARM = [[0.13, 1, 1], [0.2, 1.03, 1.03], [0.31, 1, 1], [0.37, 1.09, 1.07], [0.43, 1.14, 1.11], [0.5, 1.13, 1.09], [0.56, 1, 1]], tab = (T, y, k) => { let i = 1; while (i < T.length - 1 && T[i][0] < y) i++; const a = T[i - 1], b = T[i], q = clamp((y - a[0]) / (b[0] - a[0]), 0, 1); return mix(a[k], b[k], q * q * (3 - 2 * q)); };
export function limbs(file) {
  const b = fs.readFileSync(file), l = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + l)), base = 28 + l, acc = (i) => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], C = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }[a.componentType], n = a.count * { SCALAR: 1, VEC3: 3 }[a.type], o = b.byteOffset + base + (v.byteOffset || 0) + (a.byteOffset || 0); return new C(b.buffer.slice(o, o + n * C.BYTES_PER_ELEMENT)); };
  let P, I; for (const m of j.meshes) for (const p of m.primitives) if (/Body_00_SKIN/.test(j.materials[p.material].name)) { P = acc(p.attributes.POSITION); I = Array.from(acc(p.indices)); }
  // 同じ場所の点を1つに
  const id = new Map(), of = [], Q = []; for (let i = 0; i < P.length / 3; i++) { const k = [0, 1, 2].map((d) => Math.round(P[i * 3 + d] * 2e4)).join(); if (!id.has(k)) { id.set(k, Q.length / 3); Q.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); } of[i] = id.get(k); }
  for (let i = 0; i < Q.length; i += 3) { const p = { x: Q[i], y: Q[i + 1], z: Q[i + 2] }, X = Math.abs(p.x); if (p.y > 1.1 && X > 0.13 && X < 0.56) { p.y = 1.274 + (p.y - 1.274) * tab(ARM, X, 1); p.z = -0.025 + (p.z + 0.025) * tab(ARM, X, 2); } else leg(p); Q[i] = p.x; Q[i + 1] = p.y; Q[i + 2] = p.z; }
  const take = (f) => { const r = []; for (let i = 0; i < I.length; i += 3) { const t = [of[I[i]], of[I[i + 1]], of[I[i + 2]]]; if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2] && t.every((v) => f(Q[v * 3], Q[v * 3 + 1], Q[v * 3 + 2]))) r.push(...t); } const m = { P: Float32Array.from(Q), I: Uint32Array.from(r) }; m.N = normals(m); return m; };
  return { arms: take((x, y) => Math.abs(x) > 0.118 && Math.abs(x) < 0.552 && y > 1.1), legs: take((x, y) => y > 0.095 && y < 0.8 && Math.abs(x) < 0.2) };
}
