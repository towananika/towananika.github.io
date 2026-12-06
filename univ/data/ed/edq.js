/* 次の版で講の小テストに問いを足す（2026-12-06、教養学科の科目を磨く ②。3問だと1問まちがえただけで67%になり、80の合格線では1問もまちがえられない。5問なら4問で80%）。
   使い方：data/ed/<科目>-<版>.js で TW_EDQ(科目id, '2027-01', { 講id: [[問い, 答え, [ちがう答え…]], …] }, { 講id: [[問い, 答え, [ちがう答え…]], …] })。
   いまの版（足す前）を TW_ED[科目][前の版] に写してから足すので、前の版で申請した学生には、これまでどおり3問が出る（app.js edApply）。
   足す問いの重み（star）は3（いまの問いと同じ。重みがちがうと1問のまちがいで80を割ることがある）。学習目標と80の合格線は変えない。 */
(() => {
  window.TW_EDQ = (id, ed, en, ja) => {
    let sj = null;
    Object.values(window.LANG_PACKS || {}).forEach(pk => (pk.levels || []).forEach(l => (l.subjects || []).forEach(x => { if (x && x.id === id && x.units) sj = x; })));
    if (!sj) return;
    const prev = sj.ed || '2026-12', JA = window.LA_JA = window.LA_JA || {};
    const E = window.TW_ED = window.TW_ED || {}; E[id] = E[id] || {};
    if (!E[id][prev] || !E[id][prev].units) {
      const oj = {}; sj.units.forEach(u => { if (JA[u.id]) oj[u.id] = Object.assign({}, JA[u.id]); });
      E[id][prev] = Object.assign({}, E[id][prev], { units: sj.units.map(u => Object.assign({}, u)), ja: oj });
    }
    sj.units = sj.units.map(u => {
      const add = (en || {})[u.id]; if (!add) return u;
      const v = Object.assign({}, u, { qs: (u.qs || []).concat(add.map(([q, a, bad]) => ({ q, a, bad, star: 3 }))) });
      const aj = (ja || {})[u.id]; if (aj && JA[u.id]) JA[u.id] = Object.assign({}, JA[u.id], { q: (JA[u.id].q || []).concat(aj) });
      return v;
    });
    sj.ed = ed;
  };
})();
