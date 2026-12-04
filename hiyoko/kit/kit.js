/* HIYOKO ページの型（2026-11-30）
   ページの中身は「データ（JSON）」だけで書き、見た目はこの1つの型が作る。新しいページを手で組まない。
   使い方：HyKit.render(要素, データ)。データの書き方と全部品の見本は /hiyoko/kit/（管理メニュー ⚙️ ページの部品）。
   文字はすべてエスケープ（HTMLは入らない）。**太字** と [文字](URL) だけ使える。 */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/|#|\.\.?\/)[^)\s]*)\)/g, function (_, t, u) { return '<a href="' + u + '"' + (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>'; })
      .replace(/\n/g, '<br>');
  }
  var TONE = { '公式': 'off', '案': 'idea', '済': 'done', '進行中': 'now', '予定': 'next' };
  function label(l) { return l ? '<span class="hk-lab hk-lab-' + (TONE[l] || 'idea') + '">' + esc(l) + '</span>' : ''; }
  function head(b) { return b.heading ? '<h2 class="hk-h">' + md(b.heading) + label(b.label) + '</h2>' : ''; }
  function sub(s, c) { return s ? '<p class="' + (c || 'hk-sub') + '">' + md(s) + '</p>' : ''; }
  function num(v) { return typeof v === 'number' ? v.toLocaleString('ja-JP') : esc(v); }
  function pct(v, max) { return Math.max(0, Math.min(100, max ? v / max * 100 : 0)); }
  var B = {
    hero: function (b) { return '<div class="hk-hero">' + label(b.label) + '<p class="hk-hero-t">' + md(b.text) + '</p>' + sub(b.sub) + sub(b.tagline, 'hk-tag') + '</div>'; },
    statement: function (b) { return head(b) + '<div class="hk-stmt"><p>' + md(b.text) + '</p>' + sub(b.sub) + '</div>'; },
    text: function (b) { return head(b) + (b.text ? '<p class="hk-p">' + md(b.text) + '</p>' : '') + (b.list ? '<ul class="hk-ul">' + b.list.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>' : ''); },
    goal: function (b) {
      var p = pct(b.value - (b.from || 0), b.target - (b.from || 0));
      return head(b) + '<div class="hk-goal"><div class="hk-goal-n"><b>' + num(b.value) + '</b><span> / ' + num(b.target) + (b.unit ? ' ' + esc(b.unit) : '') + '</span><em>' + Math.round(p) + '%</em></div>' +
        '<div class="hk-bar"><i style="width:' + p + '%"></i></div>' + sub(b.sub) + '</div>';
    },
    progress: function (b) {
      return head(b) + '<div class="hk-prog">' + (b.items || []).map(function (x) {
        var p = pct(x.value, x.max);
        return '<div class="hk-prog-r"><div class="hk-prog-l"><span>' + md(x.label) + '</span><b>' + num(x.value) + (x.max ? ' / ' + num(x.max) : '') + (x.unit ? ' ' + esc(x.unit) : '') + '</b></div><div class="hk-bar"><i style="width:' + p + '%"></i></div></div>';
      }).join('') + '</div>';
    },
    stats: function (b) {
      return head(b) + '<div class="hk-stats">' + (b.items || []).map(function (x) {
        return '<div class="hk-stat"><span>' + md(x.label) + '</span><b>' + num(x.value) + (x.unit ? '<small> ' + esc(x.unit) + '</small>' : '') + '</b>' + (x.note ? '<em class="' + (/^[+▲]/.test(x.note) ? 'up' : /^[-−▼]/.test(x.note) ? 'down' : '') + '">' + esc(x.note) + '</em>' : '') + '</div>';
      }).join('') + '</div>';
    },
    cards: function (b) {
      return head(b) + '<div class="hk-cards">' + (b.items || []).map(function (x) {
        // href があればカード全体を押せる（中の文字にリンクは入れない）
        var a = x.href && /^(?:https?:\/\/|\/|#|\.\.?\/)/.test(x.href), tag = a ? 'a' : 'div';
        return '<' + tag + ' class="hk-card' + (a ? ' hk-card-a' : '') + (x.tone ? ' hk-card-' + esc(x.tone) : '') + '"' + (a ? ' href="' + esc(x.href) + '"' + (/^https?:/.test(x.href) ? ' target="_blank" rel="noopener"' : '') : '') + '>' + (x.icon ? '<div class="hk-ic">' + esc(x.icon) + '</div>' : '') + '<div class="hk-card-t">' + (a ? esc(x.title) : md(x.title)) + label(x.label) + '</div>' + (x.text ? '<div class="hk-card-x">' + (a ? esc(x.text) : md(x.text)) + '</div>' : '') + (a ? '<span class="hk-go" aria-hidden="true">→</span>' : '') + '</' + tag + '>';
      }).join('') + '</div>';
    },
    flow: function (b) {
      var s = (b.steps || []).map(function (x) { return '<li class="hk-step">' + (x.icon ? '<div class="hk-ic">' + esc(x.icon) + '</div>' : '') + '<b>' + md(x.title) + '</b>' + (x.text ? '<span>' + md(x.text) + '</span>' : '') + '</li>'; }).join('');
      return head(b) + '<ol class="hk-flow' + (b.loop ? ' hk-loop' : '') + '">' + s + '</ol>' + (b.loop ? '<p class="hk-loop-n">↻ ' + esc(b.loopText || 'くりかえす') + '</p>' : '') + sub(b.note, 'hk-note');
    },
    timeline: function (b) {
      return head(b) + '<ol class="hk-tl">' + (b.items || []).map(function (x) {
        var st = x.status || 'next';
        return '<li class="hk-tl-' + esc(st) + '"><div class="hk-tl-w">' + esc(x.when) + label({ done: '済', now: '進行中', next: '予定' }[st]) + '</div><b>' + md(x.title) + '</b>' + (x.text ? '<p>' + md(x.text) + '</p>' : '') +
          (x.list ? '<ul>' + x.list.map(function (y) { return '<li>' + md(y) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
      }).join('') + '</ol>';
    },
    table: function (b) {
      // 4列以上の表は、スマホでは1行＝1枚のカードに組みかえる（列名は data-l で各セルの前に出す）
      var cols = b.columns || [], wide = cols.length >= 4;
      return head(b) + '<div class="hk-tw"><table class="hk-t' + (wide ? ' hk-t-wide' : '') + '"><thead><tr>' + cols.map(function (c) { return '<th>' + md(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        (b.rows || []).map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (wide && cols[i] ? ' data-l="' + esc(cols[i]) + '"' : '') + '>' + (typeof c === 'number' ? num(c) : md(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + sub(b.note, 'hk-note');
    },
    tree: function (b) {
      function t(items) { return '<ul>' + items.map(function (x) { return '<li><span class="hk-node">' + (x.icon ? esc(x.icon) + ' ' : '') + '<b>' + md(x.title) + '</b>' + (x.text ? ' <small>' + md(x.text) + '</small>' : '') + '</span>' + (x.children && x.children.length ? t(x.children) : '') + '</li>'; }).join('') + '</ul>'; }
      return head(b) + '<div class="hk-tree">' + t(b.items || []) + '</div>';
    },
    callout: function (b) { return '<div class="hk-call hk-call-' + esc(b.tone || 'info') + '">' + (b.title ? '<b>' + md(b.title) + '</b>' : '') + '<p>' + md(b.text) + '</p></div>'; },
    divider: function () { return '<hr class="hk-hr">'; }
  };
  function blocks(list) {
    return (list || []).map(function (b) { var f = B[b.type]; return '<section class="hk-b hk-' + esc(b.type) + '-b">' + (f ? f(b) : '<p class="hk-note">（不明な部品：' + esc(b.type) + '）</p>') + '</section>'; }).join('');
  }
  function render(el, d) {
    if (typeof d === 'string') d = JSON.parse(d);
    var h = '<div class="hk">' + (d.title && !d.noTitle ? '<h1 class="hk-title">' + md(d.title) + '</h1>' : '') + sub(d.sub);
    if (d.tabs && d.tabs.length) {
      h += '<div class="hk-tabs" role="tablist">' + d.tabs.map(function (t, i) { return '<button type="button" role="tab" data-i="' + i + '">' + md(t.title) + '</button>'; }).join('') + '</div>' +
        d.tabs.map(function (t, i) { return '<div class="hk-pane" data-i="' + i + '" id="' + esc(t.id || 'tab' + (i + 1)) + '" hidden>' + blocks(t.blocks) + '</div>'; }).join('');
    }
    h += blocks(d.blocks) + '</div>';
    el.innerHTML = h;
    var bt = el.querySelectorAll('.hk-tabs button'), pn = el.querySelectorAll('.hk-pane');
    function show(i) { bt.forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); }); pn.forEach(function (p, k) { p.hidden = k !== i; }); }
    function fromHash() { var id = decodeURIComponent(location.hash.slice(1)), k = 0; pn.forEach(function (p, j) { if (p.id === id) k = j; }); show(k); }
    if (bt.length) {
      bt.forEach(function (b, i) { b.addEventListener('click', function () { show(i); try { history.replaceState(null, '', '#' + pn[i].id); } catch (e) {} }); });
      fromHash(); window.addEventListener('hashchange', fromHash);
    }
  }
  window.HyKit = { render: render, parts: Object.keys(B) };
})();
