/* 学科のページ（/univ/dept/）と学習のページ（/univ/learn/）の読みこみ（2026-12-05 ひびき「大学ページと学習ページ、学科ページを別に置く」「学習ページは univ/learn に」）。
   中身は /univ/index.html ひとつだけ（科目のファイルを足すのは index.html だけでよい）。このファイルがそれを読み、頭（スタイル）・体（ヘッダー・タブ・本文）・スクリプトを順に入れる。
   各ページは <base href="../"> なので、data/・style.css・privacy/ などはそのまま /univ/ のものを指す。どのページかは window.TW_PAGE（app.js が見る） */
(() => {
  // async = false：並べた順に実行される（いっせいに読みこむので速い）
  const add = (src, mod) => { const s = document.createElement('script'); s.src = src; if (mod) s.type = 'module'; s.async = false; document.body.appendChild(s); };
  // index.html が届くまでの間も、読み込み中の骨組み（スケルトン、style.css の .sk）を出す（2026-12-11）。届いたら体ごと置きかわる
  // 画面ごとの形の骨組み（/skeleton.js と skel.js、2026-12-11）。覚えた形があれば、index.html が届く前から出る
  for (const src of ['/skeleton.js?v=1', 'skel.js?v=1']) { const s = document.createElement('script'); s.src = src; s.async = false; document.head.appendChild(s); }
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'style.css'; document.head.appendChild(css);
  document.addEventListener('DOMContentLoaded', () => { if (!document.getElementById('app')) document.body.insertAdjacentHTML('beforeend', '<main><div class="sk" role="status" aria-label="読み込み中 · Loading"><i class="sk-pill"></i><i class="sk-h"></i><i class="sk-h w6"></i><i></i><i class="w8"></i><i class="sk-btn"></i><div class="sk-row"><i class="sk-card"></i><i class="sk-card"></i><i class="sk-card"></i></div><i class="sk-card"></i><i class="sk-card"></i></div></main>'); });
  fetch('index.html', { cache: 'no-cache' }).then(r => r.text()).catch(() => caches.match('index.html').then(r => r ? r.text() : '')).then(html => {
    const d = new DOMParser().parseFromString(html, 'text/html');
    d.head.querySelectorAll('meta[name], link, style').forEach(n => { if (!(n.tagName === 'META' && n.name === 'viewport' && document.querySelector('meta[name=viewport]'))) document.head.appendChild(document.importNode(n, true)); });
    const scripts = [...d.body.querySelectorAll('script')].map(s => [s.getAttribute('src'), s.type === 'module']);
    d.body.querySelectorAll('script').forEach(s => s.remove());
    document.body.innerHTML = d.body.innerHTML;
    for (const [src, mod] of scripts) if (src) add(src, mod);
  });
})();
