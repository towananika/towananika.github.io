/* 前の講を思い出す（2026-12-17 ひびき「学習体験とテスト、期末テストなどすべての体験において良い影響を与えるようにしたい。その構成が必要。」
   → 学びの6つの決まり ①思い出す・②間をあける。METHOD.md「学びの6つの決まり」）。
   読む講を開いたとき、本文の前に、同じ科目の前の講で答えたことのある問いを1〜2問だけ出す。
   選ぶのは、いちばん忘れかけている問い（復習の箱と最後に答えた日から出す覚えている度合いが低い順）。
   点にも記録にもならない（講の小テスト・復習・期末の記録は変えない）。答えると正しい答えと「なぜ」が出る。
   app.js の読む画面（readScreen）が呼ぶ。app.js には twApi() の窓口だけ（計画 02）。 */
(() => {
  const N = 2;
  /* 2026-12-21 ひびき「前の講を思い出すで、バグがあるみたい」：ここで答えても記録は変えないので、忘れかけている度合いも変わらず、
     同じ科目の講を進むたびに同じ問いが出つづけていた。ここで答えた問いはこの端末に日付だけ残し（towana-warm。学習の記録・点には入れない）、
     7日のあいだは、まだ出していない問いを先に出す（全部出したあとは、いちばん前に出した問いから） */
  const LK = 'towana-warm', DAYS = 7;
  const seenGet = () => { try { return JSON.parse(localStorage.getItem(LK) || '{}') || {}; } catch (e) { return {}; } };
  function seenPut(A, k) {
    const o = seenGet(), old = A.shiftDay(A.today(), -30); o[k] = A.today();
    Object.keys(o).forEach(x => { if (!(o[x] >= old)) delete o[x]; });   // 30日より前のものは消す（小さく保つ）
    try { localStorage.setItem(LK, JSON.stringify(o)); } catch (e) { /* なし */ }
  }
  // 同じ科目で、この講より前の講の問いのうち、前に答えたもの（このごろ出していない問いを先に、その中で忘れかけている順に N 問）
  function pickQs(A, u) {
    const p = A.p, sj = (p.levels || []).flatMap(l => l.subjects || []).find(s => (s.units || []).some(x => x.id === u.id));
    if (!sj) return [];
    const i = sj.units.findIndex(x => x.id === u.id), before = new Set(sj.units.slice(0, i).map(x => x.id));
    if (!before.size) return [];
    const d = A.today(), seen = seenGet(), lim = A.shiftDay(d, -(DAYS - 1));
    return A.items().filter(it => it.kind === 'c' && !it.ord && !it.fx && before.has(it.unit) && A.S.items[it.k] && A.S.items[it.k].last && (it.bad || []).length)
      .map(it => { const w = seen[it.k] || ''; return { it, w: w >= lim ? w : '', r: A.itemR(A.S.items[it.k], d), x: Math.random() }; })
      .sort((a, b) => (a.w > b.w) - (a.w < b.w) || a.r - b.r || a.x - b.x).slice(0, N).map(o => o.it);
  }
  /* 2026-12-27 本人「問いが、外から見てもわかるようなものにしなきゃ」：ここでは本文がそばにないので、どの講の問いかを小さく出す。
     講の題に答えの言葉が入っている時（日本語は3文字、英語は4文字以上の同じ語）は、答えがもれるので番号だけ */
  function leaks(title, a) {
    const T = String(title || '').toLowerCase(), w = String(a || '').toLowerCase();
    if ((w.match(/[a-z]{4,}/g) || []).some(x => T.includes(x))) return true;
    const j = w.replace(/[^぀-ヿ㐀-鿿가-힯0-9]/g, ' ');
    for (let i = 0; i + 3 <= j.length; i++) { const g = j.slice(i, i + 3); if (!g.includes(' ') && T.includes(g)) return true; }
    return false;
  }
  function from(A, it, a) {
    const f = A.unitById(it.unit), x = f && f.u; if (!x) return '';
    const sj = (A.p.levels || []).flatMap(l => l.subjects || []).find(s => (s.units || []).some(y => y.id === x.id)), no = sj ? sj.units.findIndex(y => y.id === x.id) + 1 : 0;
    if (!no) return '';
    return `<p class="warmfrom">${A.t('第{0}講', no)}${leaks(A.nm(x), a) ? '' : ` ${A.esc(A.nm(x))}`}</p>`;
  }
  function box(A, u, ja, art) {
    if (!art || u.kind !== 'read') return;
    const qs = pickQs(A, u); if (!qs.length) return;
    const { t, esc } = A;
    const K = '123456789';   // 2026-12-21 ひびき「選択肢は数字で表示する」：A〜D から 1〜4 へ（数字キーでも選べる）
    const html = qs.map((it, n) => {
      const j = A.jaC(it), q = j ? j[0] : it.q, a = j ? j[1] : it.a, bad = j ? j[2] : it.bad, why = j ? j[3] : it.why;
      const opts = A.shuffle([a].concat(bad || []));
      return `<div class="warmq" data-n="${n}" data-k="${esc(it.k)}">${from(A, it, a)}<p class="warmqq"><span class="warmno">${qs.length > 1 ? `${n + 1}/${qs.length}` : 'Q'}</span>${esc(q)}</p>
        <div class="warmo">${opts.map((o, i) => `<button type="button" class="warmb" data-ok="${o === a ? 1 : 0}"><span class="warmk" aria-hidden="true">${K[i]}</span><span class="warmt">${esc(o)}</span></button>`).join('')}</div>
        <div class="warmr" hidden role="status"><p class="warmv"></p>${why ? `<p class="warmy">${esc(why)}</p>` : ''}</div></div>`;
    }).join('');
    // 2026-12-20 ひびき「講座前のミニテストのUIを改善してほしい」：本文と見分けがつく面・問いの番号・A〜D の印・答えたあとの ✓✗ と解説の囲み
    art.insertAdjacentHTML('afterbegin', `<section class="warmbox" aria-label="${t('前の講を思い出す')}"><div class="warmh"><h3>🧠 ${t('前の講を思い出す')}</h3><span class="warmtag">${t('点にならない')}</span></div>
      <p class="warmlead">${t('読む前に、前の講の問いを思い出してみよう。思い出すほど、長く覚えていられます。')}</p>${html}<p class="warmend" hidden></p></section>`);
    const box = art.querySelector('.warmbox');
    box.querySelectorAll('.warmq').forEach(w => w.querySelectorAll('.warmb').forEach(b => b.onclick = () => {
      const good = b.dataset.ok === '1';
      w.classList.add('done'); seenPut(A, w.dataset.k);
      w.querySelectorAll('.warmb').forEach(x => {
        x.disabled = true;
        if (x.dataset.ok === '1') { x.classList.add('ok'); x.querySelector('.warmk').textContent = '✓'; }
        else if (x === b) { x.classList.add('ng'); x.querySelector('.warmk').textContent = '✗'; }
      });
      // 正しい答えと「なぜ」はどちらでも出す
      const r = w.querySelector('.warmr'), v = r.querySelector('.warmv');
      r.classList.add(good ? 'ok' : 'ng');
      v.innerHTML = good ? `✓ <b>${t('思い出せた！')}</b>` : `✗ <b>${t('おしい。正しい答えは ✓ の選択肢です。')}</b>`;   // 答えは緑の選択肢に出ているので、くり返さない
      r.hidden = false;
      const all = [...box.querySelectorAll('.warmq')], dn = all.filter(x => x.classList.contains('done'));
      if (dn.length === all.length) {
        const e = box.querySelector('.warmend'), g = box.querySelectorAll('.warmb.ng').length;
        e.textContent = t('{0}問中 {1}問 思い出せました。では、本文を読もう ↓', all.length, all.length - g); e.hidden = false;
      }
    }));
  }
  window.TW_WARM = { box, pickQs };
})();
