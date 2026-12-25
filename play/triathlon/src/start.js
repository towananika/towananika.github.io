// 地形だけの土地：本物の高さと水だけの、町のない世界。?world=start で開く。&at=x,z で、地図の同じ場所に立つ（座標は land/base.js と同じ m）
// ここは、歩ける地面・水・空・立つ場所だけ。がれき、火、建てた家は、add の人（マップ担当の部品）が F と P に足す
'use strict';
import { field, create } from './phys.js';
import { Frame, rgb } from './draw.js';
import { skin, tint } from './map/net.js';
import * as X from './map/parts.js';
import { BASE, CREDIT, high, water } from './land/base.js';

const C = Object.fromEntries(Object.entries({ bg: '#e9f3f2', top: '#8fc4e6', ink: '#4f6f63', dim: '#a9bcae', road: '#b99c78', lamp: '#f26a12', warm: '#d9482f', sea: '#5aaee0', rock: '#8d8890', hero: '#23324a' }).map(([k, v]) => [k, rgb(v)]));
const S = C.S = Object.fromEntries(Object.entries({ grass: '#93bb74', dry: '#b9b980', sand: '#e6d2a0', wet: '#c9b88c', hill: '#7da56c', sea: '#4fa8d4', gate: '#8a7fc4' }).map(([k, v]) => [k, rgb(v)]));
Object.assign(C, { fog: 0.0026, day: 1, light: { sun: [0.5, 0.72, 0.42], c: [0.52, 0.47, 0.38], sky: [0.62, 0.66, 0.74], gnd: [0.5, 0.52, 0.48] } });
export const CAMP = [350, 60], EDGE = 6, X1 = BASE.x0 + (BASE.nx - 1) * BASE.st, Z1 = BASE.z0 + (BASE.nz - 1) * BASE.st;
const BAND = [[-1, S.wet], [1, S.sand], [4, S.dry], [9, S.grass], [26, S.hill]], shade = (h) => { let i = 0; while (i < BAND.length - 2 && h > BAND[i + 1][0]) i++; const [a, c] = BAND[i], [b, d] = BAND[i + 1], k = Math.max(0, Math.min(1, (h - a) / (b - a))); return c.map((v, n) => v + (d[n] - v) * k); }; // 高さで、砂から草へなめらかに
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// 立てる場所か：地図の中で、水の上でない
export const dry = (x, z) => Number.isFinite(x) && Number.isFinite(z) && x > BASE.x0 + EDGE && x < X1 - EDGE && z > BASE.z0 + EDGE && z < Z1 - EDGE && !water(x, z) && high(x, z) > 0.4;
// 押した所が水の上なら、いちばん近い陸へ
export function shore(x, z) { if (!Number.isFinite(x) || !Number.isFinite(z)) return CAMP; x = clamp(x, BASE.x0 + EDGE + 1, X1 - EDGE - 1); z = clamp(z, BASE.z0 + EDGE + 1, Z1 - EDGE - 1); for (let r = 0; r < 400; r += 4) for (let i = 0; i < (r ? 24 : 1); i++) { const a = i / 24 * 6.2832, u = x + Math.sin(a) * r, v = z + Math.cos(a) * r; if (dry(u, v)) return [u, v]; } return CAMP; }

// 海ぎわの点。波の音は、聞く人からいちばん近い所で鳴る
let EDGES = null; const edges = () => { if (EDGES) return EDGES; EDGES = []; for (let x = BASE.x0; x < X1; x += 10) for (let z = BASE.z0; z < Z1; z += 10) if (high(x, z) < 0 && [[10, 0], [-10, 0], [0, 10], [0, -10]].some(([a, b]) => high(x + a, z + b) >= 0)) EDGES.push([x, z]); return EDGES; };
export const seaside = (x, z) => { let d = 1e9, p = [x, z + 1e4]; for (const q of edges()) { const e = (q[0] - x) ** 2 + (q[1] - z) ** 2; if (e < d) { d = e; p = q; } } return p; };
export function start(spot, add) {
  const [sx, sz] = spot ? shore(...spot) : shore(...CAMP), F = new Frame(), D = new Frame(), land = field(BASE.x0, BASE.z0, X1, Z1, 5, (x, z) => { const h = high(x, z); return water(x, z) ? Math.min(h, -0.6) : h; }), at = land.at, P = create({ g: 9.8, drag: 0.01, at });
  F.wire = false;
  skin(F, land, () => true, (x, z, h) => tint(shade(h), 0.05 * Math.sin(x * 0.07) * Math.cos(z * 0.08) + 0.04 * Math.sin(h * 0.8)));
  for (let x = BASE.x0 - 400; x < X1 + 400; x += 50) for (let z = BASE.z0 - 400; z < Z1 + 400; z += 50) X.fan(F, [[x, 0, z], [x, 0, z + 50], [x + 50, 0, z + 50], [x + 50, 0, z]], S.sea, 7);
  const w = { slow: true, mode: 'run', P, pal: C, frame: F, fine: D, land, lights: [], props: P.props, start: { x: sx, y: at(sx, sz), z: sz, yaw: 0 }, gate: { x: 0, y: -999, z: 0, yaw: 0, r: 3.4, hide: true }, water: 0, sound: 'start', amb: { now: { hour: 16, rain: 0, wet: 0, wind: 0.35, work: false }, put(a) { a.put('sea', seaside); a.put('fire', 1e6, 1e6); /* 場所のない音はどこでも鳴るので、火のない時は遠くへ */ for (const f of w.fires || []) a.put('fire', f.x, f.z); } }, center: [sx, 8, sz], span: 240, credit: CREDIT, places: [],
    bound: (p) => { p.x = clamp(p.x, BASE.x0 + EDGE, X1 - EDGE); p.z = clamp(p.z, BASE.z0 + EDGE, Z1 - EDGE); } };
  if (add) add(w, { F, D, P, at }); w.props = P.props; return w;
}
