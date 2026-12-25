// 服の形のもと：「面からの距離」の式（内がマイナス）を、面にする。服は、体に写して貼るのではなく、体の外がわに、ゆとりをとった形を式で作る
// 場所は、腕を横に開いた基準の姿勢（足もと y=0、前が +z、単位 m）。骨の長さは全員同じなので、1つ作れば全員が着られる
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
export const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return mix(b, a, h) - k * h * (1 - h); }, smax = (a, b, k) => -smin(-a, -b, k);
const tab = (T, y) => { let i = 0; while (i < T.length - 2 && y < T[i + 1][0]) i++; const a = T[i], b = T[i + 1], k = clamp((y - a[0]) / (b[0] - a[0]), 0, 1), s = k; return a.slice(1).map((v, j) => mix(v, b[j + 1], s)); };
// 胴の太さ：[高さ, 半分の幅, 後ろ, 前]。大人の運動する人の胴を、なだらかにした形。服の下に入る芯で、画面に出るのは、えりもとの肌だけ
const TORSO = [[1.38, 0.036, -0.066, 0.004], [1.345, 0.037, -0.067, 0.004], [1.325, 0.05, -0.069, 0.008], [1.305, 0.085, -0.073, 0.018], [1.285, 0.118, -0.077, 0.031], [1.265, 0.134, -0.08, 0.045], [1.245, 0.14, -0.081, 0.059], [1.22, 0.14, -0.081, 0.076], [1.2, 0.138, -0.08, 0.088], [1.16, 0.132, -0.08, 0.099], [1.12, 0.125, -0.08, 0.101], [1.08, 0.118, -0.081, 0.096], [1.04, 0.114, -0.082, 0.091], [1.0, 0.115, -0.085, 0.09], [0.96, 0.123, -0.091, 0.092], [0.92, 0.136, -0.099, 0.093], [0.88, 0.148, -0.105, 0.091], [0.84, 0.156, -0.108, 0.087], [0.8, 0.158, -0.107, 0.082], [0.7, 0.158, -0.105, 0.08]];
const EXP = 2.35, N = 96, Y0 = 0.0, DY = 0.01, NY = 142; // 高さ 0〜1.41
export const zc = (y) => { const [, b, f] = tab(TORSO, y); return (b + f) / 2; };
export const core = (y, a) => { const [w, b, f] = tab(TORSO, y), c = Math.abs(Math.sin(a)) / w, d = Math.abs(Math.cos(a)) / ((f - b) / 2); return (c ** EXP + d ** EXP) ** (-1 / EXP); }; // a：0 が前、+ が左（+x）
// 胴の服の太さの表。o = { ease(y,a) ゆとり, fall たれ方（1m下がるごとに、どれだけ内へもどれるか）, shape(y,a,r) 最後の直し }
export function wrap(o) {
  const R = new Float32Array(NY * N), run = new Float32Array(N); for (let j = NY - 1; j >= 0; j--) { const y = Y0 + j * DY; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, b = core(y, a) + o.ease(y, a), f = typeof o.fall === 'function' ? o.fall(y) : o.fall; run[i] = Math.max(b, y < 1.24 ? run[i] - f * DY : 0); R[j * N + i] = run[i]; } }
  // 横へもならす（体の丸みを、そのまま写さない）
  for (let t = 0; t < (o.round == null ? 3 : o.round); t++) for (let j = 0; j < NY; j++) { const y = Y0 + j * DY, q = R.slice(j * N, j * N + N), k = 1 - ss(1.2, 1.26, y); for (let i = 0; i < N; i++) { const m = (q[(i + 1) % N] + q[(i + N - 1) % N] + 2 * q[i]) / 4; R[j * N + i] = mix(q[i], Math.max(m, q[i] - 0.001), k); } }
  if (o.shape) for (let j = 0; j < NY; j++) for (let i = 0; i < N; i++) R[j * N + i] = o.shape(Y0 + j * DY, i / N * Math.PI * 2, R[j * N + i]);
  const at = (y, a) => { const v = clamp((y - Y0) / DY, 0, NY - 1.001), j = Math.floor(v), u = ((a / (Math.PI * 2)) % 1 + 1) % 1 * N, i = Math.floor(u) % N, i2 = (i + 1) % N, s = v - j, t = u - Math.floor(u); return mix(mix(R[j * N + i], R[j * N + i2], t), mix(R[j * N + N + i], R[j * N + N + i2], t), s); };
  // 前のまん中から測った、面にそった長さ（柄を、布のとおりにのせるため）
  const arc = new Float32Array(NY * (N + 1)); for (let j = 0; j < NY; j++) for (let i = 1; i <= N; i++) { const p = R[j * N + i - 1], q = R[j * N + i % N], h = Math.PI * 2 / N; arc[j * (N + 1) + i] = arc[j * (N + 1) + i - 1] + Math.hypot(q - p, (p + q) / 2 * h); }
  const along = (y, a) => { const j = Math.round(clamp((y - Y0) / DY, 0, NY - 1)), n = Math.abs(a) / (Math.PI * 2) * N, i = Math.min(N - 1, Math.floor(n)), k = j * (N + 1); return Math.sign(a) * mix(arc[k + i], arc[k + i + 1], n - i); };
  const f = (x, y, z) => { const c = zc(y), r = Math.hypot(x, z - c), a = Math.atan2(x, z - c), q = at(y, a), g = (at(y + 0.012, a) - at(y - 0.012, a)) / 0.024; return (r - q) / Math.sqrt(1 + Math.min(9, g * g)); };
  return Object.assign(f, { at, along });
}
// 腕の筒：左右とも。r(x, 向き) は半径。軸は骨の線（少し下げられる）
export const AX = { y: 1.274, z: -0.0255 };
export const armR = (x) => mix(0.043, 0.0365, ss(0.09, 0.17, x)) - 0.003 * ss(0.4, 0.52, x);
export const tube = (r, drop) => (x, y, z) => { const ax = Math.abs(x), dy = y - AX.y + (drop ? drop(ax) : 0), dz = z - AX.z, a = Math.atan2(dz, dy), q = r(ax, a); return Math.hypot(dy, dz) - q; };
// 脚の筒：左右とも。r(y, 向き) は半径。中心は骨の線から、cx(y) だけ外へ
export const LEG = 0.07716, legZ = (y) => mix(-0.028, 0.0, ss(0.1, 0.6, y)) - 0.012 * ss(0.62, 0.8, y);
export const legR = (y) => tab([[0.9, 0.088], [0.8, 0.084], [0.7, 0.078], [0.6, 0.066], [0.515, 0.054], [0.42, 0.052], [0.34, 0.055], [0.22, 0.042], [0.12, 0.036], [0, 0.036]], y)[0];
export const legs = (r, cx, cz) => (x, y, z) => { const dx = Math.abs(x) - LEG - (cx ? cx(y) : 0), dz = z - legZ(y) - (cz ? cz(y) : 0), a = Math.atan2(dx, dz), q = r(y, a), g = (r(y + 0.01, a) - r(y - 0.01, a)) / 0.02; return (Math.hypot(dx, dz) - q) / Math.sqrt(1 + Math.min(9, g * g)); };

// 式 → 面（surface nets）。box = [[x0,y0,z0],[x1,y1,z1]]、h＝ますの大きさ
export function net(f, box, h) {
  const [lo, hi] = box, n = [0, 1, 2].map((d) => Math.ceil((hi[d] - lo[d]) / h) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k); for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[id(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const cell = new Int32Array(nx * ny * nz).fill(-1), P = [], I = [], C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const v = C.map((c) => V[id(i + c[0], j + c[1], k + c[2])]); let m = 0; for (const x of v) if (x < 0) m++; if (!m || m === 8) continue; const s = [0, 0, 0]; let q = 0; for (const [a, b] of E) if (v[a] < 0 !== v[b] < 0) { const t = v[a] / (v[a] - v[b]); for (let d = 0; d < 3; d++) s[d] += C[a][d] + (C[b][d] - C[a][d]) * t; q++; } cell[id(i, j, k)] = P.length / 3; P.push(lo[0] + (i + s[0] / q) * h, lo[1] + (j + s[1] / q) * h, lo[2] + (k + s[2] / q) * h); }
  const quad = (a, b, c, d, w) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (w) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = V[id(i, j, k)] < 0; if (a !== V[id(i + 1, j, k)] < 0) quad(cell[id(i, j - 1, k - 1)], cell[id(i, j, k - 1)], cell[id(i, j, k)], cell[id(i, j - 1, k)], a); if (a !== V[id(i, j + 1, k)] < 0) quad(cell[id(i - 1, j, k - 1)], cell[id(i - 1, j, k)], cell[id(i, j, k)], cell[id(i, j, k - 1)], a); if (a !== V[id(i, j, k + 1)] < 0) quad(cell[id(i - 1, j - 1, k)], cell[id(i, j - 1, k)], cell[id(i, j, k)], cell[id(i - 1, j, k)], a); }
  // 式の面へ、ぴったり寄せる。傾きから向きも出す
  const e = 0.0015, G = (x, y, z) => [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)].map((v) => v / (2 * e));
  const Nn = new Float32Array(P.length); for (let i = 0; i < P.length; i += 3) { for (let t = 0; t < 3; t++) { const g = G(P[i], P[i + 1], P[i + 2]), L = g[0] ** 2 + g[1] ** 2 + g[2] ** 2 || 1, v = f(P[i], P[i + 1], P[i + 2]), s = clamp(v / L, -h * 0.4, h * 0.4); for (let d = 0; d < 3; d++) P[i + d] -= g[d] * s * 0.8; } }
  return { P: Float32Array.from(P), I: Uint32Array.from(I) };
}
export function normals(m) { const n = m.P.length / 3, A = new Float32Array(n * 3), P = m.P, I = m.I; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], u = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], v = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]], q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; for (const k of [a, b, c]) for (let d = 0; d < 3; d++) A[k + d] += q[d]; } for (let i = 0; i < A.length; i += 3) { const l = Math.hypot(A[i], A[i + 1], A[i + 2]) || 1; for (let d = 0; d < 3; d++) A[i + d] /= l; } return A; }
// 1つの式 g で面を切る。g<=0 を残す（both なら [残り, 切り取った方]）
export function cut(m, g, both) {
  const n = m.P.length / 3, v = new Float32Array(n); for (let i = 0; i < n; i++) { v[i] = g(m.P[i * 3], m.P[i * 3 + 1], m.P[i * 3 + 2]); if (Math.abs(v[i]) < 1e-5) v[i] = -1e-5; }
  const side = (s) => { const P = [], Nn = [], I = [], map = new Map(), put = (k, p, q) => { if (!map.has(k)) { map.set(k, P.length / 3); P.push(...p); Nn.push(...q); } return map.get(k); }, at = (A, i) => [A[i * 3], A[i * 3 + 1], A[i * 3 + 2]], vert = (i) => put('v' + i, at(m.P, i), at(m.N, i)), edge = (a, b) => { if (a > b) [a, b] = [b, a]; /* 切り口にちょうど乗った点は、両がわで同じ場所にする（すきまの細い線を出さない） */ if (Math.abs(v[a]) < 2e-5) return put('w' + a, at(m.P, a), at(m.N, a)); if (Math.abs(v[b]) < 2e-5) return put('w' + b, at(m.P, b), at(m.N, b)); const t = v[a] / (v[a] - v[b]), p = at(m.P, a).map((x, d) => mix(x, m.P[b * 3 + d], t)), q = at(m.N, a).map((x, d) => mix(x, m.N[b * 3 + d], t)), l = Math.hypot(...q) || 1; return put('e' + a + '_' + b, p, q.map((x) => x / l)); };
    for (let i = 0; i < m.I.length; i += 3) { const t = [m.I[i], m.I[i + 1], m.I[i + 2]], q = []; for (let j = 0; j < 3; j++) { const a = t[j], b = t[(j + 1) % 3], A = v[a] * s <= 0, B = v[b] * s <= 0; if (A) q.push(vert(a)); if (A !== B) q.push(edge(a, b)); } for (let j = 1; j + 1 < q.length; j++) if (q[0] !== q[j] && q[j] !== q[j + 1] && q[0] !== q[j + 1]) I.push(q[0], q[j], q[j + 1]); }
    return { P: Float32Array.from(P), N: Float32Array.from(Nn), I: Uint32Array.from(I) }; };
  return both ? [side(1), side(-1)] : side(1);
}
// ふちの輪：片方だけの辺をつなぐ
export function rims(m) { const E = new Map(), key = (i) => [0, 1, 2].map((d) => Math.round(m.P[i * 3 + d] * 2e4)).join(), id = new Map(), of = Array.from({ length: m.P.length / 3 }, (_, i) => { const k = key(i); if (!id.has(k)) id.set(k, i); return id.get(k); }); for (let i = 0; i < m.I.length; i += 3) for (let j = 0; j < 3; j++) { const a = of[m.I[i + j]], b = of[m.I[i + (j + 1) % 3]]; if (a === b) continue; const k = a < b ? a + '_' + b : b + '_' + a; E.set(k, E.has(k) ? null : [a, b]); } const nx = new Map(); for (const e of E.values()) if (e) nx.set(e[0], e[1]); const out = []; while (nx.size) { const s = nx.keys().next().value, L = []; let c = s; while (nx.has(c)) { L.push(c); const d = nx.get(c); nx.delete(c); c = d; } if (L.length > 5) out.push(L); } return out; }
// いちばん大きいつながりだけを残す（min 三角形より小さい切れはしを捨てる）
export function islands(m, min) { const n = m.P.length / 3, F = Array.from({ length: n }, (_, i) => i), f = (x) => { while (F[x] !== x) x = F[x] = F[F[x]]; return x; }; for (let i = 0; i < m.I.length; i += 3) { F[f(m.I[i])] = f(m.I[i + 1]); F[f(m.I[i + 1])] = f(m.I[i + 2]); } const c = new Map(); for (let i = 0; i < m.I.length; i += 3) c.set(f(m.I[i]), (c.get(f(m.I[i])) || 0) + 1); const I = []; for (let i = 0; i < m.I.length; i += 3) if (c.get(f(m.I[i])) >= min) I.push(m.I[i], m.I[i + 1], m.I[i + 2]); return { ...m, I: Uint32Array.from(I) }; }
export const join = (...L) => { const P = [], N = [], I = []; for (const m of L) { const o = P.length / 3; for (const v of m.P) P.push(v); for (const v of m.N) N.push(v); for (const v of m.I) I.push(v + o); } return { P: Float32Array.from(P), N: Float32Array.from(N), I: Uint32Array.from(I) }; };
