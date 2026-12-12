/* 次の版で講の小テストに問いを足す（2026-12-06、教養学科の科目を磨く ②。3問だと1問まちがえただけで67%になり、80の合格線では1問もまちがえられない。5問なら4問で80%）。
   使い方：data/ed/<科目>-<版>.js で TW_EDQ(科目id, '2027-01', { 講id: [[問い, 答え, [ちがう答え…]], …] }, { 講id: [[問い, 答え, [ちがう答え…]], …] })。
   いまの版（足す前）を TW_ED[科目][前の版] に写してから足すので、前の版で申請した学生には、これまでどおり3問が出る（app.js edApply）。
   足す問いの重み（star）は3（いまの問いと同じ。重みがちがうと1問のまちがいで80を割ることがある）。学習目標と80の合格線は変えない。
   答えの「なぜ」（2026-12-11 授業の物差し）：足す問いの4つめに理由を書ける [問い, 答え, [ちがう答え…], なぜ]（日本語も同じ形）。
   いまの問いに理由だけ足すのは TW_EDW(科目id, '2027-01', { 講id: [1問めのなぜ, 2問めのなぜ, …] }, { 講id: [日本語のなぜ, …] })（null の問いはそのまま）。
   期末だけの初見の問いは TW_EDX(科目id, '2027-01', { 講id: [[問い, 答え, [ちがう答え…], なぜ], …] }, { 講id: [日本語、同じ形] })（u.fx・LA_JA[講].fx。app.js fxOf）。
   講の形と原典は TW_EDF（下）。 */
(() => {
  // 版を変える前の講と訳を TW_ED[科目][前の版] に写す（同じ版で2回呼んでも、写すのは最初の1回）
  // 同じ科目が2つの学科に写しで入っていることがある（PHI 101＝哲学科と教養学科）。写しのすべてを変える。訳（LA_JA）と講の形（LA_FMT）は講の id で1つなので、変えるのは1回だけ
  const all = id => { const a = []; Object.values(window.LANG_PACKS || {}).forEach(pk => (pk.levels || []).forEach(l => (l.subjects || []).forEach(x => { if (x && x.id === id && x.units && !a.includes(x)) a.push(x); }))); return a; };
  const each = (id, ed, f) => { const a = all(id); if (!a.length) return false; a.forEach(sj => snap(sj, ed)); a.forEach(sj => { sj.units = sj.units.map(f); sj.ed = ed; }); return true; };
  const snap = (sj, ed) => {
    if (sj.ed === ed) return;
    const prev = sj.ed || '2026-12', JA = window.LA_JA = window.LA_JA || {}, E = window.TW_ED = window.TW_ED || {}; E[sj.id] = E[sj.id] || {};
    if (!E[sj.id][prev] || !E[sj.id][prev].units) {
      const oj = {}, of = {}, F = window.LA_FMT || {}; sj.units.forEach(u => { if (JA[u.id]) oj[u.id] = Object.assign({}, JA[u.id]); of[u.id] = F[u.id] || null; });   // fmt の null＝前の版にはなかった（app.js が消す）
      E[sj.id][prev] = Object.assign({}, E[sj.id][prev], { units: sj.units.map(u => Object.assign({}, u)), ja: oj, fmt: of, sjp: { finN: sj.finN == null ? null : sj.finN } });
    }
  };
  const qOf = ([q, a, bad, why]) => Object.assign({ q, a, bad, star: 3 }, why ? { why } : {});
  window.TW_EDQ = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const add = (en || {})[u.id]; return add ? Object.assign({}, u, { qs: (u.qs || []).concat(add.map(qOf)) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, aj]) => { if (JA[k] && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { q: (JA[k].q || []).concat(aj) }); });
  };
  window.TW_EDX = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const add = (en || {})[u.id]; return add ? Object.assign({}, u, { fx: (u.fx || []).concat(add.map(qOf)) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, aj]) => { if (JA[k] && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { fx: (JA[k].fx || []).concat(aj) }); });
  };
  // 講の形（答え・まとめ・語・ためしてみよう・見本）と原典を次の版で入れる：TW_EDF(科目id, '2027-01', { 講id: { b, bj, s, sj, k, kj, tr, trj, tm, tmj, refs: [原典…] } })
  window.TW_EDF = (id, ed, map) => {
    const F = window.LA_FMT = window.LA_FMT || {};
    if (!each(id, ed, u => { const m = (map || {})[u.id]; return m && m.refs ? Object.assign({}, u, { refs: m.refs }) : u; })) return;
    Object.entries(map || {}).forEach(([k, m]) => { const { refs, ...f } = m || {}; if (Object.keys(f).length) F[k] = Object.assign({}, F[k], f); });
  };
  // 科目の値を次の版で変える（2026-12-12、期末の数など）：TW_EDS(科目id, '2027-01', { finN: 30 })。前の版の値は写し（sjp）に残り、前の版の学生には前の値（app.js edSjp）
  window.TW_EDS = (id, ed, props) => { each(id, ed, u => u); all(id).forEach(sj => Object.assign(sj, props || {})); };
  // いまの問いを次の版で書きかえる（2026-12-12、全科目を95%に：覚えるだけの問いを、初めての場面で使う問いに。問いの数は5のまま）：
  // TW_EDR(科目id, '2027-02', { 講id: { 問いの番号(0から): [問い, 答え, [ちがう答え…], なぜ] } }, { 講id: { 番号: [日本語、同じ形] } })。重み（star）は前の問いのまま。前の版の学生には前の問い（snap）
  window.TW_EDR = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const r = (en || {})[u.id]; return r ? Object.assign({}, u, { qs: (u.qs || []).map((q, i) => r[i] ? Object.assign(qOf(r[i]), { star: q.star || 3 }) : q) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, rj]) => { if (JA[k] && JA[k].q && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { q: JA[k].q.map((x, i) => rj[i] ? rj[i].slice(0, 4) : x) }); });
  };
  window.TW_EDW = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const w = (en || {})[u.id]; return w ? Object.assign({}, u, { qs: (u.qs || []).map((q, i) => w[i] ? Object.assign({}, q, { why: w[i] }) : q) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, wj]) => { if (JA[k] && JA[k].q) JA[k] = Object.assign({}, JA[k], { q: JA[k].q.map((x, i) => wj[i] ? [x[0], x[1], x[2], wj[i]] : x) }); });
  };
})();
