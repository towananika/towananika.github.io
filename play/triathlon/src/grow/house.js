// 家を、ますの部品の列にする。列の順＝積む順（土台 → 柱とはり → 壁と窓 → 屋根 → 灯）。はじめの n 個だけ見せれば、建つ途中の姿になる
// 返り＝[[部品, x, y, z, 向き, 色, { lean, roll, s }], …]（家のまん中が 0、前は +z、単位 m）。段の区切りは cut
'use strict';
export const STONE = [0.74, 0.72, 0.68], WOOD = [0.86, 0.68, 0.45], WALL = [0.9, 0.84, 0.73], ROOF = [0.5, 0.42, 0.4];
const vary = (c, i, k = 0.05) => { const t = 1 + ((i * 7919 % 13) / 12 - 0.5) * 2 * k; return c.map((v) => v * t); };

export function house(o = {}) { // o＝{ small: 小さい家, glass: 窓の大きな家, roof: 屋根の色, fix: 直し方の名前（hearth 煙突、lampwin 窓の灯、lantern 入口の灯、bench 長いす） }
  const w = o.small ? 6 : 8, d = 6, up = 6, L = [], cut = [], X = w / 2, Z = d / 2, y0 = 0.5, H = y0 + up * 0.5, turn = Math.PI / 2; let i = 0; const add = (n, x, y, z, yaw, c, e) => L.push([n, x, y, z, yaw, c, e]);
  for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) add('base', x - X + 0.5, 0, z - Z + 0.5, 0, vary(STONE, i++, 0.06)); add('base', 0.5, -0.24, Z + 0.5, 0, STONE); cut.push(L.length);
  const post = (x, z) => add('beam', x, y0 + up * 0.25, z, 0, vary(WOOD, i++), { roll: turn, s: [up * 0.5, 1, 1] }); for (let x = 0; x <= w; x += 2) for (const z of [-Z + 0.1, Z - 0.1]) post(x - X + (x ? x === w ? -0.1 : 0 : 0.1), z); for (const x of [-X + 0.1, X - 0.1]) for (const z of [-1, 1]) post(x, z);
  for (const z of [-Z + 0.1, Z - 0.1]) for (let x = 0; x < w; x++) add('beam', x - X + 0.5, H, z, 0, vary(WOOD, i++)); for (let x = 0; x <= w; x += 2) { const px = x - X + (x ? x === w ? -0.1 : 0 : 0.1); for (const e of [-1, 1]) for (let k = 0; k < 3; k++) add('beam', px, H + (2.5 - k) * 0.55 + 0.1, e * (k + 0.5), e * turn, vary(WOOD, i++), { roll: 0.503, s: [1.14, 1, 1] }); } cut.push(L.length); // 柱、けた、たるき
  // 壁：下の段から。窓と戸の所は、壁のかわりに窓と戸
  const wide = (f, u, r) => (f === 0 && u === w / 2 ? (r < 4 ? (r ? 1 : 'door') : 0) : (f % 2 ? u > 0 && u < d - 1 : u > 0 && u < w - 1 && Math.abs(u - w / 2 + 0.5) > 1) && r > 0 && r < 4 ? (r === 1 ? 'window' : 1) : 0); // 窓の大きな家：高さ1.5m の窓を並べる
  const hole = o.glass ? wide : (f, u, r) => (f === 0 ? (u === w / 2 ? (r < 4 ? (r ? 1 : 'door') : 0) : (u === 1 || u === w - 2) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0) : f === 2 ? ((u === 1 || u === w - 2) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0) : (u === 1 || u === 4) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0);
  for (let r = 0; r < up; r++) for (let f = 0; f < 4; f++) for (let u = 0; u < (f % 2 ? d : w); u++) { const t = hole(f, u, r), side = f % 2, yaw = [0, turn, Math.PI, -turn][f], q = u + 0.5 - (side ? Z : X), x = side ? (f === 1 ? X - 0.1 : -X + 0.1) : q, z = side ? q : (f ? -Z + 0.1 : Z - 0.1); if (t === 1) continue; add(t || 'wall', x, y0 + r * 0.5, z, yaw, t ? [1, 1, 1] : vary(WALL, i++, 0.02), o.glass && t === 'window' ? { s: [1, 1.5, 1] } : undefined); }
  for (const f of [-1, 1]) { add('gable', f * (X - 0.1), H, 0, f * turn, vary(WALL, i++, 0.02)); add('window', f * (X - 0.1), H + 0.4, 0, f * turn, [1, 1, 1], { s: [0.8, 0.8, 1.1] }); } cut.push(L.length); // 妻の壁
  for (let k = 3; k >= 0; k--) for (const e of [1, -1]) for (let x = -1; x <= w; x++) add('roof', x - X + 0.5, H + (2.5 - k) * 0.55 + 0.3, e * (k + 0.5), e < 0 ? Math.PI : 0, vary(o.roof || ROOF, i++, 0.07), { lean: 0.503 }); for (let x = -1; x <= w; x++) add('beam', x - X + 0.5, H + 1.78, 0, 0, vary(o.roof || ROOF, i++, 0.05).map((v) => v * 0.9), { s: [1, 1.2, 2] });
  // みんなの心配から決まった直し方
  const fix = o.fix || [], u = 1.5 - X, F = Z + 0.1; if (fix.includes('hearth')) for (let r = 0; r < 15; r++) add('block', X + 0.4, r * 0.49 - 0.1, -1.5, r % 2 ? turn : 0, vary(STONE, i++, 0.1), { s: r < 14 ? [0.86, 1, 3.3] : [1.05, 0.4, 4] });
  if (fix.includes('bench')) { for (const e of [-0.75, 0.75]) add('block', u + e, 0, F + 0.75, 0, vary(STONE, i++), { s: [0.24, 0.84, 1.6] }); for (const e of [-0.15, 0.03, 0.21]) add('beam', u, 0.41, F + 0.72 + e, 0, vary(WOOD, i++), { s: [2, 0.5, 1.05] }); }
  if (fix.includes('lampwin')) { const y = o.glass ? 0.9 : 1.4; add('beam', u, y, F + 0.14, 0, WOOD, { s: [1.1, 0.4, 1.8] }); add('light', u, y + 0.06, F + 0.16, 0, [1, 1, 1]); }
  if (fix.includes('lantern')) { add('beam', -0.4, 2.75, F + 0.22, turn, WOOD, { s: [0.5, 0.4, 0.4] }); add('light', -0.4, 2.35, F + 0.38, 0, [1, 1, 1], { s: [1.4, 1.4, 1.4] }); } cut.push(L.length);
  return { L, cut, w, d };
}
