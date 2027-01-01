// 天気。data-weather="page" は天気のページ（health/weather/）、data-weather="mini" は健康ページの小さい入口
// 気温は韓国 気象庁（worker/kma.js の中継）。取れない時は Open-Meteo → MET Norway に替え、「気象庁の値ではない」と出す
(function () {
'use strict';
var R = window.HibikiOutdoor, V = window.HibikiWeatherView, el = V.el, RELAY = 'https://hibiki-sync.jaykim-can.workers.dev/wx?';
// 公開のコードに書く地域は市まで。本人の場所は暗号の private/weather-place.json（開けた端末だけ、いちばん上に出る）
var cities = { seoul: { name: 'ソウル', lat: 37.5665, lon: 126.978, code: '1114055000', stn: '108' }, busan: { name: '釜山', lat: 35.1796, lon: 129.0756, code: '2611051000', stn: '159' }, tokyo: { name: '東京', lat: 35.6762, lon: 139.6503 }, osaka: { name: '大阪', lat: 34.6937, lon: 135.5023 } };
var CITY = 'hibiki-weather-city-v2', LOOK = 'hibiki-weather-look-v1', LAST = 'hibiki-weather-last-v1', HOUR = 36e5, OLD = 57e4, memo = [], redraws = [], places = [];
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }
function deg(n) { return ok(n) ? Math.round(n) + '℃' : '—'; }
function saved() { try { return localStorage.getItem(CITY) || ''; } catch (e) { return ''; } }
function nowIn() { return new Date(Date.now() + 324e5).toISOString().slice(0, 16); } // 韓国と日本は +9
function dayDiff(a, b) { return Math.round((Date.parse(a + 'T00:00Z') - Date.parse(b + 'T00:00Z')) / 864e5); }
function weekday(date) { return ['日', '月', '火', '水', '木', '金', '土'][new Date(date + 'T00:00Z').getUTCDay()]; }
function openSealed(name) { try { return Promise.resolve(window.HibikiSync && HibikiSync.open ? HibikiSync.open(name) : null).catch(function () { return null; }); } catch (e) { return Promise.resolve(null); } }
// 場所を待つのは2.5秒まで（おそければ、開いた時に切りかえる）
var ready = Promise.race([openSealed('weather-place').then(function (x) { if (x && ok(x.lat) && ok(x.lon) && x.name) { cities.home = x; places.forEach(function (f) { f(); }); } }), new Promise(function (r) { setTimeout(r, 2500); })]);

document.querySelectorAll('[data-weather]').forEach(function (root) {
var mini = root.dataset.weather === 'mini', content = el('div', 'weather-content'), sel = el('select'), busy = false, meaning = el('div'), where = el('p', 'wx-sub'), source = el('p', 'weather-source');
sel.setAttribute('aria-label', '予報の地域'); content.setAttribute('aria-live', 'polite'); content.textContent = '予報を読み込んでいます…';
Object.keys(cities).forEach(function (k) { var o = el('option', '', cities[k].name); o.value = k; if (k === 'home') sel.prepend(o); else sel.append(o); });
sel.value = cities[saved()] ? saved() : 'seoul';
if (!mini) { var kept = ''; try { kept = localStorage.getItem(LOOK); } catch (e) {} V.setLook(kept); }
if (mini) root.append(content); else { var bottom = el('div', 'weather-bottom'); bottom.append(source); root.append(content, bottom); settings(); }
var started = false, retry = 0, calm = 0, later = 0, counter = 0, ctrl, loadedAt = 0, data = null, state = { pick: '', where: '', past: null };
places.push(function () { var o = el('option', '', cities.home.name); o.value = 'home'; sel.prepend(o); if (!saved() || saved() === 'home') { sel.value = 'home'; if (started) load(); } });
redraws.push(function () { if (data) render(); });

// quiet＝開いたままの画面の読み直し。いまの表示と押した所をそのまま残し、取れなければ前の値のまま次を待つ
// 開いた時は、持っている値（この端末 → 中継）を先に出し、裏で最新を取って、なめらかに入れかえる。1時間より古い値は出さない（2026-12-27 本人）
function last(key, value) { try { if (value) localStorage.setItem(LAST, JSON.stringify(value)); else { var x = JSON.parse(localStorage.getItem(LAST) || 'null'); return x && x.key === key && Date.now() - x.at < HOUR && x.at <= Date.now() && x.data.current.time.slice(0, 10) === nowIn().slice(0, 10) ? x : null; } } catch (e) {} return null; }
function keep() { if (data && !mini) last('', { key: sel.value + (cities[sel.value].code || ''), at: loadedAt, data: data, past: state.past, yesterday: state.yesterday, today: state.today }); }
// 新しい値に入れかえる。急に変えず、1秒ほどで移る（動きを減らす設定の人には、すぐ）
function swap(fresh) {
  var c = cities[sel.value], sun = R.sun(nowIn().slice(0, 10), c.lat, c.lon); data.current.rise = data.current.rise || sun.rise; data.current.set = data.current.set || sun.set; var high = R.solar(data.current.time, c.lat, c.lon); data.current.alt = high.alt; data.current.az = high.az;
  var move = !fresh && !mini && V.shift && V.shift(content); render(); if (move) { move(); calm = Date.now() + 1100; } keep();
}
function soon() { clearTimeout(later); later = setTimeout(function () { if (data) { render(); keep(); } }, Math.max(0, calm - Date.now())); }
function load(quiet) {
  var id = ++counter, c = cities[sel.value], again2 = false; if (ctrl) ctrl.abort(); ctrl = new AbortController(); var own = ctrl, timer = setTimeout(function () { own.abort(); }, 25000);
  busy = true; clearTimeout(retry); if (!quiet) { data = null; state = { pick: '', where: '', past: null }; var had = last(sel.value + (c.code || '')); if (had) { data = had.data; loadedAt = had.at; state.past = had.past || null; state.yesterday = had.yesterday; state.today = had.today; swap(true); if (Date.now() - loadedAt < OLD && (had.past || mini || !c.stn)) { clearTimeout(timer); busy = false; return; } quiet = true; } else content.textContent = '予報を読み込んでいます…'; }
  function json(u) { return fetch(u, { signal: own.signal, cache: 'no-store' }).then(function (r) { if (!r.ok) throw Error('network'); return r.json(); }); }
  function spare() {
    return json('https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lon + '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,visibility,snowfall,snow_depth&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=7')
      .then(function (d) { if (!d.current || !d.hourly || !d.daily) throw Error('missing'); d.source = 'Open-Meteo'; return d; })
      .catch(function (e) { if (own.signal.aborted) throw e; return json('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + c.lat.toFixed(2) + '&lon=' + c.lon.toFixed(2)).then(R.fromMet); });
  }
  (c.code ? json(RELAY + 'code=' + c.code + (quiet ? '&new=1' : '')).then(function (j) { var d = R.fromKma(j); d.age = j.age || 0; return d; }).catch(function (e) { if (own.signal.aborted) throw e; return spare(); }) : spare()).then(function (d) {
    if (id !== counter) return; if (d.current.time.slice(0, 10) !== nowIn().slice(0, 10)) { if (d.age && !quiet) { again2 = true; return; } throw Error('stale'); }
    var fresh = !data; data = d; loadedAt = Date.now() - (d.age || 0) * 1000; again2 = Date.now() - loadedAt > OLD; swap(fresh);
    json('https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + c.lat + '&longitude=' + c.lon + '&hourly=pm2_5,pm10&timezone=Asia%2FSeoul&forecast_days=5').then(function (a) { if (id !== counter || !a.hourly) return; ['pm2_5', 'pm10'].forEach(function (k) { d.hourly[k] = d.hourly.time.map(function (t) { return a.hourly[k][a.hourly.time.indexOf(t)]; }); }); soon(); }).catch(function () {});
    if (!mini && c.stn) json(RELAY + 'stn=' + c.stn).then(function (p) { if (id !== counter || !p.days) return; state.past = p.days; state.yesterday = p.yesterday; state.today = p.today && { date: nowIn().slice(0, 10), hours: p.today }; soon(); }).catch(function () {});
  }).catch(function (e) { if (id !== counter || (quiet && data && Date.now() - loadedAt < 36e5)) return; loadedAt = 0; data = null; content.textContent = e && e.message === 'stale' ? '今日の予報を待っています。自動で読み直します。' : '予報を取得できません。つながったら、自動で読み直します。'; if (mini) content.append(' ', link('天気のページをひらく')); retry = setTimeout(check, 1e4); }).finally(function () { clearTimeout(timer); if (id === counter) { busy = false; if (again2) load(true); } });
}
function link(text) { var a = el('a', '', text); a.href = root.dataset.href || 'weather/'; return a; }

function miniCard(n, x) { var b = R.band(n.temperature_2m), a = V.paint(link(''), b), t = el('span', 'wx-mini-text'); a.className += ' wx-mini'; t.append(el('small', '', '天気'), el('strong', '', (R.band(n.temperature_2m) || {}).name || '')); a.append(t, el('b', '', deg(n.temperature_2m)), el('span', 'wx-mini-go', '›')); return a; }
// いちばん上は2つだけ：大きい気温と言葉1つ（今日降る日だけ、その下に1行）。ほかは押した先（今日のくわしい説明）へ
function answer(n, x, note, open) {
  var t = n.temperature_2m, b = R.band(t), why = x.why || [], box = el('button', 'wx-now'), danger = x.level >= 3 && ['雷', '強い風'].indexOf(why[0]) >= 0 ? '、' + why[0] : ''; // 色でも背景でも伝わらない危険だけ、言葉を足す
  var num = el('b', '', String(Math.round(t)).replace('-', '−')); num.append(el('i', '', '°')); box.type = 'button'; box.append(num, el('span', '', (b ? b.name : '') + danger)); var line = el('small'); note.forEach(function (x) { var one = el('em'); one.append(V.mark(/雨か雪/.test(x) ? 'mix' : /雪/.test(x) ? 'snow' : /雨/.test(x) ? 'rain' : 'wind'), el('u', '', x)); line.append(one); }); if (note.length) box.append(line); box.setAttribute('aria-label', 'いま ' + Math.round(t) + '度、' + (b ? b.name : '') + danger + '、' + V.sceneOf(n).word + (note.length ? '。' + note.join('。') : '') + '。今日のくわしい説明を開く'); box.addEventListener('click', open); return box;
}
function render() {
  var d = data, h = d.hourly, n = d.current, D = d.daily, c = cities[sel.value], today = n.time.slice(0, 10), L = R.lines(memo), i = Math.max(0, h.time.findIndex(function (t) { return t.slice(0, 13) === n.time.slice(0, 13); })), days = {}, week = [], last = today;
  [['pm2_5', 'pm25'], ['pm10', 'pm10']].forEach(function (k) { if (ok(n[k[1]])) (h[k[0]] = h[k[0]] || [])[i] = n[k[1]]; }); // いまの空気は、気象庁のページに出る実測を先に使う
  var now = R.hour(h, i, L);
  document.dispatchEvent(new CustomEvent('hibiki-weather', { detail: { t: n.temperature_2m, h: n.relative_humidity_2m, name: c.name } }));
  (state.past || []).forEach(function (p) { if (p.date < today) days[p.date] = { date: p.date, min: p.min, max: p.max }; });
  var y = state.yesterday, yd = new Date(Date.parse(today) - 864e5).toISOString().slice(0, 10); if (y && y.date === yd) days[yd] = Object.assign({ min: y.min, max: y.max }, days[yd], { date: yd, hours: y.hours }); y = days[yd];
  D.time.forEach(function (date, q) { var k = dayDiff(date, today), min = D.temperature_2m_min[q], max = D.temperature_2m_max[q]; if (k < 0 || !ok(min) || !ok(max)) return; var x = R.day(h, date, L, n.time) || { level: now.level, why: now.why }; x.date = date; x.k = k; x.min = min; x.max = max; x.pop = D.precipitation_probability_max[q]; x.wetKind = D.wet_code ? V.kindOf(D.wet_code[q]) : ''; x.far = k >= 3; days[date] = x; last = date; if (k <= 6) week.push(x); }); // 7日より先はカレンダーだけに出す
  var first = days[today] || now; if (now.level > first.level) first = { level: now.level, why: now.why, better: first.better };
  if (mini) { content.replaceChildren(miniCard(n, first)); return; }
  // 昨日との差は、並んだ列と同じ数字（昼の気温）で出す
  var gap = y && week[0] && week[0].k === 0 ? Math.round(week[0].max) - Math.round(y.max) : null;
  function name(date) { var k = dayDiff(date, today); return k === 0 ? '今日' : k === 1 ? '明日' : k === -1 ? 'きのう' : Number(date.slice(5, 7)) + '月' + Number(date.slice(8)) + '日（' + weekday(date) + '）'; }
  function short(x) { return x.k === 0 ? '今日' : x.k === 1 ? '明日' : weekday(x.date) + '曜'; }
  function pick(where) { return function (date) { state = Object.assign(state, state.pick === date && state.where === where ? { pick: '', where: '' } : { pick: date, where: where }); again(where); }; }
  // くわしい説明は、押した所のすぐ下に出す（もう一度押すと閉じる）
  function info(where) { return state.where === where && days[state.pick] ? [dayInfo(days[state.pick], name(state.pick), h, L, state.pick === today ? i : -1, n.rise, state.pick === today && ok(gap) ? (gap ? '昼は ' + Math.abs(gap) + '° ' + (gap < 0 ? '低い' : '高い') : '昼は同じ') : '', function () { pick(where)(state.pick); })] : []; }
  var evening = Number(n.time.slice(11, 13)) >= 18; // 夜に知りたいのは、次に出る明日の寒さ
  var list = week.map(function (x) { return { date: x.date, week: x.k === 0 ? '今日' : x.k === 1 && evening ? '明日' : weekday(x.date), label: x.k === 0 ? '今日' : x.k === 1 ? '明日' : Number(x.date.slice(8)) + '日', min: x.min, max: x.max, level: x.level, far: x.far, wet: wetOf(h, x), main: x.k === (evening ? 1 : 0) }; }); if (y) list.unshift({ date: yd, week: 'きのう', label: 'きのう', min: y.min, max: y.max, past: true });
  var fig = V.week({ label: 'きのうから1週間の気温の範囲。縦が気温（℃）', selected: state.pick, onPick: pick('top'), days: list }); fig.dataset.at = 'top';
  var cal = V.calendar({ days: days, today: today, selected: state.pick, last: last, onPick: pick('cal') }); cal.dataset.at = 'cal';
  // カレンダーはいつも開いておく（2026-12-27 本人）
  var open = el('section', 'wx-calbox'); open.append(cal); info('cal').forEach(function (e) { open.append(e); });
  meaning.replaceChildren(V.legend(week));
  var first2 = el('h2', 'wx-hide', '1週間の気温。日を押すとくわしく');
  var parts = [answer(n, first, [rainToday(h, i, n, week, today), painful(h, i, L)].filter(Boolean), function () { pick('top')(today); }), first2, fig].concat(info('top'), hourStrip(h, i, n, week, today), open); content.replaceChildren.apply(content, parts); paintSky();
  // 出どころは短い1行だけ。場所・観測所の説明は「開発」の中（2026-12-27 本人）
  source.textContent = (d.kma ? '韓国 気象庁 ' : (c.code ? '気象庁が取れないため ' : '') + d.source + ' ') + n.time.slice(11, 16); where.textContent = c.name + '、' + Number(n.time.slice(5, 7)) + '月' + Number(n.time.slice(8, 10)) + '日 ' + n.time.slice(11, 16) + (c.note && d.kma ? '。' + c.note : '');
}
// 描き直しても、押した場所が動かないようにする
function paintSky() { var a = content.querySelector('.wx-now'); if (data && a) V.sky(data.current, a.getBoundingClientRect().bottom + window.scrollY); }
var wide = window.innerWidth >= 800; if (!mini) window.addEventListener('resize', function () { if (data && wide !== (wide = window.innerWidth >= 800)) render(); else paintSky(); });
function again(where) { var q = '[data-at="' + where + '"]', a = content.querySelector(q), y = a && a.getBoundingClientRect().top; render(); var b = content.querySelector(q); if (a && b) window.scrollBy(0, b.getBoundingClientRect().top - y); }
// 日を押した先：昼と朝 → 時間ごとの線 → 要る事だけの短い表（文を並べない）
function dayInfo(x, name, h, L, nowAt, rise, extra, close) {
  var box = el('div', 'wx-day-info'), head = el('div', 'wx-info-head'), shut = el('button', '', '×'), pair = el('div', 'wx-pair'), rows = el('dl', 'wx-rows'), today = nowAt >= 0, at = function (k) { return h[k] ? h[k][nowAt] : null; }, hours = x.hours || [];
  box.setAttribute('aria-live', 'polite'); shut.type = 'button'; shut.setAttribute('aria-label', '閉じる'); shut.addEventListener('click', close); head.append(el('h3', '', name), shut); box.append(head);
  [['最高', x.max], ['最低', x.min]].forEach(function (p) { var b = R.band(p[1]), c = el('div'); c.append(el('small', '', p[0]), el('b', '', Math.round(p[1]) + '°'), V.paint(el('span', 'wx-chip', b.name), b)); pair.append(c); }); box.append(pair);
  // 今日は「いまから24時間」。ほかの日は0〜23時
  if (!hours.length) h.time.forEach(function (time, i) { if ((today ? i < nowAt || i > nowAt + 24 : time.slice(0, 10) !== x.date) || (h.est && h.est[i]) || !ok(h.temperature_2m[i])) return; var q = R.hour(h, i, L); q.hr = Number(time.slice(11, 13)); hours.push(q); });
  if (!today && hours.length > 3) { var out = el('p', 'wx-read', today ? 'これから24時間' : '時間ごとの気温'); box.append(out, V.hourly({ label: name + 'の時間ごとの気温', hours: hours, now: today, onRead: function (q) { out.textContent = q.hr + '時 ' + Math.round(q.t) + '°' + (ok(q.f) && Math.round(q.f) !== Math.round(q.t) ? '（体感 ' + Math.round(q.f) + '°）' : ''); } })); }
  function row(k, v) { if (v) rows.append(el('dt', '', k), el('dd', '', v)); }
  if (today) { var q = R.hour(h, nowAt, L), pm = at('pm2_5'), wind = at('wind_speed_10m'); row('いまの体感', Math.round(q.f) + '°' + (ok(wind) ? '（風 ' + Math.round(wind) + 'm/s）' : '')); }
  row('きのうとの差', extra);
  if (x.level !== undefined) {
    var am = half(h, x.date, '09'), pm2 = half(h, x.date, '15'), sky = am && pm2 && am !== pm2 ? '午前 ' + am + '、午後 ' + pm2 : pm2 || am, fall = '';
    if (today) sky = rest(h, x.date, nowAt);
    // 9時と15時に出ない雨・雪は、降りはじめの時刻で足す
    if (!/雨|雪/.test(sky)) h.time.forEach(function (time, i) { var k = h.weather_code[i] === 66 ? '雨か雪' : { rain: '雨', snow: '雪' }[V.kindOf(h.weather_code[i])]; if (k && !fall && time.slice(0, 10) === x.date && (!today || i >= nowAt)) fall = Number(time.slice(11, 13)) + '時から' + k; });
    row('天気', fall && Number(fall.split('時')[0]) < 9 ? [fall, sky].filter(Boolean).join('、') : [sky, fall].filter(Boolean).join('、'));
    var wetDay = wetOf(h, x); if (wetDay) row((today ? 'これからの' : '') + WETWORD[wetDay.kind] + 'の量', amount(wetDay));
    if (ok(x.pop) && x.pop >= 30) row('雨・雪の確率', x.pop + '%');
    row('体への負担', R.LEVELS[x.level].name + (x.why.length ? '（' + x.why.slice(0, 2).join('、') + '）' : ''));
    row('着る物', R.wear(R.main(x.min, x.max)));
    row('気をつける', x.why.slice(0, 2).map(function (k) { return k === '寒さ' ? '' : R.TIPS[k]; }).filter(function (k, q, all) { return k && all.indexOf(k) === q; }).join('。'));
    if (today && ok(pm)) row('空気', (pm < 16 ? 'よい' : pm < 36 ? 'ふつう' : pm < 76 ? '悪い' : 'とても悪い') + '（PM2.5 ' + Math.round(pm) + '）');
    if (rise) row('日の出', Number(rise.slice(0, 2)) + ':' + rise.slice(3) + 'ごろ');
  }
  if (rows.children.length) box.append(rows);
  if (x.far) box.append(el('p', 'wx-sub', '先の予報なので、変わることがある'));
  if (x.why && x.why.indexOf('寒さ') >= 0 && x.level >= 2) { var aid = el('details', 'wx-more'), ol = el('ol'); aid.append(el('summary', '', '指や耳が痛い時、白い時')); ['すぐ屋内に入る', 'ぬれた物をはずす', '38〜42℃のお湯であたためる', 'こすらない', '感覚がもどらない時は、すぐ病院に行く'].forEach(function (w) { ol.append(el('li', '', w)); }); aid.append(ol); box.append(aid); }
  return box;
}
var WETWORD = { rain: '雨', snow: '雪', mix: '雨か雪' };
var WORD = { 0: '晴れ', 1: '晴れ', 2: '晴れ時々くもり', 3: 'くもり', 45: '霧', 48: '霧', 61: '小雨', 63: '雨', 65: '大雨', 66: '雨か雪', 71: '小雪', 73: '雪', 75: '大雪', 80: 'にわか雨', 85: 'にわか雪', 95: '雷雨' };
function half(h, date, hh) { var j = h.time.indexOf(date + 'T' + hh + ':00'), c = j < 0 ? null : h.weather_code[j]; return !ok(c) ? '' : WORD[c] || { rain: '雨', snow: '雪' }[V.kindOf(c)] || 'くもり'; }
// 今日の、これからの天気。過ぎた午前や午後は出さない（午後3時を過ぎると、行ごと消えていた。2027-01-01）
function rest(h, date, nowAt) {
  var list = [['午前', '09'], ['午後', '15'], ['夜', '21']].map(function (p) { return h.time.indexOf(date + 'T' + p[1] + ':00') >= nowAt ? [p[0], half(h, date, p[1])] : []; }).filter(function (p) { return p[1]; });
  if (!list.length) { var w = half(h, date, h.time[nowAt].slice(11, 13)); return w && 'いま ' + w; }
  return list.every(function (p) { return p[1] === list[0][1]; }) && list.length > 1 ? list[0][1] : list.map(function (p) { return p.join(' '); }).join('、');
}
// 雨か雪の予報がある日（0〜24時。朝早い雪も道に残る）、または確率60%以上の日。印の数は1日の合計の量（今日は、これから降る分）
function wetOf(h, x) {
  var kind = '', mm = 0, cm = 0, peak = 0, seen = {}; h.time.forEach(function (t, i) { var k = V.kindOf(h.weather_code[i]); if (t.slice(0, 10) !== x.date || (k !== 'snow' && k !== 'rain')) return; if (k === 'snow' || !kind) kind = k; seen[h.weather_code[i] === 66 ? 'mix' : k] = 1; mm += h.precipitation[i] || 0; cm += h.snowfall && h.snowfall[i] || 0; peak = Math.max(peak, h.precipitation[i] || 0); });
  if (seen.mix || seen.rain && seen.snow) return { kind: 'mix', level: Math.max(R.dayWet('snow', mm, cm, peak), R.dayWet('rain', mm, cm, peak)), mm: mm, cm: cm };
  return kind ? { kind: kind, level: R.dayWet(kind, mm, cm, peak), mm: mm, cm: cm } : x.pop >= 60 ? { kind: x.wetKind === 'snow' || x.wetKind === 'rain' ? x.wetKind : x.max < 2 ? 'snow' : 'rain', level: 0 } : null;
}
// 「約2cm（ふつう）」。量の予報がない日は出さない
function amount(w) { var v = w && w.level ? w.kind === 'snow' && w.cm ? w.cm : w.mm : 0; return v ? (v < 1 ? '1' : '約' + Math.round(v)) + (w.kind === 'snow' && w.cm ? 'cm' : 'mm') + (v < 1 ? '未満' : '') + '（' + R.DAYWET[w.level] + '）' : ''; }
// 雨か雪の時間は、雪の量の予報があれば雪、なければ雨の量で出す
function base(h, i, kind) { return kind !== 'mix' ? kind : h.snowfall && h.snowfall[i] ? 'snow' : 'rain'; }
function levelAt(h, i, kind) { kind = base(h, i, kind); return R.wetLevel(kind, h.precipitation[i], h.snowfall ? h.snowfall[i] : 0); }
// 今日降る日だけ「18時から雪」、降っている時は「19時に雪がやむ」
function rainToday(h, i, n, week, today) {
  var f = nextWet(h, i, n, week, today), word = f && WETWORD[f.kind], at = function (q) { return h.time[q] && h.time[q].slice(0, 10) === today ? Number(h.time[q].slice(11, 13)) + '時' : ''; };
  if (!f || f.from === undefined || !at(f.from)) return ''; return f.from > i ? at(f.from) + 'から' + word : at(f.to + 1) ? at(f.to + 1) + 'に' + word + 'がやむ' : '夜まで' + word;
}
// 風で寒さがきつい時だけ「風で痛い寒さ」。記録から決めた線があればそれを、なければ -7℃以下で風5m/s以上
function painful(h, i, L) { var t = h.temperature_2m[i], w = h.wind_speed_10m[i]; return ok(t) && ok(w) && t <= (L && ok(L.pain) ? L.pain : -6.5) && w >= (L && L.wind || 5) ? '風で痛い寒さ' : ''; }
// 設定（2026-12-27 本人「設定ボタンをもうけて」）：右上の歯車から開く。見た目・地域・ホーム画面に置く。選んだ物はこの端末に残る
function settings() {
  var open = el('button', 'wx-gear'), box = el('dialog', 'wx-settings'), head = el('div', 'wx-info-head'), close = el('button', '', '×'), row = el('div', 'wx-looks'), area = el('label', 'wx-area');
  open.type = close.type = 'button'; open.setAttribute('aria-label', '設定'); open.title = '設定'; close.setAttribute('aria-label', '閉じる'); box.setAttribute('aria-label', '設定');
  open.append(V.gear()); head.append(el('h2', '', '設定'), close); area.append(el('span', '', '地域'), sel);
  V.LOOKS.forEach(function (x) { var b = el('button', 'wx-look ' + x.id); b.type = 'button'; b.append(el('i'), el('span', '', x.name)); b.addEventListener('click', function () { try { localStorage.setItem(LOOK, x.id); } catch (e) {} V.setLook(x.id); chosen(); if (data) render(); }); row.append(b); });
  function chosen() { V.LOOKS.forEach(function (x, k) { row.children[k].setAttribute('aria-pressed', String(document.body.dataset.look === x.id)); }); }
  // 奥の「開発」：色の根拠・基準・出どころ・更新の間隔。ふだんは見えない（2026-12-27 本人）。本人の場所や感じ方は書かない
  var dev = el('div', 'wx-dev'), into = el('button', 'wx-into', '開発'), back = el('button', 'wx-into back', '設定にもどる'), front = el('div'); dev.hidden = true; into.type = back.type = 'button';
  function turn(on) { front.hidden = on; dev.hidden = !on; box.scrollTop = 0; if (on && !dev.children.length) dev.append(back, meaning, el('h3', '', 'いま出している値'), where, devPage()); (on ? back : into).focus(); } into.addEventListener('click', function () { turn(true); }); back.addEventListener('click', function () { turn(false); });
  var signs = el('details', 'wx-more'); signs.append(el('summary', '', '印の意味'), marks());
  chosen(); front.append(el('h3', '', '見た目'), row, area, signs, home(), into); box.append(head, front, dev);
  open.addEventListener('click', function () { box.showModal(); }); close.addEventListener('click', function () { box.close(); }); box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  root.append(open, box);
}
// その時刻に降る物。いまの時刻だけは、予報でなく観測した天気で見る
function wetAt(h, j, i, n) { var k = j === i ? V.sceneOf(n).kind : h.est && h.est[j] ? '' : V.kindOf(h.weather_code[j]); return k === 'rain' || k === 'snow' ? (j === i ? n.weather_code : h.weather_code[j]) === 66 ? 'mix' : k : ''; }
// 1時間の量：「2cm」「4mm」、1未満は「少し」
function hourAmount(h, j, kind) { kind = base(h, j, kind); var cm = h.snowfall && h.snowfall[j] || 0, mm = h.precipitation[j] || 0, v = kind === 'snow' ? cm : mm; return v >= 1 ? Math.round(v) + (kind === 'snow' ? 'cm' : 'mm') : cm || mm ? '少し' : ''; }
// つぎに降る1回：始まり from・終わり to（時刻の番号）と「明日 3時から雪。9時にやむ」。3時間までの切れ目はつづきとみる。降らない時は null
function nextWet(h, i, n, week, today) {
  var a = i, z, j, seen = {}, kind, later, word, name = function (q) { var d = h.time[q].slice(0, 10), k = dayDiff(d, today); return k === 0 ? '' : dayName(d, today) + ' '; }, at = function (q) { return Number(h.time[q].slice(11, 13)) + '時'; };
  while (a < h.time.length && !wetAt(h, a, i, n)) a++;
  if (a >= h.time.length) { later = week.filter(function (x) { return x.k && wetOf(h, x); })[0]; return later ? { kind: wetOf(h, later).kind, text: dayName(later.date, today) + 'に' + WETWORD[wetOf(h, later).kind] + '。時刻はまだ出ていない' } : null; }
  for (z = j = a; j < h.time.length && j - z <= 3 && j - a < 24; j++) if (wetAt(h, j, i, n)) { z = j; seen[wetAt(h, j, i, n)] = 1; }
  kind = seen.mix || seen.rain && seen.snow ? 'mix' : seen.snow ? 'snow' : 'rain'; word = WETWORD[kind];
  return { kind: kind, from: a, to: z, text: (a === i ? 'いま' + word : name(a) + at(a) + 'から' + word) + (z + 1 < h.time.length && !(h.est && h.est[z + 1]) && z - a < 23 ? '。' + (h.time[z + 1].slice(0, 10) !== h.time[a].slice(0, 10) ? name(z + 1) : '') + at(z + 1) + 'にやむ' : '') };
}
function dayName(d, today) { var k = dayDiff(d, today); return k === 1 ? '明日' : weekday(d) + '曜'; }
// 1時間ごと：今日の0時から、いまの24時間先まで（つぎの雪・雨がその先なら、終わるまで。48時間まで）。開いた時は、いまの時刻が左（2026-12-27 本人「6こくらい」「絶対時間」）
function hourStrip(h, i, n, week, today) {
  var fall = nextWet(h, i, n, week, today), far = fall && fall.from !== undefined && fall.from - i <= 44 ? Math.min(48, Math.max(24, fall.to + 1 - i)) : 24, start = -1;
  var box = el('section', 'wx-day24'), hours = [], at = Number(n.time.slice(11, 13)), up = Number(n.rise.slice(0, 2)) + n.rise.slice(3) / 60, down = Number(n.set.slice(0, 2)) + n.set.slice(3) / 60, dark = function (hr) { return hr < up || hr > down; };
  if (state.today && state.today.date === today) state.today.hours.forEach(function (x) { if (x.hr < at) hours.push({ hr: x.hr, t: x.t, past: true, night: dark(x.hr) }); });
  var first = hours.length, next = R.sun(new Date(Date.parse(today + 'T00:00Z') + 864e5).toISOString().slice(0, 10), cities[sel.value].lat, cities[sel.value].lon), all = [], first2 = 0, tomorrow = false;
  for (var j = i; j < h.time.length && j <= i + far; j++) { if ((h.est && h.est[j]) || !ok(h.temperature_2m[j])) continue; var hr = Number(h.time[j].slice(11, 13)), k = j === i ? V.sceneOf(n).kind : V.kindOf(h.weather_code[j]), wet = wetAt(h, j, i, n); hours.push({ hr: hr, t: h.temperature_2m[j], now: j === i, next: !hr && j > i ? dayName(h.time[j].slice(0, 10), today) : '', night: dark(hr), sky: k, high: dark(hr) ? 0 : Math.sin(Math.PI * (hr - up) / (down - up)), wet: wet, wind: h.wind_speed_10m[j], bar: base(h, j, wet), much: wet ? base(h, j, wet) === 'snow' && h.snowfall && h.snowfall[j] || h.precipitation[j] || 0 : 0, amount: wet ? hourAmount(h, j, wet) : '', starts: fall && j === fall.from }); }
  // 日の出・日の入りを、その時刻の間に入れる（明日の分は計算した明日の時刻）
  hours.forEach(function (x, q) {
    if (x.next) tomorrow = true; var was = hours[q - 1], t = tomorrow ? next : n;
    if (was) [['up', t.rise], ['down', t.set]].forEach(function (e) { var m = Number(e[1].slice(0, 2)) + e[1].slice(3) / 60; if (!x.next && was.hr <= m && m < x.hr) { all.push({ edge: e[0], at: e[1].replace(/^0/, ''), t: (was.t + x.t) / 2, past: x.past }); if (q <= first) first2++; } });
    all.push(x);
  }); hours = all; first += first2;
  // つぎの雪・雨が、見えている所より先の時だけ、その列に「23時から雪」を出す。押すとそこまで動き、見えたら消える
  var line = ''; if (fall) { hours.forEach(function (x, q) { if (x.starts) start = q; }); line = el(start < 0 ? 'p' : 'button', 'wx-next'); if (start >= 0) line.type = 'button'; line.append(V.mark(fall.kind), el('span', '', start < 0 ? fall.text : fall.text.split('。')[0])); if (start >= 0) line.append(el('i', '', '›')); }
  if (hours.length - first < 4) { if (line) box.append(line); return line ? box : ''; }
  var row = V.strip({ label: '1時間ごとの気温。横に動かせます', hours: hours }), moved = false; box.append(el('h2', '', '1時間ごと'), row, line);
  function seen() { if (start >= 0) line.hidden = (start + .6) * row.col < row.scrollLeft + row.clientWidth; }
  if (start >= 0) line.addEventListener('click', function () { row.scrollTo({ left: (start - 1) * row.col, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  requestAnimationFrame(function () { row.scrollLeft = state.slid === undefined ? first * row.col : state.slid + first * row.col; seen(); requestAnimationFrame(function () { moved = true; }); }); // 位置は、いまの時刻から数えて覚える
  row.addEventListener('scroll', function () { seen(); if (moved && row.isConnected) state.slid = row.scrollLeft - first * row.col; }, { passive: true }); return box;
}
// ホーム画面から1回で開くための手順（もうホーム画面から開いている時と、PCでは出さない）
function home() {
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone || !window.matchMedia('(pointer: coarse)').matches) return '';
  var box = el('details', 'wx-more'), ol = el('ol'); box.append(el('summary', '', 'ホーム画面に置く')); ['Chrome：右上の「⋮」→「ホーム画面に追加」', 'サムスンのブラウザ：右下の「≡」→「ページを追加」→「ホーム画面」', '「追加」を押すと「天気」のアイコンができる'].forEach(function (t) { ol.append(el('li', '', t)); }); box.append(ol); return box;
}
// 開発のページ。根拠は 強い・弱い・文化で変わる に分けて書く。文を直す時は出どころも確かめる
function devPage() {
  var box = el('div'), Q = 'https://doi.org/';
  function part(title, list) { box.append(el('h3', '', title)); var ul = el('ul'); list.forEach(function (x) { var li = el('li', '', x[0]); (x[1] || []).forEach(function (a, i) { li.append(i ? '、' : '（'); var e = el('a', '', a[0]); e.href = a[1]; e.target = '_blank'; e.rel = 'noopener'; li.append(e); }); if (x[1]) li.append('）'); ul.append(li); }); box.append(ul); }
  var jma = ['気象庁（日本）の配色指針', 'https://www.jma.go.jp/jma/kishou/info/colorguide/HPColorGuide_202007.pdf'], nws = ['米国 HeatRisk', 'https://www.weather.gov/media/aly/FactSheets/Understanding-HeatRisk.pdf'], cra = ['Crameri 2020', Q + '10.1038/s41467-020-19160-7'], ho = ['Ho 2014', Q + '10.1371/journal.pone.0091854'], koe = ['Koenderink 2024', Q + '10.1167/jov.24.7.5'];
  part('色：根拠がしっかりしている', [['赤と橙は暑い、青は寒いと、すばやく結びつく', [ho]], ['寒いほど濃い青、暑いほど橙から赤。気象機関も同じ並び', [jma]], ['明るい地では、濃い色ほど「多い・強い」と読まれやすい', [['Sibrel 2020', Q + '10.1167/jov.20.12.7']]], ['色だけに頼らない。男性の約8%は色の見え方が違うので、数字・棒の高さ・言葉も使う', [cra]], ['いちばん危険な暑さは赤紫。米国と日本の気象機関も、赤の上に置く', [nws, jma]]]);
  part('色：根拠が弱い、このサイトの判断', [['凍える＝青紫。「冷たい」の中心は青緑で、紫と冷たさの結びつきは弱い。濃い青のさらに先の段階として使い、言葉も付ける', [koe]], ['心地よい＝緑。危険が少ない印としての習慣で、緑が体によいという意味ではない', [nws]], ['7つの区切りのうち、-7・8・15℃は人の感じ方の目安']]);
  part('色：人と文化で変わる', [['30人の調査で、約3分の1は、色の暖かさ・冷たさの感じ方が共通の型に合わなかった', [koe]], ['赤を「いちばん暑い」と読むのは多くの人に共通。年上のバングラデシュ系の人は、色を危険の順に使わなかった（28人の聞きとり）', [['Tang 2015', Q + '10.1371/currents.dis.775c310222d5829cb29b7a414370ca50']]]]);
  part('色にできないこと', [['画面の色で体は暖まらない。赤い照明と青い照明で、温度の感じ分けは変わらなかった（26人、要旨で確認）', [['Battistel 2024', Q + '10.1038/s41598-024-71784-7']]], ['色で健康がよくなるとは書かない。夜は画面を暗めにするほうが眠りによい', [['Brown 2022', Q + '10.1371/journal.pbio.3001571']]]]);
  part('見え方', [['文字と背景の明るさの比は7以上'], ['隣どうしの色が、赤と緑を見分けにくい型でも分かれるように計算で選んだ。まれな青黄の型では、肌寒いと心地よいが近い'], ['1日の色は、棒の高さと同じ気温の色。昼＝最高、朝＝最低']]);
  part('判定の基準', [['暑さ 28・31・33℃：熱中症が増える気温', [['疾病管理庁の分析', 'https://www.kdca.go.kr/bbs/kdca/42/215368/artclView.do']]], ['体への負担：寒波・猛暑・強風・大雨の特報の基準', [['韓国 気象庁', 'https://www.weather.go.kr/w/forecast/guide/standard.do']]], ['体感：冬は気温と風、夏は気温と湿度', [['韓国 気象庁の式', 'https://data.kma.go.kr/climate/windChill/selectWindChillChart.do?pgmNo=111']]], ['寒い時の注意', [['韓国 気象庁', 'https://www.weather.go.kr/w/hazard/coldwave/safety-guide.do'], ['疾病管理庁', 'https://www.kdca.go.kr/bbs/kdca/42/215075/artclView.do']]], ['空気は韓国の PM の等級。着る物はこのサイトの目安'], ['雪5cmは大雪注意報の量。ほかの量の境目はこのサイトの目安'], ['医療の判断ではない。体調が悪い時は、負担が「なし」でも無理をしない']]);
  part('1時間ごと', [['過ぎた時間は観測した値、いまから先は予報。予報の発表のすぐあとで次の1〜2時間がまだない時は、前後の気温の間の値。過ぎた時間の空の印は、観測がないので出さない'], ['上の帯は空の色。昼の青、日の出と日の入りの橙、夜の紺。雲、雨、雪の時は灰色に寄せる'], ['帯の中の白い風の線は、風が5m/s以上の時間だけ。5m/sで1本、7m/sで2本、9m/sで3本'], ['帯の中の棒は、1時間に降る量。雪は5cm、雨は20mmでいちばん高くなる。少ない量も見えるように、低いほうを広げてある'], ['下の線は気温。線の色は、感じ方の7色']]);
  part('空の絵', [['太陽の高さと向き：地域と時刻から計算。低い時は橙、高い時は白い光'], ['雲の量：ソウルと釜山は、気象庁の観測所で1時間ごとに測った値（0〜10）。ほかの地域と、値がない時は予報から'], ['日差しの強さ：太陽の高さと雲の量からの見積もり。測った日射量ではない', [['雲と日射の式 Kasten 1980', Q + '10.1016/0038-092X(80)90391-6']]]]);
  part('データ', [['いまの気温・湿度・風：韓国 気象庁の観測'], ['更新：見ている間は10分ごと。開いた時は、1時間以内に取った値を先に出し、最新が届いたら入れかえる。だれが見たかは記録しない'], ['予報：韓国 気象庁。取れない時は Open-Meteo、その次に MET Norway'], ['先の空気：Open-Meteo'], ['文字：Figtree、Hanken Grotesk、Barlow、Zen Kaku Gothic New（OFL）']]);
  return box;
}
// 印の意味（設定の中）
function marks() {
  var box = el('ul', 'wx-key'); [[['snow'], '少し：雪1cm未満、雨10mm未満'], [['snow', 'snow'], 'ふつう'], [['snow', 'snow', 'snow'], '多い：雪5cm以上、雨30mm以上'], [['mix'], '雨か雪'], [['snow maybe'], '降りそう。量の予報はまだない'], [['wind'], '風。空の線が多いほど強い（1時間ごとは 5m/s から）']].forEach(function (x) { var li = el('li'), m = el('span', 'wx-marks'); x[0].forEach(function (k) { m.append(V.mark(k)); }); li.append(m, el('span', '', x[1])); box.append(li); }); return box;
}
sel.addEventListener('change', function () { try { localStorage.setItem(CITY, sel.value); } catch (e) {} load(); });
ready.then(function () { started = true; load(); });
// 開いたままの画面でも古い予報を残さない：10分たつか日付が変わったら読み直す（気象庁の実測は10分ごと）
function check() { if (started && document.visibilityState === 'visible' && !busy && (!data || Date.now() - loadedAt > OLD || nowIn().slice(0, 10) !== data.current.time.slice(0, 10))) load(!!data && Date.now() - loadedAt < HOUR && nowIn().slice(0, 10) === data.current.time.slice(0, 10)); }
document.addEventListener('visibilitychange', check); window.addEventListener('pageshow', function (e) { if (e.persisted) check(); }); setInterval(check, 6e4); window.addEventListener('online', check);
});
// 本人がチャットで言った寒さの感じ方（非公開のメモの写し）。段階をきびしくするのにだけ使い、画面には出さない
openSealed('weather-feel').then(function (x) { if (x && Array.isArray(x.records)) { memo = x.records; redraws.forEach(function (f) { f(); }); } });
})();
