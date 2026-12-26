// 天気の見せ方（weather.js が使う）：1週間の気温の図・時間ごとの線・カレンダー・色の説明
// 色は気温の7色だけ（outdoor.js の BANDS）。体への負担は ● と言葉で出す
(function (root) {
'use strict';
var R = root.HibikiOutdoor;
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function svg(tag, attrs, text) { var n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); if (text !== undefined) n.textContent = text; return n; }
function dots(level) { var d = el('span', 'wx-dots'); d.setAttribute('aria-hidden', 'true'); for (var i = 0; i < 5; i++) d.append(el('i', i <= level ? 'on' : '')); return d; }
function paint(node, b) { if (b) { node.classList.add('wx-paint'); node.style.setProperty('--b', b.color); node.style.setProperty('--bi', b.ink); } return node; }
function deg(v) { return Math.round(v) + '°'; }
// 縦＝気温の線1本。点の色は気温の色、数字は点の上。目もりは0℃の線だけ
// points=[{x: 0〜1, t, num: 数字を出すか, dot: 点を出すか}]
function curve(label, H, points) {
  var W = 340, v = points.map(function (p) { return p.t; }), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), room = Math.max(0, 8 - (hi - lo)) / 2; lo -= room; hi += room;
  var y = function (t) { return 30 + (hi - t) / (hi - lo) * (H - 70); }, x = function (p) { return p.x * W; }, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': label }); s.classList.add('wx-chart');
  if (lo < 0 && hi > 0) s.append(svg('line', { x1: 0, x2: W - 26, y1: y(0), y2: y(0), 'class': 'wx-c-zero' }), svg('text', { x: W, y: y(0) + 4, 'text-anchor': 'end', 'class': 'wx-c-day' }, '0℃'));
  s.append(svg('path', { d: points.map(function (p, i) { return (i ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(p.t).toFixed(1); }).join(''), 'class': 'wx-c-line' }));
  points.forEach(function (p) { if (p.dot) s.append(svg('circle', { cx: x(p), cy: y(p.t), r: 7, fill: R.band(p.t).color, 'class': 'wx-c-dot' })); if (p.num) s.append(svg('text', { x: x(p), y: y(p.t) - 14, 'text-anchor': 'middle', 'class': 'wx-c-num' }, deg(p.t))); });
  return s;
}
// 1週間の昼の気温。days=[{date,week,label,min,max,level,far}]
function week(o) {
  var H = 170, n = o.days.length, at = function (i) { return (i + .5) / n * .94; }, s = curve(o.label, H, o.days.map(function (d, i) { return { x: at(i), t: d.max, num: true, dot: true }; }));
  o.days.forEach(function (d, i) {
    var on = d.date === o.selected, hit = svg('rect', { x: (at(i) - .47 / n) * 340, y: 0, width: 320 / n, height: H, rx: 10, 'class': 'wx-c-hit' + (on ? ' sel' : ''), role: 'button', tabindex: '0', 'aria-pressed': String(on), 'aria-label': say(d) });
    s.append(svg('text', { x: at(i) * 340, y: H - 8, 'text-anchor': 'middle', 'class': 'wx-c-day' + (d.week === '今日' ? ' today' : '') }, d.week)); hit.addEventListener('click', function () { o.onPick(d.date); }); hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.onPick(d.date); } }); s.append(hit);
  });
  return s;
}
function say(d) { return d.label + ' ' + R.band(d.max).name + ' 昼' + Math.round(d.max) + '度 朝' + Math.round(d.min) + '度' + (d.past ? ' 観測した値' : ' 体への負担 ' + R.LEVELS[d.level].name + (d.far ? ' 先の予報' : '')); }
// ひと目の1週間：曜日・色の四角（中に昼の気温）・短い言葉だけ
function tiles(o) {
  var row = el('div', 'wx-tiles');
  o.days.forEach(function (d) { var c = R.band(d.max), b = el('button', 'wx-tile' + (d.week === '今日' ? ' today' : '') + (d.date === o.selected ? ' sel' : '')); b.type = 'button'; b.setAttribute('aria-pressed', String(d.date === o.selected)); b.setAttribute('aria-label', say(d)); b.append(el('span', '', d.week), paint(el('b', '', deg(d.max)), c), el('span', '', c.short === '心地よい' ? '心地\u200bよい' : c.short)); b.addEventListener('click', function () { o.onPick(d.date); }); row.append(b); });
  return row;
}
// 1日の時間ごとの気温。hours=[{hr,t,f}]。数字は、いちばん高い所と低い所だけ
function hourly(o) {
  var H = 150, at = function (h) { return .03 + (h.hr + .5) / 24 * .9; }, v = o.hours.map(function (h) { return h.t; }), top = v.indexOf(Math.max.apply(null, v)), low = v.indexOf(Math.min.apply(null, v)), s = curve(o.label, H, o.hours.map(function (h, i) { var on = i === top || i === low; return { x: at(h), t: h.t, num: on, dot: on }; })), cursor = svg('line', { y1: 16, y2: H - 24, 'class': 'wx-c-cursor', visibility: 'hidden' }); s.append(cursor);
  o.hours.forEach(function (h) { if (h.hr % 6 === 0) s.append(svg('text', { x: Math.max(14, at(h) * 340), y: H - 6, 'text-anchor': 'middle', 'class': 'wx-c-day' }, h.hr + '時')); var hit = svg('rect', { x: at(h) * 340 - 6.7, y: 0, width: 13.4, height: H, 'class': 'wx-c-hit' }), read = function () { cursor.setAttribute('x1', at(h) * 340); cursor.setAttribute('x2', at(h) * 340); cursor.setAttribute('visibility', 'visible'); o.onRead(h); }; hit.addEventListener('pointerenter', read); hit.addEventListener('click', read); s.append(hit); });
  return s;
}
// 色の意味と体への理由。この1週間に出る色を先に、ほかの色はその下に
function legend(days) {
  var used = {}, box = el('details', 'wx-more wx-legend'); box.append(el('summary', '', '色の意味')); days.forEach(function (d) { R.BANDS.forEach(function (b, i) { var z = i + 1 < R.BANDS.length ? R.BANDS[i + 1].from : 99; if (d.max >= b.from && d.min < z) used[b.id] = 1; }); });
  [['この1週間に出る色', true], ['ほかの色', false]].forEach(function (g) { var ul = el('ul'); R.BANDS.forEach(function (b) { if (!!used[b.id] !== g[1]) return; var li = el('li'), t = el('div'); t.append(el('b', '', b.name + '（' + b.range + '）'), el('span', '', b.why)); li.append(paint(el('i'), b), t); ul.append(li); }); if (ul.children.length) box.append(el('h4', '', g[0]), ul); }); return box;
}
// o.days[日付]={min,max}。気温と色だけ
function calendar(o) {
  var box = el('div', 'wx-cal'), head = el('div', 'wx-cal-head'), y = Number(o.month.slice(0, 4)), m = Number(o.month.slice(5, 7));
  function other(n) { return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7); }
  function nav(text, label, to, on) { var b = el('button', '', text); b.type = 'button'; b.setAttribute('aria-label', label); b.disabled = !on; b.addEventListener('click', function () { o.onMonth(to); }); return b; }
  head.append(nav('‹', '前の月', other(-1), other(-1) >= o.first.slice(0, 7)), el('h3', '', y + '年' + m + '月'), nav('›', '次の月', other(1), other(1) <= o.last.slice(0, 7))); box.append(head);
  var grid = el('div', 'wx-cal-grid'); ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w) { grid.append(el('span', 'wx-cal-w', w)); });
  var start = new Date(Date.UTC(y, m - 1, 1)); start.setUTCDate(1 - start.getUTCDay());
  for (var i = 0; i < 42; i++) { var d = new Date(start.getTime() + i * 864e5), date = d.toISOString().slice(0, 10); if (i >= 28 && i % 7 === 0 && date.slice(0, 7) > o.month) break; grid.append(cell(d, date)); }
  function cell(d, date) {
    var x = o.days[date], c = x && R.band(x.max), b = paint(el(x ? 'button' : 'span', 'wx-cal-d' + (date.slice(0, 7) !== o.month ? ' out' : '') + (date === o.today ? ' today' : '') + (date === o.selected ? ' sel' : '') + (x ? '' : ' none')), c);
    b.append(el('span', 'n', String(d.getUTCDate()))); if (!x) return b;
    b.type = 'button'; b.append(el('b', '', deg(x.max)), el('span', '', deg(x.min))); b.setAttribute('aria-label', d.getUTCDate() + '日 ' + c.name + ' 昼' + Math.round(x.max) + '度 朝' + Math.round(x.min) + '度'); b.setAttribute('aria-pressed', String(date === o.selected)); b.addEventListener('click', function () { o.onPick(date); }); return b;
  }
  box.append(grid); return box;
}
// 背景：いまの天気（晴れ・くもり・雨・雪）と夜。色はごくうすく、雨と雪だけ小さく動く（動きを減らす設定の人には止める。weather.css）
function sky(n) {
  var c = n.weather_code, hm = n.time.slice(11, 16), night = hm < (n.rise || '06:30') || hm >= (n.set || '18:30'), kind = (c >= 71 && c <= 77) || c === 85 || c === 86 || c === 66 ? 'snow' : c >= 51 || n.precipitation > 0 ? 'rain' : c >= 3 ? 'cloud' : 'clear', box = document.querySelector('.wx-sky'), key = 'wx-sky ' + kind + (night ? ' night' : '');
  if (!box) { box = el('div'); box.setAttribute('aria-hidden', 'true'); document.body.prepend(box); } else if (box.className === key) return;
  box.className = key; box.replaceChildren(); var count = kind === 'snow' || kind === 'rain' ? 14 : night && kind === 'clear' ? 10 : 0;
  for (var i = 0; i < count; i++) { var p = el('i'); p.style.cssText = 'left:' + (i * 37 + 6) % 100 + '%;top:' + (i * 23 + 4) % 34 + '%;animation-delay:-' + (i * 1.7 % 9).toFixed(1) + 's'; box.append(p); }
}
root.HibikiWeatherView = { sky: sky, el: el, dots: dots, paint: paint, week: week, tiles: tiles, hourly: hourly, legend: legend, calendar: calendar };
})(window);
