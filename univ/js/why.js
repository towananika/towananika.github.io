/* まちがえた選択肢ごとの「なぜ、ちがうか」（2026-12-31 本人「心理学概論講座を強化して」）。
   文は data/why/<科目>.js（日本語だけ。いまは PSY 105・115）。その科目の問いを始めた時にだけ読む。選択肢の文で引くので、どの版の問いでも同じように出る。
   出す所は app.js answer()：1回まちがえた時（もう一度えらぶ前）に、選んだ答えの理由。答え合わせで、選んだ答えの理由と、ほかの選択肢の理由（たたんで置く）。
   文のない科目・英語で受けている時は、何も出さない */
(() => {
  const IDS = ['psy105', 'psy115'], got = {}, sj = u => String(u || '').replace(/u\d+$/, '');
  const load = us => [...new Set((us || []).map(sj))].filter(id => IDS.includes(id) && !got[id]).forEach(id => {
    got[id] = true; const e = document.createElement('script'); e.src = 'data/why/' + id + '.js'; e.onerror = () => { got[id] = false; e.remove(); }; document.head.appendChild(e);
  });
  const of = (u, x) => (((window.TW_WHY || {})[sj(u)] || {})[u] || {})[x] || '';
  // 選んだ答え（picks）の理由。答え合わせでは、残りの選択肢も
  const line = (u, x, esc) => { const w = of(u, x); return w ? `<li><s>${esc(x)}</s><span>${esc(w)}</span></li>` : ''; };
  const html = (u, picks, opts, answer, esc) => {
    const ps = [...new Set(picks)].filter(x => x && x !== answer), a = ps.map(x => line(u, x, esc)).join('');
    const b = (opts || []).filter(x => x !== answer && !ps.includes(x)).map(x => line(u, x, esc)).join('');
    return (a ? `<div class="whyx"><b>選んだ答えが、ちがう理由</b><ul>${a}</ul></div>` : '') + (b ? `<details class="whyx"><summary>ほかの選択肢は、なぜちがう？</summary><ul>${b}</ul></details>` : '');
  };
  window.TW_WHYX = { load, of, html };
})();
