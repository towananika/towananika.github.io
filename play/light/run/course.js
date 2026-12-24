// 道：5種類の場所から4つを、毎回ちがう順でならべる。1つ105m、ぜんぶで420m。画面なし・node でも動く
// 2026-12-24 本人「１，２やろう」（作戦を選ぶ・道が毎回変わって少しだけ先に見える）、12人が一度に走る
(function (root) {
  'use strict';
  const PART = 105, N = 4, L = PART * N, HALF = 4.6, S0 = -110, S1 = L + 190, DS = 1, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const rng = (seed) => { let s = (seed * 48271) % 2147483647 || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r(); return r; };
  // n＝名前、w＝走れる道のはば（まん中から）、turn＝曲がる角度、up＝のぼる高さ
  const KIND = {
    town: { n: '駅前', hint: '広くて、まっすぐ。速さがそのまま出る', w: 4.2, turn: 0.10, up: 0 },
    river: { n: '川ぞい', hint: '先頭の子だけが、風を受ける', w: 3.6, turn: 0.5, up: 0 },
    bridge: { n: '橋', hint: 'せまくて、うしろからは抜きにくい', w: 1.75, turn: 0, up: 0 },
    hill: { n: '坂', hint: '力が残っている子が、のぼれる', w: 3.4, turn: 0.28, up: 6.2 },
    curve: { n: '急カーブ', hint: 'うしろの子は外を回るので、遠くなる', w: 3.6, turn: 1.45, up: 0 }
  }, KK = Object.keys(KIND);
  // seed → 場所のならび。となりどうしは別の場所、同じ場所は2回まで。橋からは始めない（ならんだ12人が、けたにかくれるため）
  function pick(seed) { const r = rng(seed), out = []; while (out.length < N) { const k = KK[Math.floor(r() * KK.length)]; if (k !== (out.length ? out[out.length - 1] : 'bridge') && out.filter((q) => q === k).length < 2) out.push(k); } const a = Math.floor(r() * N), b = (a + 1 + Math.floor(r() * (N - 1))) % N; return { parts: out, seen: [a, b].sort((x, y) => x - y), dir: r() < 0.5 ? 1 : -1 }; }
  function make(seed, parts) {
    const p = pick(seed); if (parts) p.parts = parts; const n = Math.round((S1 - S0) / DS) + 1, X = new Float64Array(n), Y = new Float64Array(n), Z = new Float64Array(n), H = new Float64Array(n), K = new Float64Array(n), W = new Float64Array(n); let d = p.dir;
    const dirs = p.parts.map((k) => { const q = d; if (KIND[k].turn) d = -d; return q; }); // 曲がる向きは、交互に
    const iOf = (s) => clamp(Math.floor(s / PART), 0, N - 1), curv = (s) => { if (s < 0 || s >= L) return 0; const i = iOf(s), k = KIND[p.parts[i]], u = s / PART - i, tight = k.turn > 1, a = tight ? 0.2 : 0.06, b = tight ? 0.8 : 0.94, e = tight ? 0.12 : 0.18; return dirs[i] * k.turn / (PART * (b - a - e)) * ss((u - a) / e) * ss((b - u) / e); };
    const slope = (s) => { if (s < 0 || s >= L) return 0; const i = iOf(s), k = KIND[p.parts[i]], u = s / PART - i; return k.up / (PART * 0.8) * ss(u / 0.2) * ss((1 - u) / 0.2); };
    let x = 0, y = 0, z = 0, h = 0; const at0 = Math.round(-S0 / DS); for (let i = at0; i < n; i++) { const s = S0 + i * DS; X[i] = x; Y[i] = y; Z[i] = z; H[i] = h; K[i] = curv(s); h += (curv(s) + curv(s + DS)) / 2 * DS; x += Math.sin(h - curv(s) * DS / 2) * DS; z += Math.cos(h - curv(s) * DS / 2) * DS; y += slope(s + DS / 2) * DS; } for (let i = 0; i < at0; i++) Z[i] = S0 + i * DS;
    for (let i = 0; i < n; i++) { const s = S0 + i * DS, w = (q) => q < 0 || q >= L ? 4.2 : KIND[p.parts[iOf(q)]].w; let a = 0, c = 0; for (let q = -9; q <= 9; q += 3) { a += w(s + q); c++; } W[i] = a / c; } // はばは、なめらかに変わる
    const O = { X, Y, Z, H, K, W }, get = (A, s) => { const f = clamp((s - S0) / DS, 0, n - 1.001), i = Math.floor(f); return A[i] + (A[i + 1] - A[i]) * (f - i); };
    const wet = p.parts.indexOf('river'), base = wet < 0 ? (seed % 2 ? 1 : -1) : -dirs[wet]; // カメラを置く側。川ぞいは水の側（うしろに家が流れる）、ほかは同じ側のまま＝走る向きが画面で入れかわらない
    return Object.assign(p, { camSide: (s) => p.parts[iOf(s)] === 'river' ? -dirs[iOf(s)] : base, N, headwind: () => 0, sidewind: () => 0, seed, L, PART, S0, S1, dirs, iOf, kindAt: (s) => p.parts[iOf(s)], half: (s) => get(W, s), curv: (s) => get(K, s), slope, head: (s) => get(H, s), y: (s) => get(Y, s),
      // 道の上の場所（s＝進んだ長さ、x＝右へ、h＝高さ）→ 世界の場所
      at: (s, x, h, out) => { const a = get(H, s); out = out || [0, 0, 0]; out[0] = get(X, s) + Math.cos(a) * (x || 0); out[1] = get(Y, s) + (h || 0); out[2] = get(Z, s) - Math.sin(a) * (x || 0); return out; } });
  }
  root.LightCourse = { PART, N, L, HALF, KIND, KK, pick, make, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightCourse;
})(typeof window !== 'undefined' ? window : globalThis);
