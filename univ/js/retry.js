/* 解き直し（2026-12-17 ひびき「章ごとにテストは３つで、１つでも間違ったら、不合格となる。間違った問題だけもう一度解くとか どの方法がいいだろうか」
   → 提案「間違えた中身だけを、別の問いで解き直す」→ ひびき「とわなだいがくで適用する形にして」。学びの6つの決まり ①思い出す・②間をあける・③中身で問う）。
   - 合格の線（講の小テスト 80%）は変えない。
   - 大学の読む講で不合格のとき、まちがえた問いのキーを S.rt[科目|講] = { d: 日, n: S.uc, ks: [問いのキー], r: 何回目の解き直しか } に残す。
     S.uc は講の小テストを終えた回数（どの講でも）。結果の画面で、まちがえた問いの答えと「なぜ」（解説）を見せる。
   - 解き直しは間をあけて：次の講を終えたあと（S.uc が進んだら）か、次の日から。それまでその講を開くと、待つ画面（解説・本文の読み返し・次の講へ）。
   - 解き直しは、まちがえた問いだけ（正解した問いは出さない）。全部正解でその講に合格。まちがえたら、その問いだけをまた間をあけて。
   - 出す問いは、同じ中身を言い方・場面を変えた別の問い（同じ問いは出さない）：TW_RQ[もとの英語の問い] = [問い, 答え, [ちがう答え…], なぜ]、
     日本語は TW_RQJ[もとの英語の問い]（同じ形）。data/rq/<科目>.js。回ごとに 別の問い → もとの問い → 別の問い … と交互。
     別の問いがまだない問いは、もとの問いを間をあけて出す。日本語で表示する講で日本語の別の問いがないときも、もとの問い（言語をまぜない）。
   - 待つあいだ、その問いは「今日の復習」に出さない（app.js trvItems）。合格した中身は、これまでどおり「今日の復習」に数日おきに出る（その時も別の問いがあれば交互に）。
   app.js には twApi() の窓口と小さな呼び口だけ（計画 02）。 */
(() => {
  // 別の問いの置き場 data/rq/<科目>.js は、要るときだけ読む（全部で数MBになるので、最初には読まない）
  const HAS = new Set(['la101', 'la105', 'la110', 'psy101', 'eco101', 'sci101', 'his101', 'lin110', 'eco120', 'las101', 'las115', 'las120', 'sta110', 'phi101', 'lit110', 'bio110', 'soc110', 'ant110', 'hum100', 'hum110', 'hum120', 'hum130', 'hum140', 'phi125', 'ant120', 'eco130', 'phi115', 'las105', 'las110', 'las125', 'las130', 'las135', 'las150', 'ai101', 'kor101', 'jpn101', 'chn101', 'las140', 'las160', 'las170', 'las180', 'las190', 'las210', 'las220', 'las230', 'las240', 'las250', 'las255', 'las260', 'las270', 'las280', 'las290', 'las295', 'phi205', 'phi230', 'phi240', 'eth201', 'hum230', 'eco210', 'eco220', 'eco310', 'las310', 'las320', 'las330', 'las340', 'las350', 'las360', 'phi350', 'cap401', 'kor105', 'jpn105', 'chn105', 'kor130', 'jpn130', 'chn135', 'kor215', 'jpn215', 'chn215', 'kor250', 'jpn250', 'chn250', 'kor340', 'jpn340', 'chn340', 'a1r', 'usu', 'a2r', 'c1s', 'lhl', 'lgq', 'b1ge', 'b1w', 'ftv', 'hlt', 'eth', 'art', 'c1r', 'mnb', 'mnf', 'c2b', 'c2w', 'c2i', 'bas', 'lvus', 'psy', 'stb', 'sci', 'b2v', 'b2b', 'b2n', 'nd210', 'brf', 'gmc', 'lyr']);
  let SID = null; const got = {};
  const sidOf = uid => {
    if (!SID) { SID = {}; Object.values(window.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => ((s && s.units) || []).forEach(u => { if (u && !SID[u.id]) SID[u.id] = s.id; })))); }
    return SID[uid];
  };
  function load(uid) {
    const s = sidOf(uid); if (!s || !HAS.has(s)) return Promise.resolve();
    return got[s] || (got[s] = new Promise(r => { const e = document.createElement('script'); e.src = 'data/rq/' + s + '.js'; e.onload = e.onerror = () => r(); document.head.appendChild(e); }));
  }
  // 今日の復習・解き直しを待つ講の科目を先に読んでおく（読めるまでは、もとの問い）
  function pre(A, its) { try { new Set((its || []).map(it => it && it.unit).filter(Boolean)).forEach(load); Object.keys(A.S.rt || {}).forEach(k => load(k.slice(k.indexOf('|') + 1))); } catch (e) { /* なし */ } }
  const key = (A, u) => A.p.id + '|' + u.id;
  const on = (A, u) => !!(u && u.kind === 'read' && A.isUni(A.p));
  const of = (A, u) => { const x = on(A, u) && (A.S.rt || {})[key(A, u)]; return x && !A.passed(A.p.id, u) ? x : null; };
  const ready = (A, x) => !!x && (A.today() > x.d || (A.S.uc || 0) > (x.n || 0));
  const waiting = (A, u) => { const x = of(A, u); return !!x && !ready(A, x); };
  // 同じ中身の別の問い（なければ null）
  function variant(A, it) {
    if (!it || it.kind !== 'c' || it.ord || it.fx) return null;
    const E = (window.TW_RQ || {})[it.q]; if (!E) return null;
    const ja = A.jaU(it.unit), J = ja ? (window.TW_RQJ || {})[it.q] : null; if (ja && !J) return null;
    const j0 = ja ? A.jaC(it) : null;
    return Object.assign({}, it, { q: E[0], a: E[1], bad: E[2], why: E[3] || it.why, say: E[1], rv: true, vj: J ? [J[0], J[1], J[2], J[3] || (j0 && j0[3]) || ''] : null });
  }
  // 解き直しを待っている問いのキー（今日の復習に出さない）
  function held(A) {
    const h = new Set();
    Object.entries(A.S.rt || {}).forEach(([k, x]) => { const uid = k.slice(k.indexOf('|') + 1), f = A.unitById(uid); if (f && f.u && !A.passed(k.split('|')[0], f.u)) (x.ks || []).forEach(q => h.add(q)); });
    return h;
  }
  const itemsOfX = (A, x) => { const all = A.items(); return (x.ks || []).map(k => all.find(it => it.k === k)).filter(Boolean); };
  // 解き直しの問い：まちがえた問いだけ。教養などの学科は本文なしで思い出す。英語学科の読み物は本文の問いなので本文つき
  function qs(A, x) {
    const useV = !((x.r || 0) % 2);
    return A.shuffle(itemsOfX(A, x).map(it => {
      if (it.kind !== 'c') return A.makeQ(it);
      const v = useV && variant(A, it), src = v || it;
      return A.p.content ? Object.assign(A.makeQ(src), { passage: null }) : A.readQ(A.p, src);
    }));
  }
  // まちがえた問いの解説（もとの問い・正しい答え・なぜ）
  function listHtml(A, its) {
    const { t, esc } = A; if (!its.length) return '';
    return `<section class="sumbox rtl"><h3>${t('まちがえた問いの解説')}</h3><ul>${its.map(it => {
      const j = it.kind === 'c' ? A.jaC(it) : null, q = j ? j[0] : it.q || it.w || '', a = j ? j[1] : it.kind === 'c' ? it.a : it.m || it.w || '', w = j ? j[3] || '' : it.kind === 'c' ? it.why || '' : it.def || '';
      return `<li>${q ? `<p>${esc(q)}</p>` : ''}<p>✓ <b>${esc(a)}</b></p>${w ? `<p class="small">${t('なぜ')}：${esc(w)}</p>` : ''}</li>`;
    }).join('')}</ul></section>`;
  }
  const when = (A, x) => A.t('解き直しは、次の講を終えたあとか、{0} からできます。', A.dLong(A.shiftDay(x.d, 1)));
  // 小テストのあと（app.js の結果の前）：解き直しの記録。star は app.js が出した星（解き直しは全部正解で 2）
  function after(A, R, star) {
    const u = R.unit; if (!on(A, u)) return null;
    A.S.uc = (A.S.uc || 0) + 1;
    const k = key(A, u); A.S.rt = A.S.rt || {};
    if (star >= 2) { delete A.S.rt[k]; return null; }
    const ks = [...new Set(R.qs.filter((q, i) => R.marks[i] !== 'lit' && q.it && q.it.k).map(q => q.it.k))], r0 = A.S.rt[k] || {};
    if (!ks.length) return null;
    load(u.id);
    return (A.S.rt[k] = { d: A.today(), n: A.S.uc, ks, r: R.retry ? (r0.r || 0) + 1 : 0 });
  }
  // 結果の画面に足す（不合格で解き直しを残した時）
  function resHtml(A, x) {
    const { t } = A, its = itemsOfX(A, x);
    return `${listHtml(A, its)}<p class="can rtn">🔁 ${t('まちがえた {0} 問の中身を、言い方や場面を変えた別の問いで解き直します。正解した問いは解き直しません。', its.length)}<br>${when(A, x)} ${t('間をあけるほうが、長く覚えていられます。')}</p>`;
  }
  // まだ解き直せない時に講を開いた：待つ画面
  function wait(A, u, x) {
    const { t, esc } = A, its = itemsOfX(A, x), nu = A.nextUnit(A.p), nx = nu && nu !== u ? nu : null;
    A.focus(true);
    A.app.innerHTML = `<section class="home rtw">
      <div class="where"><button class="back" id="back">← <span class="ql">${t('もどる')}</span></button><b class="tt">${esc(A.nm(u))}</b></div>
      <h1 class="rt">🔁 ${t('解き直しは、少しあとで')}</h1>
      <p>${t('まちがえた {0} 問の中身を、言い方や場面を変えた別の問いで解き直します。正解した問いは解き直しません。', its.length)}</p>
      <p>${when(A, x)} ${t('間をあけるほうが、長く覚えていられます。')}</p>
      ${listHtml(A, its)}
      <details class="psg"><summary>${t('本文を読み返す')}</summary><div class="psg-text">${A.passage(u)}</div></details>
      <div class="row one"><button class="go big" id="rtGo">${nx ? '▶ ' + t('次の講：{0}', esc(A.nm(nx))) : t('マイ学習へ')}</button></div>
    </section>`;
    document.getElementById('back').onclick = A.home;
    document.getElementById('rtGo').onclick = () => nx ? A.startUnit(nx.id) : A.home();
    window.scrollTo(0, 0);
  }
  window.TW_RT = { key, on, of, ready, waiting, variant, held, qs, after, resHtml, wait, listHtml, load, pre };
})();
