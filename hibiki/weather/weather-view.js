// 天気の見せ方（weather.js が使う）：1週間の気温の図・時間ごとの線・カレンダー・色の説明
// 色は気温の7色だけ（outdoor.js の BANDS）。体への負担は言葉で出す
(function (root) {
'use strict';
var R = root.HibikiOutdoor;
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function svg(tag, attrs, text) { var n = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); if (text !== undefined) n.textContent = text; return n; }
function paint(node, b) { if (b) { node.classList.add('wx-paint'); node.style.setProperty('--b', b.color); node.style.setProperty('--bi', b.ink); } return node; }
// 土曜は青、日曜は赤。曜日と日付の文字だけに使う（気温の色と混ぜない）
function dow(date) { var k = new Date(date + 'T00:00Z').getUTCDay(); return k === 0 ? ' sun' : k === 6 ? ' sat' : ''; }
function deg(v) { return Math.round(v) + '°'; }
// 縦＝気温の線1本（時間ごとの気温）。点の色は気温の色、数字は点の上。目もりは0℃の線だけ
// points=[{x: 0〜1, t, num: 数字を出すか, dot: 点を出すか}]
function wide() { return window.innerWidth >= 800; }
function curve(label, H, points, foot, W) {
  var v = points.map(function (p) { return p.t; }), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), room = Math.max(0, 8 - (hi - lo)) / 2; lo -= room; hi += room;
  var y = function (t) { return 30 + (hi - t) / (hi - lo) * (H - 30 - foot); }, x = function (p) { return p.x * W; }, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': label }); s.classList.add('wx-chart');
  if (lo < 0 && hi > 0) s.append(svg('line', { x1: 0, x2: W, y1: y(0), y2: y(0), 'class': 'wx-c-zero' }), svg('text', Math.abs(v[0]) > Math.abs(v[v.length - 1]) ? { x: 0, y: y(0) - 4, 'class': 'wx-c-day' } : { x: W, y: y(0) - 4, 'text-anchor': 'end', 'class': 'wx-c-day' }, '0℃'));
  s.append(svg('path', { d: points.map(function (p, i) { return (i ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(p.t).toFixed(1); }).join(''), 'class': 'wx-c-line' }));
  points.forEach(function (p) { if (p.dot) s.append(svg('circle', { cx: x(p), cy: y(p.t), r: 7, fill: R.band(p.t).color, 'class': 'wx-c-dot' })); if (p.num) s.append(svg('text', { x: x(p), y: y(p.t) - 14, 'text-anchor': 'middle', 'class': 'wx-c-num' }, deg(p.t))); });
  return s;
}
// 雨・雪の印（しずくと結晶。形で見分ける）
function rainIcon(kind) {
  var s = svg('svg', { viewBox: '0 0 24 24', 'class': 'wx-ico ' + kind, 'aria-hidden': 'true' });
  s.append(svg('path', { d: kind.indexOf('snow') === 0 ? 'M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500M3.500 10.500L7 9.500 6.200 6M20.500 10.500L17 9.500l.8-3.500M3.500 13.500L7 14.500 6.200 18M20.500 13.500L17 14.500l.8 3.500' : 'M12 2.500C9 7 5.500 11 5.500 15a6.500 6.500 0 0 0 13 0C18.500 11 15 7 12 2.500Z' })); return s;
}
// 1週間の気温（2026-12-26 本人が案A＝縦の棒を選び、「シンプルさをなくすのでは」で減らした）：棒の上の端＝昼（最高、数字）、下の端＝朝（最低、数字は押した先）、色＝感じ方
// 棒の下は曜日と、降る日だけ印1つ。ほかの物は足さず、押した先（weather.js の dayInfo）へ。days=[{date,week,label,min,max,level,far,past,wet}]
function week(o) {
  var W = wide() ? 648 : 340, H = 180, n = o.days.length, box = el('div', 'wx-week'), row = el('div', 'wx-tiles'), s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': o.label }), defs = svg('defs'); s.classList.add('wx-chart'); s.append(defs);
  var lo = Math.min.apply(null, o.days.map(function (d) { return d.min; })), hi = Math.max.apply(null, o.days.map(function (d) { return d.max; })), room = Math.max(0, 8 - (hi - lo)) / 2; lo -= room; hi += room;
  var y = function (t) { return 26 + (hi - t) / (hi - lo) * (H - 32); };
  o.days.forEach(function (d, i) {
    var on = d.date === o.selected, today = d.week === '今日', pick = function () { o.onPick(d.date); }, x = (i + .5) * W / n, w = today ? 26 : 16, y1 = y(d.max), h = Math.max(w, y(d.min) - y1), clip = svg('clipPath', { id: 'wx-bar-' + i }), g = svg('g', { 'clip-path': 'url(#wx-bar-' + i + ')' }), frame = { x: x - w / 2, y: y1, width: w, height: h, rx: w / 2 };
    clip.append(svg('rect', frame)); defs.append(clip);
    R.BANDS.forEach(function (c, k) { var top = k + 1 < R.BANDS.length ? y(R.BANDS[k + 1].from) : -999, low = k ? y(c.from) : 999; if (low > y1 && top < y1 + h) g.append(svg('rect', { x: x - w / 2, y: top, width: w, height: low - top, fill: c.color })); });
    s.append(g, svg('rect', Object.assign({ 'class': 'wx-c-bar' }, frame)), svg('text', { x: x, y: y1 - 8, 'text-anchor': 'middle', 'class': 'wx-c-num' }, deg(d.max))); if (d.past) g.setAttribute('opacity', '.45');
    var hit = svg('rect', { x: i / n * W, y: 0, width: W / n, height: H, 'class': 'wx-c-hit' + (on ? ' sel' : '') }), b = el('button', 'wx-tile' + (today ? ' today' : '') + (on ? ' sel' : ''));
    hit.addEventListener('click', pick); s.append(hit); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', say(d)); b.append(el('span', 'wx-dow' + dow(d.date) + (d.past ? ' ago' : ''), d.week)); if (d.wet) { var m = el('span', 'wx-marks'); for (var q = 0; q < Math.max(1, d.wet.level); q++) m.append(rainIcon(d.wet.kind + (d.wet.level ? '' : ' maybe'))); b.append(m); } b.addEventListener('click', pick); row.append(b);
  });
  box.append(s, row); return box;
}
// 雨・雪の時間ごとの棒：高さ＝降り方の段階。hours=[{hr,kind,level}]
function rainBars(o) {
  var W = wide() ? 648 : 340, tallest = o.hours.reduce(function (m, h) { return Math.max(m, h.kind ? [10, 22, 46, 74][h.level] : 0); }, 0), H = tallest + 30, n = o.hours.length, w = Math.min(28, W / n), left = 0, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': o.label }), every = n > 12 ? 3 : n > 6 ? 2 : 1; s.classList.add('wx-chart');
  s.append(svg('line', { x1: 0, x2: w * n, y1: H - 22, y2: H - 22, 'class': 'wx-c-zero' }));
  o.hours.forEach(function (h, i) { var x = left + i * w, tall = h.kind ? [10, 22, 46, 74][h.level] : 0; if (tall) s.append(svg('rect', { x: x + 2, y: H - 22 - tall, width: w - 4, height: tall, rx: Math.min(4, (w - 4) / 2), 'class': 'wx-r' + h.level })); if (i % every === 0) s.append(svg('text', { x: x + w / 2, y: H - 4, 'text-anchor': 'middle', 'class': 'wx-c-day' }, h.hr + (i ? '' : '時'))); });
  return s;
}
var KIND = { clear: '快晴', fair: '晴れ', cloud: 'くもり', rain: '雨', snow: '雪' };
function say(d) { return d.label + ' ' + R.band(d.max).name + ' 昼' + Math.round(d.max) + '度 朝' + Math.round(d.min) + '度' + (d.wet ? ' ' + KIND[d.wet.kind] + (R.WET[d.wet.kind][d.wet.level] ? '（' + R.WET[d.wet.kind][d.wet.level] + '）' : '') : '') + (d.past ? ' 観測した値' : ' 体への負担 ' + R.LEVELS[d.level].name + (d.far ? ' 先の予報' : '')); }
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
// o.days[日付]={min,max}。気温と色だけ
function calendar(o) {
  var box = el('div', 'wx-cal'), head = el('div', 'wx-cal-head'), y = Number(o.month.slice(0, 4)), m = Number(o.month.slice(5, 7));
  function other(n) { return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7); }
  function nav(text, label, to, on) { var b = el('button', '', text); b.type = 'button'; b.setAttribute('aria-label', label); b.disabled = !on; b.addEventListener('click', function () { o.onMonth(to); }); return b; }
  head.append(nav('‹', '前の月', other(-1), other(-1) >= o.first.slice(0, 7)), el('h3', '', y + '年' + m + '月'), nav('›', '次の月', other(1), other(1) <= o.last.slice(0, 7))); box.append(head);
  var grid = el('div', 'wx-cal-grid'); ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w, i) { grid.append(el('span', 'wx-cal-w' + (i ? i === 6 ? ' sat' : '' : ' sun'), w)); });
  var start = new Date(Date.UTC(y, m - 1, 1)); start.setUTCDate(1 - start.getUTCDay());
  for (var i = 0; i < 42; i++) { var d = new Date(start.getTime() + i * 864e5), date = d.toISOString().slice(0, 10); if (i >= 28 && i % 7 === 0 && date.slice(0, 7) > o.month) break; grid.append(cell(d, date)); }
  function cell(d, date) {
    var x = o.days[date], c = x && R.band(x.max), b = paint(el(x ? 'button' : 'span', 'wx-cal-d' + (date.slice(0, 7) !== o.month ? ' out' : '') + (date === o.today ? ' today' : '') + (date === o.selected ? ' sel' : '') + (x ? '' : ' none')), c);
    b.append(el('span', 'n' + dow(date), String(d.getUTCDate()))); if (!x) return b;
    b.type = 'button'; b.append(el('b', '', deg(x.max)), el('span', '', deg(x.min))); b.setAttribute('aria-label', d.getUTCDate() + '日 ' + c.name + ' 昼' + Math.round(x.max) + '度 朝' + Math.round(x.min) + '度'); b.setAttribute('aria-pressed', String(date === o.selected)); b.addEventListener('click', function () { o.onPick(date); }); return b;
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
  else if (base[0] < 40 && base[2] < 20) { top = base; low = [150, 26, 6]; } // 危険な暑さ：黒から赤い熱
  else { top = base; low = mix(base, white, light(base) > .3 ? .35 : .12); }
  if (kind === 'cloud' || kind === 'rain' || kind === 'snow') { var gray = kind === 'snow' ? [190, 205, 220] : [120, 130, 142], k = kind === 'rain' ? .34 : .26; if (time === 'night') gray = mix(gray, [10, 12, 30], .6); top = mix(top, gray, k); low = mix(low, gray, k); }
  // 文字は白か黒の読みやすいほう。比が7に届くまで（屋外でも読めるように）、地の色を少しずつ寄せる
  var dark = [27, 20, 18], ink = light(top) + light(low) > .62 ? dark : white, away = ink === white ? [0, 0, 0] : white;
  for (var i = 0; i < 40 && Math.min(contrast(ink, top), contrast(ink, low)) < 7; i++) { if (contrast(ink, top) < 7) top = mix(top, away, .05); if (contrast(ink, low) < 7) low = mix(low, away, .05); }
  return { kind: kind, time: time, word: c >= 45 && c <= 48 ? '霧' : KIND[kind], top: top, low: low, ink: ink, day: Math.min(1, Math.max(0, (m - rise) / (set - rise))), contrast: Math.min(contrast(ink, top), contrast(ink, low)) };
}
// 凍える時だけ、ふちに窓の霜。寒いほど長く伸びる（-7℃で0、-17℃で1）。文字のある所（左右16pxより内側）には、上の右すみのほかは出さない
function frost(W, H, t) {
  var k = Math.min(1, Math.max(0, (-t - 6.5) / 10)), d = '', seed = 7, s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, 'class': 'frost' });
  function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
  function fern(x, y, a, len, deep) {
    d += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (Math.cos(a) * len).toFixed(1) + ' ' + (Math.sin(a) * len).toFixed(1); if (deep === 0 || len < 5) return;
    for (var q = .22; q < .95; q += .15) [-1, 1].forEach(function (side) { fern(x + Math.cos(a) * len * q, y + Math.sin(a) * len * q, a + side * 1.047, len * (1 - q) * .5, deep - 1); });
  }
  for (var y = 6; y < H; y += 6 + rnd() * 12) { fern(0, y, (rnd() - .5) * 1.2, 9 + rnd() * 7, 1); if (y > 112) fern(W, y, Math.PI + (rnd() - .5) * 1.2, 9 + rnd() * 7, 1); }
  for (var x = 8; x < W * .55; x += 8 + rnd() * 14) fern(x, 0, 1.57 + (rnd() - .5) * .8, 10 + rnd() * 9, 1);
  for (var c = 0; c < 9; c++) { var p = c / 8; fern(W - 4 - p * 118, 0, 1.57 + .5 * (1 - p) * (rnd() - .2), (44 + 40 * k) * (1.1 - p * .6) * (.75 + rnd() * .4), 2); fern(W, 8 + p * 96, Math.PI - .35 * rnd(), (44 + 40 * k) * (1.1 - p * .6) * (.75 + rnd() * .4), 2); }
  s.append(svg('path', { d: d })); return s;
}
function sky(n, until) {
  var s = sceneOf(n), box = document.querySelector('.wx-sky'), key = 'wx-sky ' + s.kind + ' ' + s.time;
  if (!box) { box = el('div'); box.setAttribute('aria-hidden', 'true'); document.body.prepend(box); }
  document.body.style.setProperty('--sky-ink', css(s.ink)); document.body.style.setProperty('--sky-back', css(mix(s.top, s.low, .5))); box.style.setProperty('--top', css(s.top)); box.style.setProperty('--low', css(s.low)); box.style.height = until > 100 ? Math.round(until + 56) + 'px' : '';
  var cold = R.band(n.temperature_2m).id === 'b1', W = document.documentElement.clientWidth; if (cold) key += ' cold';
  var old = box.querySelector('.frost'), H = Math.round(Math.max(150, until) + 56); if (old) old.remove(); if (cold) box.append(frost(W, H, n.temperature_2m));
  if (box.className === key) return; box.className = key; box.querySelectorAll('i').forEach(function (e) { e.remove(); });
  function add(cls, style) { var e = el('i', cls); e.style.cssText = style || ''; box.prepend(e); }
  // 数字と文字のうしろ（まん中の左右150px）は無地にする
  var side = Math.max(4, 50 - 15000 / W);
  function many(cls, count, high) { for (var i = 0; i < count; i++) { var u = (i * 61.8 + 5) % 100 / 100 * side * 2; add(cls, 'left:' + (u < side ? u : 100 - side * 2 + u).toFixed(1) + '%;top:' + (i * 75.48 % 100 * high / 100).toFixed(1) + '%;--d:-' + (i * 1.37 % 9).toFixed(2) + 's;--z:' + (.6 + (i * 7 % 10) / 12).toFixed(2)); } }
  if (s.kind === 'clear' || s.kind === 'fair') { if (s.time === 'night') { many('star', s.kind === 'clear' ? 22 : 10, 92); add('moon'); } else add('sun', 'left:' + Math.round(90 + s.day * 4) + '%;top:' + Math.round(34 - Math.sin(Math.PI * s.day) * 26) + 'px'); }
  if (s.kind !== 'clear') { add('cloud', 'right:-62px;top:62px;--z:1'); if (s.kind !== 'fair') { add('cloud', 'left:-58px;top:96px;--z:.9'); add('cloud', 'right:-34px;top:4px;--z:.9'); } }
  if (s.kind === 'rain') many('drop', 18, 100); if (s.kind === 'snow') many('flake', 20, 100);
}
root.HibikiWeatherView = { kindOf: kindOf, rainBars: rainBars, sky: sky, sceneOf: sceneOf, el: el, paint: paint, week: week, hourly: hourly, legend: legend, calendar: calendar };
})(window);
