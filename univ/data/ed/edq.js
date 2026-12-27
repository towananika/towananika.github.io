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
  // 日本語の問いの文だけを直す（2026-12-27 本人「問いが客観的にどんなものかわかるべき」→ カード「両方とも直す」）：
  // TW_EDQT(科目id, '2027-01', { 講id: { 問いの番号: [元の問いの始めの部分, 新しい問い] } })。英語の問い（学習記録の鍵）・答え・選択肢・理由は変えない。
  // その版と、それより新しい版のすべて（写しと最新）に効く。前の版は変えない（写しと配列を共有しているので、作りなおして入れかえる）。
  // 元の始めの部分が合わない問いは、あとの版で入れかわった問いなので、さわらない。ほかの版のファイルのあと（index.html のいちばん下）で読む
  window.TW_EDQT = (id, ed, map) => {
    const a = all(id); if (!a.length) return;
    if ((a[0].ed || '2026-12') < ed) each(id, ed, u => u);
    const E = (window.TW_ED || {})[id] || {};
    const fix = ja => Object.entries(map || {}).forEach(([k, m]) => {
      if (!ja || !ja[k] || !ja[k].q) return;
      ja[k] = Object.assign({}, ja[k], { q: ja[k].q.map((x, i) => (m[i] && x && String(x[0]).startsWith(m[i][0]) ? [m[i][1]].concat(x.slice(1)) : x)) });
    });
    Object.keys(E).filter(e => e >= ed).forEach(e => fix(E[e].ja)); fix(window.LA_JA);
  };
  // 講の形（答え・まとめ・語・ためしてみよう・見本）と原典を次の版で入れる：TW_EDF(科目id, '2027-01', { 講id: { b, bj, s, sj, k, kj, tr, trj, tm, tmj, refs: [原典…] } })
  window.TW_EDF = (id, ed, map) => {
    const F = window.LA_FMT = window.LA_FMT || {};
    if (!each(id, ed, u => { const m = (map || {})[u.id]; return m && m.refs ? Object.assign({}, u, { refs: m.refs }) : u; })) return;
    Object.entries(map || {}).forEach(([k, m]) => { const { refs, ...f } = m || {}; if (Object.keys(f).length) F[k] = Object.assign({}, F[k], f); });
  };
  // 科目の値を次の版で変える（2026-12-12、期末の数など）：TW_EDS(科目id, '2027-01', { finN: 30 })。前の版の値は写し（sjp）に残り、前の版の学生には前の値（app.js edSjp）
  // 前の版の値がまだ写しにないときは、変える前の値を写しに足す（2026-12-12、学習目標 goals も版で変えるため。前の版の学生には前の値）
  window.TW_EDS = (id, ed, props) => {
    // 写しにその値がない前の版は、どれもこれまでの値のまま（変えたのは今が初めて）なので、前の版すべての写しに足す
    each(id, ed, u => u); const E = (window.TW_ED || {})[id] || {}, olds = Object.keys(E).filter(e => e < ed).map(e => E[e]);
    all(id).forEach(sj => { olds.forEach(o => { o.sjp = o.sjp || {}; Object.keys(props || {}).forEach(k => { if (!(k in o.sjp)) o.sjp[k] = sj[k] == null ? null : sj[k]; }); }); Object.assign(sj, props || {}); });
  };
  // 学習目標の言い方を次の版で変える（2026-12-12 ひびき、カード「目標の言い方も上げる」：95%にするため、半分の目標を「使う・くらべる・計画する」などに）。
  // TW_EDG(科目id, '2027-02', [目標1の新しい英文 or null, …], [日本語 or null, …])。目標の数・講・種類（g[1]・g[2]）は変えない。前の版の学生には前の目標（sjp.goals）
  window.TW_EDG = (id, ed, en, ja) => {
    const a = all(id); if (!a.length || !a[0].goals) return;
    const ng = a[0].goals.map((g, i) => (en || [])[i] ? [en[i], g[1], g[2]] : g);
    const G = window.LA_JA_G = window.LA_JA_G || {}; (en || []).forEach((t, i) => { if (t && (ja || [])[i]) G[t] = ja[i]; });
    TW_EDS(id, ed, { goals: ng });
  };
  // いまの問いを次の版で書きかえる（2026-12-12、全科目を95%に：覚えるだけの問いを、初めての場面で使う問いに。問いの数は5のまま）：
  // TW_EDR(科目id, '2027-02', { 講id: { 問いの番号(0から): [問い, 答え, [ちがう答え…], なぜ] } }, { 講id: { 番号: [日本語、同じ形] } })。重み（star）は前の問いのまま。前の版の学生には前の問い（snap）
  // 期末だけの初見の問い（u.fx・LA_JA.fx）も書きかえられる（2026-12-17、人物・年代より中身）：講id の中に x: { 番号: [問い, 答え, [ちがう答え…], なぜ] }
  window.TW_EDR = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {}, rp = (arr, m) => (arr || []).map((q, i) => m && m[i] ? Object.assign(qOf(m[i]), { star: q.star || 3 }) : q);
    if (!each(id, ed, u => { const r = (en || {})[u.id]; return r ? Object.assign({}, u, { qs: rp(u.qs, r) }, u.fx && r.x ? { fx: rp(u.fx, r.x) } : {}) : u; })) return;
    const rj = (arr, m) => arr.map((x, i) => m && m[i] ? m[i].slice(0, 4) : x);
    Object.entries(ja || {}).forEach(([k, r]) => { if (JA[k] && (en || {})[k]) JA[k] = Object.assign({}, JA[k], JA[k].q ? { q: rj(JA[k].q, r) } : {}, JA[k].fx && r.x ? { fx: rj(JA[k].fx, r.x) } : {}); });
  };
  // まちがいの選択肢だけを次の版で書きかえる（2026-12-16、自由七科の中身の質：正解がいちばん長い問いが7〜9割あり、読まずに「長いのを選ぶ」で点がとれた）。
  // 問いと答えと「なぜ」はそのまま。TW_EDB(科目id, '2027-02', { 講id: { q: { 番号: [ちがう答え…] }, x: { 番号: [ちがう答え…] } } }, { 講id: 同じ形（日本語） })
  // q＝講の問い（u.qs・LA_JA.q）、x＝期末だけの初見の問い（u.fx・LA_JA.fx）。前の版の学生には前の選択肢（snap）
  // 番号に文字列1つを渡すと、いちばん短いちがう答えだけをそれに入れかえる（ほかのちがう答えはそのまま）
  const nb = (old, v) => { if (Array.isArray(v)) return v; const a = (old || []).slice(); let k = 0; a.forEach((s, i) => { if (String(s).length < String(a[k]).length) k = i; }); a[k] = v; return a; };
  window.TW_EDB = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {}, rep = (arr, m) => (arr || []).map((q, i) => m && m[i] ? Object.assign({}, q, { bad: nb(q.bad, m[i]) }) : q);
    if (!each(id, ed, u => { const r = (en || {})[u.id]; return r ? Object.assign({}, u, { qs: rep(u.qs, r.q) }, u.fx ? { fx: rep(u.fx, r.x) } : {}) : u; })) return;
    const repJ = (arr, m) => (arr || []).map((x, i) => m && m[i] && x ? [x[0], x[1], nb(x[2], m[i])].concat(x.slice(3)) : x);
    Object.entries(ja || {}).forEach(([k, r]) => { if (JA[k]) JA[k] = Object.assign({}, JA[k], r.q && JA[k].q ? { q: repJ(JA[k].q, r.q) } : {}, r.x && JA[k].fx ? { fx: repJ(JA[k].fx, r.x) } : {}); });
  };
  window.TW_EDW = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const w = (en || {})[u.id]; return w ? Object.assign({}, u, { qs: (u.qs || []).map((q, i) => w[i] ? Object.assign({}, q, { why: w[i] }) : q) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, wj]) => { if (JA[k] && JA[k].q) JA[k] = Object.assign({}, JA[k], { q: JA[k].q.map((x, i) => wj[i] ? [x[0], x[1], x[2], wj[i]] : x) }); });
  };
  // 講の本文の終わりに段落を足す（2026-12-19 ひびき「教養学入門のコンテンツを強化」。1講＝約10分の量に足りない本文を、深める段落で足す）：
  // TW_EDA(科目id, '2027-04', { 講id: 英語の段落 }, { 講id: 日本語の段落 })。前の版の学生には前の本文（snap）
  // 終わりでなく、本文の中のある文の前に入れる時は [その文の始め, 段落]（英語は前に空白をつける）
  window.TW_EDA = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    const put = (t, a, sp) => { if (!Array.isArray(a)) return t + sp + a; const i = t.indexOf(a[0]); return i < 0 ? t + sp + a[1] : t.slice(0, i) + a[1] + sp + t.slice(i); };
    if (!each(id, ed, u => { const a = (en || {})[u.id]; return a && u.text ? Object.assign({}, u, { text: put(u.text, a, ' ') }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, a]) => { if (JA[k] && JA[k].x && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { x: put(JA[k].x, a, '') }); });
  };
  // 講の本文の一部を入れかえる（2026-12-21 ひびき「他の書籍や講座、類似の科目を調べ、その内容で、結構だいじなことを教育学入門で学べるようにしたい」。
  // 1講＝約10分の量はそのままで、大事でない文を、大事な考えに入れかえる）：TW_EDT(科目id, '2027-04', { 講id: [[前の文, あとの文], …] }, { 講id: 日本語、同じ形 })。
  // 前の文が見つからない時は何もしない（あとの文は空でよい＝消す）。前の版の学生には前の本文（snap）
  window.TW_EDT = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {};
    const rep = (t, prs) => (prs || []).reduce((x, [a, b]) => typeof x === 'string' && x.includes(a) ? x.replace(a, b) : x, t);
    if (!each(id, ed, u => { const r = (en || {})[u.id]; return r && typeof u.text === 'string' ? Object.assign({}, u, { text: rep(u.text, r) }) : u; })) return;
    Object.entries(ja || {}).forEach(([k, r]) => { if (JA[k] && typeof JA[k].x === 'string' && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { x: rep(JA[k].x, r) }); });
  };
  // 続きの節を次の版で足す（2026-12-27、自由七科に、無料で公開されている大学の講座の範囲を生かす）：本文のあとに、見出しつきの節を1つ以上足す（u.more・LA_JA.m。app.js passageHtml）。
  // TW_EDM(科目id, '2027-01', { 講id: [[見出し, 本文], …] }, { 講id: 日本語、同じ形 }, { 講id: [原典…] })。原典は今ある refs のうしろに足す。前の版の学生には出ない（snap）。本文を書きなおす版（TW_EDP）でも残る
  window.TW_EDM = (id, ed, en, ja, refs) => {
    const JA = window.LA_JA = window.LA_JA || {};
    if (!each(id, ed, u => { const m = (en || {})[u.id], r = (refs || {})[u.id]; return m ? Object.assign({}, u, { more: (u.more || []).concat(m) }, r ? { refs: (u.refs || []).concat(r) } : {}) : u; })) return;
    Object.entries(ja || {}).forEach(([k, m]) => { if (JA[k] && (en || {})[k]) JA[k] = Object.assign({}, JA[k], { m: (JA[k].m || []).concat(m) }); });
  };
  // 講を書きなおす（2026-12-23 ひびき「この講義らを改善。もっとわかりやすく大事なものをおしえてほしいの」）：1講に大きな考え1つ、ことばの意味 → 例を1行ずつ → よくある思いちがい。
  // TW_EDP(科目id, '2027-03', { 講id: { t: 日本語の題, tT: 英語の題, h: 問いかけ, x: 本文 } }, { 講id: { h, x } })。本文は行ごとのしるしつき：
  //   '# 小見出し'・'- ことば：意味'・'> 例の1行'・'? 問い ｜ 答え'（自分でやってみる1問、点にならない）・'! よくある思いちがい'・ほかは段落。しるしつきの本文は LA_FMT の bd / bdj に入れて app.js（bodyHtml）が形にし、
  //   しるしをとった文は u.text / LA_JA.x に入れる（検索・読み上げ・量の数え方は今までどおり）。前の版の学生には前の本文（snap）
  window.TW_EDP = (id, ed, en, ja) => {
    const JA = window.LA_JA = window.LA_JA || {}, F = window.LA_FMT = window.LA_FMT || {};
    const plain = s => String(s).split('\n').filter(l => l.trim() && !/^# /.test(l)).map(l => l.replace(/^[->!?] /, '').replace(' ｜ ', ' ')).join('\n');
    if (!each(id, ed, u => { const m = (en || {})[u.id]; return m ? Object.assign({}, u, { title: m.t || u.title, titleT: m.tT || u.titleT, hook: m.h || u.hook, text: plain(m.x) }) : u; })) return;
    Object.entries(en || {}).forEach(([k, m]) => { const j = (ja || {})[k]; F[k] = Object.assign({}, F[k], { bd: m.x }, j ? { bdj: j.x } : {}); if (JA[k] && j) JA[k] = Object.assign({}, JA[k], { h: j.h || JA[k].h, x: plain(j.x) }); });
  };
})();
