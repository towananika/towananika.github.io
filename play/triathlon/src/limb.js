// 腕と脚の起伏（筋肉・ひざ・ひじの出っぱり）の強さを、数字1つで変える。0＝なめらか、1＝焼いた形のまま、1より上＝強め
// しくみ：もとの形（腕を横に広げて立つ）の時に、腕と脚を、軸のまわりの輪切りにする。輪切りの半径を、軸にそって広くならした「なめらかな筒」（だ円＋ずれ）を作り、
// 点ごとに「なめらかな筒からの差」を覚える。強さ s の形＝筒＋差×s。面の向き（法線）も同じ割合で変える。影の起伏（toon.js の uDef）も同じ s をかける
// 体の点は増やさない。形を読んだ時に1回だけ計算する（約2万点で数十ミリ秒）
const TON = [0.941, 0.69, 0.643], H = 2, K = 2 * H + 1, STEP = 0.006;
const ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const legZ = (y) => (y < 0.515 ? -0.032 + 0.0604 * (y - 0.101) : -0.007 + 0.0198 * (y - 0.515));
// 部位：t＝軸にそった場所、(a, b)＝軸からのずれ、w＝はしで0になる重み（服やくつとのつぎ目を動かさない）
export const PARTS = [
  { name: 'leg', t0: 0.10, t1: 0.80, sig: 0.030, at(x, y, z) { const ax = Math.abs(x); return y > 0.10 && y < 0.80 && ax < 0.2 ? [y, ax - 0.077, z - legZ(y), ss(0.10, 0.15, y) * ss(0.80, 0.72, y)] : null; }, back(x, y, z, t, a, b) { return [Math.sign(x) * (a + 0.077), y, b + legZ(y)]; } },
  { name: 'arm', t0: 0.13, t1: 0.56, sig: 0.026, at(x, y, z) { const ax = Math.abs(x); return ax > 0.13 && ax < 0.56 && y > 1.1 ? [ax, z + 0.0255, y - 1.275, ss(0.13, 0.19, ax) * ss(0.56, 0.535, ax)] : null; }, back(x, y, z, t, a, b) { return [x, b + 1.275, a - 0.0255]; } },
];
const basis = (th, o) => { o[0] = 1; for (let k = 1; k <= H; k++) { o[2 * k - 1] = Math.cos(k * th); o[2 * k] = Math.sin(k * th); } return o; };
function solve(A, y) { const n = y.length, M = A.map((r, i) => [...r, y[i]]); for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; const d = M[i][i] || 1e-12; for (let j = i + 1; j < n; j++) { const f = M[j][i] / d; for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k]; } } const x = new Array(n); for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k]; x[i] = s / (M[i][i] || 1e-12); } return x; }
// 1つの形（体、輪郭線、服の肌）を分ける。skin(i)＝その点が肌か。返す set(s) で、強さを変える
export function soften(g, lo, sz, skin) {
  const P = g.attributes.position, N = g.attributes.normal, n = P.count, pa = P.array, na = N.array, X = new Float32Array(n * 3), b = new Float64Array(K);
  for (let i = 0; i < n; i++) { X[i * 3] = lo.x + P.getX(i) * sz.x; X[i * 3 + 1] = lo.y + P.getY(i) * sz.y; X[i * 3 + 2] = lo.z + P.getZ(i) * sz.z; }
  // 同じ場所の点を1つに（面の向きを作るため）
  const id = new Map(), of = new Int32Array(n); let nu = 0; for (let i = 0; i < n; i++) { const k = pa[i * 3] + pa[i * 3 + 1] * 65536 + pa[i * 3 + 2] * 4294967296; let v = id.get(k); if (v == null) { v = nu++; id.set(k, v); } of[i] = v; }
  const ix = g.index ? g.index.array : null, nt = (ix ? ix.length : n) / 3, tri = (k) => (ix ? ix[k] : k);
  const part = new Int8Array(n).fill(-1), T = new Float32Array(n), TH = new Float32Array(n), R = new Float32Array(n), W = new Float32Array(n), R0 = new Float32Array(n), used = [];
  PARTS.forEach((p, pi) => {
    const nb = Math.ceil((p.t1 - p.t0) / STEP) + 1, A = Array.from({ length: nb }, () => Array.from({ length: K }, () => new Float64Array(K))), Y = Array.from({ length: nb }, () => new Float64Array(K)), reach = Math.ceil(p.sig * 2.5 / STEP), seen = new Uint8Array(nu); let any = 0;
    for (let i = 0; i < n; i++) { if (!skin(i)) continue; const c = p.at(X[i * 3], X[i * 3 + 1], X[i * 3 + 2]); if (!c) continue; part[i] = pi; T[i] = c[0]; TH[i] = Math.atan2(c[1], c[2]); R[i] = Math.hypot(c[1], c[2]); W[i] = c[3]; any++; if (seen[of[i]]) continue; seen[of[i]] = 1; basis(TH[i], b); const j0 = Math.round((c[0] - p.t0) / STEP);
      for (let j = Math.max(0, j0 - reach); j <= Math.min(nb - 1, j0 + reach); j++) { const d = (p.t0 + j * STEP - c[0]) / p.sig, w = Math.exp(-0.5 * d * d); for (let u = 0; u < K; u++) { Y[j][u] += w * b[u] * R[i]; for (let v = 0; v < K; v++) A[j][u][v] += w * b[u] * b[v]; } } }
    if (!any) return; const C = A.map((M, j) => { for (let u = 1; u < K; u++) M[u][u] += 1e-3 * (M[0][0] + 1e-6); M[0][0] += 1e-9; return solve(M.map((r) => Array.from(r)), Array.from(Y[j])); });
    for (let i = 0; i < n; i++) { if (part[i] !== pi) continue; const f = Math.max(0, Math.min(nb - 1.001, (T[i] - p.t0) / STEP)), j = Math.floor(f), k = f - j; basis(TH[i], b); let r = 0; for (let u = 0; u < K; u++) r += b[u] * (C[j][u] * (1 - k) + C[j + 1][u] * k); R0[i] = Math.max(0.004, r); }
    used.push(pi);
  });
  const P0 = Uint16Array.from(pa), N0 = Int8Array.from(na), Y1 = new Float32Array(n * 3), acc = new Float32Array(nu * 3);
  // 強さ s の時の場所
  const place = (s, out) => { out.set(X); for (let i = 0; i < n; i++) { const pi = part[i]; if (pi < 0 || W[i] <= 0) continue; const r = R[i] + (s - 1) * W[i] * (R[i] - R0[i]), q = PARTS[pi].back(X[i * 3], X[i * 3 + 1], X[i * 3 + 2], T[i], Math.sin(TH[i]) * r, Math.cos(TH[i]) * r); out[i * 3] = q[0]; out[i * 3 + 1] = q[1]; out[i * 3 + 2] = q[2]; } return out; };
  const normals = (Q, out) => { acc.fill(0); for (let t = 0; t < nt; t++) { const a = tri(t * 3), c = tri(t * 3 + 1), d = tri(t * 3 + 2); if (part[a] < 0 && part[c] < 0 && part[d] < 0) continue; const ux = Q[c * 3] - Q[a * 3], uy = Q[c * 3 + 1] - Q[a * 3 + 1], uz = Q[c * 3 + 2] - Q[a * 3 + 2], vx = Q[d * 3] - Q[a * 3], vy = Q[d * 3 + 1] - Q[a * 3 + 1], vz = Q[d * 3 + 2] - Q[a * 3 + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const v of [a, c, d]) { const o = of[v] * 3; acc[o] += x; acc[o + 1] += y; acc[o + 2] += z; } }
    for (let i = 0; i < n; i++) { const o = of[i] * 3, l = Math.hypot(acc[o], acc[o + 1], acc[o + 2]) || 1; out[i * 3] = acc[o] / l; out[i * 3 + 1] = acc[o + 1] / l; out[i * 3 + 2] = acc[o + 2] / l; } return out; };
  const NA = normals(X, new Float32Array(n * 3)), NB = normals(place(0, Y1), new Float32Array(n * 3)); // 焼いた形の面の向き、なめらかな筒の面の向き
  // 面の向きがもとの形と合わない点（裏がえしの面など）は、向きを変えない
  const flip = new Uint8Array(n); for (let i = 0; i < n; i++) if (NA[i * 3] * N0[i * 3] + NA[i * 3 + 1] * N0[i * 3 + 1] + NA[i * 3 + 2] * N0[i * 3 + 2] < 0) flip[i] = 1;
  let now = 1;
  return { parts: used.map((i) => PARTS[i].name), get s() { return now; },
    set(s) { if (s === now) return; now = s; place(s, Y1); for (let i = 0; i < n; i++) { if (part[i] < 0 || W[i] <= 0) continue;
      for (let k = 0; k < 3; k++) pa[i * 3 + k] = Math.max(0, Math.min(65535, Math.round((Y1[i * 3 + k] - (k ? k > 1 ? lo.z : lo.y : lo.x)) / (k ? k > 1 ? sz.z : sz.y : sz.x) * 65535)));
      if (s === 1) { for (let k = 0; k < 3; k++) { pa[i * 3 + k] = P0[i * 3 + k]; na[i * 3 + k] = N0[i * 3 + k]; } continue; }
      const f = (flip[i] ? -1 : 1) * (1 - s) * W[i] * 127; let x = N0[i * 3] + f * (NB[i * 3] - NA[i * 3]), y = N0[i * 3 + 1] + f * (NB[i * 3 + 1] - NA[i * 3 + 1]), z = N0[i * 3 + 2] + f * (NB[i * 3 + 2] - NA[i * 3 + 2]); const l = Math.hypot(x, y, z) || 1; na[i * 3] = Math.round(x / l * 127); na[i * 3 + 1] = Math.round(y / l * 127); na[i * 3 + 2] = Math.round(z / l * 127); }
      P.needsUpdate = true; N.needsUpdate = true; } };
}
// 段階（0〜4）と強さ。3＝いままでの形
export const LEVELS = [0, 0.34, 0.67, 1, 1.35], NAMES = ['なめらか', 'うっすら', 'ひかえめ', 'はっきり', '強め'];
// 人（hero.js の make(id) の返す物）の体と輪郭線を分ける。set(段階)。段階は小数でもよい（1.5 など）
export function relief(h) {
  const seen = new Set(), L = [], mats = [], flex = [];
  h.root.traverse((m) => { if (!m.isMesh || !m.geometry.attributes.shade || !m.material.uniforms || !m.material.uniforms.uLo) return; const u = m.material.uniforms; if (u.uDef && !mats.includes(u.uDef)) mats.push(u.uDef); if (u.uFlex && !flex.includes(u.uFlex)) flex.push(u.uFlex); const g = m.geometry, P = g.attributes.position; if (seen.has(P)) return; seen.add(P); const S = g.attributes.shade, sw = g.attributes.sway;
    L.push(soften(g, u.uLo.value, u.uSz.value, (i) => !(sw && sw.getX(i) > 0) && Math.hypot(S.getX(i) - TON[0], S.getY(i) - TON[1], S.getZ(i) - TON[2]) < 0.03)); });
  const def0 = mats.map((u) => u.value), at = (v) => { v = Math.max(0, Math.min(4, v)); const i = Math.min(3, Math.floor(v)); return LEVELS[i] + (LEVELS[i + 1] - LEVELS[i]) * (v - i); }; let lv = 3;
  return { get level() { return lv; }, set(v) { lv = v; const s = at(v); L.forEach((q) => q.set(s)); mats.forEach((u, i) => (u.value = def0[i] * s)); return s; },
    // 走って力が入った筋肉の所だけ、影の起伏を足す（k＝0〜1。形は変えない）
    flex(k) { flex.forEach((u, i) => (u.value = def0[i] * k)); } };
}
