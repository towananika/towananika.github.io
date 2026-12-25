// 家を、ますの部品の列にする。列の順＝積む順（土台 → 柱とはり → 壁と窓 → 屋根 → 灯）。はじめの n 個だけ見せれば、建つ途中の姿になる
// 返り＝[[部品, x, y, z, 向き, 色, { lean, roll, s }], …]（家のまん中が 0、前は +z、単位 m）。段の区切りは cut
'use strict';
export const STONE = [0.74, 0.72, 0.68], WOOD = [0.86, 0.68, 0.45], WALL = [0.9, 0.84, 0.73], ROOF = [0.5, 0.42, 0.4];
const vary = (c, i, k = 0.05) => { const t = 1 + ((i * 7919 % 13) / 12 - 0.5) * 2 * k; return c.map((v) => v * t); };

export function house(o = {}) { // o＝{ small: 小さい家, roof: 屋根の色 }
  const w = o.small ? 6 : 8, d = 6, up = 6, L = [], cut = [], X = w / 2, Z = d / 2, y0 = 0.5, H = y0 + up * 0.5, turn = Math.PI / 2; let i = 0; const add = (n, x, y, z, yaw, c, e) => L.push([n, x, y, z, yaw, c, e]);
  for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) add('base', x - X + 0.5, 0, z - Z + 0.5, 0, vary(STONE, i++, 0.06)); add('base', 0.5, -0.24, Z + 0.5, 0, STONE); cut.push(L.length);
  const post = (x, z) => add('beam', x, y0 + up * 0.25, z, 0, vary(WOOD, i++), { roll: turn, s: [up * 0.5, 1, 1] }); for (let x = 0; x <= w; x += 2) for (const z of [-Z + 0.1, Z - 0.1]) post(x - X + (x ? x === w ? -0.1 : 0 : 0.1), z); for (const x of [-X + 0.1, X - 0.1]) for (const z of [-1, 1]) post(x, z);
  for (const z of [-Z + 0.1, Z - 0.1]) for (let x = 0; x < w; x++) add('beam', x - X + 0.5, H, z, 0, vary(WOOD, i++)); for (let x = 0; x <= w; x += 2) { const px = x - X + (x ? x === w ? -0.1 : 0 : 0.1); for (const e of [-1, 1]) for (let k = 0; k < 3; k++) add('beam', px, H + (2.5 - k) * 0.55 + 0.1, e * (k + 0.5), e * turn, vary(WOOD, i++), { roll: 0.503, s: [1.14, 1, 1] }); } cut.push(L.length); // 柱、けた、たるき
  // 壁：下の段から。窓と戸の所は、壁のかわりに窓と戸
  const hole = (f, u, r) => (f === 0 ? (u === w / 2 ? (r < 4 ? (r ? 1 : 'door') : 0) : (u === 1 || u === w - 2) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0) : f === 2 ? ((u === 1 || u === w - 2) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0) : (u === 1 || u === 4) && (r === 2 || r === 3) ? (r === 2 ? 'window' : 1) : 0);
  for (let r = 0; r < up; r++) for (let f = 0; f < 4; f++) for (let u = 0; u < (f % 2 ? d : w); u++) { const t = hole(f, u, r), side = f % 2, yaw = [0, turn, Math.PI, -turn][f], q = u + 0.5 - (side ? Z : X), x = side ? (f === 1 ? X - 0.1 : -X + 0.1) : q, z = side ? q : (f ? -Z + 0.1 : Z - 0.1); if (t === 1) continue; add(t || 'wall', x, y0 + r * 0.5, z, yaw, t ? [1, 1, 1] : vary(WALL, i++, 0.02)); }
  for (const f of [-1, 1]) { add('gable', f * (X - 0.1), H, 0, f * turn, vary(WALL, i++, 0.02)); add('window', f * (X - 0.1), H + 0.4, 0, f * turn, [1, 1, 1], { s: [0.8, 0.8, 1.1] }); } cut.push(L.length); // 妻の壁
  for (let k = 3; k >= 0; k--) for (const e of [1, -1]) for (let x = -1; x <= w; x++) add('roof', x - X + 0.5, H + (2.5 - k) * 0.55 + 0.3, e * (k + 0.5), e < 0 ? Math.PI : 0, vary(o.roof || ROOF, i++, 0.07), { lean: 0.503 }); for (let x = -1; x <= w; x++) add('beam', x - X + 0.5, H + 1.78, 0, 0, vary(o.roof || ROOF, i++, 0.05).map((v) => v * 0.9), { s: [1, 1.2, 2] }); cut.push(L.length);
  return { L, cut, w, d };
}
