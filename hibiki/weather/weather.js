// 天気。data-weather="page" は天気のページ（health/weather/）、data-weather="mini" は健康ページの小さい入口
// 気温は韓国 気象庁（worker/kma.js の中継）。取れない時は Open-Meteo → MET Norway に替え、「気象庁の値ではない」と出す
(function () {
'use strict';
var R = window.HibikiOutdoor, V = window.HibikiWeatherView, el = V.el, RELAY = 'https://hibiki-sync.jaykim-can.workers.dev/wx?';
// 公開のコードに書く地域は市まで。本人の場所は暗号の private/weather-place.json（開けた端末だけ、いちばん上に出る）
var cities = { seoul: { name: 'ソウル', lat: 37.5665, lon: 126.978, code: '1114055000', stn: '108' }, busan: { name: '釜山', lat: 35.1796, lon: 129.0756, code: '2611051000', stn: '159' }, tokyo: { name: '東京', lat: 35.6762, lon: 139.6503 }, osaka: { name: '大阪', lat: 34.6937, lon: 135.5023 } };
var CITY = 'hibiki-weather-city-v2', FEEL_KEY = 'hibiki-weather-feel-v1', SEEN = 'hibiki-weather-seen-v1', sealed = [], redraws = [], places = [];
var SHORT = { ok: '平気', cool: '涼', cold: '寒い', pain: '痛い', worst: '激寒', hot: '暑い', worsthot: '猛暑' };
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function deg(n) { return ok(n) ? Math.round(n) + '℃' : '—'; }
function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
function write(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } }
function saved() { try { return localStorage.getItem(CITY) || ''; } catch (e) { return ''; } }
function nowIn() { return new Date(Date.now() + 324e5).toISOString().slice(0, 16); } // 韓国と日本は +9
function dayDiff(a, b) { return Math.round((Date.parse(a + 'T00:00Z') - Date.parse(b + 'T00:00Z')) / 864e5); }
function weekday(date) { return ['日', '月', '火', '水', '木', '金', '土'][new Date(date + 'T00:00Z').getUTCDay()]; }
function openSealed(name) { try { return Promise.resolve(window.HibikiSync && HibikiSync.open ? HibikiSync.open(name) : null).catch(function () { return null; }); } catch (e) { return Promise.resolve(null); } }
function localFeels() { var x = read(FEEL_KEY); return x && Array.isArray(x.records) ? x.records : []; }
function feels() { return sealed.concat(localFeels()).filter(function (x) { return x && x.at && R.FEEL.some(function (f) { return f.id === x.feel; }); }).sort(function (a, b) { return String(a.at) < String(b.at) ? -1 : 1; }); }
// 場所を待つのは2.5秒まで（おそければ、開いた時に切りかえる）
var ready = Promise.race([openSealed('weather-place').then(function (x) { if (x && ok(x.lat) && ok(x.lon) && x.name) { cities.home = x; places.forEach(function (f) { f(); }); } }), new Promise(function (r) { setTimeout(r, 2500); })]);

document.querySelectorAll('[data-weather]').forEach(function (root) {
var mini = root.dataset.weather === 'mini', content = el('div', 'weather-content'), sel = el('select'), refresh = el('button', '', '更新'), source = el('p', 'weather-source');
refresh.type = 'button'; sel.setAttribute('aria-label', '予報の地域'); content.setAttribute('aria-live', 'polite'); content.textContent = '予報を読み込んでいます…';
Object.keys(cities).forEach(function (k) { var o = el('option', '', cities[k].name); o.value = k; if (k === 'home') sel.prepend(o); else sel.append(o); });
sel.value = cities[saved()] ? saved() : 'seoul';
if (mini) root.append(content); else { var bottom = el('div', 'weather-bottom'); bottom.append(sel, refresh); root.append(content, source, bottom); }
var started = false, counter = 0, ctrl, loadedAt = 0, data = null, state = { pick: '', month: '', past: null, changed: null };
places.push(function () { var o = el('option', '', cities.home.name); o.value = 'home'; sel.prepend(o); if (!saved() || saved() === 'home') { sel.value = 'home'; if (started) load(); } });
redraws.push(function () { if (data) render(); });

function load() {
  var id = ++counter, c = cities[sel.value]; if (ctrl) ctrl.abort(); ctrl = new AbortController(); var own = ctrl, timer = setTimeout(function () { own.abort(); }, 25000);
  refresh.disabled = true; data = null; state = { pick: '', month: '', past: null, changed: null }; content.textContent = '予報を読み込んでいます…';
  function json(u) { return fetch(u, { signal: own.signal, cache: 'no-store' }).then(function (r) { if (!r.ok) throw Error('network'); return r.json(); }); }
  function spare() {
    return json('https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lon + '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,visibility,snowfall,snow_depth&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=7')
      .then(function (d) { if (!d.current || !d.hourly || !d.daily) throw Error('missing'); d.source = 'Open-Meteo'; return d; })
      .catch(function (e) { if (own.signal.aborted) throw e; return json('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + c.lat.toFixed(2) + '&lon=' + c.lon.toFixed(2)).then(R.fromMet); });
  }
  (c.code ? json(RELAY + 'code=' + c.code).then(R.fromKma).catch(function (e) { if (own.signal.aborted) throw e; return spare(); }) : spare()).then(function (d) {
    if (id !== counter) return; if (d.current.time.slice(0, 10) !== nowIn().slice(0, 10)) throw Error('stale');
    data = d; loadedAt = Date.now(); render();
    json('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + c.lat + '&longitude=' + c.lon + '&hourly=pm2_5,pm10&timezone=Asia%2FSeoul&forecast_days=5').then(function (a) { if (id !== counter || !a.hourly) return; ['pm2_5', 'pm10'].forEach(function (k) { d.hourly[k] = d.hourly.time.map(function (t) { return a.hourly[k][a.hourly.time.indexOf(t)]; }); }); render(); }).catch(function () {});
    if (!mini && c.stn) json(RELAY + 'stn=' + c.stn).then(function (p) { if (id !== counter || !p.days) return; state.past = p.days; render(); }).catch(function () {});
  }).catch(function (e) { if (id !== counter) return; loadedAt = 0; content.textContent = e && e.message === 'stale' ? '届いた予報の日付が今日とずれています。少し待って「更新」を押してください。' : '予報を取得できません。通信を確かめて「更新」を押してください。'; if (mini) content.append(' ', link('天気のページをひらく')); }).finally(function () { clearTimeout(timer); if (id === counter) refresh.disabled = false; });
}
function link(text) { var a = el('a', '', text); a.href = root.dataset.href || 'weather/'; return a; }

function render() {
  var d = data, h = d.hourly, n = d.current, c = cities[sel.value], today = n.time.slice(0, 10), L = R.lines(feels()), i = Math.max(0, h.time.findIndex(function (t) { return t.slice(0, 13) === n.time.slice(0, 13); })), now = R.hour(h, i, L);
  document.dispatchEvent(new CustomEvent('hibiki-weather', { detail: { t: n.temperature_2m, h: n.relative_humidity_2m, name: c.name } }));
  if (mini) { content.replaceChildren(miniCard(n, now)); return; }
  var w = weekCard(d, h, today, n.time, L); // 上から：ひと目の1週間 → 押した日 → 図とカレンダー
  content.replaceChildren.apply(content, [w.top].concat(state.pick === today ? [nowCard(d, n, now, i)] : [], w.info, w.rest, feelBox(n, h, today), table(d, h, today), about()));
  source.textContent = (d.kma ? '気温：韓国 気象庁' : '気象庁の値ではありません（' + d.source + '）') + ' · ' + c.name + ' · ' + n.time.slice(5, 10).replace('-', '/') + ' ' + n.time.slice(11, 16) + '。空気の汚れは Open-Meteo';
}
function levelLine(x) { var p = el('p', 'wx-level'); p.append('体への悪さ ', V.dots(x.level), ' ' + R.LEVELS[x.level].name + (x.why.length ? '：' + x.why.slice(0, 3).join('・') : '')); return p; }
function miniCard(n, now) {
  var b = R.band(n.temperature_2m), a = V.paint(link(''), b), t = el('span', 'wx-mini-text'); a.className += ' wx-mini'; t.append(el('small', '', 'いま外は'), el('strong', '', b ? b.name : '未確認'), levelLine(now)); a.append(t, el('b', '', deg(n.temperature_2m)), el('span', 'wx-mini-go', '›')); return a;
}
function nowCard(d, n, x, i) {
  var b = R.band(n.temperature_2m), box = V.paint(el('section', 'wx-now'), b), head = el('div', 'wx-now-head'), left = el('div'); left.append(el('span', '', 'いま外は'), el('strong', '', b ? b.name : '未確認')); head.append(left, el('b', '', deg(n.temperature_2m))); box.append(head);
  var pm = (d.hourly.pm2_5 || [])[i]; box.append(el('p', 'wx-sub', '体感 ' + deg(x.f) + '・風 ' + (ok(n.wind_speed_10m) ? n.wind_speed_10m.toFixed(1) + 'm/s' : '—') + '・PM2.5 ' + (ok(pm) ? Math.round(pm) + (pm < 16 ? '（よい）' : pm < 36 ? '（ふつう）' : pm < 76 ? '（悪い）' : '（とても悪い）') : '—')));
  box.append(levelLine(x), el('p', '', '着る物：' + R.wear(n.temperature_2m)));
  if (x.level) box.append(el('p', '', '外にいる時間：' + R.LEVELS[x.level].stay));
  var tips = x.why.filter(function (k) { return k !== '寒さ' && k !== '暑さ'; }).slice(0, 2).map(function (k) { return R.TIPS[k]; }); if (tips.length) box.append(el('p', '', '気をつけること：' + tips.join('。')));
  if (x.at['寒さ'] >= 2) { var aid = el('details', 'wx-more'), list = el('ol'); aid.append(el('summary', '', '痛い・しびれる・白くなった時')); ['すぐ屋内に入る', 'ぬれた物・きつい靴や手袋をはずす', '38〜42℃のお湯であたためる', 'こすらない、もまない', '白い・感覚がもどらない時は、すぐ病院へ'].forEach(function (t) { list.append(el('li', '', t)); }); aid.append(list); box.append(aid); }
  return box;
}
function weekCard(d, h, today, nowTime, L) {
  var days = {}, week = [], D = d.daily;
  function name(date) { var k = dayDiff(date, today); return k === 0 ? '今日' : k === 1 ? '明日' : Number(date.slice(5, 7)) + '月' + Number(date.slice(8)) + '日（' + weekday(date) + '）'; }
  function put(date) { return days[date] || (days[date] = { date: date, feels: [] }); }
  (state.past || []).forEach(function (p) { if (p.date < today) { var x = put(p.date); x.min = p.min; x.max = p.max; } });
  D.time.forEach(function (date, i) { var k = dayDiff(date, today); if (k < 0 || k > 6) return; var x = R.day(h, date, L, nowTime); if (!x) { if (k) return; x = R.hour(h, 0, L); x = { level: x.level, name: R.LEVELS[x.level].name, why: x.why, late: true }; } x.date = date; x.k = k; x.min = D.temperature_2m_min[i]; x.max = D.temperature_2m_max[i]; x.rain = D.precipitation_sum[i]; x.pop = D.precipitation_probability_max[i]; x.feels = []; x.far = k >= 3; if (!ok(x.min) || !ok(x.max)) return; days[date] = x; week.push(x); });
  feels().forEach(function (f) { var date = f.at.slice(0, 10); if (date > today) return; put(date).feels.push({ name: R.FEEL.filter(function (q) { return q.id === f.feel; })[0].name, short: SHORT[f.feel], t: f.t }); });
  // 前に見た時から色が変わった日。色は最低・最高から決まるので、日付ごとに色の番号だけ覚える
  if (!state.changed) { var old = (read(SEEN) || {})[sel.value] || {}, next = {}; state.changed = {}; week.forEach(function (x) { var id = R.band(x.max).id; next[x.date] = id; if (x.k && old[x.date] && old[x.date] !== id) state.changed[x.date] = 1; }); var all = read(SEEN) || {}; all[sel.value] = next; write(SEEN, all); }
  week.forEach(function (x) { var y = days[new Date(Date.parse(x.date) - 864e5).toISOString().slice(0, 10)]; x.changed = !!state.changed[x.date]; x.range = x.max - x.min; x.drop = y && ok(y.min) ? y.min - x.min : 0; x.swing = x.range >= 10 || x.drop >= 10; });
  if (!days[state.pick]) state.pick = week[0].date; if (!state.month) state.month = today.slice(0, 7);
  function pick(where) { return function (date) { state.pick = date; again(where); }; }
  function short(x) { return x.k === 0 ? '今日' : x.k === 1 ? '明日' : weekday(x.date) + '曜'; }
  // 1行の答え：出かけやすい日と避けたい日（同じ悪さなら、いちばん楽な時間と気温で比べる）
  var usable = week.filter(function (x) { return x.best; }).sort(function (a, b) { return a.level - b.level || a.best.level - b.best.level || Math.abs(a.max - 20) - Math.abs(b.max - 20); }), best = usable[0], bad = usable[usable.length - 1], line = el('p', 'wx-pick');
  if (best) line.append((best.level >= 3 ? 'まだましな日 ' : '出かけやすい日 '), el('b', '', short(best)), '　'); if (bad && bad !== best && bad.level >= 2) line.append('避けたい日 ', el('b', '', short(bad))); else if (best) line.append('避けたい日はなし');
  var style = root.dataset.style || V.STYLE, list = week.map(function (x) { return { date: x.date, week: x.k ? weekday(x.date) : '今日', label: x.k === 0 ? '今日' : x.k === 1 ? '明日' : Number(x.date.slice(8)) + '日', min: x.min, max: x.max, level: x.level, word: ['平気', '少し', '注意', '悪い', '出ない'][x.level], far: x.far, changed: x.changed }; });
  function figure(kind, at) { var f = el('div'); f.dataset.at = at; f.append(V.week({ label: '1週間の最低気温と最高気温。縦の軸は気温（℃）', pain: L.pain, selected: state.pick, onPick: pick(at), style: kind, days: list })); return f; }
  var top = el('section', 'wx-week'), rest = el('section', 'wx-week'), info = dayInfo(days[state.pick], name, h); top.append(line, figure(style, 'top'));
  if (style === 'tiles') rest.append(el('h2', '', '1週間の気温'), figure('bars', 'chart'));
  rest.append(el('p', 'wx-sub', '棒は最低から最高まで。上の言葉は体への悪さ。点線の枠の日は、まだ変わるかもしれません' + (ok(L.pain) ? '。横の点線は、あなたが「痛い」と感じた気温' : '')), V.legend(week));
  var cal = V.calendar({ days: days, month: state.month, today: today, selected: state.pick, first: state.past && state.past.length ? state.past[0].date : today, last: week[week.length - 1].date, onPick: pick('cal'), onMonth: function (m) { state.month = m; again('cal'); } }); cal.dataset.at = 'cal';
  rest.append(cal, el('p', 'wx-sub', '数字は最高と最低。● は体への悪さ、「」はあなたの感じ方。「変」前に見た時から色が変わった、「差」気温の差が10℃以上、「空」PM2.5・PM10が悪い' + (state.past ? '。過ぎた日は気象庁の観測所の値' : '')));
  return { top: top, info: info, rest: rest };
}
// 描き直しても、押した場所が動かないようにする
function again(where) { var q = '[data-at="' + where + '"]', a = content.querySelector(q), y = a && a.getBoundingClientRect().top; render(); var b = content.querySelector(q); if (a && b) window.scrollBy(0, b.getBoundingClientRect().top - y); }
function dayInfo(x, name, h) {
  var box = el('div', 'wx-day-info'), t = R.main(x.min, x.max), b = R.band(x.max), low = R.band(x.min), head = el('h3'); box.setAttribute('aria-live', 'polite'); if (b) head.append(V.paint(el('i'), b)); head.append(name(x.date) + (b ? '：' + b.name : '')); box.append(head);
  if (ok(x.max)) box.append(el('p', '', '最高 ' + deg(x.max) + '・最低 ' + deg(x.min) + (low && low.id === 'b1' && low !== b ? '（朝は' + low.name + '）' : '') + (b ? '。' + b.why : '')));
  if (x.level !== undefined) {
    box.append(levelLine(x)); box.append(el('p', '', '着る物：' + R.wear(t) + (x.range >= 10 ? '。昼との差が' + Math.round(x.range) + '℃あるので、脱ぎ着できる物を' : '')));
    if (x.drop >= 10) box.append(el('p', '', '前の日の朝より ' + Math.round(x.drop) + '℃ 下がります。急な寒さに気をつけて'));
    if (x.best) box.append(el('p', '', (x.better ? 'ましな時間 ' + x.better + '。' : '') + 'いちばん楽なのは ' + x.best.hr + '時ごろ（' + deg(x.best.t) + '）'));
    var hours = []; h.time.forEach(function (time, i) { if (time.slice(0, 10) === x.date && !(h.est && h.est[i]) && ok(h.temperature_2m[i])) { var q = R.hour(h, i, R.lines(feels())); q.hr = Number(time.slice(11, 13)); hours.push(q); } });
    if (hours.length > 3) { var out = el('p', 'wx-read', 'グラフを押すと、その時間の気温が出ます'); box.append(V.hourly({ label: name(x.date) + 'の時間ごとの気温', hours: hours, onRead: function (q) { out.textContent = q.hr + '時：' + deg(q.t) + '（体感 ' + deg(q.f) + '）' + R.LEVELS[q.level].name + (q.why.length ? '：' + q.why.slice(0, 2).join('・') : ''); } }), out, el('p', 'wx-sub', '太い線は気温、細い点線は体感')); } else if (x.far) box.append(el('p', 'wx-sub', '先の日なので、時間ごとの予報はまだありません'));
    if (ok(x.pop) && x.pop >= 30) box.append(el('p', 'wx-sub', '雨・雪の確率 ' + x.pop + '%'));
  }
  if (x.feels.length) box.append(el('p', '', 'あなたの感じ方：' + x.feels.map(function (f) { return (ok(f.t) ? deg(f.t) + 'で' : '') + f.name; }).join('・'))); return box;
}
// 感じ方は、その時の気象庁の気温と結びつけて端末に残す（公開の場所には出さない）
function feelBox(n, h, today) {
  var box = el('section', 'wx-feel'), row = el('div', 'wx-feel-row'), hot = n.temperature_2m >= 20, msg = el('p', 'wx-sub'), last = localFeels().filter(function (x) { return x.at.slice(0, 10) === today; }).pop(); box.append(el('h2', '', '外に出て、どう感じた？'));
  R.FEEL.filter(function (f) { return hot ? ['ok', 'hot', 'worsthot'].indexOf(f.id) >= 0 : f.id.indexOf('hot') < 0; }).forEach(function (f) { var b = el('button', last && last.feel === f.id ? 'on' : '', f.name); b.type = 'button'; b.addEventListener('click', function () { var at = n.time.slice(0, 13) + ':00', list = localFeels().filter(function (x) { return x.at !== at; }); list.push({ at: at, city: sel.value, feel: f.id, t: n.temperature_2m, w: n.wind_speed_10m, hum: n.relative_humidity_2m, src: data.source }); if (write(FEEL_KEY, { v: 1, records: list.slice(-60) })) redraws.forEach(function (g) { g(); }); else msg.textContent = 'この端末に記録できませんでした。'; }); row.append(b); });
  var L = R.lines(feels()); msg.textContent = last ? '記録しました：' + deg(last.t) + 'で「' + R.FEEL.filter(function (f) { return f.id === last.feel; })[0].name + '」' : 'いまの気温 ' + deg(n.temperature_2m) + ' といっしょに記録します。「痛い」と感じた気温より寒い日は、悪さを上げて知らせます';
  if (ok(L.pain)) msg.append('。いまの「痛い」の線は ' + deg(L.pain) + '（記録 ' + L.n + '件' + (L.n < 5 ? '、まだ目安' : '') + '）');
  if (last) { var undo = el('button', 'wx-undo', '取り消す'); undo.type = 'button'; undo.addEventListener('click', function () { write(FEEL_KEY, { v: 1, records: localFeels().filter(function (x) { return x.at !== last.at; }) }); redraws.forEach(function (g) { g(); }); }); msg.append(' ', undo); }
  box.append(row, msg); return box;
}
var WORD = { 0: '晴れ', 1: '晴れ', 2: '晴れ時々くもり', 3: 'くもり', 45: '霧', 48: '霧', 61: '小雨', 63: '雨', 65: '大雨', 66: '雨か雪', 71: '小雪', 73: '雪', 75: '大雪', 80: 'にわか雨', 85: 'にわか雪', 95: '雷雨' };
function table(d, h, today) {
  var box = el('details', 'wx-more wx-table'), t = el('table'), hr = el('tr'); box.append(el('summary', '', '1週間の表（天気・雨・気温）')); ['日', '午前', '午後', '雨・雪', '最低 / 最高'].forEach(function (x) { hr.append(el('th', '', x)); }); t.append(hr);
  d.daily.time.forEach(function (date, i) { var k = dayDiff(date, today); if (k < 0 || k > 6) return; var r = el('tr'), w = function (hh) { var j = h.time.indexOf(date + 'T' + hh + ':00'), c = j < 0 ? null : h.weather_code[j]; return c === null || c === undefined ? '—' : WORD[c] || (c >= 95 ? '雷雨' : c >= 71 && c <= 86 && c !== 80 && c !== 81 && c !== 82 ? '雪' : '雨'); }, p = d.daily.precipitation_probability_max[i]; [Number(date.slice(8)) + '（' + weekday(date) + '）', w('09'), w('15'), ok(p) ? p + '%' : '—', deg(d.daily.temperature_2m_min[i]) + ' / ' + deg(d.daily.temperature_2m_max[i])].forEach(function (x) { r.append(el('td', '', x)); }); t.append(r); }); box.append(t); return box;
}
function about() {
  var box = el('details', 'wx-more'), p = el('p', 'wx-sub', '出どころ：'); box.append(el('summary', '', '色と段階の決め方'), el('p', 'wx-sub', '色は気温だけで決め、意味は1年じゅう変えません。寒いほど明るく、暑いほど暗い順なので、色が見分けにくくても順番が分かります。1日の色は、昼（最高気温）の色です。28・31・33℃は疾病管理庁の熱中症の分析、-12℃・33℃（体感）などは気象庁の特報の基準、空気は韓国の PM の等級から。-7℃と15℃の区切り、着る物、外にいる時間は、このサイトの目安です。体感は気象庁の式（冬は気温と風、夏は気温と湿度）。医療の判断ではありません。体調が悪い時は、段階が低くても無理をしないでください。'));
  [['気象庁 特報の基準', 'https://www.weather.go.kr/w/forecast/guide/standard.do'], ['気象庁 体感温度の式', 'https://data.kma.go.kr/climate/windChill/selectWindChillChart.do?pgmNo=111'], ['気象庁 寒波の注意', 'https://www.weather.go.kr/w/hazard/coldwave/safety-guide.do'], ['疾病管理庁 熱中症の分析', 'https://www.kdca.go.kr/bbs/kdca/42/215368/artclView.do'], ['疾病管理庁 冬の血圧', 'https://www.kdca.go.kr/bbs/kdca/42/215075/artclView.do']].forEach(function (x, i) { if (i) p.append('・'); var a = el('a', '', x[0]); a.href = x[1]; a.target = '_blank'; a.rel = 'noopener'; p.append(a); }); box.append(p); return box;
}
sel.addEventListener('change', function () { try { localStorage.setItem(CITY, sel.value); } catch (e) {} load(); }); refresh.addEventListener('click', load);
ready.then(function () { started = true; load(); });
// 開いたままの画面でも古い予報を残さない：30分たつか日付が変わったら読み直す
function check() { if (started && document.visibilityState === 'visible' && !refresh.disabled && (!data || Date.now() - loadedAt > 18e5 || nowIn().slice(0, 10) !== data.current.time.slice(0, 10))) load(); }
document.addEventListener('visibilitychange', check); window.addEventListener('pageshow', function (e) { if (e.persisted) check(); }); setInterval(check, 6e5);
});
openSealed('weather-feel').then(function (x) { if (x && Array.isArray(x.records)) { sealed = x.records; redraws.forEach(function (f) { f(); }); } });
})();
