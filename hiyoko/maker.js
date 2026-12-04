/* ひよこメーカー（2026-12-04）：公式の絵を選んで、背景・文字・スタンプをのせ、画像で保存・送る。
   絵そのものは変えない（上と周りにのせるだけ）。できた画像には「非公式ファン作品・絵©HIYOKO」を必ず入れる。サーバーなし。 */
(function () {
  'use strict';
  var C = window.HY_CHICKS || [], S = 1080;
  var cv = document.getElementById('mk-cv'); if (!cv || !C.length) return;
  var ctx = cv.getContext('2d'), base = document.currentScript.src.replace(/maker\.js.*$/, '');
  var BG = ['#FEE377', '#FFFCF2', '#BFE6FF', '#FFD6DC', '#CFF0D8', '#3A2A12'];
  var ST = ['🥚', '🎒', '💛', '✨', '🎮', '🪙', '☕', '🍰', '💪', '❤️', '⭐', '🌿', '😴', '🔥', '🎉', '💬'];
  var TOPICS = ['月曜の朝', 'おやつの時間', 'がんばった自分に', 'ねむい日', '友だちに送りたい', 'きょうの気分', 'あるある'];
  var st = { chick: C[0], bg: BG[0], top: '', bottom: '', items: [], sel: -1 }, pic = new Image(), FONT = '"M PLUS Rounded 1c","Noto Sans JP",sans-serif';
  var h = location.hash.slice(1); C.forEach(function (c) { if (c.id === h) st.chick = c; });
  function load() { pic = new Image(); pic.onload = draw; pic.src = base + 'img/g/' + st.chick.id + '.webp'; }
  function dark(c) { return c === '#3A2A12'; }
  function text(t, y) {
    if (!t) return;
    ctx.font = '800 92px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    var w = S - 120, size = 92; while (ctx.measureText(t).width > w && size > 44) { size -= 4; ctx.font = '800 ' + size + 'px ' + FONT; }
    ctx.lineWidth = size / 5; ctx.strokeStyle = dark(st.bg) ? '#000' : '#fff'; ctx.strokeText(t, S / 2, y);
    ctx.fillStyle = dark(st.bg) ? '#FEE377' : '#3A2A12'; ctx.fillText(t, S / 2, y);
  }
  function draw() {
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, S, S);
    // 絵：そのままの比率で、白い角丸の台紙にのせる（切らない・色を変えない）
    var top = st.top ? 170 : 90, bot = st.bottom ? 170 : 110, ah = S - top - bot, aw = S - 160;
    var r = Math.min(aw / pic.naturalWidth, ah / pic.naturalHeight) || 1, w = pic.naturalWidth * r, hh = pic.naturalHeight * r, x = (S - w) / 2, y = top + (ah - hh) / 2;
    ctx.save(); ctx.shadowColor = 'rgba(60,40,0,.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; ctx.fillStyle = '#fff';
    rr(x - 14, y - 14, w + 28, hh + 28, 36); ctx.fill(); ctx.restore();
    ctx.save(); rr(x, y, w, hh, 24); ctx.clip(); if (pic.complete && pic.naturalWidth) ctx.drawImage(pic, x, y, w, hh); ctx.restore();
    text(st.top, 90); text(st.bottom, S - 100);
    st.items.forEach(function (it, i) {
      ctx.font = it.s + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(it.e, it.x, it.y);
      if (i === st.sel && !draw.final) { ctx.save(); ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.strokeStyle = '#F09000'; ctx.strokeRect(it.x - it.s * .65, it.y - it.s * .65, it.s * 1.3, it.s * 1.3); ctx.restore(); }
    });
    // かならず入れる表示（消せない）
    ctx.font = '700 26px ' + FONT; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = dark(st.bg) ? 'rgba(255,255,255,.75)' : 'rgba(58,42,18,.7)';
    ctx.fillText('#MyHiyoko ・ 非公式ファン作品 ・ 絵 © HIYOKO', S - 28, S - 24);
  }
  function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function el(tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  function sel(i) { st.sel = i; document.getElementById('mk-st-tools').hidden = i < 0; draw(); }

  // ① ひよこ
  var pk = document.getElementById('mk-chicks');
  C.forEach(function (c) {
    var b = el('button', 'mk-pick'); b.type = 'button'; b.setAttribute('aria-label', c.name); b.setAttribute('aria-pressed', c === st.chick ? 'true' : 'false');
    var i = el('img'); i.src = base + 'img/g/' + c.id + '.webp'; i.alt = ''; i.loading = 'lazy'; b.appendChild(i);
    b.onclick = function () { st.chick = c; Array.prototype.forEach.call(pk.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); history.replaceState(null, '', '#' + c.id); load(); };
    pk.appendChild(b);
  });
  // ② 背景
  var bg = document.getElementById('mk-bgs');
  BG.forEach(function (c) {
    var b = el('button', 'mk-sw'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', '背景 ' + c); b.setAttribute('aria-pressed', c === st.bg ? 'true' : 'false');
    b.onclick = function () { st.bg = c; Array.prototype.forEach.call(bg.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); draw(); };
    bg.appendChild(b);
  });
  // ③ 文字
  ['top', 'bottom'].forEach(function (k) { var i = document.getElementById('mk-' + k); i.addEventListener('input', function () { st[k] = i.value.slice(0, 40); draw(); }); });
  // ④ スタンプ：押すと真ん中に。絵の上でドラッグして動かす
  // 最初は絵のまわり（すみ）に置く。絵の上に動かすのは自由
  var SPOT = [[130, 300], [950, 300], [130, 780], [950, 780], [130, 540], [950, 540], [300, 960], [780, 960]];
  var sb = document.getElementById('mk-stamps');
  ST.forEach(function (e) {
    var b = el('button', 'mk-stamp', e); b.type = 'button'; b.setAttribute('aria-label', 'スタンプ ' + e);
    b.onclick = function () { if (st.items.length >= 20) return; var P = SPOT[st.items.length % SPOT.length]; st.items.push({ e: e, x: P[0], y: P[1], s: 140 }); sel(st.items.length - 1); };
    sb.appendChild(b);
  });
  document.getElementById('mk-big').onclick = function () { var it = st.items[st.sel]; if (it) { it.s = Math.min(400, it.s * 1.25); draw(); } };
  document.getElementById('mk-small').onclick = function () { var it = st.items[st.sel]; if (it) { it.s = Math.max(50, it.s / 1.25); draw(); } };
  document.getElementById('mk-del').onclick = function () { if (st.sel >= 0) { st.items.splice(st.sel, 1); sel(-1); } };
  function pos(ev) { var r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) * S / r.width, y: (ev.clientY - r.top) * S / r.height }; }
  var drag = null;
  cv.addEventListener('pointerdown', function (ev) {
    var p = pos(ev), hit = -1;
    for (var i = st.items.length - 1; i >= 0; i--) { var it = st.items[i]; if (Math.abs(p.x - it.x) < it.s * .65 && Math.abs(p.y - it.y) < it.s * .65) { hit = i; break; } }
    sel(hit); if (hit >= 0) { drag = { dx: p.x - st.items[hit].x, dy: p.y - st.items[hit].y }; cv.setPointerCapture(ev.pointerId); ev.preventDefault(); }
  });
  cv.addEventListener('pointermove', function (ev) { if (!drag) return; var p = pos(ev), it = st.items[st.sel]; it.x = Math.max(0, Math.min(S, p.x - drag.dx)); it.y = Math.max(0, Math.min(S, p.y - drag.dy)); draw(); });
  cv.addEventListener('pointerup', function () { drag = null; });

  // きょうのお題（毎日かわる）
  var day = Math.floor((Date.now() + 9 * 3600000) / 86400000), tp = document.getElementById('mk-topic');
  if (tp) tp.textContent = TOPICS[day % TOPICS.length];

  // 保存・送る
  function blob() { return new Promise(function (ok) { var s = st.sel; st.sel = -1; draw.final = true; draw(); cv.toBlob(function (b) { draw.final = false; st.sel = s; draw(); ok(b); }, 'image/png'); }); }
  var CAP = '#MyHiyoko @hiyoko_global';
  function note(t) { var n = document.getElementById('mk-note'); n.textContent = t; var f = document.getElementById('mk-follow'); if (f) f.hidden = false; }  // 保存・送ったあとに公式フォローを出す
  document.getElementById('mk-save').onclick = function () {
    blob().then(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'myhiyoko.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); note('保存しました。投稿するときは ' + CAP + ' をつけてね'); });
  };
  document.getElementById('mk-share').onclick = function () {
    blob().then(function (b) {
      document.getElementById('mk-follow').hidden = false;
      var f = new File([b], 'myhiyoko.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: CAP }).catch(function () {});
      else { document.getElementById('mk-save').click(); }
      if (navigator.clipboard) navigator.clipboard.writeText(CAP).then(function () { note('「' + CAP + '」をコピーしました。投稿の文に貼ってね'); }, function () {});
    });
  };
  // みんなの作品に出すとき用（works.js）：選択枠なしの JPEG（幅 w）
  window.HyMaker = { chick: function () { return st.chick.id; }, jpeg: function (w, q) {
    return new Promise(function (ok) { var s0 = st.sel; st.sel = -1; draw.final = true; draw();
      var c = document.createElement('canvas'); c.width = c.height = w; c.getContext('2d').drawImage(cv, 0, 0, w, w);
      draw.final = false; st.sel = s0; draw(); ok(c.toDataURL('image/jpeg', q)); }); } };
  if (document.fonts && document.fonts.load) document.fonts.load('800 92px "M PLUS Rounded 1c"').then(draw, draw);
  load();
})();
