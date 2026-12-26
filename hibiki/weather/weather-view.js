// 天気の見せ方（weather.js が使う）：1週間の気温の図・時間ごとの線・カレンダー・色の説明
// 色は気温の7色だけ（outdoor.js の BANDS）。体への悪さは ● と言葉で出す
(function (root) {
'use strict';
// いちばん上の1週間の見せ方。tiles＝色の四角を7つ（おすすめ。下に棒の図も出る）、bars＝最低〜最高の棒、line＝最高と最低の線。替える時はここだけ直す
var STYLE = 'tiles';
var R = root.HibikiOutdoor;
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function svg(tag, attrs, text) { var n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); if (text !== undefined) n.textContent = text; return n; }
function dots(level) { var d = el('span', 'wx-dots'); d.setAttribute('aria-hidden', 'true'); for (var i = 0; i < 5; i++) d.append(el('i', i <= level ? 'on' : '')); return d; }
function paint(node, b) { if (b) { node.classList.add('wx-paint'); node.style.setProperty('--b', b.color); node.style.setProperty('--bi', b.ink); } return node; }
function deg(v) { return Math.round(v) + '°'; }
var serial = 0;
// 縦の軸＝気温。左に色のものさし（言葉つき）を立て、同じ高さ＝同じ色で読めるようにする
function frame(o, vals, H, top, bottom) {
  var W = 340, L = 98, lo = Math.floor((Math.min.apply(null, vals) - 3) / 5) * 5, hi = Math.ceil((Math.max.apply(null, vals) + 3) / 5) * 5, id = 'wxg' + (++serial);
  if (hi - lo < 15) hi = lo + 15;
  var y = function (v) { return top + (hi - v) / (hi - lo) * (H - top - bottom); }, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': o.label }); s.classList.add('wx-chart');
  var g = svg('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: y(hi), y2: y(lo) });
  R.BANDS.slice().reverse().forEach(function (b, i, all) { var z = i ? all[i - 1].from : hi, a = Math.max(lo, b.from); z = Math.min(hi, z); if (z <= a) return; g.append(svg('stop', { offset: (hi - z) / (hi - lo), 'stop-color': b.color }), svg('stop', { offset: (hi - a) / (hi - lo), 'stop-color': b.color })); if (y(a) - y(z) >= 14) s.append(svg('text', { x: 82, y: (y(a) + y(z)) / 2 + 4, 'text-anchor': 'end', 'class': 'wx-c-band' }, b.name)); });
  s.append(g, svg('rect', { x: 86, y: top, width: 8, height: H - top - bottom, rx: 4, fill: 'url(#' + id + ')', 'class': 'wx-c-edge' }));
  for (var v = lo; v <= hi; v += (hi - lo > 30 ? 10 : 5)) s.append(svg('line', { x1: L, x2: W, y1: y(v), y2: y(v), 'class': v === 0 ? 'wx-c-zero' : 'wx-c-grid' }), svg('text', { x: W - 1, y: y(v) - 3, 'text-anchor': 'end', 'class': 'wx-c-tick' }, v + '℃'));
  return { s: s, y: y, W: W, L: L, fill: 'url(#' + id + ')', lo: lo, hi: hi };
}
// days=[{date,week,label,min,max,level,far}]
function week(o) {
  var style = o.style || STYLE; if (style === 'tiles') return tiles(o);
  var vals = []; o.days.forEach(function (d) { vals.push(d.min, d.max); });
  var H = 270, f = frame(o, vals, H, 24, 26), step = (f.W - f.L - 26) / o.days.length, x = function (i) { return f.L + 4 + step * (i + .5); };
  o.days.forEach(function (d, i) {
    if (d.date === o.selected) f.s.append(svg('rect', { x: x(i) - step / 2, y: 1, width: step, height: H - 2, rx: 7, 'class': 'wx-c-sel' }));
    f.s.append(svg('text', { x: x(i), y: H - 8, 'text-anchor': 'middle', 'class': 'wx-c-day' }, d.label));
    if (style === 'bars') f.s.append(svg('rect', { x: x(i) - 7, y: f.y(d.max), width: 14, height: Math.max(10, f.y(d.min) - f.y(d.max)), rx: 7, fill: f.fill, 'class': 'wx-c-edge' + (d.far ? ' far' : '') }));
  });
  if (style === 'line') ['max', 'min'].forEach(function (k) { f.s.append(svg('path', { d: o.days.map(function (d, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + f.y(d[k]).toFixed(1); }).join(''), 'class': k === 'max' ? 'wx-c-line' : 'wx-c-line low' })); o.days.forEach(function (d, i) { f.s.append(svg('circle', { cx: x(i), cy: f.y(d[k]), r: 6, fill: R.band(d[k]).color, 'class': 'wx-c-edge' + (d.far ? ' far' : '') })); }); });
  o.days.forEach(function (d, i) { f.s.append(svg('text', { x: x(i), y: f.y(d.max) - 9, 'text-anchor': 'middle', 'class': 'wx-c-num' }, deg(d.max)), svg('text', { x: x(i), y: Math.max(f.y(d.min), f.y(d.max) + 10) + 17, 'text-anchor': 'middle', 'class': 'wx-c-num' }, deg(d.min))); });
  o.days.forEach(function (d, i) { var hit = svg('rect', { x: x(i) - step / 2, y: 0, width: step, height: H, 'class': 'wx-c-hit', role: 'button', tabindex: '0', 'aria-pressed': String(d.date === o.selected), 'aria-label': say(d) }); hit.addEventListener('click', function () { o.onPick(d.date); }); hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.onPick(d.date); } }); f.s.append(hit); });
  return f.s;
}
function say(d) { return d.label + ' ' + R.band(d.max).name + ' 最低' + Math.round(d.min) + '度 最高' + Math.round(d.max) + '度 体への悪さ ' + R.LEVELS[d.level].name + (d.far ? ' まだ変わるかも' : ''); }
// ひと目の1週間：曜日・色の四角・昼の気温・短い言葉だけ
function tiles(o) {
  var row = el('div', 'wx-tiles');
  o.days.forEach(function (d) { var c = R.band(d.max), b = el('button', 'wx-tile' + (d.far ? ' far' : '') + (d.date === o.selected ? ' sel' : '')); b.type = 'button'; b.setAttribute('aria-pressed', String(d.date === o.selected)); b.setAttribute('aria-label', say(d)); b.append(el('span', '', d.week), paint(el('i'), c), el('b', '', deg(d.max)), el('span', '', c.short)); b.addEventListener('click', function () { o.onPick(d.date); }); row.append(b); });
  return row;
}
// hours=[{hr,t,f}] 気温は色の丸つきの線、体感は細い点線
function hourly(o) {
  var vals = []; o.hours.forEach(function (h) { vals.push(h.t); if (ok(h.f)) vals.push(h.f); });
  var H = 190, f = frame(o, vals, H, 12, 22), step = (f.W - f.L - 30) / 24, x = function (h) { return f.L + 4 + step * (h.hr + .5); };
  ['f', 't'].forEach(function (k) { f.s.append(svg('path', { d: o.hours.map(function (h, i) { return (i ? 'L' : 'M') + x(h).toFixed(1) + ' ' + f.y(ok(h[k]) ? h[k] : h.t).toFixed(1); }).join(''), 'class': k === 't' ? 'wx-c-line' : 'wx-c-line feel' })); });
  o.hours.forEach(function (h) { if (h.hr % 3 === 0 || o.hours.length < 6) f.s.append(svg('circle', { cx: x(h), cy: f.y(h.t), r: 5, fill: R.band(h.t).color, 'class': 'wx-c-edge' })); if (h.hr % 6 === 0) f.s.append(svg('text', { x: x(h), y: H - 6, 'text-anchor': 'middle', 'class': 'wx-c-day' }, h.hr + '時')); });
  var cursor = svg('line', { y1: 12, y2: H - 22, 'class': 'wx-c-cursor', visibility: 'hidden' }); f.s.append(cursor);
  o.hours.forEach(function (h) { var hit = svg('rect', { x: x(h) - step / 2, y: 0, width: step, height: H, 'class': 'wx-c-hit' }), read = function () { cursor.setAttribute('x1', x(h)); cursor.setAttribute('x2', x(h)); cursor.setAttribute('visibility', 'visible'); o.onRead(h); }; hit.addEventListener('pointerenter', read); hit.addEventListener('click', read); f.s.append(hit); });
  return f.s;
}
// 色の意味と体への理由。この1週間に出る色を先に、ほかの色はその下に
function legend(days) {
  var used = {}, box = el('details', 'wx-more wx-legend'); box.append(el('summary', '', '色の意味')); days.forEach(function (d) { R.BANDS.forEach(function (b, i) { var z = i + 1 < R.BANDS.length ? R.BANDS[i + 1].from : 99; if (d.max >= b.from && d.min < z) used[b.id] = 1; }); });
  [['この1週間に出る色', true], ['ほかの色', false]].forEach(function (g) { var ul = el('ul'); R.BANDS.forEach(function (b) { if (!!used[b.id] !== g[1]) return; var li = el('li'), t = el('div'); t.append(el('b', '', b.name + '（' + b.range + '）'), el('span', '', b.why)); li.append(paint(el('i'), b), t); ul.append(li); }); if (ul.children.length) box.append(el('h4', '', g[0]), ul); }); return box;
}
// o.days[日付]={min,max,far}。気温と色だけ
function calendar(o) {
  var box = el('div', 'wx-cal'), head = el('div', 'wx-cal-head'), y = Number(o.month.slice(0, 4)), m = Number(o.month.slice(5, 7));
  function other(n) { return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7); }
  function nav(text, label, to, on) { var b = el('button', '', text); b.type = 'button'; b.setAttribute('aria-label', label); b.disabled = !on; b.addEventListener('click', function () { o.onMonth(to); }); return b; }
  head.append(nav('‹', '前の月', other(-1), other(-1) >= o.first.slice(0, 7)), el('h3', '', y + '年' + m + '月'), nav('›', '次の月', other(1), other(1) <= o.last.slice(0, 7))); box.append(head);
  var grid = el('div', 'wx-cal-grid'); ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w) { grid.append(el('span', 'wx-cal-w', w)); });
  var start = new Date(Date.UTC(y, m - 1, 1)); start.setUTCDate(1 - start.getUTCDay());
  for (var i = 0; i < 42; i++) { var d = new Date(start.getTime() + i * 864e5), date = d.toISOString().slice(0, 10); if (i >= 28 && i % 7 === 0 && date.slice(0, 7) > o.month) break; grid.append(cell(d, date)); }
  function cell(d, date) {
    var x = o.days[date], c = x && R.band(x.max), b = paint(el(x ? 'button' : 'span', 'wx-cal-d' + (date.slice(0, 7) !== o.month ? ' out' : '') + (date === o.today ? ' today' : '') + (date === o.selected ? ' sel' : '') + (x ? '' : ' none') + (x && x.far ? ' far' : '')), c);
    b.append(el('span', 'n', String(d.getUTCDate()))); if (!x) return b;
    b.type = 'button'; b.append(el('b', '', deg(x.max)), el('span', '', deg(x.min))); b.setAttribute('aria-label', d.getUTCDate() + '日 ' + c.name + ' 昼' + Math.round(x.max) + '度 朝' + Math.round(x.min) + '度'); b.setAttribute('aria-pressed', String(date === o.selected)); b.addEventListener('click', function () { o.onPick(date); }); return b;
  }
  box.append(grid); return box;
}
root.HibikiWeatherView = { STYLE: STYLE, el: el, dots: dots, paint: paint, week: week, hourly: hourly, legend: legend, calendar: calendar };
})(window);
