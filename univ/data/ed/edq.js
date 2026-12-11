/* 次の版で講の小テストに問いを足す（2026-12-06、教養学科の科目を磨く ②。3問だと1問まちがえただけで67%になり、80の合格線では1問もまちがえられない。5問なら4問で80%）。
   使い方：data/ed/<科目>-<版>.js で TW_EDQ(科目id, '2027-01', { 講id: [[問い, 答え, [ちがう答え…]], …] }, { 講id: [[問い, 答え, [ちがう答え…]], …] })。
   いまの版（足す前）を TW_ED[科目][前の版] に写してから足すので、前の版で申請した学生には、これまでどおり3問が出る（app.js edApply）。
   足す問いの重み（star）は3（いまの問いと同じ。重みがちがうと1問のまちがいで80を割ることがある）。学習目標と80の合格線は変えない。
   答えの「なぜ」（2026-12-11 授業の物差し）：足す問いの4つめに理由を書ける [問い, 答え, [ちがう答え…], なぜ]（日本語も同じ形）。
   いまの問いに理由だけ足すのは TW_EDW(科目id, '2027-01', { 講id: [1問めのなぜ, 2問めのなぜ, …] }, { 講id: [日本語のなぜ, …] })（null の問いはそのまま）。
   期末だけの初見の問いは TW_EDX(科目id, '2027-01', { 講id: [[問い, 答え, [ちがう答え…], なぜ], …] }, { 講id: [日本語、同じ形] })（u.fx・LA_JA[講].fx。app.js fxOf）。 */
(() => {
  // 版を変える前の講と訳を TW_ED[科目][前の版] に写す（同じ版で2回呼んでも、写すのは最初の1回）
  const find = id => { let sj = null; Object.values(window.LANG_PACKS || {}).forEach(pk => (pk.levels || []).forEach(l => (l.subjects || []).forEach(x => { if (x && x.id === id && x.units) sj = x; }))); return sj; };
  const snap = (sj, ed) => {
    if (sj.ed === ed) return;
    const prev = sj.ed || '2026-12', JA = window.LA_JA = window.LA_JA || {}, E = window.TW_ED = window.TW_ED || {}; E[sj.id] = E[sj.id] || {};
    if (!E[sj.id][prev] || !E[sj.id][prev].units) {
      const oj = {}; sj.units.forEach(u => { if (JA[u.id]) oj[u.id] = Object.assign({}, JA[u.id]); });
      E[sj.id][prev] = Object.assign({}, E[sj.id][prev], { units: sj.units.map(u => Object.assign({}, u)), ja: oj });
    }
  };
  window.TW_EDQ = (id, ed, en, ja) => {
    const sj = find(id); if (!sj) return;
    const JA = window.LA_JA = window.LA_JA || {}; snap(sj, ed);
    sj.units = sj.units.map(u => {
      const add = (en || {})[u.id]; if (!add) return u;
      const v = Object.assign({}, u, { qs: (u.qs || []).concat(add.map(([q, a, bad, why]) => Object.assign({ q, a, bad, star: 3 }, why ? { why } : {}))) });
      const aj = (ja || {})[u.id]; if (aj && JA[u.id]) JA[u.id] = Object.assign({}, JA[u.id], { q: (JA[u.id].q || []).concat(aj) });
      return v;
    });
    sj.ed = ed;
  };
  window.TW_EDX = (id, ed, en, ja) => {
    const sj = find(id); if (!sj) return;
    const JA = window.LA_JA = window.LA_JA || {}; snap(sj, ed);
    sj.units = sj.units.map(u => {
      const add = (en || {})[u.id], aj = (ja || {})[u.id]; if (!add) return u;
      if (aj && JA[u.id]) JA[u.id] = Object.assign({}, JA[u.id], { fx: (JA[u.id].fx || []).concat(aj) });
      return Object.assign({}, u, { fx: (u.fx || []).concat(add.map(([q, a, bad, why]) => Object.assign({ q, a, bad, star: 3 }, why ? { why } : {}))) });
    });
    sj.ed = ed;
  };
  window.TW_EDW = (id, ed, en, ja) => {
    const sj = find(id); if (!sj) return;
    const JA = window.LA_JA = window.LA_JA || {}; snap(sj, ed);
    sj.units = sj.units.map(u => {
      const w = (en || {})[u.id], wj = (ja || {})[u.id];
      if (wj && JA[u.id] && JA[u.id].q) JA[u.id] = Object.assign({}, JA[u.id], { q: JA[u.id].q.map((x, i) => wj[i] ? [x[0], x[1], x[2], wj[i]] : x) });
      return w ? Object.assign({}, u, { qs: (u.qs || []).map((q, i) => w[i] ? Object.assign({}, q, { why: w[i] }) : q) }) : u;
    });
    sj.ed = ed;
  };
})();
