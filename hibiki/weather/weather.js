// 天気。data-weather="page" は天気のページ（health/weather/）、data-weather="mini" は健康ページの小さい入口
// 気温は韓国 気象庁（worker/kma.js の中継）。取れない時は Open-Meteo → MET Norway に替え、「気象庁の値ではない」と出す
(function () {
'use strict';
var R = window.HibikiOutdoor, V = window.HibikiWeatherView, el = V.el, RELAY = 'https://hibiki-sync.jaykim-can.workers.dev/wx?';
// 公開のコードに書く地域は市まで。本人の場所は暗号の private/weather-place.json（開けた端末だけ、いちばん上に出る）
var cities = { seoul: { name: 'ソウル', lat: 37.5665, lon: 126.978, code: '1114055000', stn: '108' }, busan: { name: '釜山', lat: 35.1796, lon: 129.0756, code: '2611051000', stn: '159' }, tokyo: { name: '東京', lat: 35.6762, lon: 139.6503 }, osaka: { name: '大阪', lat: 34.6937, lon: 135.5023 } };
var CITY = 'hibiki-weather-city-v2', LOOK = 'hibiki-weather-look-v1', memo = [], redraws = [], places = [];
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
var mini = root.dataset.weather === 'mini', content = el('div', 'weather-content'), sel = el('select'), refresh = el('button', '', '更新'), source = el('p', 'weather-source');
refresh.type = 'button'; sel.setAttribute('aria-label', '予報の地域'); content.setAttribute('aria-live', 'polite'); content.textContent = '予報を読み込んでいます…';
Object.keys(cities).forEach(function (k) { var o = el('option', '', cities[k].name); o.value = k; if (k === 'home') sel.prepend(o); else sel.append(o); });
sel.value = cities[saved()] ? saved() : 'seoul';
if (!mini) { var kept = ''; try { kept = localStorage.getItem(LOOK); } catch (e) {} V.setLook(kept); }
if (mini) root.append(content); else { var bottom = el('div', 'weather-bottom'); bottom.append(source, refresh); root.append(content, bottom); settings(); }
var started = false, counter = 0, ctrl, loadedAt = 0, data = null, state = { pick: '', where: '', month: '', past: null };
places.push(function () { var o = el('option', '', cities.home.name); o.value = 'home'; sel.prepend(o); if (!saved() || saved() === 'home') { sel.value = 'home'; if (started) load(); } });
redraws.push(function () { if (data) render(); });

// quiet＝開いたままの画面の読み直し。いまの表示と押した所をそのまま残し、取れなければ前の値のまま次を待つ
function load(quiet) {
  var id = ++counter, c = cities[sel.value]; if (ctrl) ctrl.abort(); ctrl = new AbortController(); var own = ctrl, timer = setTimeout(function () { own.abort(); }, 25000);
  refresh.disabled = true; if (!quiet) { data = null; state = { pick: '', where: '', month: '', past: null }; content.textContent = '予報を読み込んでいます…'; }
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
    if (!mini && c.stn) json(RELAY + 'stn=' + c.stn).then(function (p) { if (id !== counter || !p.days) return; state.past = p.days; state.yesterday = p.yesterday; render(); }).catch(function () {});
  }).catch(function (e) { if (id !== counter || (quiet && data && Date.now() - loadedAt < 36e5)) return; loadedAt = 0; data = null; content.textContent = e && e.message === 'stale' ? '届いた予報の日付が今日とずれています。少し待って「更新」を押してください。' : '予報を取得できません。通信を確かめて「更新」を押してください。'; if (mini) content.append(' ', link('天気のページをひらく')); }).finally(function () { clearTimeout(timer); if (id === counter) refresh.disabled = false; });
}
function link(text) { var a = el('a', '', text); a.href = root.dataset.href || 'weather/'; return a; }

function miniCard(n, x) { var b = R.band(n.temperature_2m), a = V.paint(link(''), b), t = el('span', 'wx-mini-text'); a.className += ' wx-mini'; t.append(el('small', '', '天気'), el('strong', '', (R.band(n.temperature_2m) || {}).name || '')); a.append(t, el('b', '', deg(n.temperature_2m)), el('span', 'wx-mini-go', '›')); return a; }
// いちばん上は2つだけ：大きい気温と言葉1つ（今日降る日だけ、その下に1行）。ほかは押した先（今日のくわしい説明）へ
function answer(n, x, note, open) {
  var t = n.temperature_2m, b = R.band(t), why = x.why || [], box = el('button', 'wx-now'), danger = x.level >= 3 && ['雷', '強い風'].indexOf(why[0]) >= 0 ? '、' + why[0] : ''; // 色でも背景でも伝わらない危険だけ、言葉を足す
  var num = el('b', '', String(Math.round(t)).replace('-', '−')); num.append(el('i', '', '°')); box.type = 'button'; box.append(num, el('span', '', (b ? b.name : '') + danger)); if (note) box.append(el('small', '', note)); box.setAttribute('aria-label', 'いま ' + Math.round(t) + '度、' + (b ? b.name : '') + danger + '、' + V.sceneOf(n).word + (note ? '。' + note : '') + '。今日のくわしい説明を開く'); box.addEventListener('click', open); return box;
}
function render() {
  var d = data, h = d.hourly, n = d.current, D = d.daily, c = cities[sel.value], today = n.time.slice(0, 10), L = R.lines(memo), i = Math.max(0, h.time.findIndex(function (t) { return t.slice(0, 13) === n.time.slice(0, 13); })), days = {}, week = [];
  [['pm2_5', 'pm25'], ['pm10', 'pm10']].forEach(function (k) { if (ok(n[k[1]])) (h[k[0]] = h[k[0]] || [])[i] = n[k[1]]; }); // いまの空気は、気象庁のページに出る実測を先に使う
  var now = R.hour(h, i, L);
  document.dispatchEvent(new CustomEvent('hibiki-weather', { detail: { t: n.temperature_2m, h: n.relative_humidity_2m, name: c.name } }));
  (state.past || []).forEach(function (p) { if (p.date < today) days[p.date] = { date: p.date, min: p.min, max: p.max }; });
  var y = state.yesterday, yd = new Date(Date.parse(today) - 864e5).toISOString().slice(0, 10); if (y && y.date === yd) days[yd] = Object.assign({ min: y.min, max: y.max }, days[yd], { date: yd, hours: y.hours }); y = days[yd];
  D.time.forEach(function (date, q) { var k = dayDiff(date, today), min = D.temperature_2m_min[q], max = D.temperature_2m_max[q]; if (k < 0 || k > 6 || !ok(min) || !ok(max)) return; var x = R.day(h, date, L, n.time) || { level: now.level, why: now.why }; x.date = date; x.k = k; x.min = min; x.max = max; x.pop = D.precipitation_probability_max[q]; x.wetKind = D.wet_code ? V.kindOf(D.wet_code[q]) : ''; x.far = k >= 3; days[date] = x; week.push(x); });
  var first = days[today] || now; if (now.level > first.level) first = { level: now.level, why: now.why, better: first.better };
  if (mini) { content.replaceChildren(miniCard(n, first)); return; }
  // 昨日との差は、並んだ列と同じ数字（昼の気温）で出す
  var gap = y && week[0] && week[0].k === 0 ? Math.round(week[0].max) - Math.round(y.max) : null;
  function name(date) { var k = dayDiff(date, today); return k === 0 ? '今日' : k === 1 ? '明日' : k === -1 ? 'きのう' : Number(date.slice(5, 7)) + '月' + Number(date.slice(8)) + '日（' + weekday(date) + '）'; }
  function short(x) { return x.k === 0 ? '今日' : x.k === 1 ? '明日' : weekday(x.date) + '曜'; }
  function pick(where) { return function (date) { state = Object.assign(state, state.pick === date && state.where === where ? { pick: '', where: '' } : { pick: date, where: where }); again(where); }; }
  // くわしい説明は、押した所のすぐ下に出す（もう一度押すと閉じる）
  function info(where) { return state.where === where && days[state.pick] ? [dayInfo(days[state.pick], name(state.pick), h, L, state.pick === today ? i : -1, n.rise, state.pick === today && ok(gap) ? (gap ? '昼は ' + Math.abs(gap) + '° ' + (gap < 0 ? '低い' : '高い') : '昼は同じ') : '', function () { pick(where)(state.pick); })] : []; }
  if (!state.month) state.month = today.slice(0, 7);
  var evening = Number(n.time.slice(11, 13)) >= 18; // 夜に知りたいのは、次に出る明日の寒さ
  var list = week.map(function (x) { return { date: x.date, week: x.k === 0 ? '今日' : x.k === 1 && evening ? '明日' : weekday(x.date), label: x.k === 0 ? '今日' : x.k === 1 ? '明日' : Number(x.date.slice(8)) + '日', min: x.min, max: x.max, level: x.level, far: x.far, wet: wetOf(h, x), main: x.k === (evening ? 1 : 0) }; }); if (y) list.unshift({ date: yd, week: 'きのう', label: 'きのう', min: y.min, max: y.max, past: true });
  var fig = V.week({ label: 'きのうから1週間の気温の範囲。縦が気温（℃）', selected: state.pick, onPick: pick('top'), days: list }); fig.dataset.at = 'top';
  var cal = V.calendar({ days: days, month: state.month, today: today, selected: state.pick, first: state.past && state.past.length ? state.past[0].date : today, last: week[week.length - 1].date, onPick: pick('cal'), onMonth: function (m) { state.month = m; again('cal'); } }); cal.dataset.at = 'cal';
  // カレンダーは畳んでおく（2026-12-26 本人）
  var fold = el('details', 'wx-more'); fold.open = !!state.calOpen; fold.append(el('summary', '', 'カレンダー'), cal); info('cal').forEach(function (e) { fold.append(e); }); fold.addEventListener('toggle', function () { state.calOpen = fold.open; });
  var colors = V.legend(week); colors.append(about());
  var first2 = el('h2', 'wx-hide', '1週間の気温。日を押すとくわしく');
  var parts = [answer(n, first, [rainToday(h, i, n), painful(h, i, L)].filter(Boolean).join('、'), function () { pick('top')(today); }), first2, fig].concat(info('top'), rainPart(h, i, week, today), fold, colors); content.replaceChildren.apply(content, parts); paintSky();
  source.replaceChildren((d.kma ? '気温：韓国 気象庁' : '気象庁の値ではありません（' + d.source + '）') + '、' + c.name + '、' + Number(n.time.slice(5, 7)) + '月' + Number(n.time.slice(8, 10)) + '日 ' + n.time.slice(11, 16)); if (c.note && d.kma) source.append(el('br'), c.note);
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
  if (hours.length > 3) { var out = el('p', 'wx-read', today ? 'これから24時間' : '時間ごとの気温'); box.append(out, V.hourly({ label: name + 'の時間ごとの気温', hours: hours, now: today, onRead: function (q) { out.textContent = q.hr + '時 ' + Math.round(q.t) + '°' + (ok(q.f) && Math.round(q.f) !== Math.round(q.t) ? '（体感 ' + Math.round(q.f) + '°）' : ''); } })); }
  function row(k, v) { if (v) rows.append(el('dt', '', k), el('dd', '', v)); }
  if (today) { var q = R.hour(h, nowAt, L), pm = at('pm2_5'), wind = at('wind_speed_10m'); row('いまの体感', Math.round(q.f) + '°' + (ok(wind) ? '（風 ' + Math.round(wind) + 'm/s）' : '')); }
  row('きのうとの差', extra);
  if (x.level !== undefined) {
    var am = half(h, x.date, '09'), pm2 = half(h, x.date, '15'), sky = am && pm2 && am !== pm2 ? '午前 ' + am + '、午後 ' + pm2 : pm2 || am, fall = '';
    // 9時と15時に出ない雨・雪は、降りはじめの時刻で足す
    if (!/雨|雪/.test(sky)) h.time.forEach(function (time, i) { var k = { rain: '雨', snow: '雪' }[V.kindOf(h.weather_code[i])]; if (k && !fall && time.slice(0, 10) === x.date && (!today || i >= nowAt)) fall = Number(time.slice(11, 13)) + '時から' + k; });
    row('天気', fall && Number(fall.split('時')[0]) < 9 ? [fall, sky].filter(Boolean).join('、') : [sky, fall].filter(Boolean).join('、'));
    var wetDay = wetOf(h, x); if (wetDay) row((today ? 'これからの' : '') + (wetDay.kind === 'snow' ? '雪' : '雨') + 'の量', amount(wetDay));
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
var WORD = { 0: '晴れ', 1: '晴れ', 2: '晴れ時々くもり', 3: 'くもり', 45: '霧', 48: '霧', 61: '小雨', 63: '雨', 65: '大雨', 66: '雨か雪', 71: '小雪', 73: '雪', 75: '大雪', 80: 'にわか雨', 85: 'にわか雪', 95: '雷雨' };
function half(h, date, hh) { var j = h.time.indexOf(date + 'T' + hh + ':00'), c = j < 0 ? null : h.weather_code[j]; return !ok(c) ? '' : WORD[c] || { rain: '雨', snow: '雪' }[V.kindOf(c)] || 'くもり'; }
// 雨か雪の予報がある日（0〜24時。朝早い雪も道に残る）、または確率60%以上の日。印の数は1日の合計の量（今日は、これから降る分）
function wetOf(h, x) {
  var kind = '', mm = 0, cm = 0, peak = 0; h.time.forEach(function (t, i) { var k = V.kindOf(h.weather_code[i]); if (t.slice(0, 10) !== x.date || (k !== 'snow' && k !== 'rain')) return; if (k === 'snow' || !kind) kind = k; mm += h.precipitation[i] || 0; cm += h.snowfall && h.snowfall[i] || 0; peak = Math.max(peak, h.precipitation[i] || 0); });
  return kind ? { kind: kind, level: R.dayWet(kind, mm, cm, peak), mm: mm, cm: cm } : x.pop >= 60 ? { kind: x.wetKind === 'snow' || x.wetKind === 'rain' ? x.wetKind : x.max < 2 ? 'snow' : 'rain', level: 0 } : null;
}
// 「約2cm（ふつう）」。量の予報がない日は出さない
function amount(w) { var v = w && w.level ? w.kind === 'snow' && w.cm ? w.cm : w.mm : 0; return v ? (v < 1 ? '1' : '約' + Math.round(v)) + (w.kind === 'snow' && w.cm ? 'cm' : 'mm') + (v < 1 ? '未満' : '') + '（' + R.DAYWET[w.level] + '）' : ''; }
function levelAt(h, i, kind) { return R.wetLevel(kind, h.precipitation[i], h.snowfall ? h.snowfall[i] : 0); }
// 今日降る日だけ「18時から雪」、降っている時は「19時に雪がやむ」
function rainToday(h, i, n) {
  var word = { rain: '雨', snow: '雪' }, now = word[V.sceneOf(n).kind], j = i + 1, k, day = n.time.slice(0, 10);
  for (; j < h.time.length && h.time[j].slice(0, 10) === day; j++) { k = word[V.kindOf(h.weather_code[j])]; if (now ? !k : k) return Number(h.time[j].slice(11, 13)) + '時' + (now ? 'に' + now + 'がやむ' : 'から' + k); }
  return now ? '夜まで' + now : '';
}
// 風で寒さがきつい時だけ「風が強く、痛い寒さ」。記録から決めた線があればそれを、なければ -7℃以下で風5m/s以上
function painful(h, i, L) { var t = h.temperature_2m[i], w = h.wind_speed_10m[i]; return ok(t) && ok(w) && t <= (L && ok(L.pain) ? L.pain : -6.5) && w >= (L && L.wind || 5) ? '風が強く、痛い寒さ' : ''; }
// 設定（2026-12-27 本人「設定ボタンをもうけて」）：右上の歯車から開く。見た目・地域・ホーム画面に置く。選んだ物はこの端末に残る
function settings() {
  var open = el('button', 'wx-gear'), box = el('dialog', 'wx-settings'), head = el('div', 'wx-info-head'), close = el('button', '', '×'), row = el('div', 'wx-looks'), area = el('label', 'wx-area');
  open.type = close.type = 'button'; open.setAttribute('aria-label', '設定'); open.title = '設定'; close.setAttribute('aria-label', '閉じる'); box.setAttribute('aria-label', '設定');
  open.append(V.gear()); head.append(el('h2', '', '設定'), close); area.append(el('span', '', '地域'), sel);
  V.LOOKS.forEach(function (x) { var b = el('button', 'wx-look ' + x.id); b.type = 'button'; b.append(el('i'), el('span', '', x.name)); b.addEventListener('click', function () { try { localStorage.setItem(LOOK, x.id); } catch (e) {} V.setLook(x.id); mark(); if (data) render(); }); row.append(b); });
  function mark() { V.LOOKS.forEach(function (x, k) { row.children[k].setAttribute('aria-pressed', String(document.body.dataset.look === x.id)); }); }
  mark(); box.append(head, el('h3', '', '見た目'), row, area, home());
  open.addEventListener('click', function () { box.showModal(); }); close.addEventListener('click', function () { box.close(); }); box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  root.append(open, box);
}
// 雨の部分：つぎに降る1回ぶん（降らない時は出さない）。3時間までの切れ目はつづきとみる
function rainPart(h, i, week, today) {
  var wet = function (j) { var k = V.kindOf(h.weather_code[j]); return (k === 'rain' || k === 'snow') && !(h.est && h.est[j]) ? k : ''; }, a = i, name = function (d) { var k = dayDiff(d, today); return k === 0 ? '今日' : k === 1 ? '明日' : weekday(d) + '曜'; }, box = el('section', 'wx-rain'), later, z, j, max = 0, peak = -1, snow = false, list = [], word, text;
  while (a < h.time.length && !wet(a)) a++;
  if (a >= h.time.length) { later = week.filter(function (x) { return x.k && wetOf(h, x); })[0]; if (!later) return ''; word = wetOf(h, later).kind === 'snow' ? '雪' : '雨'; box.append(el('h2', '', word), el('p', '', name(later.date) + 'に' + word + '。量の予報は、まだ出ていない')); return box; }
  for (z = j = a; j < h.time.length && j - z <= 3 && j - a < 24; j++) if (wet(j)) z = j;
  for (j = a; j <= z; j++) { var k = wet(j), l = k ? levelAt(h, j, k) : 0; if (k === 'snow') snow = true; if (l > max) { max = l; peak = j; } list.push({ hr: Number(h.time[j].slice(11, 13)), kind: k, level: l }); }
  var kind = snow ? 'snow' : 'rain', same = list.every(function (x) { return !x.kind || x.level === max; }), at = function (q) { return Number(h.time[q].slice(11, 13)) + '時'; }; word = snow ? '雪' : '雨';
  text = (a === i ? 'いま' + word : name(h.time[a].slice(0, 10)) + ' ' + at(a) + 'から' + word) + (max && !same ? '、' + at(peak) + 'が' + (snow ? '多い' : '強い') : max ? '（' + R.WET[kind][max] + '）' : '') + (z + 1 < h.time.length && !(h.est && h.est[z + 1]) && z - a < 23 ? '。' + (h.time[z + 1].slice(0, 10) !== h.time[a].slice(0, 10) ? name(h.time[z + 1].slice(0, 10)) + ' ' : '') + at(z + 1) + 'にやむ' : '');
  var say = el('p'); text.split(/(?<=。)/).forEach(function (t) { say.append(el('span', '', t)); }); box.append(el('h2', '', word), say, V.rainBars({ label: '時間ごとの' + word + 'の強さ。' + text, hours: list })); return box;
}
// ホーム画面から1回で開くための手順（もうホーム画面から開いている時と、PCでは出さない）
function home() {
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone || !window.matchMedia('(pointer: coarse)').matches) return '';
  var box = el('details', 'wx-more'), ol = el('ol'); box.append(el('summary', '', 'ホーム画面に置く')); ['Chrome：右上の「⋮」→「ホーム画面に追加」', 'サムスンのブラウザ：右下の「≡」→「ページを追加」→「ホーム画面」', '「追加」を押すと「天気」のアイコンができる'].forEach(function (t) { ol.append(el('li', '', t)); }); box.append(ol); return box;
}
function about() {
  var box = el('div', 'wx-about'), p = el('p', 'wx-sub', '出どころ：'); box.append(el('h4', '', '決め方'), el('p', 'wx-sub', '雪と雨の印は、その日に降る量です。1つ＝少し（雪1cm未満、雨10mm未満）、2つ＝ふつう、3つ＝多い（雪5cm以上、雨30mm以上）。ふちだけの印は、降りそうだが量の予報がまだない日です。'), el('p', 'wx-sub', '色は気温だけで決め、意味は1年じゅう変えません。「心地よい」から離れるほど、寒い側は濃い青、暑い側は濃い赤と黒になります。色が見分けにくい時は、数字と言葉で分かります。1日の色は、昼の気温（最高気温）の色です。朝の気温は最低気温です。28・31・33℃は疾病管理庁の熱中症の分析、-12℃・33℃（体感）などは気象庁の特報の基準、空気は韓国の PM の等級から（いまの値は気象庁のページの実測、先の値は Open-Meteo の予想）。-7・8・15℃の区切り（人の感じ方の境目）と着る物は、このサイトの目安です。体感は気象庁の式（冬は気温と風、夏は気温と湿度）。医療の判断ではありません。体調が悪い時は、負担が「なし」でも無理をしないでください。'));
  [['気象庁 特報の基準', 'https://www.weather.go.kr/w/forecast/guide/standard.do'], ['気象庁 体感温度の式', 'https://data.kma.go.kr/climate/windChill/selectWindChillChart.do?pgmNo=111'], ['気象庁 寒波の注意', 'https://www.weather.go.kr/w/hazard/coldwave/safety-guide.do'], ['疾病管理庁 熱中症の分析', 'https://www.kdca.go.kr/bbs/kdca/42/215368/artclView.do'], ['疾病管理庁 冬の血圧', 'https://www.kdca.go.kr/bbs/kdca/42/215075/artclView.do']].forEach(function (x, i) { if (i) p.append('・'); var a = el('a', '', x[0]); a.href = x[1]; a.target = '_blank'; a.rel = 'noopener'; p.append(a); }); box.append(p); return box;
}
sel.addEventListener('change', function () { try { localStorage.setItem(CITY, sel.value); } catch (e) {} load(); }); refresh.addEventListener('click', function () { load(); });
ready.then(function () { started = true; load(); });
// 開いたままの画面でも古い予報を残さない：10分たつか日付が変わったら読み直す（気象庁の実測は10分ごと）
function check() { if (started && document.visibilityState === 'visible' && !refresh.disabled && (!data || Date.now() - loadedAt > 57e4 || nowIn().slice(0, 10) !== data.current.time.slice(0, 10))) load(!!data && nowIn().slice(0, 10) === data.current.time.slice(0, 10)); }
document.addEventListener('visibilitychange', check); window.addEventListener('pageshow', function (e) { if (e.persisted) check(); }); setInterval(check, 6e4);
});
// 本人がチャットで言った寒さの感じ方（非公開のメモの写し）。段階をきびしくするのにだけ使い、画面には出さない
openSealed('weather-feel').then(function (x) { if (x && Array.isArray(x.records)) { memo = x.records; redraws.forEach(function (f) { f(); }); } });
})();
