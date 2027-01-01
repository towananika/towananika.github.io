// 天気の見せ方（weather.js が使う）：1週間の気温の図・時間ごとの線・カレンダー・色の説明
// 色は気温の7色だけ（outdoor.js の BANDS）。体への負担は言葉で出す
(function (root) {
'use strict';
var R = root.HibikiOutdoor;
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function svg(tag, attrs, text) { var n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); if (text !== undefined) n.textContent = text; return n; }
// 見た目は3つから選べる（2026-12-27 本人「いろんなデザを選択できるようにしても良いかもね」）：mount＝山と空、pale＝うすい空、block＝色の面。色の順番と意味はどれも同じ
var LOOKS = [{ id: 'mount', name: '山と空' }, { id: 'pale', name: 'うすい空' }, { id: 'block', name: '色の面' }], look = '';
// 暗い地（mount と、暗い画面の設定）で見分けられるように、明るくした同じ7色
// 色覚の違う人にも隣どうしが分かれるように選んだ（2026-12-27、赤と緑の見分けにくい型の計算で確かめた）
var ONDARK = { b1: '#c4b5ff', b2: '#2f8bf0', b3: '#b5e9fb', b4: '#7fcf86', b5: '#ffae42', b6: '#f5603c', b7: '#ff8fd6' };
function setLook(id) { look = LOOKS.some(function (x) { return x.id === id; }) ? id : 'mount'; document.body.dataset.look = look; return look; }
function onDark() { return look === 'mount' || (look && window.matchMedia('(prefers-color-scheme: dark)').matches); }
function tone(b) { return onDark() ? ONDARK[b.id] : b.color; }
function paint(node, b) { if (b) { node.classList.add('wx-paint'); node.style.setProperty('--b', tone(b)); node.style.setProperty('--bi', onDark() ? '#1b1412' : b.ink); } return node; }
// 土曜は青、日曜は赤。曜日と日付の文字だけに使う（気温の色と混ぜない）
function dow(date) { var k = new Date(date + 'T00:00Z').getUTCDay(); return k === 0 ? ' sun' : k === 6 ? ' sat' : ''; }
function deg(v) { return String(Math.round(v)).replace('-', '−') + '°'; }
// 縦＝気温の線1本（時間ごとの気温）。点の色は気温の色、数字は点の上。目もりは0℃の線だけ
// points=[{x: 0〜1, t, num: 数字を出すか, dot: 点を出すか}]
function wide() { return window.innerWidth >= 800; }
var lines = 0;
function curve(label, H, points, foot, W) {
  var v = points.map(function (p) { return p.t; }), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), room = Math.max(0, 8 - (hi - lo)) / 2; lo -= room; hi += room;
  var y = function (t) { return 30 + (hi - t) / (hi - lo) * (H - 30 - foot); }, x = function (p) { return p.x * W; }, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': label }); s.classList.add('wx-chart');
  if (lo < 0 && hi > 0) s.append(svg('line', { x1: 0, x2: W, y1: y(0), y2: y(0), 'class': 'wx-c-zero' }), svg('text', Math.abs(v[0]) > Math.abs(v[v.length - 1]) ? { x: 0, y: y(0) - 4, 'class': 'wx-c-day' } : { x: W, y: y(0) - 4, 'text-anchor': 'end', 'class': 'wx-c-day' }, '0℃'));
  // 線とその下は、気温の色。1時間ごとに小さい点
  var line = points.map(function (p, i) { return (i ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(p.t).toFixed(1); }).join(''), id = 'wx-line-' + (++lines), tint = svg('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: 0, x2: 0, y1: 0, y2: H });
  R.BANDS.slice().reverse().forEach(function (b, k, all) { var top = k ? y(all[k - 1].from) : -9999, low = k + 1 < all.length ? y(b.from) : 9999; [top + 3, low - 3].forEach(function (q) { tint.append(svg('stop', { offset: Math.max(0, Math.min(1, q / H)), 'stop-color': tone(b) })); }); });
  s.append(tint, svg('path', { d: line + 'L' + x(points[points.length - 1]).toFixed(1) + ' ' + (H - 22) + 'L' + x(points[0]).toFixed(1) + ' ' + (H - 22) + 'Z', fill: 'url(#' + id + ')', opacity: .2 }), svg('path', { d: line, 'class': 'wx-c-line', style: 'stroke:url(#' + id + ')' }));
  points.forEach(function (p) { if (!p.dot) s.append(svg('circle', { cx: x(p), cy: y(p.t), r: 2.2, 'class': 'wx-c-hour' })); });
  points.forEach(function (p) { if (p.dot) s.append(svg('circle', { cx: x(p), cy: y(p.t), r: 7, fill: tone(R.band(p.t)), 'class': 'wx-c-dot' })); if (p.num) s.append(svg('text', { x: p.x < .1 ? x(p) - 8 : p.x > .9 ? x(p) + 8 : x(p), y: y(p.t) - 14, 'text-anchor': p.x < .1 ? 'start' : p.x > .9 ? 'end' : 'middle', 'class': 'wx-c-num' }, deg(p.t))); });
  return s;
}
// 雨・雪の印（しずくと結晶。形で見分ける）
function rainIcon(kind) {
  // 雨か雪：しずくと結晶を半分の大きさで並べる
  if (kind.indexOf('mix') === 0) { var two = svg('svg', { viewBox: '0 0 24 24', 'class': 'wx-ico ' + kind, 'aria-hidden': 'true' }); [['rain', 'translate(-1.500 0) scale(.56)'], ['snow', 'translate(11 10.500) scale(.54)']].forEach(function (p) { var g = svg('g', { transform: p[1], 'class': p[0] }); g.append(rainIcon(p[0]).firstChild); two.append(g); }); return two; }
  var s = svg('svg', { viewBox: '0 0 24 24', 'class': 'wx-ico ' + kind, 'aria-hidden': 'true' });
  s.append(svg('path', { d: kind.indexOf('snow') === 0 ? 'M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500M3.500 10.500L7 9.500 6.200 6M20.500 10.500L17 9.500l.8-3.500M3.500 13.500L7 14.500 6.200 18M20.500 13.500L17 14.500l.8 3.500' : 'M12 2.500C9 7 5.500 11 5.500 15a6.500 6.500 0 0 0 13 0C18.500 11 15 7 12 2.500Z' })); return s;
}
// 1週間の気温（2026-12-26 本人が案A＝縦の棒を選び、「シンプルさをなくすのでは」で減らした）：棒の上の端＝昼（最高、数字）、下の端＝朝（最低、数字は押した先）、色＝感じ方
// 棒の下は曜日と、降る日だけ印1つ。ほかの物は足さず、押した先（weather.js の dayInfo）へ。days=[{date,week,label,min,max,level,far,past,wet,main}]
// main＝太くする1本（18時からは明日。2026-12-27）。その1本だけ、朝の気温も出す
function week(o) {
  var W = wide() ? 648 : 340, H = 200, n = o.days.length, box = el('div', 'wx-week'), row = el('div', 'wx-tiles'), s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': o.label }), defs = svg('defs'); s.classList.add('wx-chart'); s.append(defs);
  var lo = Math.min.apply(null, o.days.map(function (d) { return d.min; })), hi = Math.max.apply(null, o.days.map(function (d) { return d.max; })), room = Math.max(0, 8 - (hi - lo)) / 2; lo -= room; hi += room;
  var y = function (t) { return 28 + (hi - t) / (hi - lo) * (H - 54); }, thick = { mount: [12, 22], pale: [8, 14], block: [W / n - (wide() ? 6 : 3), W / n - (wide() ? 6 : 3)] }[look];
  o.days.forEach(function (d, i) {
    var on = d.date === o.selected, pick = function () { o.onPick(d.date); }, x = (i + .5) * W / n, w = thick[d.main ? 1 : 0], y1 = y(d.max), h = Math.max(look === 'block' ? 4 : w, y(d.min) - y1), clip = svg('clipPath', { id: 'wx-bar-' + i }), g = svg('g', { 'clip-path': 'url(#wx-bar-' + i + ')' });
    clip.append(svg('rect', { x: x - w / 2, y: y1, width: w, height: h, rx: look === 'block' ? 0 : w / 2 })); defs.append(clip);
    R.BANDS.forEach(function (c, k) { var top = k + 1 < R.BANDS.length ? y(R.BANDS[k + 1].from) : -999, low = k ? y(c.from) : 999; if (low > y1 && top < y1 + h) g.append(svg('rect', { x: x - w / 2, y: top, width: w, height: low - top, fill: tone(c) })); });
    s.append(g, svg('text', { x: x, y: y1 - 8, 'text-anchor': 'middle', 'class': 'wx-c-num' + (d.main ? ' main' : '') }, deg(d.max))); if (d.past) g.setAttribute('opacity', '.45');
    if (d.main) s.append(svg('text', { x: x, y: y1 + h + 21, 'text-anchor': 'middle', 'class': 'wx-c-num low' }, deg(d.min)));
    var hit = svg('rect', { x: i / n * W, y: 0, width: W / n, height: H, 'class': 'wx-c-hit' + (on ? ' sel' : '') }), b = el('button', 'wx-tile' + (d.main ? ' main' : '') + (on ? ' sel' : ''));
    hit.addEventListener('click', pick); s.append(hit); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', say(d)); b.append(el('span', 'wx-dow' + dow(d.date) + (d.past ? ' ago' : ''), d.week)); if (d.wet) { var m = el('span', 'wx-marks'); for (var q = 0; q < Math.max(1, d.wet.level); q++) m.append(rainIcon(d.wet.kind === 'mix' && d.wet.level > 1 ? ['rain', 'snow'][q % 2] : d.wet.kind + (d.wet.level ? '' : ' maybe'))); b.append(m); } b.addEventListener('click', pick); row.append(b);
  });
  // 主役の日の地だけ、うすく。日の間の線は置かない（2026-12-27 本人）
  var ground = svg('g', { 'class': 'wx-cols' }); o.days.forEach(function (d, i) { if (d.main && look !== 'block') ground.append(svg('rect', { x: i * W / n, y: 0, width: W / n, height: H + 12, rx: 12 })); }); s.insertBefore(ground, s.children[1]);
  box.append(s, row); return box;
}
var KIND = { clear: '快晴', fair: '晴れ', cloud: 'くもり', rain: '雨', snow: '雪', mix: '雨か雪' };
function say(d) { return d.label + ' ' + R.band(d.max).name + ' 昼' + Math.round(d.max) + '度 朝' + Math.round(d.min) + '度' + (d.wet ? ' ' + KIND[d.wet.kind] + (d.wet.level ? '（' + R.DAYWET[d.wet.level] + '）' : '') : '') + (d.past ? ' 観測した値' : ' 体への負担 ' + R.LEVELS[d.level].name + (d.far ? ' 先の予報' : '')); }
// 空の印：太陽・月・雲・雨・雪を形で見分ける（空の帯の上に置くので、色はどの見た目でも同じ）
var CLOUD = 'M-6.500 7a4.500 4.500 0 0 1-.6-9 6.500 6.500 0 0 1 12.400-1.600A5.300 5.300 0 0 1 5.500 7Z';
function skyMark(h, x, y) {
  var g = svg('g', { transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(1.500)' }), k = h.wet || h.sky, full = k === 'clear';
  if (full || k === 'fair') g.append(h.night ? svg('path', { d: 'M3.500-8.500A9 9 0 1 0 8.500 4 7.500 7.500 0 0 1 3.500-8.500Z', fill: '#ffe9a8', transform: full ? '' : 'translate(4 -4) scale(.8)' }) : svg('circle', { r: full ? 8.5 : 7, cx: full ? 0 : 4, cy: full ? 0 : -4, fill: '#ffd34d' }));
  if (!full) g.append(svg('path', { d: CLOUD, fill: '#eef3f8', transform: k === 'fair' ? 'translate(-2 4) scale(.8)' : h.wet ? 'scale(.85)' : '' }));
  if (h.wet) [-5, 0, 5].forEach(function (a) { g.append(k === 'snow' || k === 'mix' && !a ? svg('circle', { cx: a, cy: 10, r: 1.7, fill: '#fff' }) : svg('path', { d: 'M' + (a + .8) + ' 7.800l-1.600 4', stroke: '#fff', 'stroke-width': 1.8, 'stroke-linecap': 'round' })); });
  return g;
}
// 1時間ごと：横に動かして見る。一度に6〜8時間、時刻は実際の時刻。上＝空の帯（昼の青・夕焼け・夜の紺、雲が多いほど灰色）、下＝気温の線
// 気温は下がり方が見える線、雨と雪は量の棒（2026-12-28 本人「気温下がりなどは下がるグラフなどが見やすく、雨雪なら、棒がいいかも」）。棒は空の帯の中なので、降らない日も場所が空かない
// hours=[{hr,t,sky,high: 太陽の高さ0〜1,wet,amount,much: 量(cm・mm),wind: m/s,night,now,past,next}]。日の出・日の入りは {edge:'up'か'down', at:'17:20', t} を間に入れる
function strip(o) {
  var room = Math.min(document.documentElement.clientWidth, 680), col = Math.max(40, Math.round(wide() ? room / 8.5 : room / 6.4)), n = o.hours.length, W = col * n, SKY = 104, FOOT = 214, H = 248, v = o.hours.map(function (h) { return h.t; }), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), gap = Math.max(0, 6 - (hi - lo)) / 2; lo -= gap; hi += gap;
  var y = function (t) { return 141 + (hi - t) / (hi - lo) * 64; }, x = function (i) { return (i + .5) * col; }, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, 'aria-hidden': 'true' }), box = el('div', 'wx-strip'), defs = svg('defs'); s.classList.add('wx-chart'); s.append(defs);
  function across(id, color) { var g = svg('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: x(0), x2: x(n - 1), y1: 0, y2: 0 }); o.hours.forEach(function (h, i) { g.append(svg('stop', { offset: i / (n - 1), 'stop-color': color(h, i) })); }); defs.append(g); return 'url(#' + id + ')'; }
  function text(i, at, cls, word) { s.append(svg('text', { x: x(i), y: at, 'text-anchor': 'middle', 'class': cls }, word)); }
  // 過ぎた時間は空の観測がないので、いちばん近い予報の空の色だけを使い、印は置かない
  var first = (o.hours.filter(function (h) { return h.sky; })[0] || {}).sky, kind = function (h) { return h.wet || h.sky || first; };
  s.append(svg('rect', { x: 0, y: 0, width: W, height: SKY, fill: across('wx-strip-sky', function (h, i) {
    var k = kind(h); if (h.edge) { k = i ? kind(o.hours[i - 1]) : k; return k === 'clear' || k === 'fair' ? '#ee9560' : '#b98a86'; }
    return h.night ? (h.wet ? '#33435c' : k === 'cloud' ? '#28344f' : '#152353') : h.wet ? '#4a5d73' : k === 'cloud' ? '#8aa0b5' : k === 'fair' ? '#5fa3dc' : '#3d92e0';
  }) }));
  var line = o.hours.map(function (h, i) { return (i ? 'L' : 'M') + x(i) + ' ' + y(h.t).toFixed(1); }).join(''), warm = across('wx-strip-line', function (h) { return tone(R.band(h.t)); });
  s.append(svg('path', { d: line + 'V' + FOOT + 'H' + x(0) + 'Z', fill: warm, opacity: .24 }), svg('path', { d: line, 'class': 'wx-s-line', stroke: warm }));
  // 風：5・7・9m/s で線が1・2・3本（2027-01-01 本人が「空に風の線」を選んだ）。つづく時間は線もつなぎ、印のうしろに置く。日の出・日の入りの列は前の時間と同じ
  var blow = o.hours.map(function (h, i) { var q = h.edge && i ? o.hours[i - 1] : h; return q.wind >= 9 ? 3 : q.wind >= 7 ? 2 : q.wind >= 5 ? 1 : 0; });
  [40, 54, 26].forEach(function (at, k) { for (var a = 0; a < n; a++) if (blow[a] > k) { var z = a; while (z + 1 < n && blow[z + 1] > k && z - a < 2) z++; s.append(svg('path', { d: 'M' + ((a + .1 + k * .12) * col).toFixed(1) + ' ' + at + 'H' + ((z + .78 + k * .06) * col).toFixed(1) + 'a5.500 5.500 0 1 0-5.500-5.500', 'class': 'wx-s-wind' })); a = z; } });
  o.hours.forEach(function (h, i) {
    text(i, 236, 'wx-s-hr' + (h.now || h.next ? ' now' : h.past ? ' past' : ''), h.edge ? h.at : h.next || h.hr + '時');
    if (h.edge) { s.append(svg('path', { d: 'M' + (x(i) - 17) + ' ' + SKY + 'a17 17 0 0 1 34 0Z', fill: '#ffe08a' })); return; }
    if (h.wet) {
      s.append(skyMark(h, x(i), 18)); if (h.much) { var tall = Math.max(4, 40 * Math.sqrt(Math.min(1, h.much / (h.bar === 'snow' ? 5 : 20)))); s.append(svg('rect', { x: x(i) - col * .3, y: SKY - tall, width: col * .6, height: tall, 'class': 'wx-s-fall ' + h.bar })); text(i, SKY - tall - 6, 'wx-s-amount', h.amount); }
    } else if (h.sky) s.append(skyMark(h, x(i), h.night || h.sky === 'cloud' ? 48 : 68 - 34 * (h.high || 0)));
    text(i, y(h.t) - (h.now ? 15 : 12), 'wx-s-num' + (h.now ? ' now' : ''), deg(h.t)); if (h.now) s.append(svg('circle', { cx: x(i), cy: y(h.t), r: 8, fill: tone(R.band(h.t)), 'class': 'wx-s-here' }));
  });
  box.tabIndex = 0; box.setAttribute('role', 'group'); box.setAttribute('aria-label', o.label); box.append(s, el('span', 'wx-hide', o.hours.map(function (h) { return h.edge ? (h.edge === 'up' ? '日の出 ' : '日の入り ') + h.at : (h.next ? h.next + ' ' : '') + h.hr + '時 ' + Math.round(h.t) + '度' + (h.wet || h.sky ? ' ' + KIND[h.wet || h.sky] + (h.amount || '') : '') + (h.wind >= 5 ? ' 風' + Math.round(h.wind) + 'メートル' : ''); }).join('、'))); box.col = col; return box;
}
// 時間ごとの気温。hours=[{hr,t,f}] を左から順に。数字は、いちばん高い所と低い所だけ（o.now なら、いまの点にも）
function hourly(o) {
  var W = wide() ? 616 : 310, H = 132, n = o.hours.length, at = function (i) { return .06 + i / Math.max(1, n - 1) * .88; }, v = o.hours.map(function (h) { return h.t; }), top = v.indexOf(Math.max.apply(null, v)), low = v.indexOf(Math.min.apply(null, v)), s = curve(o.label, H, o.hours.map(function (h, i) { var on = i === top || i === low; return { x: at(i), t: h.t, num: on, dot: on || (o.now && !i) }; }), 34, W), cursor = svg('line', { y1: 16, y2: H - 22, 'class': 'wx-c-cursor', visibility: 'hidden' }), step = W * .88 / Math.max(1, n - 1); s.append(cursor);
  o.hours.forEach(function (h, i) { if (o.now && !i ? true : h.hr % 6 === 0 && !(o.now && i < 3)) s.append(svg('text', { x: at(i) * W, y: H - 4, 'text-anchor': 'middle', 'class': 'wx-c-day' }, o.now && !i ? 'いま' : h.hr + '時')); var hit = svg('rect', { x: at(i) * W - step / 2, y: 0, width: step, height: H, 'class': 'wx-c-hit' }), read = function () { cursor.setAttribute('x1', at(i) * W); cursor.setAttribute('x2', at(i) * W); cursor.setAttribute('visibility', 'visible'); o.onRead(h); }; hit.addEventListener('pointerenter', read); hit.addEventListener('click', read); s.append(hit); });
  return s;
}
// 色の意味と体への理由。この1週間に出る色を先に、ほかの色はその下に
function legend(days) {
  var used = {}, box = el('details', 'wx-more wx-legend'); box.append(el('summary', '', '色の意味')); days.forEach(function (d) { R.BANDS.forEach(function (b, i) { var z = i + 1 < R.BANDS.length ? R.BANDS[i + 1].from : 99; if (d.max >= b.from && d.min < z) used[b.id] = 1; }); });
  [['この1週間に出る色', true], ['ほかの色', false]].forEach(function (g) { var ul = el('ul'); R.BANDS.forEach(function (b) { if (!!used[b.id] !== g[1]) return; var li = el('li'), t = el('div'); t.append(el('b', '', b.name + '（' + b.range + '）'), el('span', '', b.why)); li.append(paint(el('i'), b), t); ul.append(li); }); if (ul.children.length) box.append(el('h4', '', g[0]), ul); }); return box;
}
// o.days[日付]={min,max}。気温と色だけ。今週の日曜から4週、予報がその先まであればそこまで（過ぎた週は出さない。2026-12-27 本人。「いつも４周以上はみれるように」2026-12-28 本人）。予報のない日は日付だけ
function calendar(o) {
  var box = el('div', 'wx-cal'), grid = el('div', 'wx-cal-grid'), start = new Date(o.today), end = new Date(o.last), y = start.getUTCFullYear(), m = start.getUTCMonth() + 1, m2;
  start.setUTCDate(start.getUTCDate() - start.getUTCDay()); end.setUTCDate(end.getUTCDate() + 6 - end.getUTCDay());
  end = new Date(Math.max(end, start.getTime() + 27 * 864e5)); m2 = end.getUTCMonth() + 1;
  box.append(el('h3', '', y + '年' + m + '月' + (m2 !== m ? '〜' + m2 + '月' : '')));
  ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w, i) { grid.append(el('span', 'wx-cal-w' + (i ? i === 6 ? ' sat' : '' : ' sun'), w)); });
  for (var d = start; d <= end; d = new Date(d.getTime() + 864e5)) grid.append(cell(d, d.toISOString().slice(0, 10)));
  function cell(d, date) {
    var x = o.days[date], c = x && R.band(x.max), b = paint(el(x ? 'button' : 'span', 'wx-cal-d' + (date === o.today ? ' today' : '') + (date === o.selected ? ' sel' : '') + (x ? '' : ' none')), c);
    b.append(el('span', 'n' + dow(date), (d.getUTCDate() === 1 ? d.getUTCMonth() + 1 + '/' : '') + d.getUTCDate())); if (!x) return b;
    b.type = 'button'; b.append(el('b', '', deg(x.max)), el('span', '', deg(x.min))); b.setAttribute('aria-label', d.getUTCMonth() + 1 + '月' + d.getUTCDate() + '日 ' + c.name + ' 昼' + Math.round(x.max) + '度 朝' + Math.round(x.min) + '度'); b.setAttribute('aria-pressed', String(date === o.selected)); b.addEventListener('click', function () { o.onPick(date); }); return b;
  }
  box.append(grid); return box;
}
// ---- 背景：色＝いまの気温（BANDS と同じ色）、形と動き＝天気、明るさ＝時間（その場所の日の出・日の入り）----
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
function mix(a, b, k) { return a.map(function (v, i) { return v + (b[i] - v) * k; }); }
function css(c) { return 'rgb(' + c.map(Math.round).join(',') + ')'; }
function light(c) { var l = c.map(function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; }
function contrast(a, b) { var x = light(a), y = light(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function minutes(hm) { return Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3, 5)); }
function kindOf(c) { return (c >= 71 && c <= 77) || c === 85 || c === 86 || c === 66 ? 'snow' : c >= 51 ? 'rain' : c >= 3 ? 'cloud' : c >= 1 ? 'fair' : 'clear'; }
function sceneOf(n) {
  var c = n.weather_code, m = minutes(n.time.slice(11, 16)), rise = minutes(n.rise || '06:30'), set = minutes(n.set || '18:30'), wet = n.precipitation > 0;
  var kind = kindOf(c); if (wet && kind !== 'snow') kind = n.temperature_2m < 1 ? 'snow' : 'rain';
  var time = m < rise - 40 || m >= set + 35 ? 'night' : m < rise + 50 ? 'dawn' : m >= set - 60 ? 'dusk' : 'day', base = rgb(R.band(n.temperature_2m).color), white = [255, 255, 255], top, low;
  if (time === 'night') { top = mix(base, [8, 10, 34], .72); low = mix(base, [14, 16, 48], .42); }
  else if (time === 'dawn') { top = mix(base, [60, 60, 120], .25); low = mix(base, [255, 190, 150], .6); }
  else if (time === 'dusk') { top = mix(base, [70, 40, 110], .4); low = mix(base, [255, 130, 80], .55); }
  else { top = base; low = mix(base, white, light(base) > .3 ? .35 : .12); }
  if (kind === 'cloud' || kind === 'rain' || kind === 'snow') { var gray = kind === 'snow' ? [190, 205, 220] : [120, 130, 142], k = kind === 'rain' ? .34 : .26; if (time === 'night') gray = mix(gray, [10, 12, 30], .6); top = mix(top, gray, k); low = mix(low, gray, k); }
  // 文字は白か黒の読みやすいほう。比が7に届くまで（屋外でも読めるように）、地の色を少しずつ寄せる
  var dark = [27, 20, 18], ink = light(top) + light(low) > .62 ? dark : white, away = ink === white ? [0, 0, 0] : white;
  for (var i = 0; i < 40 && Math.min(contrast(ink, top), contrast(ink, low)) < 7; i++) { if (contrast(ink, top) < 7) top = mix(top, away, .05); if (contrast(ink, low) < 7) low = mix(low, away, .05); }
  return { kind: kind, time: time, word: c >= 45 && c <= 48 ? '霧' : KIND[kind], top: top, low: low, ink: ink, day: Math.min(1, Math.max(0, (m - rise) / (set - rise))), contrast: Math.min(contrast(ink, top), contrast(ink, low)) };
}
// 背景の絵は1枚の SVG。数字と文字のうしろには何も置かない
function toward(c, to, back, need) { for (var i = 0; i < 40 && contrast(c, back) < need; i++) c = mix(c, to, .08); return c; }
function sky(n, until) {
  var s = sceneOf(n), box = document.querySelector('.wx-sky'), W = document.documentElement.clientWidth, night = s.time === 'night', base = rgb(R.band(n.temperature_2m).color), white = [255, 255, 255], black = [0, 0, 0], page = document.body.style, windy = ok(n.wind_speed_10m) ? n.wind_speed_10m : 0, gx = Math.min(W - 92, W / 2 + (W >= 800 ? 190 : 108)), seed = 7, g, H;
  if (!box) { box = el('div', 'wx-sky'); box.setAttribute('aria-hidden', 'true'); document.body.prepend(box); }
  until = Math.max(200, until); H = Math.round(until + { mount: 84, pale: 60, block: 16 }[look]);
  var wet = s.kind === 'rain' || s.kind === 'snow', sunny = s.kind === 'clear' || s.kind === 'fair', left = W / 2 - Math.min(W, 680) / 2, sunX = W / 2 + (W >= 800 ? 290 : 128), full = H + 1000, out = svg('svg', { viewBox: '0 0 ' + W + ' ' + full, width: W, height: full }), defs = svg('defs'); out.append(defs);
  // いまの日差し：太陽の高さ（n.alt）と雲の量（0〜1）から。雲が多いほど弱い（1 - .75 × 雲^3.4）
  var cover = ok(n.cloud) ? n.cloud / 10 : { clear: .05, fair: n.weather_code >= 2 ? .65 : .35 }[s.kind]; if (cover === undefined) cover = 1;
  var alt = ok(n.alt) ? n.alt : 30, shine = night ? 0 : Math.max(.12, Math.min(1, Math.sin(Math.max(0, alt) * Math.PI / 180) * 1.35 + .15)) * (1 - .75 * Math.pow(cover, 3.4)), lowSun = Math.max(0, Math.min(1, 1 - (alt - 3) / 17)), sunColor = mix([255, 246, 214], [255, 170, 92], lowSun);
  if (!night) sunX += Math.max(-26, Math.min(26, ((ok(n.az) ? n.az : 180) - 180) * .4)); // 東は左、西は右
  function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
  function put(tag, a) { out.append(svg(tag, a)); }
  function fade(id, stops, round) { g = svg(round ? 'radialGradient' : 'linearGradient', round ? { id: id } : { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }); stops.forEach(function (q) { g.append(svg('stop', { offset: q[0], 'stop-color': css(q[1]), 'stop-opacity': q[2] === undefined ? 1 : q[2] })); }); defs.append(g); return 'url(#' + id + ')'; }
  function text(x, y) { return look === 'pale' ? Math.abs(x - W / 2) < 160 && y > 40 && y < until : x > left - 12 && x < left + 316 && y < until || look === 'block' && y > 40 && y < 112 && x < W - left; }
  function many(count, high, draw) { for (var i = 1; i < count * Math.max(1.6, W / 600); i++) { var x = i * .618034 % 1 * W, y = i * .754878 % 1 * high; if (!text(x, y)) draw(x, y, rnd()); } }
  function falling(color, high) {
    if (s.kind === 'snow') many(70, high, function (x, y, r) { put('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (1.2 + r * 2).toFixed(1), fill: color, 'class': 'wx-fall slow', style: '--d:-' + (r * 6).toFixed(2) + 's;--o:.75;--x:' + (-4 - windy * 2.5).toFixed(0) + 'px' }); });
    if (s.kind === 'rain') many(70, high, function (x, y, r) { put('path', { d: 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l-' + (3 + windy * 1.4).toFixed(1) + ' ' + (16 + r * 8).toFixed(0), stroke: color, 'stroke-width': 1.5, 'stroke-linecap': 'round', 'class': 'wx-fall', style: '--d:-' + (r * 1.6).toFixed(2) + 's;--o:.5;--x:' + (-6 - windy * 3).toFixed(0) + 'px' }); });
  }
  // 風（4m/s 以上）：うずのある線。強いほど本数が増える（4・7・10m/s で 1・2・3 本）。雪と雨も風で斜めになる
  function wind(x, y, color) { [[0, 0, 62], [-16, 17, 84], [6, 34, 48]].slice(0, windy >= 10 ? 3 : windy >= 7 ? 2 : windy >= 4 ? 1 : 0).forEach(function (q, i) { var r = i === 1 ? 10 : 8, up = i !== 2, X = x + q[0], Y = y + q[1]; put('path', { d: 'M' + X + ' ' + Y + 'h' + q[2] + 'a' + r + ' ' + r + ' 0 1 ' + (up ? 0 : 1) + ' -' + r + ' ' + (up ? '-' : '') + r, fill: 'none', stroke: color, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'class': 'wx-wind', style: '--d:-' + i * .5 + 's' }); }); }
  // 雲：量が多いほど数が増える（2割・4割・6割・8割で1つずつ）
  function clouds(y, color, opacity) { [[.18, 34, 22, .8], [.38, -20, 0, 1], [.58, 24, -26, .7], [.78, -14, 40, .9]].forEach(function (q) { if (cover < q[0] || !(s.kind === 'fair' || s.kind === 'clear' || s.kind === 'cloud')) return; var k = q[3], x = gx + 20 + q[1], z = y + q[2]; put('path', { transform: 'translate(' + x + ' ' + z + ') scale(' + k + ')', d: 'M-38 12a13 13 0 0 1 3-25a20 20 0 0 1 37-7a16 16 0 0 1 27 10a11.500 11.500 0 0 1 3 22z', fill: color, opacity: opacity, 'class': 'wx-cloud' }); }); }
  function moon(x, y, r, color) { put('path', { d: 'M' + x + ' ' + (y - r) + 'a' + r + ' ' + r + ' 0 1 0 ' + r + ' ' + (r * 1.25) + 'a' + (r * .82) + ' ' + (r * .82) + ' 0 0 1-' + r + '-' + (r * 1.25) + 'Z', fill: color }); }
  if (look === 'mount') {
    var sunY = 0, ground = mix(base, [10, 16, 26], .87), far = mix(s.low, light(s.low) > .3 ? white : [255, 255, 255], .28); page.setProperty('--ground', css(ground));
    put('rect', { width: W, height: H, fill: fade('wx-g', [[0, s.top], [.8, s.low], [1, far]]) });
    if (night && sunny) many(60, until, function (x, y, r) { put('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (.7 + r).toFixed(1), fill: '#fff', opacity: .85 }); });
    if (sunny) { if (night) moon(sunX + 20, 78, 19, '#f3eefe'); else { sunY = Math.round(until - 2 - Math.min(1, Math.max(0, alt) / 72) * 170); put('circle', { cx: sunX, cy: sunY, r: 60 + 70 * shine, fill: fade('wx-s', [[0, sunColor, .25 + .45 * shine], [1, sunColor, 0]], true) }); put('circle', { cx: sunX, cy: sunY, r: 28, fill: css(sunColor), opacity: 1 - .35 * cover }); } }
    if (s.kind === 'cloud' || sunny) clouds((sunY || until - 56) + 10, css(mix(far, night ? [40, 46, 80] : [255, 255, 255], night ? .5 : .45)), night ? .7 : .86); else for (var c = 0; c < 3; c++) put('rect', { x: sunX - 70 + c * 34, y: until - 44 + c * 15, width: 150 - c * 30, height: 9, rx: 4.5, fill: css(far), opacity: .8 });
    // 山なみは、ページの下まで続く（枠の後ろに透けて見える）。日の当たる側の山は明るく、反対は影のまま
    var lit = shine > .15 && fade('wx-lit', [[0, sunColor, .4 * shine], [1, sunColor, 0]], true); if (lit) [['gradientUnits', 'userSpaceOnUse'], ['cx', sunX], ['cy', until + 20], ['r', 240]].forEach(function (q) { g.setAttribute(q[0], q[1]); });
    // 枠の地：後ろが暗い時ほど、よく透ける
    page.setProperty('--veil', (light(s.low) > .3 ? 74 : light(s.low) > .16 ? 64 : 42) + '%');
    [[0, 34, 110, .3], [18, 34, 84, .6], [38, 30, 60, .85], [170, 60, 150, light(s.low) > .16 ? .9 : .8], [330, 70, 120, .92], [510, 60, 170, .84], [700, 70, 130, 1]].forEach(function (m) { var d = 'M0 ' + full, y0 = until + 40 + m[0]; for (var x = 0; x <= W + 8; x += 8) d += 'L' + x + ' ' + (y0 - m[1] * (Math.abs(Math.sin(x / m[2] + y0 % 3)) * .6 + Math.abs(Math.sin(x / m[2] * 2.3 + m[0])) * .3)).toFixed(1); put('path', { d: d + 'L' + W + ' ' + full + 'Z', fill: css(mix(mix(s.low, base, .3), ground, m[3])) }); if (lit && m[0] < 30) out.append(svg('path', { d: out.lastChild.getAttribute('d'), fill: lit })); });
    falling('#fff', until + 40); wind(gx, sunY && sunY < until - 50 ? until - 30 : until - 108, css(s.ink)); page.setProperty('--sky-ink', css(s.ink));
  } else if (look === 'pale') {
    var darkUi = window.matchMedia('(prefers-color-scheme: dark)').matches, back = darkUi ? [22, 28, 25] : [238, 243, 236], high = mix(base, darkUi ? [14, 18, 24] : white, night ? .62 : .74); if (!sunny) high = mix(high, darkUi ? [40, 46, 52] : [196, 203, 210], .3);
    for (var u = 0; darkUi && u < 30 && light(high) > .026; u++) high = mix(high, black, .06);
    var ink = darkUi ? toward(base, white, high, 7.2) : toward(toward(base, black, high, 7.2), black, back, 7.2);
    // 空の色が、ページの下までゆっくりうすくなる。やわらかい雲のかたまりが、枠の後ろに透ける
    var mist = mix(back, high, darkUi ? .4 : .5); back = mix(back, high, darkUi ? .2 : .25); page.setProperty('--ground', css(back)); put('rect', { width: W, height: full, fill: fade('wx-g', [[0, high], [H / full, mist], [1, back]]) });
    [[.1, 90, 190], [.95, 330, 230], [.15, 610, 240], [.9, 850, 220]].forEach(function (q, i) { put('circle', { cx: q[0] * W, cy: H + q[1], r: q[2], fill: fade('wx-m' + i, [[0, i % 2 ? high : darkUi ? [38, 47, 51] : white, .9], [1, i % 2 ? high : darkUi ? [44, 54, 58] : white, 0]], true) }); });
    if (sunny) { if (night) moon(W - sunX - 12, 84, 15, css(mix(ink, high, .35))); else put('circle', { cx: sunX, cy: Math.round(190 - Math.min(1, Math.max(0, alt) / 60) * 140), r: 90 + 100 * shine, fill: fade('wx-s', [[0, sunColor, darkUi ? .06 + .12 * shine : .35 + .65 * shine], [1, darkUi ? sunColor : mix(sunColor, white, .6), 0]], true) }); }
    clouds(night ? 128 : 112, css(darkUi ? [70, 82, 92] : mix(high, white, night ? .35 : .75)), darkUi ? .4 : .8);
    falling(css(mix(ink, high, .45)), until); wind(gx, until - 62, css(ink)); page.setProperty('--sky-ink', css(ink));
  } else {
    var flat = mix(s.top, s.low, night ? .35 : .5), inkB = s.ink, away = inkB[0] > 128 ? black : white; for (var z = 0; z < 40 && contrast(inkB, flat) < 7; z++) flat = mix(flat, away, .05); var ink2 = light(flat) > .3 ? white : [235, 241, 250];
    // 下の面は、同じ色のごくうすい色
    var darkUi = window.matchMedia('(prefers-color-scheme: dark)').matches, back = mix(base, darkUi ? [16, 20, 20] : white, darkUi ? .87 : .86); page.setProperty('--ground', css(back)); put('rect', { width: W, height: full, fill: css(back) }); put('path', { d: 'M0 ' + (H + 420) + 'L' + W + ' ' + (H + 180) + 'V' + full + 'H0Z', fill: css(mix(base, darkUi ? [16, 20, 20] : white, darkUi ? .83 : .79)) });
    put('rect', { width: W, height: H, fill: css(flat) });
    var by = until - 34 - Math.min(1, Math.max(0, alt) / 72) * 84; if (sunny && !night) put('circle', { cx: sunX + 14, cy: by, r: 46, fill: css(mix(flat, sunColor, .45 + .55 * shine)) }); if (sunny && !night) clouds(by + 12, css(mix(flat, ink2, .55)), .92); if (sunny && night) moon(sunX + 10, 180, 46, css(mix(flat, inkB, .3)));
    if (night && sunny) clouds(206, css(mix(flat, white, .3)), .9); if (s.kind === 'cloud') clouds(until - 82, css(mix(flat, ink2, .5)), .92);
    falling(css(inkB), H); wind(gx - 6, s.kind === 'cloud' || sunny && !night && alt < 45 ? 128 : until - 50, css(inkB)); page.setProperty('--sky-ink', css(inkB));
  }
  var bar = document.querySelector('meta[name="theme-color"]'); if (bar) bar.content = css(look === 'mount' ? s.top : look === 'pale' ? high : flat); // スマホの上の帯も空の色に
  box.className = 'wx-sky ' + s.kind + ' ' + s.time; box.replaceChildren(out);
}
// 入れかえの動き：前の見た目を覚え、描き直したあとに呼ぶと、数字は1度ずつ、棒は長さ、空は重ねて移る。最後の値は描き直した物そのまま
function shift(root) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.visibilityState !== 'visible' || !Element.prototype.animate) return null;
  function num() { var b = root.querySelector('.wx-now b'); return b && b.firstChild; } function read(t) { return Number(t.data.replace('−', '-')); }
  function bars() { return [].map.call(root.querySelectorAll('.wx-week clipPath rect'), function (r) { return { el: r, y: +r.getAttribute('y'), h: +r.getAttribute('height'), x: r.getAttribute('x') }; }); }
  var was = num(), from = was ? read(was) : null, old = bars(), days = [].map.call(root.querySelectorAll('.wx-week .wx-dow'), function (x) { return x.textContent; }).join(), sky = document.querySelector('.wx-sky svg'), ghost = sky && sky.cloneNode(true); if (from === null) return null;
  return function () {
    var t = num(), to = t && read(t), n = Math.abs(to - from), step = Math.max(1, Math.ceil(n / 12)), v = from, ease = { duration: 900, easing: 'ease-in-out' };
    if (t && n) { t.data = String(from).replace('-', '−'); var tick = setInterval(function () { v = Math.abs(to - v) <= step ? to : v + (to > v ? step : -step); t.data = String(v).replace('-', '−'); if (v === to || !t.isConnected) clearInterval(tick); }, Math.min(220, 900 / Math.ceil(n / step))); }
    if (days === [].map.call(root.querySelectorAll('.wx-week .wx-dow'), function (x) { return x.textContent; }).join()) bars().forEach(function (b, i) { var a = old[i]; if (a && a.x === b.x && (a.y !== b.y || a.h !== b.h)) b.el.animate([{ y: a.y + 'px', height: a.h + 'px' }, { y: b.y + 'px', height: b.h + 'px' }], ease); });
    var now = document.querySelector('.wx-sky'); if (ghost && now && n) { ghost.classList.add('wx-ghost'); ghost.querySelectorAll('[id]').forEach(function (x) { var id = x.id; x.id = 'old-' + id; ghost.querySelectorAll('[fill="url(#' + id + ')"]').forEach(function (y) { y.setAttribute('fill', 'url(#old-' + id + ')'); }); }); now.append(ghost); ghost.animate([{ opacity: 1 }, { opacity: 0 }], ease).onfinish = function () { ghost.remove(); }; }
  };
}
// 1行の前に付ける小さい印：雪・雨・風
function mark(kind) {
  if (kind === 'up' || kind === 'down') { var o = svg('svg', { viewBox: '0 0 24 24', 'class': 'wx-ico day', 'aria-hidden': 'true' }); o.append(svg('path', { d: 'M2 20h20M6 20a6 6 0 0 1 12 0M3.500 12.500l1.700 1.300M20.500 12.500l-1.700 1.300' + (kind === 'up' ? 'M12 10V3M8.800 6L12 2.800 15.200 6' : 'M12 3v7M8.800 7L12 10.200 15.200 7') })); return o; }
  if (kind !== 'wind') return rainIcon(kind); var s = svg('svg', { viewBox: '0 0 24 24', 'class': 'wx-ico wind', 'aria-hidden': 'true' }); s.append(svg('path', { d: 'M2 9h12a3 3 0 1 0-3-3M2 14h17a3 3 0 1 1-3 3M2 19h8' })); return s; }
function gear() { var s = svg('svg', { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'aria-hidden': 'true' }), d = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, c = Math.cos(a), n = Math.sin(a); d += 'M' + (12 + c * 7).toFixed(2) + ' ' + (12 + n * 7).toFixed(2) + 'L' + (12 + c * 9.6).toFixed(2) + ' ' + (12 + n * 9.6).toFixed(2); } s.append(svg('circle', { cx: 12, cy: 12, r: 6.6 }), svg('circle', { cx: 12, cy: 12, r: 2.4 }), svg('path', { d: d, 'stroke-width': 2.8 })); return s; }
root.HibikiWeatherView = { strip: strip, shift: shift, mark: mark, gear: gear, LOOKS: LOOKS, setLook: setLook, deg: deg, kindOf: kindOf, sky: sky, sceneOf: sceneOf, el: el, paint: paint, week: week, hourly: hourly, legend: legend, calendar: calendar };
})(window);
