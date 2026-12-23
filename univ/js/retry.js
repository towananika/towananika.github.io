/* まちがい直し（2026-12-23 ひびき「講座のあとのテストで不合格にしても繰り返し 間違った問題だけを問いて進ませるのを提案する。ミニテストだから、初見点数は内部資料として保存するが、表示はしない」）。
   前の形は「解き直し」（2026-12-17、PR 1331）：不合格の時だけ、次の講のあとか次の日まで待ってから。待つのをやめて、その場でくり返す形にした。
   - 大学の講の小テストで1問でもまちがえたら、まちがえた問いだけをすぐもう一度。全部できるまでくり返して、次の講へ。正解した問いは出さない。
     もう一度えらんで正解した問い（2回目で正解）も、まちがえた問いに入れる。
   - 点は画面に出さない。最初の1回の点は S.first に残す（分析・おすすめ・期末の準備度だけに使う）。
   - 合格の記録は変えない：最初で 80% 以上ならその時点で合格（残りのまちがい直しは飛ばせる）、80% 未満なら全部できた時に合格。
   - 途中で閉じても続きから：S.rt[科目|講] = { d: 日, ks: [残りの問いのキー], r: 何回目か }（まだ合格していない講だけ）。
   - 出す問いは、同じ中身を言い方・場面を変えた別の問い：TW_RQ[もとの英語の問い] = [問い, 答え, [ちがう答え…], なぜ]、
     日本語は TW_RQJ[もとの英語の問い]（同じ形）。data/rq/<科目>.js。回ごとに 別の問い → もとの問い → 別の問い … と交互。
     別の問いがまだない問い・日本語で表示する講で日本語の別の問いがない時は、もとの問い（言語をまぜない）。
   - 間をあける（学びの6つの決まり ②）のは「今日の復習」で：まちがい直しで正解しても復習の箱は1なので、次の日にもう一度出る。
     まちがい直しの答えは、正答率・わかり方・まちがい方の分析に入れない（答えを見たすぐあとなので）。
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
  // 今日の復習・まちがい直しの途中の講の科目を先に読んでおく（読めるまでは、もとの問い）
  function pre(A, its) { try { new Set((its || []).map(it => it && it.unit).filter(Boolean)).forEach(load); Object.keys(A.S.rt || {}).forEach(k => load(k.slice(k.indexOf('|') + 1))); } catch (e) { /* なし */ } }
  const key = (A, u) => A.p.id + '|' + u.id;
  const on = (A, u) => !!(u && A.isUni(A.p));
  const of = (A, u) => { const x = on(A, u) && (A.S.rt || {})[key(A, u)]; return x && !A.passed(A.p.id, u) ? x : null; };
  // 同じ中身の別の問い（なければ null）
  function variant(A, it) {
    if (!it || it.kind !== 'c' || it.ord || it.fx) return null;
    const E = (window.TW_RQ || {})[it.q]; if (!E) return null;
    const ja = A.jaU(it.unit), J = ja ? (window.TW_RQJ || {})[it.q] : null; if (ja && !J) return null;
    const j0 = ja ? A.jaC(it) : null;
    return Object.assign({}, it, { q: E[0], a: E[1], bad: E[2], why: E[3] || it.why, say: E[1], rv: true, vj: J ? [J[0], J[1], J[2], J[3] || (j0 && j0[3]) || ''] : null });
  }
  // まちがい直しの途中の問いのキー（今日の復習に出さない）
  function held(A) {
    const h = new Set();
    Object.entries(A.S.rt || {}).forEach(([k, x]) => { const uid = k.slice(k.indexOf('|') + 1), f = A.unitById(uid); if (f && f.u && !A.passed(k.split('|')[0], f.u)) (x.ks || []).forEach(q => h.add(q)); });
    return h;
  }
  const itemsOfX = (A, x) => { const all = A.items(); return (x.ks || []).map(k => all.find(it => it.k === k)).filter(Boolean); };
  // まちがい直しの問い：まちがえた問いだけ。教養などの学科は本文なしで思い出す。英語学科の読み物は本文の問いなので本文つき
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
    return `<section class="sumbox rtl"><ul>${its.map(it => {
      const j = it.kind === 'c' ? A.jaC(it) : null, q = j ? j[0] : it.q || it.w || '', a = j ? j[1] : it.kind === 'c' ? it.a : it.m || it.w || '', w = j ? j[3] || '' : it.kind === 'c' ? it.why || '' : it.def || '';
      return `<li>${q ? `<p>${esc(q)}</p>` : ''}<p>✓ <b>${esc(a)}</b></p>${w ? `<p class="small">${t('なぜ')}：${esc(w)}</p>` : ''}</li>`;
    }).join('')}</ul></section>`;
  }
  // 小テストのあと（app.js の結果の前）：まちがえた問いがあれば { ks, r } を返す。まだ合格していない講は S.rt にも残す
  function after(A, R) {
    const u = R.unit; if (!on(A, u)) return null;
    const k = key(A, u); A.S.rt = A.S.rt || {}; delete A.S.rt[k];
    const ks = [...new Set(R.qs.filter((q, i) => R.marks[i] !== 'lit' && q.it && q.it.k).map(q => q.it.k))];
    if (!ks.length) return null;
    load(u.id);
    const x = { d: A.today(), ks, r: R.retry ? (R.rr || 0) + 1 : 0 };
    if ((A.S.units[k] || 0) < 2) A.S.rt[k] = x;
    return x;
  }
  // 結果のかわりに出す画面：点は出さず、残りの数だけ。答えと本文は、見たい人だけ開く
  function resHtml(A, x, u) {
    const { t } = A, its = itemsOfX(A, x), body = u.text || u.lines || A.jaU(u.id) ? A.passage(u) : '';
    return `<p class="pass big fixn">${t('あと {0} 問', x.ks.length)}</p>
      <div class="rtn"><p class="can">${t('全部できたら、次へ進みます。')}</p>
      ${its.length ? `<details class="psg"><summary>${t('まちがえた問いの解説')}</summary>${listHtml(A, its)}</details>` : ''}
      ${body ? `<details class="psg"><summary>${t('本文を読み返す')}</summary><div class="psg-text">${body}</div></details>` : ''}</div>`;
  }
  window.TW_RT = { key, on, of, variant, held, qs, after, resHtml, listHtml, load, pre };
})();
