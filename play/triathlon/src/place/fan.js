// トライアの町：現実と同じ地形・川・線路の上に、建て直された「扇の町」。stage 0・1・2＝5年・12年・20年後
// 町の計画の表は place/plan.js。ここは、時期ごとの表への組み直し・色・昔の町のあと・魔法の灯
'use strict';
import { D } from './data.js';
import { PLAN } from './plan.js';

// 土地の種類（data.js の lu）に足す：10 花畑、11 広場、12 もどってきた草の土
const KIND = { rice: 1, field: 2, wood: 3, park: 4, sand: 9, flowers: 10, plaza: 11, water: 12 };
export function table(stage) {
  const bit = 1 << stage, now = (L) => L.filter((o) => o[0] <= stage), some = (L) => { const o = []; for (let i = 0; i < L.length; i += 3) if (L[i] & bit) o.push(L[i + 1], L[i + 2]); return o; };
  const houses = PLAN.houses.filter((h) => h[6] <= stage), key = (h) => h[5].slice(0, 2).join(), kept = new Set(houses.map(key));
  return { ...D, roads: PLAN.roads[stage], ways: now(PLAN.ways).map((w) => [w[1], w[2]]), houses, bridges: now(PLAN.bridges).map((b) => b[1]), cros: stage ? now(PLAN.cros).map((c) => [c[1], c[2]]) : [], sig: [], zebra: [], pine: some(PLAN.pine), wood: some(PLAN.wood),
    areas: PLAN.areas.filter((a) => a[0] & bit).map((a) => ({ kind: KIND[a[1]], ring: a[2] })), old: { roads: D.roads, houses: D.houses.filter((h) => !kept.has(key(h))) } };
}
// 土地の種類の表を、いまの町に合わせる：昔の家と道の土は草にもどり、田・花畑・広場は計画のとおり
export function ground(use, land, areas, shapes, ring) {
  const u = use.map((v) => (v === 9 || v === 3 || v === 0 ? v : v === 4 ? 4 : 12)); for (const a of areas) { const s = shapes([[ring(a.ring)]]); for (let n = 0; n < u.length; n++) { const x = land.x0 + (n % land.nx) * land.step, z = land.z0 + (n / land.nx | 0) * land.step; if (s.has(x, z)) u[n] = a.kind; } } return u;
}

// 時期ごとの空と光：深い夜 → 青い時間 → 朝になる前の光。灯がともるたびに、少しずつ明るくなる
export const PAL = [
  { bg: '#1b2f57', top: '#050a20', ink: '#8ea4d8', dim: '#40507f', road: '#aebde6', lamp: '#ffc878', warm: '#ff9f55', sea: '#3f6fae', leaf: '#4b7f8a', sand: '#8f8a9a', hero: '#ffe9d2', fog: 0.0042, day: 0 },
  { bg: '#3d6293', top: '#122a5c', ink: '#a9bbe6', dim: '#5a6d9c', road: '#c3cff0', lamp: '#ffd08a', warm: '#ffab66', sea: '#4f86bd', leaf: '#5d9496', sand: '#a7a1ab', hero: '#ffeedb', fog: 0.0034, day: 0 },
  { bg: '#ecd3cb', top: '#3a6fbe', ink: '#6b78ab', dim: '#8f97bd', road: '#dfe4f6', lamp: '#ffd79a', warm: '#ffb27a', sea: '#6aa0cc', leaf: '#7fb3a4', sand: '#cbbfb4', hero: '#33304c', fog: 0.0026, day: 0 }
];
export const LIGHT = [
  { sun: [0.45, 0.75, 0.3], c: [0.4, 0.47, 0.62], sky: [0.62, 0.69, 0.84], gnd: [0.38, 0.42, 0.52] },
  { sun: [0.6, 0.65, 0], c: [0.42, 0.47, 0.6], sky: [0.7, 0.77, 0.9], gnd: [0.46, 0.5, 0.58] },
  { sun: [0.85, 0.3, -0.2], c: [0.52, 0.45, 0.42], sky: [0.76, 0.82, 0.95], gnd: [0.58, 0.6, 0.68] }
];
export const DUSK = [0.06, 0.34, 0.7]; // 物の色を、夜の色からどれだけ昼へもどすか
// 5年後は拾った材料と土の色、12年後は新しい木と白、20年後は白・青緑・明るい木
export const BASE = [
  { road: '#8d877c', newWalls: ['#cfc4b0', '#bcb09c', '#d8cfbf', '#a9a49a'], newDark: ['#6f6459', '#5e6468', '#74685a'], newWoods: ['#8a6d55', '#9a7a5a', '#7a6552'], newRoofs: ['#7c8a90', '#8a5a48', '#6d6f70'] },
  { road: '#96938a', newWalls: ['#ece6da', '#e0d8c9', '#f1efe9', '#d5d6d0'], newDark: ['#58707a', '#6b6259', '#4e6670'], newWoods: ['#a97a52', '#b98c62', '#95694a'], newRoofs: ['#4f6b74', '#5a6f66', '#6a5a50'] },
  { road: '#a5a39c', newWalls: ['#f6f4ef', '#eef0ee', '#f3ebdf', '#e6ecec'], newDark: ['#3f7480', '#4d7a72', '#53698c'], newWoods: ['#c08d5e', '#cc9f70', '#b07d56'], newRoofs: ['#3f7a80', '#4f8a7c', '#5a7fa0'] }
];
export const LAND = ['#d9c56a', '#c9c0b0', '#9a9a72']; // 花畑・広場・もどってきた草
