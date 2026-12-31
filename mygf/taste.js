// 好みの学習（画面なし。node でも動く）。
// 1人の魅力 u = 5つの特徴の重み w・x ＋ その人だけの分 e。2択の答えから u を推定し、
// 「まだ分からないが、1番かもしれない2人」を次に出す（1番の人 と、トンプソン抽出で選んだ相手）。
(function (g) {
  const SW = 1.6, SE = 1.2, N1 = 8, TOTAL = 16; // 重みと e のばらつき・初めての2人を出す回数・ふつうの回数
  const sig = z => 1 / (1 + Math.exp(-z));
  function inv(A) {
    const n = A.length, M = A.map((r, i) => r.concat(r.map((_, j) => +(i === j))));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      const d = M[c][c]; for (let j = 0; j < 2 * n; j++) M[c][j] /= d;
      for (let r = 0; r < n; r++) if (r !== c && M[r][c]) { const f = M[r][c]; for (let j = 0; j < 2 * n; j++) M[r][j] -= f * M[c][j]; }
    }
    return M.map(r => r.slice(n));
  }
  function chol(A) {
    const n = A.length, L = A.map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
      let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k];
      L[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-9)) : s / L[j][j];
    }
    return L;
  }
  const gauss = rnd => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());

  // log = [[a, b, y]]  a・b は PEOPLE の番号、y は a を選んだら 1、b なら 0、えらべない 0.5
  function fit(X, log) {
    const n = X.length, k = X[0].length, D = k + n;
    const row = i => { const r = Array(D).fill(0); X[i].forEach((v, j) => { r[j] = v * SW; }); r[k + i] = SE; return r; };
    const R = X.map((_, i) => row(i));
    const Z = log.map(([a, b]) => R[a].map((v, j) => v - R[b][j]));
    let th = Array(D).fill(0), C;
    for (let it = 0; it < 8; it++) { // ニュートン法（事前分布は平均0・分散1）
      const G = th.map(v => -v), H = th.map((_, i) => th.map((__, j) => +(i === j)));
      Z.forEach((z, q) => {
        const p = sig(z.reduce((s, v, j) => s + v * th[j], 0)), e = log[q][2] - p, w = p * (1 - p);
        for (let i = 0; i < D; i++) if (z[i]) { G[i] += e * z[i]; for (let j = 0; j < D; j++) if (z[j]) H[i][j] += w * z[i] * z[j]; }
      });
      C = inv(H); let mx = 0;
      th = th.map((v, i) => { const d = C[i].reduce((s, c, j) => s + c * G[j], 0); mx = Math.max(mx, Math.abs(d)); return v + d; });
      if (mx < 1e-4) break;
    }
    const u = R.map(r => r.reduce((s, v, j) => s + v * th[j], 0));
    return { u, w: th.slice(0, k), sd: C.slice(0, k).map((r, i) => Math.sqrt(r[i])), th, C, R };
  }
  function sampler(f, rnd) {
    const L = chol(f.C);
    return () => { const z = f.th.map(() => gauss(rnd)); const t = f.th.map((m, i) => m + L[i].reduce((s, v, j) => s + v * z[j], 0)); return f.R.map(r => r.reduce((s, v, j) => s + v * t[j], 0)); };
  }
  const top = u => u.indexOf(Math.max(...u));

  // 次の2人。はじめの N1 回は初めての2人。そのあとは、いまの1番と、それを抜くかもしれない人（まだ出ていない人も、特徴から見こみがあれば出る）。
  function next(X, log, rnd = Math.random) {
    const n = X.length, seen = new Set(log.flatMap(l => [l[0], l[1]]));
    const flip = (a, b) => rnd() < 0.5 ? [a, b] : [b, a];
    const un = X.map((_, i) => i).filter(i => !seen.has(i));
    if (log.length < N1 && un.length > 1) { const a = un.splice(Math.floor(rnd() * un.length), 1)[0]; return flip(a, un[Math.floor(rnd() * un.length)]); }
    const f = fit(X, log), draw = sampler(f, rnd);
    const cnt = (a, b) => log.filter(l => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a)).length;
    const best = top(f.u); // いまの1番と、それを抜くかもしれない人
    const last = log[log.length - 1] || [];
    for (let t = 0; t < 200; t++) {
      const a = t < 100 ? best : top(draw()), b = top(draw());
      if (a === b || cnt(a, b)) continue;
      if (t < 60 && last.includes(a) && last.includes(b)) continue;
      return flip(a, b);
    }
    const o = f.u.map((v, i) => [v, i]).sort((p, q) => q[0] - p[0]).map(p => p[1]);
    for (let s = 1; s < 2 * n; s++) for (let i = 0; i < n; i++) { const j = s - i; if (j > i && j < n && !cnt(o[i], o[j])) return flip(o[i], o[j]); }
    return flip(o[0], o[1]);
  }
  // 結果：順位と、特徴ごとの好み（強さ2=はっきり、1=やや、0=こだわりなし）
  // Q・mind は性格（答えた時だけ）。mind = [1, -1, 0, …]。見た目が主で、性格は1つ合うごとに標準偏差の半分を足す。
  function result(X, log, Q, mind) {
    const f = fit(X, log), m = f.u.reduce((s, v) => s + v, 0) / f.u.length, sd = Math.sqrt(f.u.reduce((s, v) => s + (v - m) ** 2, 0) / f.u.length) || 1;
    const t = f.u.map((v, i) => v / sd + (mind ? 0.5 * mind.reduce((s, a, k) => s + a * Q[i][k], 0) : 0));
    return { rank: t.map((v, i) => i).sort((a, b) => t[b] - t[a]), axes: f.w.map((w, i) => { const z = Math.abs(w) / f.sd[i]; return { w, level: z > 1.3 ? 2 : z > 0.6 ? 1 : 0 }; }) };
  }
  const o = { fit, next, result, N1, TOTAL };
  if (typeof module !== 'undefined') module.exports = o; else g.Taste = o;
})(this);
