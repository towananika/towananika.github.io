/* 用語のふりがな（2027-01-01 本人「心理学概論で用語があるけど、読み方がむずい」）。いまは PSY 105・115 の日本語の画面だけ。
   文のデータは変えず、描いたあとの #app に <ruby> を付ける。だから、どの月の版で受けていても出る。1つの段落・選択肢の中では、同じ語は初めの1回だけ。
   読みは rt の data-r に置き、style.css の ::after で出す：textContent が変わらないので、答え合わせ・予想の写し・コピーはそのまま。
   どの科目の画面かは app.js が cur に入れる関数で知る。読みは data/yomi/<名前>.js。入／切は設定の「表示」（js/ux.js、html の data-yo） */
(() => {
  const SET = { psy105: 'psy', psy115: 'psy' }, got = {}, RE = {}, app = document.getElementById('app'); if (!app) return;
  const SKIP = 'ruby,svg,script,style,input,textarea,select,[contenteditable]', BLOCK = 'p,li,dt,dd,td,th,h1,h2,h3,h4,h5,button,summary,.otext';
  const dict = n => {
    if (RE[n]) return RE[n]; const s = (window.TW_YOMI_D || {})[n]; if (!s) return null;
    const m = new Map(s.trim().split(/・\s*/).map(x => x.trim().split(' ')));
    return RE[n] = { m, re: new RegExp([...m.keys()].sort((a, b) => b.length - a.length).join('|'), 'g') };
  };
  const load = n => { if (got[n]) return; got[n] = true; const e = document.createElement('script'); e.src = 'data/yomi/' + n + '.js'; e.onload = run; e.onerror = () => { got[n] = false; e.remove(); }; document.head.appendChild(e); };
  function paint(d) {
    const w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT), ns = [], seen = new Map(); let n;
    while ((n = w.nextNode())) if (/[一-龥]/.test(n.data) && !n.parentElement.closest(SKIP)) ns.push(n);
    ns.forEach(n => {
      const b = n.parentElement.closest(BLOCK) || n.parentElement;
      if (!seen.has(b)) seen.set(b, new Set([...b.querySelectorAll('ruby')].map(r => r.textContent)));
      const had = seen.get(b), f = document.createDocumentFragment(); let at = 0;
      for (const m of n.data.matchAll(d.re)) {
        if (had.has(m[0])) continue; had.add(m[0]);
        const r = document.createElement('ruby'), rt = document.createElement('rt');
        rt.dataset.r = d.m.get(m[0]); rt.setAttribute('aria-hidden', 'true'); r.append(m[0], rt);
        f.append(n.data.slice(at, m.index), r); at = m.index + m[0].length;
      }
      if (!at) return; f.append(n.data.slice(at));
      // 横に並べる箱（flex・grid）の中の文は、そのまま ruby を入れると1語ずつ別の列に分かれる（2027-01-02 本人「講座ファイルがこわれている？」）。1つの span に包む
      if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) { const s = document.createElement('span'); s.className = 'yw'; s.append(f); n.replaceWith(s); } else n.replaceWith(f);
    });
  }
  const mo = new MutationObserver(run), api = window.TW_YOMI = { cur: () => '', run };
  function run() {
    const n = SET[api.cur()]; if (!n) return;
    const d = dict(n); if (!d) return load(n);
    mo.disconnect(); try { paint(d); } finally { watch(); }
  }
  const watch = () => mo.observe(app, { childList: true, subtree: true, characterData: true });
  watch();
})();
