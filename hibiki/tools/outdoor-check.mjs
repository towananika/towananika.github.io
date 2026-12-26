// 明日、外に出ると体にどれくらい悪いかを確かめる（前の日の夜の知らせ用）。
// 使い方（hibiki/ で）: node tools/outdoor-check.mjs [感じ方の記録.json]   出力は JSON。level が3以上（かなり悪い・出ないほうがいい）の時だけ知らせる
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
const box = { module: { exports: {} } };
vm.runInNewContext(readFileSync(new URL("../weather/outdoor.js", import.meta.url), "utf8"), { module: box.module, Date, Math, Number, Object, String });
const R = box.module.exports;
const LAT = 37.5665, LON = 126.978; // ソウル（市の代表地点）
const get = async (u, h) => { const r = await fetch(u, { headers: h, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw Error(r.status); return r.json(); };
const errors = [];
let d;
try {
  d = await get(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&hourly=temperature_2m,apparent_temperature,precipitation,precipitation_probability,snowfall,snow_depth,weather_code,wind_speed_10m,wind_gusts_10m,visibility&wind_speed_unit=ms&timezone=Asia/Seoul&past_days=1&forecast_days=3`);
  d.source = "Open-Meteo";
} catch (e) {
  errors.push("Open-Meteo: " + e.message);
  try { d = R.fromMet(await get(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=37.57&lon=126.98`, { "User-Agent": "weather-check/1.0" })); }
  catch (e2) { errors.push("MET Norway: " + e2.message); console.log(JSON.stringify({ error: errors })); process.exit(1); }
}
try {
  const a = await get(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${LAT}&longitude=${LON}&hourly=pm2_5,pm10&timezone=Asia/Seoul&past_days=1&forecast_days=3`);
  for (const k of ["pm2_5", "pm10"]) d.hourly[k] = d.hourly.time.map(t => a.hourly[k][a.hourly.time.indexOf(t)]);
} catch (e) { errors.push("空気の汚れ: " + e.message); }
const file = process.argv[2];
const records = file && existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).records : [];
const date = new Date(Date.now() + 9 * 36e5 + 864e5).toISOString().slice(0, 10);
const r = R.day(d.hourly, date, R.shift(records));
console.log(JSON.stringify({ source: d.source, ...r, errors }, null, 1));
