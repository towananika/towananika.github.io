// 道：1500m。125mの場所を12こ、コースごとの見せ場（折り返し・トンネルなど）に合わせてならべる。画面なし・node でも動く
// 2026-12-24 本人「１５００にしよ」「このゲームの特徴なら、カーブ、高低など非定型トラックであること」→ カーブのきつさ・上りと下り・道はばも、場所ごとに毎回変わる
// 2026-12-24 本人「１，２やろう」（作戦を選ぶ・道が毎回変わって少しだけ先に見える）。8人が一度に走る（「８人に変更」）
(function (root) {
  'use strict';
  const PART = 125, HALF = 4.6, S0 = -110, DS = 0.5, TURN = 4.6, // TURN＝折り返しの、まん中の線の半径（m）
    clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const rng = (seed) => { let s = (seed * 48271) % 2147483647 || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r(); return r; };
  // n＝名前、w＝走れる道のはば（まん中から）、turn＝曲がる角度、up＝高さの変わり方。w・turn・up は、場所ごとに少しずつ変わる
  const KIND = {
    town: { n: '駅前', hint: '広くて、まっすぐ。速さがそのまま出る', w: 4.2 },
    river: { n: '川ぞい', hint: '先頭の子だけが、風を受ける', w: 3.6, head: 3.2 },
    bridge: { n: '橋', hint: 'せまくて、うしろからは抜きにくい', w: 2.1, side: 4.2 },
    hill: { n: '坂', hint: '上りは力の残っている子、下りは思いきって走る子', w: 3.4 },
    curve: { n: '急カーブ', hint: 'うしろの子は外を回るので、遠くなる', w: 3.6 },
    uturn: { n: '折り返し', hint: 'コーンを回って、来た道をもどる。いちど止まりそうになり、もう一度上げる', w: 3 },
    tunnel: { n: 'トンネル', hint: '風がない。ぬけた先で、空がひらく', w: 3.3 }
  }, KK = Object.keys(KIND);
  // コースごとの見せ場（本人 2026-12-24「Uターンなど、トラックをダイナミックにする」「いいね。コースごとに」）。t＝1つ目の折り返しの向き（右1・左-1）。毎回、左右・高さ・風・まん中の並びが少しずつ変わる
  // alt＝毎回変わる場所と、その出やすさ。show＝画面に出す区間（m）。ほかは時間をとばす
  // 折り返しの前後はまっすぐ → はなれるように曲がる。行きと帰りは、道1つぶんをはさんですれちがう
  const COURSE = {
    station: { n: '駅前の折り返し', parts(r, t) { const z = (a, b) => a + (b - a) * r(), f1 = r() < 0.5 ? 1 : -1, f2 = r() < 0.5 ? 1 : -1, a1 = z(1.05, 1.3), a2 = z(1.05, 1.3); return [
      ['town', 0, 0, -t], r() < 0.6 ? ['river', t * z(0.3, 0.5), 0, -t] : ['town', t * z(0.2, 0.4), z(-1.5, 1.5), -t], ['town', 0, z(-1, 1), -t], ['uturn', t * Math.PI, 0, -t], ['curve', -t * a1, 0, -t],
      ['hill', t * z(-0.2, 0.2), f1 * z(6, 9), -t], ['tunnel', t * z(-0.15, 0.15), 0, t], ['hill', 0, f2 * z(6, 9), t], ['uturn', -t * Math.PI, 0, t], ['curve', t * a2, 0, t],
      r() < 0.6 ? ['bridge', 0, 0, t] : ['river', -t * z(0.25, 0.45), 0, t], ['town', 0, z(0.5, 2.5), t]]; }, alt: { 1: { river: 0.6, town: 0.4 }, 5: { hill: 0.5, down: 0.5 }, 7: { hill: 0.5, down: 0.5 }, 10: { bridge: 0.6, river: 0.4 } }, show: [[-9, 100], [410, 470], [824, 874], [1026, 9999]] }
  };
  // seed → 道。どんな道かは、走るまで分からない（本人 2026-12-25「マップは予めわからない」）。seen＝走る前に見せる場所＝なし
  function pick(seed, id) {
    const r = rng(seed), c = COURSE[id || 'station'], t = r() < 0.5 ? 1 : -1, seg = c.parts(r, t).map(([k, turn, up, cam]) => ({ k, turn, up, cam, w: KIND[k].w * (k === 'bridge' ? 0.95 + 0.25 * r() : k === 'uturn' ? 1 : 0.86 + 0.28 * r()) })); for (let i = Object.keys(c.alt).length; i > 2; i--) r(); // 前は2か所だけかくした。同じ番号で同じ道になるように、数だけ進める
    return { id: id || 'station', name: c.n, parts: seg.map((q) => q.k), seg, show: c.show, shown: c.show.reduce((q, [a, b]) => q + Math.min(b, PART * seg.length) - a, 0), alt: c.alt, seen: [], wind: 0.75 + r() * 0.5, blow: r() < 0.5 ? 1 : -1 };
  }
  function make(seed, id) {
    const p = pick(seed, id); p.sub = p.seg.map((q) => q.k === 'hill' && q.up < 0 ? 'down' : q.k); const N = p.parts.length, L = PART * N, S1 = L + 190, n = Math.round((S1 - S0) / DS) + 1, X = new Float64Array(n), Y = new Float64Array(n), Z = new Float64Array(n), H = new Float64Array(n), K = new Float64Array(n), W = new Float64Array(n);
    const dirs = p.seg.map((q) => q.turn < 0 ? -1 : 1), iOf = (s) => clamp(Math.floor(s / PART), 0, N - 1), curv = (s) => { if (s < 0 || s >= L) return 0; const i = iOf(s), q = p.seg[i], u = s / PART - i; if (q.k === 'uturn') { const l = Math.PI * TURN / PART, e = 5 / PART; return q.turn / (PART * l) * ss((u - 0.5 + l / 2 + e / 2) / e) * ss((0.5 + l / 2 + e / 2 - u) / e); } const tight = q.k === 'curve', a = tight ? 0.2 : 0.06, b = tight ? 0.8 : 0.94, e = tight ? 0.12 : 0.18; return q.turn / (PART * (b - a - e)) * ss((u - a) / e) * ss((b - u) / e); };
    const slope = (s) => { if (s < 0 || s >= L) return 0; const i = iOf(s), q = p.seg[i], u = s / PART - i; return q.up / (PART * 0.8) * ss(u / 0.2) * ss((1 - u) / 0.2); };
    let x = 0, y = 0, z = 0, h = 0; const at0 = Math.round(-S0 / DS); for (let i = at0; i < n; i++) { const s = S0 + i * DS; X[i] = x; Y[i] = y; Z[i] = z; H[i] = h; K[i] = curv(s); h += (curv(s) + curv(s + DS)) / 2 * DS; x += Math.sin(h - curv(s) * DS / 2) * DS; z += Math.cos(h - curv(s) * DS / 2) * DS; y += slope(s + DS / 2) * DS; } for (let i = 0; i < at0; i++) Z[i] = S0 + i * DS;
    for (let i = 0; i < n; i++) { const s = S0 + i * DS, w = (q) => q < 0 || q >= L ? 4.2 : p.seg[iOf(q)].w; let a = 0, c = 0; for (let q = -9; q <= 9; q += 3) { a += w(s + q); c++; } W[i] = a / c; } // はばは、なめらかに変わる
    // 風（m/秒）。川ぞいは向かい風、橋は横風、急な坂の上は少し。町の中は、家がよけてくれる。強さは夜ごとに少しちがう
    const HW = new Float64Array(n), SW = new Float64Array(n); for (let i = 0; i < n; i++) { const s = S0 + i * DS; let a = 0, b = 0; for (let q = -12; q <= 12; q += 4) { const k = s + q < 0 || s + q >= L ? {} : KIND[p.parts[iOf(s + q)]]; a += (k.head || 0) / 7; b += (k.side || 0) / 7; } HW[i] = a * p.wind; SW[i] = b * p.wind * p.blow; }
    const get = (A, s) => { const f = clamp((s - S0) / DS, 0, n - 1.001), i = Math.floor(f); return A[i] + (A[i + 1] - A[i]) * (f - i); };
    // ほかの区間の道まで、どれだけ空いているか（折り返しの行きと帰りの間に、家や木を建てないため）
    const near = (x, z, s) => { let d = 1e9; for (let q = -84; q < L + 60; q += 4) { if (Math.abs(q - s) < 9) continue; const a = get(X, q) - x, b = get(Z, q) - z, e = a * a + b * b; if (e < d && (Math.abs(q - s) > 60 || e < 0.45 * (q - s) * (q - s))) d = e; } return Math.sqrt(d); };
    // とびこえる水たまり（本人 2026-12-25「現実的なジャンプも追加」「水たまりではねるように」）：道いっぱいに広がる。len＝進む向きの長さ（m）。画面に出す区間だけに置く
    const hr = rng(seed * 7 + 3), hop = (s) => ({ s: Math.round((s + (hr() - 0.5) * 6) * 10) / 10, len: 2.1 + 0.4 * hr() });
    p.hops = [hop(86), hop(PART * (N - 3) + 14), hop(PART * (N - 2) + 58), hop(L - 77)];
    return Object.assign(p, { camSide: (s) => p.seg[iOf(s)].cam, near, TURN, seed, N, L, PART, S0, S1, dirs, iOf, kindAt: (s) => p.parts[iOf(s)], half: (s) => get(W, s), curv: (s) => get(K, s), headwind: (s) => get(HW, s), sidewind: (s) => get(SW, s), slope, head: (s) => get(H, s), y: (s) => get(Y, s),
      // 道の上の場所（s＝進んだ長さ、x＝右へ、h＝高さ）→ 世界の場所
      at: (s, x, h, out) => { const a = get(H, s); out = out || [0, 0, 0]; out[0] = get(X, s) + Math.cos(a) * (x || 0); out[1] = get(Y, s) + (h || 0); out[2] = get(Z, s) - Math.sin(a) * (x || 0); return out; } });
  }
  root.LightCourse = { PART, HALF, TURN, KIND, KK, COURSE, pick, make, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightCourse;
})(typeof window !== 'undefined' ? window : globalThis);
