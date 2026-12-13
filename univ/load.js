/* 科目のファイルと app.js を読む（2026-12-13 ひびき「読み込み速度の改善」、生涯学習基盤の計画 01）。
   index.html の <template id="tw-js"> に並んだ script を、並べた順に読む（async = false：いっせいに取りに行き、順に動く）。
   まだ来ていない月の版（data/ed/<名前>-YYYY-MM.js で YYYY-MM が今月より先）は読まない。読んでも app.js の edHideFuture が今月の版にもどすだけなので、
   読まなくても画面は同じ（その月になれば自動で読む）。/univ/ も learn/・dept/ など（boot.js が index.html の体を入れる）も、このファイルで読む。 */
(() => {
  const d = new Date(), now = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  const later = src => { const m = /^data\/ed\/.+-(\d{4}-\d{2})\.js(\?|$)/.exec(src || ''); return !!m && m[1] > now; };
  const tp = document.getElementById('tw-js'); if (!tp) return;
  for (const s of tp.content.querySelectorAll('script')) {
    const src = s.getAttribute('src'); if (!src || later(src)) continue;
    const e = document.createElement('script'); e.src = src; if (s.type === 'module') e.type = 'module'; e.async = false; document.body.appendChild(e);
  }
})();
