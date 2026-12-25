// 試し画面だけの W。だれが何を選ぶか、反対や話し合い、ひかりは入れず、決めた順に建てる。本物の計算（企画のビルドモード）ができたら、W をそのまま渡して、これは消す
// world(hour)＝はじめから hour 時間たった時の W。0時間＝1日めの朝9時
'use strict';
const LIST = [[0, 'home', ['keep'], [5, 2, 2, 20]]], WORK = 14, CREW = 2, SLOW = 2; // 区画・種類・直し方・木、石、ガラス、建てる時間（企画の数）。1日14時間、2人で
const shift = (h) => { const d = Math.floor(h / 24); return (d * WORK + Math.min(WORK, h - d * 24)) * CREW; }; // h 時間までに、みんなで働いた時間の合計（朝9時から）
const unshift = (n) => { const d = Math.max(0, Math.ceil(n / (WORK * CREW)) - 1); return d * 24 + (n - d * WORK * CREW) / CREW; };
const rows = []; { let n = 0; for (const [p, k, fix, [wood, stone, glass, raise]] of LIST) { const haul = wood + stone + glass, t = unshift(n) + 3; const n0 = shift(t); n = n0 + (haul + raise) * SLOW; rows.push({ p, k, fix, need: { wood, stone, glass }, of: { haul, raise }, t, n0, e: unshift(n) }); } }
export const DAYS = Math.ceil(rows[rows.length - 1].e / 24) + 1;
export function world(hour) {
  const W = { hour, people: 5, site: null, built: [], src: { wood: { left: 20 }, stone: { left: 24 }, glass: { left: 14 } } };
  for (const r of rows) { if (r.t > hour) break; for (const m in r.need) W.src[m].left -= r.need[m]; if (r.e <= hour) { W.built.push(r); if (r.k === 'home') W.people += 1; } else { const n = (shift(hour) - r.n0) / SLOW; W.site = { ...r, haul: Math.max(0, r.of.haul - n), raise: Math.min(r.of.raise, r.of.raise + r.of.haul - n) }; } }
  return W;
}
