/* 今につなぐ・科目のレポート（2026-12-16 ひびき「昔から考えた本質のことであって、それは別に現代でも今でも現在でも使えるものだと思う。
   この現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」）。
   app.js の講を読む画面（readScreen）が呼ぶ。app.js には twApi() の窓口だけ（計画 02）。
   ・今につなぐ：LA_FMT[講].now / nowj = [今の場面, 昔の本質と同じところ]。本文の後、「ためしてみよう」の前に出す。
   ・科目のレポート：LA_FMT[講].pp / ppj = { q: 課題, ck: [確かめる点…], a: [[段階, 見本, この段階の理由], …], n: [最少, 最多]（字か語） }。ふつう最後の講に置く。
     書いたものは S.wr[学科|講|pp] = { t, d, r: [], lv: 一番近い見本の番号 }（書く課題と同じ所。端末とクラウド）。AI の採点はしない（2026-12-12）。
     自分の文と A・B・C の見本をくらべて、いちばん近い段階を自分で選ぶ（見本で自分を測る） */
(() => {
  const nowHtml = (A, F, ja, id) => {
    const psy = ja && /^psy1[01]5u/.test(id || '');   // 心理学概論は「昔の本質」の科目ではないので、見出しを変える（2027-01-02）
    const n = ja ? F.nowj : F.now; if (!n) return '';
    const { t, esc } = A;
    return `<section class="sumbox nowbox"><h3>🔗 ${t('今につなぐ')}</h3><p><b>${psy ? '身近な場面' : t('今の場面')}</b>${ja ? '：' : ': '}${esc(n[0])}</p><p><b>${psy ? 'ここで使うと' : t('昔と同じところ')}</b>${ja ? '：' : ': '}${esc(n[1])}</p></section>`;
  };
  const key = (A, u) => A.S.lang + '|' + u.id + '|pp';
  const ppHtml = (A, u, F, ja) => {
    const p = (ja ? F.ppj : F.pp) || null; if (!p) return '';
    const { t, esc } = A, w = (A.S.wr || {})[key(A, u)], n = p.n || [800, 1200];
    return `<details class="sumbox ppbox" ${w ? 'open' : ''}><summary><b>📝 ${t('科目のレポート')}</b> <span class="small">${t('任意・点にならない')}</span></summary>
      <p>${esc(p.q)}</p>
      <p class="small">${ja ? t('{0}〜{1}字', n[0], n[1]) : t('{0}–{1} words', n[0], n[1])}</p>
      <h4>${t('確かめる点')}</h4><ol>${(p.ck || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <textarea id="ppT" rows="10" maxlength="6000">${w ? esc(w.t) : ''}</textarea>
      <div class="wrrow"><span class="small" id="ppN">${w ? w.t.length : 0}</span><button type="button" class="go ghost" id="ppSave">${w ? t('書き直して残す') : t('残す')}</button></div>
      <div id="ppAfter" ${w ? '' : 'hidden'}>
        <h4>${t('見本とくらべる')}</h4><p class="small">${t('3つの見本を読み、自分の文にいちばん近いものを選ぶ。')}</p>
        ${(p.a || []).map(([lv, s, why], i) => `<details class="ppa"><summary>${esc(lv)}</summary><p class="wrtm">${esc(s)}</p>${why ? `<p class="small">${esc(why)}</p>` : ''}</details>`).join('')}
        <p class="wrsc" role="group">${(p.a || []).map(([lv], i) => `<button type="button" data-pl="${i}" class="${w && w.lv === i ? 'on' : ''}">${esc(String(lv).split(/[：:]/)[0])}</button>`).join('')}</p>
      </div></details>`;
  };
  // 読む画面に足す：今につなぐは「ためしてみよう」の前（なければ「まとめ」の前、なければ本文の終わり）、レポートは課題の後
  function box(A, u, ja, art) {
    if (!art) return;
    const F = (window.LA_FMT || {})[u.id] || {}, nh = nowHtml(A, F, ja, u.id), ph = ppHtml(A, u, F, ja);
    if (nh) { const at = art.querySelector('.trybox') || art.querySelector('.sumbox:not(.stepbox):not(.hwbox)'); if (at) at.insertAdjacentHTML('beforebegin', nh); else art.insertAdjacentHTML('beforeend', nh); }
    if (!ph) return;
    art.insertAdjacentHTML('beforeend', ph);
    const ta = document.getElementById('ppT'), c = document.getElementById('ppN'), aft = document.getElementById('ppAfter'), k = key(A, u);
    ta.oninput = () => { c.textContent = ta.value.trim().length; };
    document.getElementById('ppSave').onclick = () => {
      const v = ta.value.trim(); if (v.length < 50) { c.textContent = A.t('もう少し書いてみよう（50字から）'); return; }
      A.S.wr = A.S.wr || {}; const old = A.S.wr[k]; A.S.wr[k] = { t: v, d: A.today(), r: [], lv: old && old.t === v ? old.lv : null }; A.save();
      aft.hidden = false; document.getElementById('ppSave').textContent = A.t('書き直して残す');
    };
    aft.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { const w = (A.S.wr || {})[k]; if (!w) return; w.lv = +b.dataset.pl; A.save(); aft.querySelectorAll('[data-pl]').forEach(x => x.classList.toggle('on', x === b)); });
  }
  window.TW_NOW = { box, nowHtml };
})();
