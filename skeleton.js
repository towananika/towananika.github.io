/* 読み込み中の骨組み（スケルトン）を、そのページの本当の形に合わせる（とわなにか全体で共通。2026-12-11 remitech「ロードするUIにあわせて、ロードUIをやったほうがいいかも」）
   しくみ：
   - ページを表示しおわったら、画面の上のほう（1.3画面ぶん）の「文字の行・画像やボタン・カード」の位置と大きさだけを、この端末に覚える（文字の中身は覚えない。localStorage の tw-skel:〜、同期しない）。
   - 次にそのページを開いたとき、読み込みが終わるまで、覚えた形を灰色で出す（0.3秒より早く開くときは見えない）。
   - はじめて開くページ・画面の幅が変わったときは、各サイトのいつもの骨組み（hibiki の .hb-sk、univ と remitech の .sk）。
   - 動きを減らす設定なら光らせない。
   使い方：このファイルを読み、TwSkel.auto({ key: () => 'ページの名前', ready: () => 読み込みが終わったか, canRecord: () => 覚えてよい画面か（省略で ready と同じ） })
   覚えた形を出しているあいだは <html> に tw-snap がつく（各サイトのいつもの骨組みはそのあいだ隠す） */
(function () {
  if (window.TwSkel) return;
  var P = 'tw-skel:', IDX = P + 'idx', KEEP = 30, MAXB = 320, ls = null;
  try { ls = window.localStorage; ls.getItem(IDX); } catch (e) { ls = null; }
  var CSS = '#tw-skel{position:absolute;left:0;top:0;width:100%;z-index:2147483000;pointer-events:none;overflow:hidden;opacity:0;animation:twsk-in .15s .3s forwards}' +
    '#tw-skel.out{animation:none;opacity:0;transition:opacity .2s}#tw-skel b{position:absolute;display:block}' +
    '#tw-skel .p{background:rgba(128,128,140,.07);box-shadow:inset 0 0 0 1px rgba(128,128,140,.15)}' +
    '#tw-skel .t,#tw-skel .m{background:linear-gradient(90deg,rgba(128,128,140,.15) 30%,rgba(128,128,140,.28) 50%,rgba(128,128,140,.15) 70%) fixed;background-size:300% 100%;animation:twsk 1.4s ease-in-out infinite}' +
    '#tw-skel .t{border-radius:999px}@keyframes twsk{from{background-position:100% 0}to{background-position:0 0}}@keyframes twsk-in{to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#tw-skel .t,#tw-skel .m{animation:none}}';
  var MEDIA = { IMG: 1, SVG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1, PICTURE: 1 }, FIELD = { INPUT: 1, SELECT: 1, TEXTAREA: 1 };
  var el = null;

  function alpha(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return c && c !== 'transparent' ? 1 : 0; var a = m[1].split(/[ ,\/]+/); return a.length > 3 ? parseFloat(a[3]) : 1; }
  function bgOf(n) { var c = n && getComputedStyle(n).backgroundColor; return alpha(c) > 0 ? c : ''; }

  // いまの画面の形を覚える
  function rec(key) {
    if (!ls || !key || !document.body || el) return;
    var vw = innerWidth, max = Math.round(innerHeight * 1.3), sx = scrollX, sy = scrollY, bg = bgOf(document.body) || bgOf(document.documentElement);
    var box = [], lines = [];
    function add(arr, k, r, rad) {
      var x = Math.round(r.left + sx), y = Math.round(r.top + sy), w = Math.round(r.width), h = Math.round(r.height);
      if (w < 3 || h < 3 || y > max || y + h < 0 || x > vw || x + w < 0) return;
      arr.push([k, x, y, w, Math.min(h, max - y + 40), rad || 0]);
    }
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length && box.length < MAXB; i++) {
      var n = all[i], tag = n.tagName.toUpperCase();
      if (n.closest('svg') !== null && tag !== 'SVG') continue;
      var r = n.getBoundingClientRect();
      if (r.width < 3 || r.height < 3 || r.top + sy > max || r.bottom + sy < 0) continue;
      var cs = getComputedStyle(n);
      if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
      var rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.height / 2);
      if (MEDIA[tag]) { add(box, 1, r, Math.max(rad, 4)); continue; }
      if (FIELD[tag]) { if (n.type !== 'hidden' && n.type !== 'checkbox' && n.type !== 'radio') add(box, 0, r, rad); else add(box, 1, r, rad); continue; }
      var c = cs.backgroundColor, panel = (alpha(c) > 0 && c !== bg) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' ||
        ((parseFloat(cs.borderTopWidth) || 0) > 0 && (parseFloat(cs.borderBottomWidth) || 0) > 0 && alpha(cs.borderTopColor) > 0);
      if (panel && r.width >= 16 && r.height >= 14 && !(r.width >= vw - 2 && r.height > innerHeight)) add(box, 0, r, rad);
    }
    // 文字は1行ずつ（中身は覚えない）
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange(), t;
    while ((t = tw.nextNode()) && lines.length < MAXB) {
      if (!/\S/.test(t.data)) continue;
      var p = t.parentElement; if (!p || p.closest('svg,script,style,noscript,#tw-skel')) continue;
      var ps = getComputedStyle(p); if (ps.visibility === 'hidden' || alpha(ps.color) === 0) continue;
      rg.selectNodeContents(t);
      var rs = rg.getClientRects();
      for (var j = 0; j < rs.length; j++) {
        var q = rs[j]; if (q.width < 2 || q.height < 4) continue;
        var hh = Math.max(6, Math.round(q.height * 0.58));
        add(lines, 2, { left: q.left, top: q.top + (q.height - hh) / 2, width: q.width, height: hh }, 0);
      }
    }
    // 同じ行のとなりあう文字はつなげる
    lines.sort(function (a, b) { return a[2] - b[2] || a[1] - b[1]; });
    var m = [];
    lines.forEach(function (a) { var z = m[m.length - 1]; if (z && Math.abs(z[2] - a[2]) <= 2 && Math.abs(z[4] - a[4]) <= 3 && a[1] <= z[1] + z[3] + 8 && a[1] >= z[1]) z[3] = Math.max(z[3], a[1] + a[3] - z[1]); else m.push(a.slice()); });
    var d = { v: 1, w: vw, h: max, bg: bg, b: box.concat(m) };
    try {
      ls.setItem(P + key, JSON.stringify(d));
      var idx = JSON.parse(ls.getItem(IDX) || '[]').filter(function (k) { return k !== key; }); idx.push(key);
      while (idx.length > KEEP) ls.removeItem(P + idx.shift());
      ls.setItem(IDX, JSON.stringify(idx));
    } catch (e) {}
  }

  // 覚えた形を出す。出せたら true
  function show(key) {
    if (!ls || !key) return false;
    var d = null; try { d = JSON.parse(ls.getItem(P + key)); } catch (e) {}
    if (!d || d.v !== 1 || !d.b || Math.abs(d.w - innerWidth) > 8) return false;
    var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
    el = document.createElement('div'); el.id = 'tw-skel'; el.setAttribute('aria-hidden', 'true');
    el.style.height = Math.max(d.h, innerHeight) + 'px'; el.style.background = d.bg || 'Canvas';
    el.innerHTML = d.b.map(function (a) { return '<b class="' + 'pmt'.charAt(a[0]) + '" style="left:' + a[1] + 'px;top:' + a[2] + 'px;width:' + a[3] + 'px;height:' + a[4] + 'px' + (a[5] ? ';border-radius:' + a[5] + 'px' : '') + '"></b>'; }).join('');
    document.documentElement.appendChild(el);
    document.documentElement.classList.add('tw-snap');
    return true;
  }
  function hide() {
    if (!el) return; var o = el; el = null;
    document.documentElement.classList.remove('tw-snap');
    o.classList.add('out'); setTimeout(function () { o.remove(); }, 250);
  }

  // key: () => 名前、ready: () => 読み込みが終わったか。終わったら隠し、少し落ち着いてから形を覚える
  function auto(o) {
    var keyOf = typeof o.key === 'function' ? o.key : function () { return o.key || location.pathname; };
    var ready = o.ready || function () { return document.readyState === 'complete'; }, can = o.canRecord || ready;
    var shown = show(keyOf()), t0 = Date.now(), timer = 0, iv;
    function later() { clearTimeout(timer); timer = setTimeout(function () { if (!el && can()) rec(keyOf()); }, 1500); }
    iv = setInterval(function () {
      var r = ready();
      if (shown && (r || Date.now() - t0 > 12000)) { shown = false; hide(); }
      if (!shown && r) { clearInterval(iv); later(); watch(); }
      if (Date.now() - t0 > 60000) clearInterval(iv);
    }, 120);
    // 画面が変わったら（アプリの中の移動）、落ち着いてから覚えなおす
    function watch() { if (!document.body) return document.addEventListener('DOMContentLoaded', watch); try { new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
    addEventListener('pagehide', function () { if (!el && can()) rec(keyOf()); });
  }

  window.TwSkel = { auto: auto, show: show, hide: hide, rec: rec };
})();
