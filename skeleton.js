/* 読み込み中の骨組み（スケルトン）を、本物の画面にできるだけ似せる（とわなにか全体で共通）
   2026-12-11 remitech「ロードするときに、そのロードするUIにあわせて、ロードUIをやったほうがいいかも」「読込みするとき、UIをできる限りにせて」
   しくみ：
   - 画面を表示しおわったら、上のほう（1.3画面ぶん）の形を、この端末に覚える（localStorage の tw-skel:〜。同期しない）。
     覚えるのは（24画面まで）、カードや帯の位置・色・枠・角丸、アイコン（小さな svg）、ロゴなどの画像の場所、文字の行の位置と色だけ。文字の中身は覚えない。
   - 次に開いたとき、読み込みが終わるまで、その形を本物の色で出す。文字だけ、その文字の色のうすい線にして光らせる。
   - 覚えた形がないとき：ページの中身がもうあれば（響のように、ログインの確認中に隠しているだけ）、いまの画面からその場で作る（live）。
     それもなければ、サイトが用意した主な画面の形（defaults の JSON）を使う。画面の幅が少し違っても、形を広げて合わせる。
   - 枠は外側の1段だけ出す（ブロックの中にブロックは出さない。2026-12-11）。
   - 0.3秒より早く開くときは見えない。動きを減らす設定なら光らせない。
   使い方：TwSkel.auto({ key, ready, canRecord, live, defaults, imgs })
     key: () => 画面の名前／ready: () => 読み込みが終わったか／canRecord: () => 覚えてよい画面か（省略で ready）
     live: () => いまの画面から作ってよいか／defaults: (名前＋@m か @w) => 主な画面の形の JSON の URL（ない画面は 404 でよい）／imgs: false なら画像は灰色の箱にする
   形を出しているあいだは <html> に tw-snap がつく（各サイトのいつもの骨組みはそのあいだ隠す） */
(function () {
  if (window.TwSkel) return;
  var V = 2, P = 'tw-skel:', IDX = P + 'idx', KEEP = 24, MAXB = 1100, ls = null;
  try { ls = window.localStorage; ls.getItem(IDX); } catch (e) { ls = null; }
  // 前の版（幅の区分なし）で覚えた形は捨てる
  try { var old = JSON.parse(ls.getItem(IDX) || '[]'), keep = old.filter(function (k) { return /@[mw]$/.test(k); }); if (keep.length !== old.length) { old.forEach(function (k) { if (keep.indexOf(k) < 0) ls.removeItem(P + k); }); ls.setItem(IDX, JSON.stringify(keep)); } } catch (e) {}
  var SH = 'linear-gradient(90deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.38) 50%,rgba(255,255,255,0) 70%) fixed';
  var CSS = '#tw-skel{position:absolute;left:0;top:0;width:100%;z-index:2147483000;pointer-events:none;overflow:hidden;opacity:0;animation:twsk-in .15s .3s forwards}' +
    '#tw-skel.out{animation:none;opacity:0;transition:opacity .2s}#tw-skel>*{position:absolute;display:block;box-sizing:border-box;margin:0}' +
    '#tw-skel .t,#tw-skel .m{background-image:' + SH + ';background-size:300% 100%;animation:twsk 1.4s ease-in-out infinite}#tw-skel .t{border-radius:999px}' +
    '#tw-skel img{object-fit:contain}#tw-skel svg{overflow:visible}' +
    '@media (prefers-color-scheme:dark){#tw-skel .t,#tw-skel .m{background-image:' + SH.replace('.38', '.12') + '}}' +
    '@keyframes twsk{from{background-position:100% 0}to{background-position:0 0}}@keyframes twsk-in{to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#tw-skel .t,#tw-skel .m{animation:none;background-image:none}}';
  var MEDIA = { IMG: 1, SVG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1 }, FIELD = { INPUT: 1, SELECT: 1, TEXTAREA: 1 };
  var el = null, styled = false;

  function rgba(c) { var m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; var a = m[1].split(/[ ,\/]+/).filter(Boolean); return [+a[0], +a[1], +a[2], a.length > 3 ? parseFloat(a[3]) : 1]; }
  function alpha(c) { var v = rgba(c); return v ? v[3] : (c && c !== 'transparent' ? 1 : 0); }
  function fade(c, a) { var v = rgba(c); return v ? 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')' : 'rgba(128,128,140,' + a + ')'; }
  function bgOf(n) { var c = n && getComputedStyle(n).backgroundColor; return alpha(c) > 0 ? c : ''; }
  var SKIP = /^(tw-skel|owner-gate|hb-gate|hb-load|sk-wait)$/;
  // アイコンの svg は、ページの CSS（線の色・太さなど）を中に書きこんでから写す
  var SVGP = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity'];
  function svgOf(n) {
    var c = n.cloneNode(true), src = [n].concat([].slice.call(n.querySelectorAll('*'))), dst = [c].concat([].slice.call(c.querySelectorAll('*')));
    src.forEach(function (x, i) { var cs = getComputedStyle(x), d = dst[i]; if (!d) return; d.removeAttribute('class'); d.removeAttribute('style'); SVGP.forEach(function (k) { var v = cs.getPropertyValue(k); if (v) d.setAttribute(k, v); }); });
    return c.outerHTML;
  }
  function bucket(w) { return w < 700 ? '@m' : '@w'; }

  // いまの画面の形を測る。all＝隠している（visibility:hidden）ものも測る
  function measure(all, imgs) {
    if (!document.body) return null;
    // ログインの入口は、ログインしたあとの画面にはないので、測るあいだだけ外す（その分、中身が上につめて出る）
    var gates = all ? [].slice.call(document.querySelectorAll('#owner-gate,#hb-gate')).map(function (g) { var v = g.style.display; g.style.setProperty('display', 'none', 'important'); return [g, v]; }) : [];
    try { return measure0(all, imgs); } finally { gates.forEach(function (x) { x[0].style.display = x[1]; }); }
  }
  function measure0(all, imgs) {
    var vw = innerWidth, max = Math.round(innerHeight * 1.3), sx = scrollX, sy = scrollY, bg = bgOf(document.body) || bgOf(document.documentElement);
    var box = [], lines = [], own = location.origin;
    function put(arr, a) { var x = Math.round(a[1] + sx), y = Math.round(a[2] + sy), w = Math.round(a[3]), h = Math.round(a[4]);
      if (w < 3 || h < 3 || y > max || y + h < 0 || x > vw || x + w < 0) return; a[1] = x; a[2] = y; a[3] = w; a[4] = Math.min(h, max - y + 40); arr.push(a); }
    var els = document.body.getElementsByTagName('*');
    for (var i = 0; i < els.length && box.length < MAXB; i++) {
      var n = els[i], tag = n.tagName.toUpperCase();
      if (tag === 'SCRIPT' || tag === 'STYLE' || SKIP.test(n.id) || (tag !== 'SVG' && n.closest('svg')) || n.closest('#owner-gate,#hb-gate,#hb-load')) continue;
      var r = n.getBoundingClientRect();
      if (r.width < 3 || r.height < 3 || r.top + sy > max || r.bottom + sy < 0) continue;
      var cs = getComputedStyle(n);
      if ((!all && cs.visibility === 'hidden') || cs.opacity === '0') continue;
      var rv = cs.borderTopLeftRadius || '', rad = Math.round(Math.min(/%/.test(rv) ? r.height * parseFloat(rv) / 100 : parseFloat(rv) || 0, r.height / 2, 999));
      if (tag === 'SVG') {
        var s = n.outerHTML.length < 2400 ? svgOf(n) : '';
        if (s.length < 1800 && !/<(text|image|foreignObject|use)\b/i.test(s)) put(box, [4, r.left, r.top, r.width, r.height, 0, cs.color, '', s]);
        else put(box, [1, r.left, r.top, r.width, r.height, Math.max(rad, 4), '', '']);
        continue;
      }
      if (tag === 'IMG') {
        var src = n.currentSrc || n.src || '';
        if (imgs !== false && src.indexOf(own) === 0 && src.length < 300) put(box, [3, r.left, r.top, r.width, r.height, rad, '', '', src.slice(own.length)]);
        else put(box, [1, r.left, r.top, r.width, r.height, Math.max(rad, 4), '', '']);
        continue;
      }
      if (MEDIA[tag]) { put(box, [1, r.left, r.top, r.width, r.height, Math.max(rad, 4), '', '']); continue; }
      var c = cs.backgroundColor, bw = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0, bl = parseFloat(cs.borderLeftWidth) || 0;
      var hasBg = alpha(c) > 0 && c !== bg, hasImg = cs.backgroundImage !== 'none', hasSh = cs.boxShadow !== 'none';
      var bc = (bw > 0 && alpha(cs.borderTopColor) > 0) ? cs.borderTopColor : (bb > 0 && alpha(cs.borderBottomColor) > 0) ? cs.borderBottomColor : (bl > 0 && alpha(cs.borderLeftColor) > 0) ? cs.borderLeftColor : '';
      var sides = (bw > 0 ? 't' : '') + (bb > 0 ? 'b' : '') + (bl > 0 ? 'l' : '') + ((parseFloat(cs.borderRightWidth) || 0) > 0 ? 'r' : '');
      if (FIELD[tag] && (n.type === 'checkbox' || n.type === 'radio')) { put(box, [0, r.left, r.top, r.width, r.height, rad, hasBg ? c : '', bc || 'rgba(128,128,140,.5)', 'tblr', 1]); continue; }
      if (!(hasBg || hasImg || hasSh || bc || FIELD[tag])) continue;
      if (r.width >= vw - 2 && r.height > innerHeight && !bc) continue;   // ページ全体の地は描かない
      // 地の色。グラデーションはそのまま（画像の url は使わず、その中の色を1つ）
      var fill = hasBg ? c : '', bi = cs.backgroundImage;
      if (hasImg && bi.length < 500 && !/url\(/.test(bi)) fill = (hasBg ? bi + ',' + c : bi);
      else if (hasImg && !hasBg) { var g = /rgba?\([^)]+\)/.exec(bi); fill = g ? g[0] : fade(cs.color, .1); }
      put(box, [0, r.left, r.top, r.width, r.height, rad, fill, bc, sides, Math.max(bw, bb, bl, 1), hasSh && cs.boxShadow.length < 300 ? cs.boxShadow : '']);
    }
    // 文字は1行ずつ、その文字の色のうすい線に（中身は覚えない）
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange(), t;
    while ((t = tw.nextNode()) && lines.length < MAXB) {
      if (!/\S/.test(t.data)) continue;
      var p = t.parentElement; if (!p || p.closest('svg,script,style,noscript,#tw-skel,option')) continue;
      var ps = getComputedStyle(p); if ((!all && ps.visibility === 'hidden') || alpha(ps.color) === 0) continue;
      rg.selectNodeContents(t);
      var rs = rg.getClientRects(), fs = parseFloat(ps.fontSize) || 14, clip = ps.overflowX !== 'visible' ? p.getBoundingClientRect() : null;
      for (var j = 0; j < rs.length; j++) {
        var q = rs[j]; if (clip) q = { left: Math.max(q.left, clip.left), top: q.top, width: Math.min(q.right, clip.right) - Math.max(q.left, clip.left), height: q.height };
        if (q.width < 2 || q.height < 4) continue;
        var hh = Math.max(5, Math.round(Math.min(q.height, fs * 1.25) * 0.62));
        put(lines, [2, q.left, q.top + (q.height - hh) / 2, q.width, hh, 0, ps.color]);
      }
    }
    lines.sort(function (a, b) { return a[2] - b[2] || a[1] - b[1]; });
    var m = [];
    lines.forEach(function (a) { var z = m[m.length - 1]; if (z && Math.abs(z[2] - a[2]) <= 2 && Math.abs(z[4] - a[4]) <= 3 && a[1] >= z[1] && a[1] <= z[1] + z[3] + 8) z[3] = Math.max(z[3], a[1] + a[3] - z[1]); else m.push(a); });
    // 色は一覧にまとめて番号で持つ（小さくするため）
    var pal = [], pi = {}, all2 = box.concat(m);
    all2.forEach(function (a) { [6, 7, 10].forEach(function (i) { var v = a[i]; if (typeof v === 'string' && v) { if (!(v in pi)) { pi[v] = pal.length; pal.push(v); } a[i] = pi[v]; } }); });
    return { v: V, w: vw, h: max, bg: bg, c: pal, b: all2 };
  }

  function save(key, d) {
    if (!ls || !d) return;
    var k = key + bucket(d.w);
    try {
      ls.setItem(P + k, JSON.stringify(d));
      var idx = JSON.parse(ls.getItem(IDX) || '[]').filter(function (x) { return x !== k; }); idx.push(k);
      while (idx.length > KEEP) ls.removeItem(P + idx.shift());
      ls.setItem(IDX, JSON.stringify(idx));
    } catch (e) {}
  }
  function rec(key, imgs) { if (!el && key) save(key, measure(false, imgs)); }
  function stored(key) { var d = null; try { d = JSON.parse(ls.getItem(P + key + bucket(innerWidth))); } catch (e) {} return d && d.v === V ? d : null; }

  // 幅のちがいを合わせる：スマホどうしは横に広げる、PCどうしは真ん中へずらす（画面いっぱいの帯は広げる）
  function fit(d) {
    var W = innerWidth; if (!d || !d.b || (d.w < 700) !== (W < 700)) return null;
    if (Math.abs(d.w - W) <= 2) return d;
    var s = W / d.w, dx = (W - d.w) / 2;
    d.b.forEach(function (a) {
      if (a[1] <= 2 && a[3] >= d.w - 4) { a[3] = W; return; }
      if (W < 700) { if ((a[0] === 3 || a[0] === 4 || a[0] === 1) && a[3] < d.w / 2) a[1] = Math.round((a[1] + a[3] / 2) * s - a[3] / 2); else { a[1] = Math.round(a[1] * s); a[3] = Math.round(a[3] * s); } }
      else {   // PC：左右の端にくっついたもの（画面いっぱいの表など）は端に合わせ、まんなかのものは真ん中へずらす
        var L = a[1] <= 32, R = a[1] + a[3] >= d.w - 32;
        if (L && R) a[3] = Math.round(a[3] + W - d.w); else if (R) a[1] = Math.round(a[1] + W - d.w); else if (!L) a[1] = Math.round(a[1] + dx);
      }
    });
    d.w = W; return d;
  }

  // ブロックの中にブロックは出さない（2026-12-11 remitech「ロードUIでブロックの中にブロックは要らないかな。シンプルに」）：
  // 枠・地（種類 0）は外側の1段だけ。その中のカード・ボタン・入力欄・区切り線は省き、中は文字の行・アイコン・画像だけ。
  // 出すときに省くので、覚えた形・live・各サイトの defaults の JSON のどれにも効く（作りなおし不要）
  function flat(b) {
    var outer = [];
    return b.filter(function (a) {
      if (a[0] !== 0) return true;
      for (var k = 0; k < outer.length; k++) { var o = outer[k]; if (a[1] >= o[1] - 1 && a[2] >= o[2] - 1 && a[1] + a[3] <= o[1] + o[3] + 1 && a[2] + a[4] <= o[2] + o[4] + 1) return false; }
      outer.push(a); return true;
    });
  }
  function draw(d) {
    if (!d || el) return false;
    if (!styled) { var st = document.createElement('style'); st.textContent = CSS; (document.head || document.documentElement).appendChild(st); styled = true; }
    el = document.createElement('div'); el.id = 'tw-skel'; el.setAttribute('aria-hidden', 'true');
    el.style.height = Math.max(d.h, innerHeight) + 'px'; el.style.background = d.bg || 'Canvas';
    var h = '', pal = d.c || [], col = function (v) { return typeof v === 'number' ? pal[v] || '' : v; };
    flat(d.b).forEach(function (a) {
      a = a.slice(); [6, 7, 10].forEach(function (i) { a[i] = col(a[i]); });
      var pos = 'left:' + a[1] + 'px;top:' + a[2] + 'px;width:' + a[3] + 'px;height:' + a[4] + 'px;' + (a[5] ? 'border-radius:' + a[5] + 'px;' : '');
      if (a[0] === 0) {
        var bd = '';
        if (a[7]) (a[8] || 'tblr').split('').forEach(function (sd) { bd += 'border-' + { t: 'top', b: 'bottom', l: 'left', r: 'right' }[sd] + ':' + (a[9] || 1) + 'px solid ' + a[7] + ';'; });
        h += '<div style="' + pos + (a[6] ? 'background:' + String(a[6]).replace(/[";<>]/g, '') + ';' : '') + bd + (a[10] ? 'box-shadow:' + (a[10] === 1 ? '0 2px 10px rgba(0,0,0,.06)' : String(a[10]).replace(/[";<>]/g, '')) + ';' : '') + '"></div>';
      } else if (a[0] === 2) h += '<i class="t" style="' + pos + 'background-color:' + fade(a[6], .26) + '"></i>';
      else if (a[0] === 3) h += '<img alt="" src="' + String(a[8]).replace(/"/g, '&quot;') + '" style="' + pos + '">';
      else if (a[0] === 4) h += '<span style="' + pos + 'color:' + (a[6] || 'inherit') + '">' + String(a[8]).replace(/<svg\b/i, '<svg width="' + a[3] + '" height="' + a[4] + '"') + '</span>';
      else h += '<i class="m" style="' + pos + 'background-color:rgba(128,128,140,.16)"></i>';
    });
    el.innerHTML = h;
    el.querySelectorAll('span>svg').forEach(function (s) { s.removeAttribute('id'); s.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); }); });
    document.documentElement.appendChild(el);
    document.documentElement.classList.add('tw-snap');
    return true;
  }
  function hide() {
    if (!el) return; var o = el; el = null;
    document.documentElement.classList.remove('tw-snap');
    o.classList.add('out'); setTimeout(function () { o.remove(); }, 250);
  }
  function show(key) { return draw(fit(stored(key))); }

  function auto(o) {
    var keyOf = typeof o.key === 'function' ? o.key : function () { return o.key || location.pathname; };
    var ready = o.ready || function () { return document.readyState === 'complete'; }, can = o.canRecord || ready;
    var done = false, t0 = Date.now(), timer = 0, iv, live = o.live;
    var shown = ls ? show(keyOf()) : false;
    // 覚えた形がないとき：いまの画面から作る（live）、なければサイトの主な画面の形（defaults）
    var liveOk = !!(live && live());
    function tryLive() { if (!shown && !done && live() && document.body) shown = draw(fit(measure(true, o.imgs))); }
    if (!shown && liveOk) { if (document.readyState !== 'loading') tryLive(); else document.addEventListener('DOMContentLoaded', tryLive); }
    // defaults：(画面の名前＋@m/@w) => その画面の形の JSON の URL
    var dk = keyOf() + bucket(innerWidth), du = !shown && !liveOk && typeof o.defaults === 'function' ? o.defaults(dk) : '';
    if (du && window.fetch) fetch(du).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (d && !shown && !done && !ready()) shown = draw(fit(d));
    }).catch(function () {});
    function later() { clearTimeout(timer); timer = setTimeout(function () { if (!el && can()) rec(keyOf(), o.imgs); }, 1500); }
    iv = setInterval(function () {
      var r = ready();
      if (r || Date.now() - t0 > 12000) { if (!done) { done = true; hide(); } }
      if (done && r) { clearInterval(iv); later(); watch(); }
      if (Date.now() - t0 > 60000) clearInterval(iv);
    }, 100);
    // 画面が変わったら（アプリの中の移動）、落ち着いてから覚えなおす
    function watch() { if (!document.body) return document.addEventListener('DOMContentLoaded', watch); try { new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); } catch (e) {} }
    addEventListener('pagehide', function () { if (!el && can()) rec(keyOf(), o.imgs); });
  }

  window.TwSkel = { auto: auto, show: show, hide: hide, rec: rec, measure: measure, draw: draw, fit: fit };
})();
