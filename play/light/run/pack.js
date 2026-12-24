// 光の駅伝：12人（4人×3チーム）が一度に走る。画面なし・node でも動く。確かめ：node play/tools/run-pack12-sim.js
// 決まっていること（本人 2026-12-24）：12人が一度に走る、4人×3チーム、作戦を4人に1つずつ選ぶ、道は毎回変わり2か所だけ先に見える、適性を入れる、走行中は操作なし
(function (root) {
  'use strict';
  const C = root.LightCourse || require('./course.js'), { rng, KIND, PART, L } = C, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const nrm = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const PLAN = { lead: '先に逃げる', follow: '中で待つ', late: '最後に追いこむ' }, PK = Object.keys(PLAN), STAT = { sp: '速さ', st: '体力', gu: 'ねばり', wi: '賢さ', he: '心' };
  // id, 作戦の得意・苦手, 場所の得意・苦手
  const WHO = [['coco', 'follow', 'lead', 'town', 'bridge'], ['sora', 'lead', 'late', 'river', 'town'], ['yuna', 'lead', 'follow', 'hill', 'river'], ['rina', 'late', 'lead', 'bridge', 'hill'],
    ['toki', 'lead', 'follow', 'town', 'hill'], ['mata', 'lead', 'late', 'town', 'bridge'], ['tou', 'follow', 'late', 'river', 'town'], ['mori', 'late', 'lead', 'hill', 'river'],
    ['haru', 'follow', 'late', 'bridge', 'town'], ['mio', 'late', 'lead', 'river', 'bridge'], ['biri', 'late', 'lead', 'hill', 'town'], ['kagami', 'follow', 'lead', 'town', 'hill']];
  const P = { v: [7.6, 0.187], tau: 1.25, last: 0.075, // 最後の60mは、全員がもう1段上げる（だれも得をしない）
     tank: [0.823, 0.158], use: 3.2, dry: 0.626, fade: 0.13, guts: 0.825, draft: 0.9, mate: 0.83, press: 0.103, kick: 0.347, will: 0.086, form: 0.009, fitHi: 0.96, fitLo: 1.04, placeHi: 1.028, placeLo: 0.967, up: 1.065, down: 0.95, lead: 1.003, late: 1.036, hold: 0.95,
    kind: { town: { sp: 1.6 }, river: { use: 1.07, good: 'follow', bad: 'lead' }, bridge: { press: 2.2, use: 0.97, calm: 1, good: 'lead', bad: 'late' }, hill: { use: 1.05, will: 1.9, slow: 0.955, good: 'late', bad: 'lead' }, curve: { slow: 0.975, good: 'lead', bad: 'late' } } };
  const roll = (r) => { const n = () => Math.round(40 + 40 * (r() + r()) / 2); return { sp: n(), st: n(), gu: n(), wi: n(), he: n() }; };

  // run：12人の { s: ステータス, plan }。course：LightCourse.make() の道
  function create(seed, run, course) {
    const r = rng(seed), A = run.map((q, k) => { const w = WHO[k]; return { k, id: w[0], team: k >> 2, s: q.s, plan0: q.plan, plan: q.plan, w, x: 0, lat: 0, lv: 0, v: 0, a: 0, react: 0, tank: P.tank[0] + P.tank[1] * q.s.st / 100, pain: 0, will: 0, e: 1, form: 1 + nrm(r) * P.form, pref: (r() - 0.5) * 0.8, rk: 0, ah: 99, fin: 0, place: 0, behind: {} }; });
    // ならび順：3チームが1人ずつ、交互に
    const slot = [0, 4, 8, 1, 5, 9, 2, 6, 10, 3, 7, 11]; slot.forEach((k, i) => { A[k].lat = (i - 5.5) * 0.74; }); for (const a of A) a.react = 0.13 + r() * 0.09 + (100 - a.s.wi) / 100 * 0.05;
    const o = { A, t: 0, n: 0, end: 0, ev: [], course, seed, order: A.slice(), marks: [] };
    o.step = (dt) => {
      o.t += dt; const X = A.map((a) => a.x), Y = A.map((a) => a.lat), VV = A.map((a) => a.v);
      for (const a of A) {
        const s = a.s, u = a.x / L; if (a.fin) { const stop = L + 14.2 - (a.place || 12) * 0.78, left = stop - a.x; // 着いた順に、奥から止まる
          a.a = left > 0.05 ? -a.v * a.v / (2 * left) : -9; a.v = Math.max(0, a.v + a.a * dt); if (a.v < 0.25) a.v = 0; a.x += a.v * dt; const to = (((a.place || 12) - 1) % 4 - 1.5) * 1.75; a.lat += clamp((to - a.lat) * 0.9, -1, 1) * Math.min(1, a.v / 3) * dt; continue; }
        if (o.t < a.react) { a.a = 0; continue; }
        const id = course.kindAt(a.x), pl = P.kind[id]; let ah = 99, mate = -1, near = 0, wall = 99, wv = 0; for (let j = 0; j < 12; j++) { if (j === a.k) continue; const d = X[j] - X[a.k], g = Math.abs(Y[j] - Y[a.k]); const own = j >> 2 === a.team; if (d > 0.3 && g < 1.6) { if (d < ah) ah = d; if (own && d < 3.6 && (mate < 0 || d < X[mate] - X[a.k])) mate = j; } if (!own && d > -1 && d < 4) near++; if (d > 0 && d < 1.7 && g < 0.5 && d < wall) { wall = d; wv = VV[j]; } } a.ah = ah;
        const even = () => clamp(Math.pow(Math.max(0.02, a.tank - 0.06) / Math.max(0.03, 1 - u), 1 / P.use), 0.9, 1.07 + 0.08 * s.sp / 100);
        let e = a.plan === 'lead' ? (u < 0.42 ? 1.03 : even()) : a.plan === 'late' ? (u < 0.6 ? P.hold : even()) : (u < 0.68 && ah < 6 ? clamp(1 + (ah - 1.6) * 0.03, 0.94, 1.06) : even()); a.e += (e - a.e) * Math.min(1, dt * 2.2); e = a.e;
        let m = (pl.use || 1) * (a.plan === a.w[1] ? P.fitHi : a.plan === a.w[2] ? P.fitLo : 1); if (mate >= 0) a.behind[mate] = (a.behind[mate] || 0) + dt; if (ah < 3.6) m *= mate >= 0 ? P.mate : P.draft; // 前の子が風をよける。同じチームの子なら、もっと楽
         if (u > 0.6) m *= 1 - P.kick * s.sp / 100; if (near > 1) m *= 1 + P.press * (pl.press || 1) * (1 - (pl.calm ? s.wi : s.he) / 100) * Math.min(1, near / 3);
        const go = clamp(a.v / 6, 0, 1); a.tank = Math.max(0, a.tank - Math.pow(e, P.use) * m * go * a.v * dt / L); a.pain = ss((P.dry - a.tank) / P.dry); a.will = u > 0.7 ? a.pain * s.he / 100 : 0;
        const base = (P.v[0] + P.v[1] * (0.5 + (s.sp / 100 - 0.5) * (pl.sp || 1))) * (pl.slow || 1) * (id === a.w[3] ? P.placeHi : id === a.w[4] ? P.placeLo : 1) * (pl.good === a.plan ? P.up : pl.bad === a.plan ? P.down : 1) * (a.plan === 'lead' ? P.lead : a.plan === 'late' && u > 0.6 ? P.late : 1);
        let want = base * a.form * e * (1 - a.pain * P.fade * (1 - P.guts * s.gu / 100) + a.will * P.will * (pl.will || 1)); if (wall < 1.25) want = Math.min(want, wv + (wall - 0.85) * 1.2); // 前がふさがっていると、すぐには抜けない
        want *= 1 + P.last * ss((u - 0.85) / 0.06); a.a = clamp((want - a.v) / (want > a.v ? P.tau : 0.5), -3, 5.6); a.v = Math.max(0, a.v + a.a * dt); const kp = course.curv(a.x), adv = a.v * dt / Math.max(0.85, 1 - kp * a.lat); a.x += adv;
        // 横の動き：曲がり角の内がわへ寄りながら、となりとぶつからない。前がふさがったら、あいている側へ出る
        const hw = course.half(a.x + 3) - 0.3, ahead = course.curv(a.x + 9); let to = clamp(clamp(ahead * 90, -1, 1) * hw * 0.62 + a.pref * hw, -hw, hw); if (a.x < 26) to = a.lat + (to - a.lat) * ss((a.x - 6) / 20);
        if (wall < 1.7 && want >= wv - 0.1) { const f = (g) => { let n = 0; for (let j = 0; j < 12; j++) if (j !== a.k && X[j] - X[a.k] > -0.8 && X[j] - X[a.k] < 3.2 && Math.abs(Y[j] - g) < 0.62) n++; return n + (Math.abs(g) > hw ? 9 : 0); }, l = f(a.lat - 0.85), q = f(a.lat + 0.85); to = a.lat + (l < q || (l === q && a.pref < 0) ? -1 : 1) * 0.9; }
        let f = clamp((to - a.lat) * 1.5, -1.1, 1.1); for (let j = 0; j < 12; j++) { if (j === a.k) continue; const d = X[j] - X[a.k], g = Y[a.k] - Y[j]; if (Math.abs(d) < 1.1 && Math.abs(g) < 0.68) f += (g > 0 || (g === 0 && a.k > j) ? 1 : -1) * (0.68 - Math.abs(g)) * 5 * (1 - Math.abs(d) / 1.1); }
        if (a.x < 5) f *= a.x / 5; a.lv += (f - a.lv) * Math.min(1, dt * 5); a.lat = clamp(a.lat + a.lv * dt, -hw - 0.1, hw + 0.1);
        if (a.x >= L) { a.fin = o.t - (a.x - L) / Math.max(1, a.v); a.x = Math.max(a.x, L); o.n++; }
      }
      o.order.sort((p, q) => (p.fin && q.fin ? p.fin - q.fin : p.fin ? -1 : q.fin ? 1 : q.x - p.x)); o.order.forEach((a, i) => { if (!a.fin && a.rk && i + 1 < a.rk && o.t > 3) o.ev.push({ k: 'over', id: a.id, i: a.k, to: i + 1, t: o.t }); if (a.fin && !a.place) { a.place = i + 1; o.ev.push({ k: 'goal', id: a.id, i: a.k, place: a.place, t: o.t }); } a.rk = i + 1; });
      while (o.marks.length < 4 && o.order[5].x >= PART * (o.marks.length + 1)) o.marks.push(A.map((a) => a.rk)); // 場所ごとの順位（6番目の子が着いた時）
      if (o.n === 12 && !o.end) o.end = o.t; return o; };
    o.winner = () => winner(A.map((a) => a.fin || 999)); return o;
  }
  // 勝ち：いちばん先に着いた子のチーム（本人 2026-12-24「試合は試合である。」）。best＝チームごとの、いちばん良い順位
  function winner(t) { const o = t.map((x, k) => [x, k]).sort((a, b) => a[0] - b[0]), best = [12, 12, 12]; o.forEach(([, k], i) => { best[k >> 2] = Math.min(best[k >> 2], i + 1); }); return { team: o[0][1] >> 2, first: o[0][1], best }; }
  const play = (seed, run, course, dt) => { const o = create(seed, run, course); while (!o.end && o.t < 200) o.step(dt || 1 / 20); return o; };
  // 相手の組：ステータスは毎回ちがう。6割は、得意な作戦で来る
  function rivals(seed) { const r = rng(seed); return WHO.slice(4).map((w) => ({ s: roll(r), plan: r() < 0.6 ? w[1] : PK[Math.floor(r() * 3)] })); }
  // 走り終わったあと：同じ夜をもう一度、1人の作戦だけ変えて走らせてみる。チームのいちばん良い着順（同じなら、1着との差）が、いちばん良くなる1つを返す
  function other(seed, run, course) { const val = (q) => { const t = play(seed, q, course).A.map((a) => a.fin), w = winner(t); return { w, d: Math.min(...t.slice(4)) - Math.min(...t.slice(0, 4)) }; }, b = val(run); let best = null; for (let k = 0; k < 4; k++) for (const p of PK) { if (p === run[k].plan) continue; const q = run.slice(); q[k] = { s: run[k].s, plan: p }; const v = val(q); if (!best || v.d > best.gap) best = { k, plan: p, gap: v.d, d: v.d - b.d, win: v.w.team === 0 }; } return best; }
  // 遊ぶ人への目安：得意・苦手と、見えている場所だけから
  const TIP = { lead: { town: 0.09, river: -1, bridge: 0.69, hill: -0.41, curve: 0.64 }, follow: { town: 0, river: 0, bridge: 0, hill: 0, curve: 0 }, late: { town: 0.19, river: -0.31, bridge: -0.36, hill: 0.84, curve: -0.34 } };
  const suit = (k, seen, fit) => PK.map((p) => [(fit === false ? 0 : p === WHO[k][1] ? 0.42 : p === WHO[k][2] ? -0.44 : 0) + seen.reduce((t, q) => t + TIP[p][q], 0), p]).sort((a, b) => b[0] - a[0])[0][1];
  root.LightPack = { P, PLAN, PK, STAT, WHO, roll, rivals, create, play, winner, other, suit, TIP, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightPack;
})(typeof window !== 'undefined' ? window : globalThis);
