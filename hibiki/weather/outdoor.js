// 気温の色・体への負担・着る物の計算。ページ（weather.js）と、前の日の知らせ（tools/outdoor-check.mjs）が同じものを使う
// 主役は韓国 気象庁の気温。体感は気象庁の式で出して小さく添える
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.HibikiOutdoor = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
function ok(n) { return typeof n === 'number' && Number.isFinite(n); }

// 気温の7色（以上）。色の意味は季節・日で変えない。寒い→暑いで明るさが順に暗くなる（色が見分けにくくても順番が分かる）
// 区切りの根拠：28・31・33℃＝疾病管理庁の熱中症の分析（27.7／31.1／33.3℃で増え方が変わる）。-7・8・15℃は人の感じ方の境目で、このサイトの目安（2026-12-26 本人「数字より人の感覚によるものが基準」。チャットの感想がたまったら見直す）
var BANDS = [
  { from: -99, id: 'b1', color: '#3a2db8', ink: '#ffffff', name: '凍える', short: '凍える', say: '凍える寒さ', range: '-7℃以下', why: '指や耳が痛みやすい。血圧も上がりやすい' },
  { from: -6.5, id: 'b2', color: '#1c72d8', ink: '#ffffff', name: '寒い', short: '寒い', say: '寒い日', range: '-6〜7℃', why: '体が冷えると、血管がちぢむ。0℃以下は道もすべりやすい' },
  { from: 7.5, id: 'b3', color: '#86d4f5', ink: '#1b1412', name: '肌寒い', short: '肌寒い', say: '肌寒い日', range: '8〜14℃', why: '朝と夜に、体が冷えやすい' },
  { from: 14.5, id: 'b4', color: '#8fd694', ink: '#1b1412', name: '心地よい', short: '心地よい', say: '心地よい日', range: '15〜27℃', why: '気温による負担は小さい' },
  { from: 27.5, id: 'b5', color: '#ffa229', ink: '#1b1412', name: '暑い', short: '暑い', say: '暑い日', range: '28〜30℃', why: '熱中症が増えはじめる' },
  { from: 30.5, id: 'b6', color: '#d9300f', ink: '#ffffff', name: '猛暑', short: '猛暑', say: '猛暑の日', range: '31〜32℃', why: '熱中症の増え方が約3倍になる' },
  { from: 32.5, id: 'b7', color: '#8c0052', ink: '#ffffff', name: '危険な暑さ', short: '危険', say: '危険な暑さ', range: '33℃以上', why: '熱中症が急に増える' }
];
function band(t) { var b = null; if (ok(t)) BANDS.forEach(function (x) { if (t >= x.from) b = x; }); return b; }
// 1日を1つの色にする時の気温：最低と最高のうち、20℃から遠いほう（体にきついほう）
function main(min, max) { return !ok(min) ? max : !ok(max) ? min : Math.abs(min - 20) >= Math.abs(max - 20) ? min : max; }
// 着る物（目安）。名詞だけ
function wear(t) {
  return !ok(t) ? '' : t <= -6.5 ? '厚いダウン、手袋、マフラー、帽子' : t < 4.5 ? '厚いコート、手袋、マフラー' : t < 9.5 ? 'コート、セーター' : t < 14.5 ? '上着、セーター'
    : t < 19.5 ? '長そで、うすい上着' : t < 24.5 ? '長そで' : t < 27.5 ? '半そで' : 'うすい半そで、帽子、水';
}

// 気象庁の体感温度の式：10〜4月は気温と風（10℃以下・風1.3m/s以上）、5〜9月は気温と湿度
function chill(t, kmh) { var v = Math.pow(kmh, .16); return 13.12 + .6215 * t - 11.37 * v + .3965 * v * t; }
function feel(t, wind, hum, month) {
  if (!ok(t)) return null;
  if (month >= 5 && month <= 9) {
    if (!ok(hum)) return t;
    var tw = t * Math.atan(.151977 * Math.sqrt(hum + 8.313659)) + Math.atan(t + hum) - Math.atan(hum - 1.67633) + .00391838 * Math.pow(hum, 1.5) * Math.atan(.023101 * hum) - 4.686035;
    return -.2442 + .55399 * tw + .45535 * t - .0022 * tw * tw + .00278 * tw * t + 3;
  }
  return t <= 10 && wind >= 1.3 ? Math.min(t, chill(t, wind * 3.6)) : t;
}

// 本人の感じ方の記録 → 「痛い」「死ぬほど寒い」と感じた気温の線（新しい10件の平均、0℃まで）。厳しいほうにだけ使う
var FEEL = [{ id: 'ok', name: '平気' }, { id: 'cool', name: 'ひんやり' }, { id: 'cold', name: '寒い' }, { id: 'pain', name: '痛い' }, { id: 'worst', name: '死ぬほど寒い' }, { id: 'hot', name: '暑い' }, { id: 'worsthot', name: '死ぬほど暑い' }];
function lines(records) {
  function avg(ids) { var v = (records || []).filter(function (x) { return x && ids.indexOf(x.feel) >= 0 && ok(x.t); }).sort(function (a, b) { return String(a.at) < String(b.at) ? -1 : 1; }).slice(-10).map(function (x) { return x.t; }); return v.length ? Math.min(0, v.reduce(function (s, n) { return s + n; }, 0) / v.length) : null; }
  var pain = avg(['pain', 'worst']), worst = avg(['worst']);
  // 同じくらい低い気温でも、風が弱くて平気だった記録があれば、線を使うのは風が強い時だけ（つらかった時と平気だった時の、まん中の風速から）
  function winds(ids, line) { return (records || []).filter(function (x) { return x && ids.indexOf(x.feel) >= 0 && ok(x.t) && ok(x.w) && (line === undefined || x.t <= line); }).slice(-10).map(function (x) { return x.w; }); }
  function mean(v) { return v.reduce(function (s, n) { return s + n; }, 0) / v.length; }
  var hard = winds(['pain', 'worst']), calm = ok(pain) ? winds(['ok', 'cool', 'cold'], pain + 1) : [];
  return { n: (records || []).length, pain: pain, worst: worst, wind: hard.length && calm.length && mean(calm) < mean(hard) ? (mean(calm) + mean(hard)) / 2 : 0 };
}

// 言葉の決まり（2026-12-26 本人「天気の言葉表現をととのえる」）：気温は BANDS の7語、体への負担は LEVELS の5語だけ。することは「〜する」の形
var LEVELS = [{ name: 'なし' }, { name: '少し' }, { name: '中くらい' }, { name: '大きい' }, { name: 'とても大きい' }];
var TIPS = { '寒さ': '耳、首、手をかくす', '暑さ': '水を飲み、日かげを歩く', '空気の汚れ': 'マスクをする', '強い風': '看板や木からはなれる', '道の凍結': 'すべらない靴をはく', '雪': 'すべらない靴をはく', '雨': '傘を持つ', '雷': '屋内に入る', '霧': '車に気をつける' };
var FIRST = { '寒さ': 'あたたかく着る', '暑さ': '水を持つ' };
// いちばん上の一言：気温の言葉。すること1つ。
function todo(x, t) { var b = band(t), k = x.why && x.why[0]; return (b ? b.say + '。' : '') + (x.level === 0 ? '外出に向く' : x.level === 1 ? FIRST[k] || TIPS[k] : ['外は短めに', '家で過ごす', '外に出ない'][x.level - 2]) + '。'; }
function snowy(c) { return (c >= 71 && c <= 77) || c === 85 || c === 86 || c === 66; }
function rainy(c) { return (c >= 51 && c <= 65) || c === 67 || (c >= 80 && c <= 82) || c >= 95; }
function step(v, list) { if (!ok(v)) return 0; for (var i = list.length - 1; i >= 0; i--) if (v >= list[i][0]) return list[i][1]; return 0; }
// 降り方の段階。0＝量の予報がない、1〜3。境目は気象庁の用語の説明（1時間の量）：雨 弱い<3mm・ふつう<15mm・強い、雪 ふつう<1cm・多い
var WET = { rain: ['', '弱い', 'ふつう', '強い'], snow: ['', 'ふつう', '', '多い'] };
function wetLevel(kind, mm, cm) { return kind === 'snow' ? (cm >= 1 ? 3 : cm > 0 || mm > 0 ? 1 : 0) : mm >= 15 ? 3 : mm >= 3 ? 2 : mm > 0 ? 1 : 0; }
// 1日の合計の量 → 印の数 1〜3（少し・ふつう・多い。0＝量の予報がない）。雪5cmは気象庁の大雪注意報の量。ほかの境目はこのサイトの目安。1時間に15mm以上の雨は、短くても3つ
var DAYWET = ['', '少し', 'ふつう', '多い'];
function dayWet(kind, mm, cm, peak) { return kind === 'snow' ? (cm >= 5 ? 3 : cm >= 1 ? 2 : cm > 0 || mm > 0 ? 1 : 0) : mm >= 30 || peak >= 15 ? 3 : mm >= 10 ? 2 : mm > 0 ? 1 : 0; }
function icy(h, i) {
  var t = h.temperature_2m[i]; if (!ok(t) || t > 2) return false; if (h.snow_depth && h.snow_depth[i] >= .01) return true;
  for (var j = Math.max(0, i - 12); j <= i; j++) if ((h.precipitation && h.precipitation[j] >= .1) || snowy(h.weather_code && h.weather_code[j])) return true;
  return false;
}
// その時間の体への負担（0〜4）と理由。線のもと：気象庁の特報（寒波 -12/-15℃・猛暑 体感33/35/38℃・強風 14/21m/s・大雨）、PM の等級と警報。間の線はこのサイトの目安
function hour(h, i, L) {
  L = L || {};
  var at = function (k) { return h[k] ? h[k][i] : undefined; }, t = at('temperature_2m'), c = at('weather_code'), p = at('precipitation'), f = feel(t, at('wind_speed_10m'), at('relative_humidity_2m'), Number(h.time[i].slice(5, 7))), r = ok(t) ? Math.round(t) : null, x = {};
  var blown = !L.wind || !ok(at('wind_speed_10m')) || at('wind_speed_10m') >= L.wind;
  x['寒さ'] = Math.max(r === null ? 0 : step(-r, [[0, 1], [7, 2], [15, 3]]), ok(f) ? step(-Math.round(f), [[28, 4]]) : 0, blown && ok(L.pain) && t <= L.pain ? 2 : 0, blown && ok(L.worst) && t <= L.worst ? 3 : 0);
  x['暑さ'] = Math.max(step(r, [[28, 1], [31, 2], [33, 3], [39, 4]]), step(ok(f) ? Math.round(f) : null, [[31, 1], [33, 2], [35, 3], [38, 4]]));
  x['空気の汚れ'] = Math.max(step(at('pm2_5'), [[36, 2], [76, 3], [150, 4]]), step(at('pm10'), [[81, 2], [151, 3], [300, 4]]));
  x['強い風'] = Math.max(step(at('wind_speed_10m'), [[9, 1], [14, 3], [21, 4]]), step(at('wind_gusts_10m'), [[20, 3], [26, 4]]));
  x['道の凍結'] = icy(h, i) ? 2 : 0;
  x['雷'] = c >= 95 ? 3 : 0;
  x['雪'] = c === 75 || c === 86 ? 3 : snowy(c) ? 2 : 0;
  x['雨'] = snowy(c) ? 0 : Math.max(rainy(c) && c < 95 ? 1 : 0, step(p, [[3, 2], [20, 3], [30, 4]]));
  x['霧'] = (c >= 45 && c <= 48) || at('visibility') < 1000 ? 1 : 0;
  var why = Object.keys(x).filter(function (k) { return x[k] > 0; }).sort(function (m, n) { return x[n] - x[m]; });
  return { level: why.length ? x[why[0]] : 0, why: why, at: x, t: t, f: f };
}
function spans(list) { var out = []; list.forEach(function (x) { var l = out[out.length - 1]; if (l && l[1] === x.hr - 1) l[1] = x.hr; else out.push([x.hr, x.hr]); }); return out.map(function (x) { return x[0] + (x[0] === x[1] ? '' : '〜' + x[1]) + '時'; }).join('・'); }
// 1日（8〜20時、from より後）。段階は「3時間以上つづく、いちばん悪い段階」（1〜2時間だけの悪さでは決めない）
function day(h, date, L, from) {
  var list = []; (h.time || []).forEach(function (t, i) { if (t.slice(0, 10) !== date || (from && t.slice(0, 13) < from.slice(0, 13))) return; var hr = Number(t.slice(11, 13)); if (hr < 8 || hr > 20 || !ok(h.temperature_2m[i])) return; var x = hour(h, i, L); x.hr = hr; list.push(x); });
  if (!list.length) return null;
  var by = function (o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); }, sorted = list.map(function (x) { return x.level; }).sort(function (a, b) { return b - a; }), level = sorted[Math.min(2, sorted.length - 1)], low = sorted[sorted.length - 1], why = {};
  list.forEach(function (x) { x.why.forEach(function (k) { why[k] = (why[k] || 0) + Math.pow(4, Math.min(x.at[k], level)); }); });
  var better = list.filter(function (x) { return x.level === low; }), best = better.slice().sort(function (a, b) { return Math.abs(a.t - 20) - Math.abs(b.t - 20) || a.hr - b.hr; })[0];
  return { date: date, level: level, name: LEVELS[level].name, why: level ? by(why) : [], best: { hr: best.hr, t: best.t, f: best.f, level: low }, better: low < level ? spans(better) : '', bad: spans(list.filter(function (x) { return x.level >= level; })),
    dirty: list.some(function (x) { return x.at['空気の汚れ'] >= 2; }), slippery: list.some(function (x) { return x.at['道の凍結'] || x.at['雪']; }) };
}

// ---- 天気の元を同じ形にそろえる：{ source, kma, current, hourly, daily } ----
function shell() { return { time: [], temperature_2m: [], relative_humidity_2m: [], precipitation: [], precipitation_probability: [], weather_code: [], wind_speed_10m: [], est: [] }; }
function push(h, time, t, hum, p, pp, c, w, est) { h.time.push(time); h.temperature_2m.push(t); h.relative_humidity_2m.push(hum); h.precipitation.push(p); h.precipitation_probability.push(pp); h.weather_code.push(c); h.wind_speed_10m.push(w); h.est.push(!!est); }
function pick(h, i) { var c = { time: h.time[i] }; ['temperature_2m', 'relative_humidity_2m', 'precipitation', 'weather_code', 'wind_speed_10m'].forEach(function (k) { c[k] = h[k][i]; }); return c; }
function word(s) { return /눈/.test(s) ? (/비/.test(s) ? 66 : 73) : /비|소나기/.test(s) ? 63 : /흐림|구름/.test(s) ? 3 : s ? 0 : null; } // 天気の言葉がない日（8日より先など）は、晴れと書かない
// 気象庁（worker/kma.js の形）。時間ごとの予報は5日まで。その先の日は最低・最高から時間の形を作る（est）
function fromKma(j) {
  var h = shell(); h.snowfall = []; var D = { time: [], temperature_2m_min: [], temperature_2m_max: [], precipitation_sum: [], precipitation_probability_max: [], wet_code: [] }, seen = {};
  if (j.now) { var first = j.hours[0], z = j.now.time.slice(0, 13) + ':00'; if (first && z < first.time) { push(h, z, j.now.t, j.now.hum, j.now.rain || 0, first.pop, code(first), j.now.wind); h.snowfall.push(0); seen[z] = 1; } }
  function code(x) { return x.pty === 3 || (x.snow > 0 && x.pty !== 2) ? (x.snow >= 3 ? 75 : 73) : x.pty === 2 ? 66 : x.pty === 4 ? 80 : x.pty === 1 ? (x.rain < 1 ? 61 : 63) : x.sky >= 4 ? 3 : x.sky === 3 ? 2 : 0; }
  // 発表のすぐあとは、つぎの1〜2時間が表にない（23時の発表は1時から）。気温はいまと次の予報の間、空は次の予報に合わせ、雨や雪は足さない
  var head = j.now && h.time.length && j.hours[0], from = head && Date.parse(h.time[0] + 'Z'), gap = head ? Math.round((Date.parse(head.time + 'Z') - from) / 36e5) : 0;
  if (gap > 1 && gap <= 3) for (var g = 1; g < gap; g++) { var mid = function (a, b) { return ok(a) && ok(b) ? a + (b - a) * g / gap : b; }, when = new Date(from + g * 36e5).toISOString().slice(0, 16); push(h, when, mid(j.now.t, head.t), mid(j.now.hum, head.hum), 0, head.pop, head.pty ? 3 : code(head), mid(j.now.wind, head.wind)); h.snowfall.push(0); seen[when] = 1; }
  // 予報の表は1時間前から始まることがあるので、いまより前の時間は飛ばす（先頭の行＝いま）
  j.hours.forEach(function (x) { if (seen[x.time] || (j.now && x.time < j.now.time.slice(0, 13))) return; push(h, x.time, x.t, x.hum, x.rain || 0, x.pop, code(x), x.wind); h.snowfall.push(x.snow || 0); });
  // いまの時間は、予報でなく測った値を使う（予報の表にも同じ時間の行があり、そちらが出ていた。2026-12-27）
  if (j.now && h.time[0] === j.now.time.slice(0, 13) + ':00') [['temperature_2m', 't'], ['relative_humidity_2m', 'hum'], ['wind_speed_10m', 'wind']].forEach(function (k) { if (ok(j.now[k[1]])) h[k[0]][0] = j.now[k[1]]; });
  var end = h.time[h.time.length - 1];
  j.days.forEach(function (d) {
    for (var q = 0; q < 24; q++) { var time = d.date + 'T' + ('0' + q).slice(-2) + ':00'; if (time <= end || !ok(d.min)) continue; var k = q <= 6 ? (6 - q) / 15 : q <= 15 ? (q - 6) / 9 : 1 - (q - 15) / 15; push(h, time, d.min + (d.max - d.min) * (1 - Math.cos(Math.PI * k)) / 2, null, 0, q < 12 ? d.popAm : d.popPm, word(q < 12 ? d.am : d.pm), 2, true); }
    var sum = 0, min = d.min; h.time.forEach(function (t, i) { if (t.slice(0, 10) !== d.date) return; sum += h.precipitation[i]; if (!ok(min) || h.temperature_2m[i] < min) min = h.temperature_2m[i]; });
    D.time.push(d.date); D.temperature_2m_min.push(min); D.temperature_2m_max.push(d.max); D.precipitation_sum.push(sum); D.precipitation_probability_max.push(Math.max(d.popAm || 0, d.popPm || 0)); D.wet_code.push(word((d.popAm || 0) >= (d.popPm || 0) ? d.am : d.pm));
  });
  var cur = pick(h, 0); if (j.now) { cur.time = j.now.time; ['pm25', 'pm10', 'rise', 'set'].forEach(function (k) { cur[k] = j.now[k]; });
    // 雲の量を観測していれば（0〜10）、いまの空は予報でなく観測で。雨と雪は予報の印を残す
    if (ok(j.now.cloud)) { cur.cloud = j.now.cloud; if (cur.weather_code <= 3) cur.weather_code = j.now.cloud <= 2 ? 0 : j.now.cloud <= 5 ? 1 : j.now.cloud <= 8 ? 2 : 3; } }
  return { source: '韓国 気象庁', kma: true, current: cur, hourly: h, daily: D };
}
// 予備の元：ノルウェー気象研究所（MET Norway）。韓国・日本の時間（+9）
var MET = [['thunder', 95], ['heavysnow', 75], ['snow', 73], ['sleet', 66], ['heavyrain', 65], ['lightrain', 61], ['rain', 63], ['fog', 45], ['partlycloudy', 2], ['cloudy', 3], ['fair', 1], ['clearsky', 0]];
function metCode(s) { for (var i = 0; i < MET.length; i++) if ((s || '').indexOf(MET[i][0]) >= 0) return MET[i][1]; return null; }
function fromMet(j) {
  var iso = function (ms) { return new Date(ms + 324e5).toISOString().slice(0, 16); }, ts = j.properties.timeseries, h = shell();
  ts.forEach(function (x, k) {
    var a = Date.parse(x.time), next = ts[k + 1], n = next ? Math.max(1, Math.round((Date.parse(next.time) - a) / 36e5)) : 1, d = x.data.instant.details, e = next ? next.data.instant.details : d, one = x.data.next_1_hours, blk = one || x.data.next_6_hours || x.data.next_12_hours || {}, pr = blk.details && blk.details.precipitation_amount;
    for (var q = 0; q < n; q++) { var m = function (key) { return d[key] + (e[key] - d[key]) * q / n; }; push(h, iso(a + q * 36e5), m('air_temperature'), m('relative_humidity'), ok(pr) ? pr / (one ? 1 : 6) : 0, null, metCode(blk.summary && blk.summary.symbol_code), m('wind_speed')); }
  });
  var D = { time: [], temperature_2m_max: [], temperature_2m_min: [], precipitation_sum: [], precipitation_probability_max: [] };
  h.time.forEach(function (t, i) { var k = D.time.indexOf(t.slice(0, 10)), v = h.temperature_2m[i]; if (k < 0) { k = D.time.push(t.slice(0, 10)) - 1; D.temperature_2m_max.push(v); D.temperature_2m_min.push(v); D.precipitation_sum.push(0); D.precipitation_probability_max.push(null); } D.temperature_2m_max[k] = Math.max(D.temperature_2m_max[k], v); D.temperature_2m_min[k] = Math.min(D.temperature_2m_min[k], v); D.precipitation_sum[k] += h.precipitation[i]; });
  var now = iso(Date.now()).slice(0, 13), z = Math.max(0, h.time.findIndex(function (t) { return t.slice(0, 13) === now; }));
  return { source: 'MET Norway', kma: false, current: pick(h, z), hourly: h, daily: D };
}
// 太陽の高さと向き（度）。time は +9 の時計。場所と時刻から計算（誤差は1度より小さい）
function solar(time, lat, lon) {
  var r = Math.PI / 180, day = Date.parse(time.slice(0, 16) + 'Z') / 864e5 - 10957.5 - .375, M = (357.529 + .98560028 * day) * r, q = 280.459 + .98564736 * day, L = (q + 1.915 * Math.sin(M) + .02 * Math.sin(2 * M)) * r, e = 23.439 * r, dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / r;
  var H = ((280.46062 + 360.98564737 * day + lon - ra) % 360 + 540) % 360 - 180, alt = Math.asin(Math.sin(lat * r) * Math.sin(dec) + Math.cos(lat * r) * Math.cos(dec) * Math.cos(H * r)), az = Math.atan2(Math.sin(H * r), Math.cos(H * r) * Math.sin(lat * r) - Math.tan(dec) * Math.cos(lat * r)) / r + 180; return { alt: alt / r, az: az };
}
// 日の出・日の入り（時計は +9）。気象庁の値がない時だけ計算で出す。ずれは2分ほど
function sun(date, lat, lon) {
  var r = Math.PI / 180, day = Date.parse(date + 'T03:00Z') / 864e5 - 10957.5, M = (357.529 + .98560028 * day) * r, L = (280.459 + .98564736 * day + 1.915 * Math.sin(M) + .02 * Math.sin(2 * M)) * r, e = 23.439 * r, dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / r;
  var eq = ((280.459 + .98564736 * day - ra + 180) % 360 + 360) % 360 - 180, noon = 720 - 4 * (lon - 135) - 4 * eq, half = Math.acos((Math.sin(-.833 * r) - Math.sin(lat * r) * Math.sin(dec)) / (Math.cos(lat * r) * Math.cos(dec))) / r * 4;
  function hm(m) { m = Math.round(m); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); } return { rise: hm(noon - half), set: hm(noon + half) };
}
return { solar: solar, sun: sun, WET: WET, wetLevel: wetLevel, dayWet: dayWet, DAYWET: DAYWET, BANDS: BANDS, FEEL: FEEL, LEVELS: LEVELS, TIPS: TIPS, band: band, main: main, wear: wear, todo: todo, feel: feel, lines: lines, hour: hour, day: day, fromKma: fromKma, fromMet: fromMet };
});
