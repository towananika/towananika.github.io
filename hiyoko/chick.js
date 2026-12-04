/* ひよこ（2026-12-04）：ホームの「きょうのひよこ」と、ギャラリー。絵は公式Instagram @hiyoko_global の投稿（© HIYOKO）。
   中身（どの絵・名前・なかま）は tools/gen_portal.py の CHICKS → chicks-data.js。ここは見せ方だけ。 */
(function () {
  'use strict';
  var C = window.HY_CHICKS || [], IG = 'https://www.instagram.com/hiyoko_global/';
  var base = document.currentScript ? document.currentScript.src.replace(/chick\.js.*$/, '') : '';
  var site = 'https://towananika.github.io/hiyoko/';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function img(c, eager) { var i = el('img'); i.src = base + 'img/g/' + c.id + '.webp'; i.width = c.w; i.height = c.h; i.alt = c.name; if (!eager) i.loading = 'lazy'; i.decoding = 'async'; return i; }
  function share(c, btn) {
    var url = site + 'gallery/#' + c.id, title = c.name + ' | HIYOKO';
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () {
      var t = btn.textContent; btn.textContent = 'リンクをコピーしました'; setTimeout(function () { btn.textContent = t; }, 1800);
    }, function () { window.prompt('このリンクを送ってね', url); });
  }
  function buttons(c) {
    var row = el('div', 'ck-btns'), s = el('button', 'ck-b', '📤 友だちに送る'), g = el('a', 'ck-b ck-ig', '📸 公式Instagramで もっと見る');
    s.type = 'button'; s.onclick = function () { share(c, s); };
    g.href = IG; g.target = '_blank'; g.rel = 'noopener';
    var m = el('a', 'ck-b', '🎨 このひよこで作る'); m.href = base + 'maker/#' + c.id;
    row.appendChild(m); row.appendChild(s); row.appendChild(g); return row;
  }
  // きょうのひよこ：日本時間の日付で毎日かわる（だれが見ても同じ日は同じひよこ）
  var box = document.getElementById('ck-today');
  if (box && C.length) {
    var day = Math.floor((Date.now() + 9 * 3600000) / 86400000), c = C[day % C.length];
    var f = el('figure', 'ck-today');
    f.appendChild(img(c, true));
    var cap = el('figcaption'); cap.appendChild(el('b', '', c.name)); cap.appendChild(el('span', 'ck-tag', c.tag)); f.appendChild(cap);
    box.innerHTML = ''; box.appendChild(f); box.appendChild(buttons(c));
  }
  // ギャラリー：なかまでしぼる → 押すと大きく
  var gal = document.getElementById('ck-gal');
  if (gal && C.length) {
    var tags = ['すべて'], grid = el('div', 'ck-grid'), chips = el('div', 'ck-chips'), dlg = document.getElementById('ck-dlg');
    C.forEach(function (c) { if (tags.indexOf(c.tag) < 0) tags.push(c.tag); });
    function show(tag) {
      grid.innerHTML = '';
      C.forEach(function (c) {
        if (tag !== 'すべて' && c.tag !== tag) return;
        var b = el('button', 'ck-cell'); b.type = 'button'; b.setAttribute('aria-label', c.name);
        b.appendChild(img(c)); b.appendChild(el('span', 'ck-name', c.name));
        b.onclick = function () { open(c); };
        grid.appendChild(b);
      });
      Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', x.textContent === tag ? 'true' : 'false'); });
    }
    function open(c) {
      if (!dlg || !dlg.showModal) { window.open(IG, '_blank'); return; }
      var body = dlg.querySelector('.ck-dlg-in'); body.innerHTML = '';
      var f = el('figure', 'ck-today'); f.appendChild(img(c, true));
      var cap = el('figcaption'); cap.appendChild(el('b', '', c.name)); cap.appendChild(el('span', 'ck-tag', c.tag)); f.appendChild(cap);
      body.appendChild(f); body.appendChild(buttons(c));
      if (location.hash !== '#' + c.id) history.replaceState(null, '', '#' + c.id);
      dlg.showModal();
    }
    tags.forEach(function (t) { var b = el('button', 'ck-chip', t); b.type = 'button'; b.onclick = function () { show(t); }; chips.appendChild(b); });
    gal.appendChild(chips); gal.appendChild(grid); show('すべて');
    if (dlg) {
      dlg.querySelector('.ck-x').onclick = function () { dlg.close(); };
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', function () { if (location.hash) history.replaceState(null, '', location.pathname); });
    }
    var h = location.hash.slice(1); C.forEach(function (c) { if (c.id === h) open(c); });
  }
})();
