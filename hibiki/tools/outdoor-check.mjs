// 明日の気温と、外に出ると体にどれくらい悪いかを確かめる（前の日の夜の知らせ用）。
// 使い方（hibiki/ で）: node tools/outdoor-check.mjs [感じ方の記録.json] [場所.json]   出力は JSON。level が3以上（かなり悪い・出ないほうがいい）の時だけ知らせる
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
import { kma } from "../worker/kma.js";
const box = { module: { exports: {} } };
vm.runInNewContext(readFileSync(new URL("../weather/outdoor.js", import.meta.url), "utf8"), { module: box.module, Date, Math, Number, Object, String });
const R = box.module.exports;
const load = (f) => (f && existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : null);
const place = load(process.argv[3]) || { name: "ソウル", lat: 37.5665, lon: 126.978, code: "1114055000" };
const get = async (u, h) => { const r = await fetch(u, { headers: h, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw Error(r.status); return r.json(); };
const errors = [];
const air = get(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${place.lat}&longitude=${place.lon}&hourly=pm2_5,pm10&timezone=Asia/Seoul&forecast_days=3`).catch((e) => { errors.push("空気の汚れ: " + e.message); return null; });
let d;
try { d = R.fromKma(await kma(new URLSearchParams({ code: place.code }))); }
catch (e) {
  errors.push("気象庁: " + e.message);
  try { d = R.fromMet(await get(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${place.lat.toFixed(2)}&lon=${place.lon.toFixed(2)}`, { "User-Agent": "weather-check/1.0" })); }
  catch (e2) { errors.push("MET Norway: " + e2.message); console.log(JSON.stringify({ error: errors })); process.exit(1); }
}
const a = await air;
if (a) for (const k of ["pm2_5", "pm10"]) d.hourly[k] = d.hourly.time.map((t) => a.hourly[k][a.hourly.time.indexOf(t)]);
const date = new Date(Date.now() + 9 * 36e5 + 864e5).toISOString().slice(0, 10), i = d.daily.time.indexOf(date);
const min = d.daily.temperature_2m_min[i], max = d.daily.temperature_2m_max[i], t = R.main(min, max);
console.log(JSON.stringify({ source: d.source, kma: d.kma, min, max, color: R.band(t)?.name, wear: R.wear(t), ...R.day(d.hourly, date, R.lines(load(process.argv[2])?.records)), errors }, null, 1));
