// 韓国 気象庁（날씨누리 weather.go.kr）の公開ページから、予報・いま・過ぎた日の気温を読む中継（2026-12-26）
// 気象庁のページはブラウザからじかに読めない（CORS なし）ので、ここで読んで小さい JSON にする。鍵はいらない。記録は残さない。
//   GET /wx?code=<洞の番号10桁>          → { issued, now, hours, days }
//     持っている値（1時間以内）を先に返す。age=取ってからの秒。&new=1 なら気象庁から取り直す（5分以内の値があればそれを返す）
//   GET /wx?stn=<観測所>                 → { days:[{date,min,max}], yesterday, today:[{hr,t}] }（今月の過ぎた日の観測。月の初めは前の月も）
const BASE = "https://www.weather.go.kr/w/";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; weather-relay/1.0)" };
const num = (v) => { const n = parseFloat(String(v ?? "").replace("−", "-")); return Number.isFinite(n) && n > -90 ? n : null; };
const flat = (s) => s.replace(/\s+/g, " ");
const pad = (n) => String(n).padStart(2, "0");
const kst = (ms) => new Date(ms + 9 * 36e5).toISOString();

export function parseHours(xml) {
  const tm = (xml.match(/<tm>(\d{12})<\/tm>/) || [])[1];
  if (!tm) return null;
  const base = Date.UTC(+tm.slice(0, 4), +tm.slice(4, 6) - 1, +tm.slice(6, 8));
  const hours = [...flat(xml).matchAll(/<data seq="\d+">(.*?)<\/data>/g)].map((m) => {
    const g = (k) => num((m[1].match(new RegExp("<" + k + ">([^<]*)<")) || [])[1]);
    return { time: new Date(base + g("day") * 864e5 + g("hour") * 36e5).toISOString().slice(0, 16), t: g("temp"), wind: g("ws"), hum: g("reh"), rain: g("pcp"), snow: g("sno"), pop: g("pop"), pty: g("pty"), sky: g("sky") };
  });
  return { issued: `${tm.slice(0, 4)}-${tm.slice(4, 6)}-${tm.slice(6, 8)}T${tm.slice(8, 10)}:${tm.slice(10)}`, hours };
}
export function parseDays(html) {
  return flat(html).split('class="dfs-daily-slide"').slice(1).map((s) => {
    const g = (re) => (s.match(re) || [])[1];
    return { date: g(/data-date="([\d-]+)"/), min: num(g(/최저 : <\/strong><span>(-?[\d.]+)/)), max: num(g(/최고 : <\/strong><span>(-?[\d.]+)/)),
      am: g(/title="오전 날씨 ([^"]+)"/) || "", pm: g(/title="오후 날씨 ([^"]+)"/) || "", popAm: num(g(/오전 강수확률<\/strong><span>(\d+)/)), popPm: num(g(/오후 강수확률<\/strong><span>(\d+)/)) };
  }).filter((d) => d.date && d.max !== null);
}
export function parseNow(html, now = Date.now()) {
  const s = flat(html), g = (re) => (s.match(re) || [])[1];
  const at = s.match(/<span>(\d\d)\.(\d\d)\.\(.\) (\d\d:\d\d)<\/span>/), t = num(g(/class="tmp">(-?[\d.]+)/));
  if (!at || t === null) return null;
  let year = +kst(now).slice(0, 4); if (at[1] === "12" && kst(now).slice(5, 7) === "01") year--;
  return { time: `${year}-${at[1]}-${at[2]}T${at[3]}`, t, feel: num(g(/체감\((-?[\d.]+)/)), hum: num(g(/ic-hm">.*?class="val">(-?[\d.]+)/)), wind: num(g(/ic-wind">.*?class="val">[^\d<]*([\d.]+)/)), rain: num(g(/ic-rn">.*?class="val">(-?[\d.]+)/)), pm25: num(g(/\(PM2\.5\)<\/small>.*?class="air-lvv">([\d.]+)</)), pm10: num(g(/\(PM10\)<\/small>.*?class="air-lvv">([\d.]+)</)), rise: g(/일출<\/span> ?<span>(\d\d:\d\d)/) || null, set: g(/일몰<\/span> ?<span>(\d\d:\d\d)/) || null };
}
export function parsePast(html) {
  const days = [], s = flat(html);
  const pick = (id) => (((s.split('id="' + id + '"')[1] || "").split("</select>")[0]).match(/value="(\d+)" selected/) || [])[1];
  const y = pick("select-yy"), m = pick("select-mm");
  if (!y || !m) return days;
  const month = y + "-" + pad(m);
  // 日にちの行のすぐ下の行に値がある（7列）
  const rows = [...s.matchAll(/<tr>(.*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map((c) => c[1]));
  rows.forEach((row, i) => row.forEach((c, k) => {
    const d = (c.match(/<span>(\d{1,2})일<\/span>/) || [])[1], v = d && rows[i + 1] && rows[i + 1][k];
    if (!v) return;
    const max = num((v.match(/최고기온:(-?[\d.]+)/) || [])[1]), min = num((v.match(/최저기온:(-?[\d.]+)/) || [])[1]);
    if (max !== null && min !== null) days.push({ date: month + "-" + pad(d), min, max });
  }));
  return days;
}
// 有人の観測所の、いまの雲の量（0〜10）。人か機械が空を見て測った値で、1時間ごと
export function parseCloud(html, stn) {
  const row = flat(html).split("<tr>").find((r) => r.includes("&amp;stn=" + stn + '"')), c = row && num(([...row.matchAll(/<td>(.*?)<\/td>/g)][3] || [])[1]);
  return c !== null && c !== undefined && c >= 0 && c <= 10 ? c : null;
}
const SKY = { 11: "108", 26: "159" }; // 市の番号の頭 → 雲を測っている観測所
// 無人の観測所の1時間ごとの表（数日分）→ { 日付: [{hr,t}…] }
export function parseAws(html) {
  const out = {};
  for (const m of flat(html).matchAll(/stn_tm_select\(\d+,(\d{4})(\d\d)(\d\d)(\d\d)\d\d\);'>[^<]*<\/a><\/td>(.*?)<\/tr>/g)) {
    const v = num(([...m[5].matchAll(/<td[^>]*>(.*?)<\/td>/g)][6] || [])[1]), d = m[1] + "-" + m[2] + "-" + m[3];
    if (v !== null && v > -50) (out[d] = out[d] || []).push({ hr: +m[4], t: v });
  }
  return out;
}
const awsPage = (stn, d, hh = "23") => `https://www.weather.go.kr/cgi-bin/aws/nph-aws_txt_min_cal_test?${d.replace(/-/g, "")}${hh}00&0&MINDB_60M&${stn}&m&K`;
const range = (v) => ({ min: Math.min(...v.map((x) => x.t)), max: Math.max(...v.map((x) => x.t)) });
// きのうの時間ごとの気温（観測した値）
async function yesterday(stn, read) {
  const date = new Date(Date.now() + 9 * 36e5 - 864e5).toISOString().slice(0, 10), v = (parseAws(await read(awsPage(stn, date), 3600))[date] || []).sort((a, b) => a.hr - b.hr);
  return v.length < 20 ? null : { date, ...range(v), hours: v };
}
// 今日の過ぎた時間の気温（観測した値）
async function todaySoFar(stn, read) {
  const now = new Date(Date.now() + 9 * 36e5).toISOString(), date = now.slice(0, 10);
  return (parseAws(await read(awsPage(stn, date, now.slice(11, 13)), 300))[date] || []).sort((a, b) => a.hr - b.hr);
}
// 今月の過ぎた日の最低・最高（1時間ごとの値から）。1ページに数日分あるので、2日おきに読む
async function awsMonth(stn, read) {
  const now = new Date(Date.now() + 9 * 36e5), month = now.toISOString().slice(0, 8), last = now.getUTCDate() - 1, ends = [];
  for (let d = last; d > 0; d -= 2) ends.push(month + pad(d));
  const pages = await Promise.all(ends.map((d) => read(awsPage(stn, d), 86400).then(parseAws).catch(() => ({})))), all = Object.assign({}, ...pages);
  // 24時間のうち20回より少ない日は、最低・最高が正しくないので出さない
  return Object.keys(all).filter((d) => d.startsWith(month) && d <= month + pad(last)).sort().map((d) => ({ d, v: pages.map((p) => p[d] || []).sort((a, b) => b.length - a.length)[0] })).filter((x) => x.v.length >= 20).map((x) => ({ date: x.d, ...range(x.v) }));
}
// 今月の過ぎた日。月の初め（7日まで）は、今週に入る前の月の分も読む。住所は 2026-12 に weather/land/ へ変わった（古い住所は転送で観測所の番号が消え、どこでもソウルの値になる）
export async function pastDays(stn, need, now = Date.now()) {
  const d = new Date(now + 9 * 36e5), list = [d]; if (d.getUTCDate() <= 7) list.unshift(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 0)));
  const one = (x) => need(`weather/land/past-obs/obs-by-day.do?stn=${stn}&yy=${x.getUTCFullYear()}&mm=${x.getUTCMonth() + 1}&obs=1`, 3600).then((html) => {
    if (!flat(html).includes(`value="${stn}" selected`)) throw new Error("station"); // ほかの観測所の値は出さない
    return parsePast(html);
  });
  return (await Promise.all(list.map((x, i) => i < list.length - 1 ? one(x).catch(() => []) : one(x)))).flat();
}
export async function kma(params, get = fetch) {
  const read = async (path, ttl) => { const r = await get(path.startsWith("https:") ? path : BASE + path, { headers: UA, signal: AbortSignal.timeout(12000), cf: { cacheTtl: ttl, cacheEverything: true } }); if (!r.ok) throw new Error("upstream " + r.status); return r.text(); };
  // 気象庁のページは、たまに1回目だけ失敗するので、1回だけやり直す
  const need = (path, ttl) => read(path, ttl).catch(() => read(path, ttl));
  const code = params.get("code") || "", stn = params.get("stn") || "";
  if (/^\d{10}$/.test(code)) {
    const q = `code=${code}&unit=m%2Fs`;
    const [x, d, n, sky] = await Promise.all([need("rss/dfs/hr1-forecast.do?zone=" + code, 600), need("wnuri-fct2021/main/digital-forecast.do?" + q + "&hr1=Y", 600), read("wnuri-fct2021/main/current-weather.do?" + q + "&aws=N", 300).catch(() => ""), SKY[code.slice(0, 2)] ? read("weather/land/city-obs.do", 600).catch(() => "") : ""]);
    const h = parseHours(x), days = parseDays(d);
    if (!h || !h.hours.length || !days.length) throw new Error("format");
    const here = parseNow(n); if (here) here.cloud = parseCloud(sky, SKY[code.slice(0, 2)]);
    return { source: "kma", issued: h.issued, now: here, hours: h.hours, days };
  }
  if (/^\d{2,3}$/.test(stn)) {
    const [days, y, today] = await Promise.all([/^[4-9]\d\d$/.test(stn) ? awsMonth(stn, read) : pastDays(stn, need).catch(() => []), yesterday(stn, read).catch(() => null), todaySoFar(stn, read).catch(() => [])]);
    return { source: "kma", days, yesterday: y, today };
  }
  return null;
}

// 持っておく値（2026-12-27 本人「まずはサーバーで持っている情報をみせ、ロード完了した最新を表示する」）。地域の番号と予報だけで、だれが見たかは残さない
export const HOLD = 3600, FRESH = 300, KEEP = 40;
export async function held(box, params, load = kma, now = Date.now()) {
  const code = params.get("code") || "", stn = params.get("stn") || "", key = /^\d{10}$/.test(code) ? "code:" + code : /^\d{2,3}$/.test(stn) ? "stn:" + stn : "";
  if (!key) return null;
  const old = await box.wxHeld(key).catch(() => null), age = old ? Math.max(0, Math.round((now - old.at) / 1000)) : Infinity;
  if (age <= (params.get("new") ? FRESH : HOLD)) return { ...old.data, age };
  const data = await load(params);
  if (data) await box.wxHeld(key, { at: now, data }).catch(() => {});
  return data && { ...data, age: 0 };
}
export async function heldStore(storage, key, value) {
  if (!value) return (await storage.get("wx:" + key)) || null;
  await storage.put("wx:" + key, value);
  const all = [...(await storage.list({ prefix: "wx:" }))];
  if (all.length > KEEP) await storage.delete(all.sort((a, b) => a[1].at - b[1].at).slice(0, all.length - KEEP).map((x) => x[0]));
  return null;
}
