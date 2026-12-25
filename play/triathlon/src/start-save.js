// 地図（first.html）で決めた街を、3Dの土地が読む形 W（grow/town.js の頭）にする。読むだけで、書かない
// 保存の中身は first/game.js の頭。段 step：0 夜の火、1〜5 案と話し合い、6〜8 材料運び、9 屋根の色、10 建てている、11 からは灯のともった家
'use strict';
import { load } from './first/game.js';
export const KEY = 'triathlon-first-v1', HOUR = 20; // HOUR＝3Dの中の1時間（秒）
const LOT = { wall: 0, sea: 1, river: 2 }, NEED = { wood: 5, stone: 2, glass: 2 }, SUM = 9, RAISE = 20, HEAP = { wood: 20, stone: 24, glass: 14 }, ROOF = { red: [0.72, 0.34, 0.27], blue: [0.32, 0.46, 0.62], grass: [0.48, 0.6, 0.36] }, DONE = 30;
// 入った時の時刻（1日めの朝9時からの時間）：最初の夜 → 朝 → 昼 → 夕方の、雨上がり
const from = (step) => (step < 1 ? 13 : step < 6 ? 0.5 : step < 9 ? 3 : step < 11 ? 5.5 : 34);
export function town(g, hour) {
  const kept = g.step > 5 ? g.got || {} : {}, W = { hour, people: g.step > 12 ? 6 : 5, site: null, built: [], src: {} };
  for (const m in HEAP) W.src[m] = { left: HEAP[m] - (kept[m] || g.step > 8 ? NEED[m] : 0) };
  if (g.step < 6) return W;
  const b = { p: LOT[g.place], k: 'home', fix: [...(g.place === 'wall' ? ['keep'] : []), ...(g.shape === 'small' ? ['small'] : []), ...Object.values(g.fix)], shape: g.shape, roof: ROOF[g.roof], need: NEED, of: { haul: SUM, raise: RAISE }, t: 0, e: DONE };
  if (g.step > 10) W.built.push(b); else W.site = { ...b, haul: g.step > 8 ? 0 : SUM - Object.keys(NEED).reduce((s, m) => s + (kept[m] ? NEED[m] : 0), 0), raise: g.step > 9 ? RAISE * 0.45 : RAISE };
  return W;
}
// 保存があれば、それを読む関数。なければ null（見本が建つ）。別の画面で進めた時のために、3秒ごとに見直す
export function reader(get) {
  let s = get(), g = load(s), wait = 3; if (!g) return null; let hour = from(g.step);
  const f = (dt) => { hour += Math.min(dt, 0.1) / HOUR; if ((wait -= dt) < 0) { wait = 3; const n = get(); if (n !== s) { s = n; const q = load(n); if (q) { if (q.step > 10 && g.step < 11) hour = Math.max(hour, from(11)); g = q; } } } return town(g, hour); };
  f.lot = g.step > 5 ? LOT[g.place] : 0; return f; // lot＝はじめに見る敷地
}
