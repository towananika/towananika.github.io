/* 前の講を思い出す（2026-12-17 ひびき「学習体験とテスト、期末テストなどすべての体験において良い影響を与えるようにしたい。その構成が必要。」
   → 学びの6つの決まり ①思い出す・②間をあける。METHOD.md「学びの6つの決まり」）。
   読む講を開いたとき、本文の前に、同じ科目の前の講で答えたことのある問いを1〜2問だけ出す。
   選ぶのは、いちばん忘れかけている問い（復習の箱と最後に答えた日から出す覚えている度合いが低い順）。
   点にも記録にもならない（講の小テスト・復習・期末の記録は変えない）。答えると正しい答えと「なぜ」が出る。
   app.js の読む画面（readScreen）が呼ぶ。app.js には twApi() の窓口だけ（計画 02）。 */
(() => {
  const N = 2;
  // 同じ科目で、この講より前の講の問いのうち、前に答えたもの（忘れかけている順に N 問）
  function pickQs(A, u) {
    const p = A.p, sj = (p.levels || []).flatMap(l => l.subjects || []).find(s => (s.units || []).some(x => x.id === u.id));
    if (!sj) return [];
    const i = sj.units.findIndex(x => x.id === u.id), before = new Set(sj.units.slice(0, i).map(x => x.id));
    if (!before.size) return [];
    const d = A.today();
    return A.items().filter(it => it.kind === 'c' && !it.ord && !it.fx && before.has(it.unit) && A.S.items[it.k] && A.S.items[it.k].last && (it.bad || []).length)
      .map(it => ({ it, r: A.itemR(A.S.items[it.k], d), x: Math.random() }))
      .sort((a, b) => a.r - b.r || a.x - b.x).slice(0, N).map(o => o.it);
  }
  function box(A, u, ja, art) {
    if (!art || u.kind !== 'read') return;
    const qs = pickQs(A, u); if (!qs.length) return;
    const { t, esc } = A;
    const html = qs.map((it, n) => {
      const j = A.jaC(it), q = j ? j[0] : it.q, a = j ? j[1] : it.a, bad = j ? j[2] : it.bad, why = j ? j[3] : it.why;
      const opts = A.shuffle([a].concat(bad || []));
      return `<div class="warmq" data-n="${n}"><p>${esc(q)}</p><div class="preo">${opts.map(o => `<button type="button" class="warmb" data-ok="${o === a ? 1 : 0}">${esc(o)}</button>`).join('')}</div>
        <p class="warmr" hidden>${t('正しい答え：')}<b>${esc(a)}</b>${why ? '<br>' + esc(why) : ''}</p></div>`;
    }).join('');
    art.insertAdjacentHTML('afterbegin', `<section class="prebox warmbox"><h3>🧠 ${t('前の講を思い出す')} <span class="small">${t('点にならない')}</span></h3>
      <p class="small">${t('読む前に、前の講の問いを思い出してみよう。思い出すほど、長く覚えていられます。')}</p>${html}</section>`);
    art.querySelectorAll('.warmq').forEach(w => w.querySelectorAll('.warmb').forEach(b => b.onclick = () => {
      w.querySelectorAll('.warmb').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
      if (b.dataset.ok !== '1') b.classList.add('ng');
      const r = w.querySelector('.warmr'); r.hidden = false; r.insertAdjacentText('afterbegin', b.dataset.ok === '1' ? '✓ ' : '✗ ');   // 正しい答えと「なぜ」はどちらでも出す
    }));
  }
  window.TW_WARM = { box, pickQs };
})();
