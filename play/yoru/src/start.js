// 始まりの土地：戦争で何もなくなった所に、家が建っていく。?world=start で開く。&at=x,z で、地図の同じ場所に立つ（座標は land/base.js と同じ m）
// ここは、歩ける地面と立つ場所だけ。地面・空・天気・がれき・火・建つ家の絵は grow/（マップ担当）を start-scene.js で出す
'use strict';
import { field, create } from './phys.js';
import { Frame, rgb } from './draw.js';
import { SPOT as SITE } from './grow/town.js';
import { world } from './grow/try.js';
import { KEY, reader } from './start-save.js';
import { BASE, CREDIT, high, water } from './land/base.js';

const C = Object.fromEntries(Object.entries({ bg: '#e9f3f2', top: '#8fc4e6', ink: '#4f6f63', dim: '#a9bcae', road: '#b99c78', lamp: '#f26a12', warm: '#d9482f', sea: '#5aaee0', rock: '#8d8890', hero: '#23324a' }).map(([k, v]) => [k, rgb(v)]));
const S = C.S = Object.fromEntries(Object.entries({ grass: '#93bb74', dry: '#b9b980', sand: '#e6d2a0', wet: '#c9b88c', hill: '#7da56c', sea: '#4fa8d4', gate: '#8a7fc4' }).map(([k, v]) => [k, rgb(v)]));
Object.assign(C, { fog: 0.0026, day: 1, light: { sun: [0.5, 0.72, 0.42], c: [0.52, 0.47, 0.38], sky: [0.62, 0.66, 0.74], gnd: [0.5, 0.52, 0.48] } });
export const CAMP = [246, -151], EDGE = 6, X1 = BASE.x0 + (BASE.nx - 1) * BASE.st, Z1 = BASE.z0 + (BASE.nz - 1) * BASE.st;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// 立てる場所か：地図の中で、水の上でない
export const dry = (x, z) => Number.isFinite(x) && Number.isFinite(z) && x > BASE.x0 + EDGE && x < X1 - EDGE && z > BASE.z0 + EDGE && z < Z1 - EDGE && !water(x, z) && high(x, z) > 0.4;
// 押した所が水の上なら、いちばん近い陸へ
export function shore(x, z) { if (!Number.isFinite(x) || !Number.isFinite(z)) return CAMP; x = clamp(x, BASE.x0 + EDGE + 1, X1 - EDGE - 1); z = clamp(z, BASE.z0 + EDGE + 1, Z1 - EDGE - 1); for (let r = 0; r < 400; r += 4) for (let i = 0; i < (r ? 24 : 1); i++) { const a = i / 24 * 6.2832, u = x + Math.sin(a) * r, v = z + Math.cos(a) * r; if (dry(u, v)) return [u, v]; } return CAMP; }

// 海ぎわの点。波の音は、聞く人からいちばん近い所で鳴る
let EDGES = null; const edges = () => { if (EDGES) return EDGES; EDGES = []; for (let x = BASE.x0; x < X1; x += 10) for (let z = BASE.z0; z < Z1; z += 10) if (high(x, z) < 0 && [[10, 0], [-10, 0], [0, 10], [0, -10]].some(([a, b]) => high(x + a, z + b) >= 0)) EDGES.push([x, z]); return EDGES; };
export const seaside = (x, z) => { let d = 1e9, p = [x, z + 1e4]; for (const q of edges()) { const e = (q[0] - x) ** 2 + (q[1] - z) ** 2; if (e < d) { d = e; p = q; } } return p; };
// 街のようす：地図の保存があれば、その街。なければ、火のまわりに1軒建つまでの見本（15秒で1時間）
const sample = () => { let hour = 2; const f = (dt) => { hour += Math.min(dt, 0.1) / 15; return world(hour); }; f.at = (h) => { hour = h; }; return f; };
const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
export function start(spot, read = reader(saved) || sample()) {
  const lot = read.lot || 0, [lx, lz, la] = SITE[lot], [sx, sz] = spot ? shore(...spot) : lot ? [lx + Math.sin(la) * 16 + Math.cos(la) * 4, lz + Math.cos(la) * 16 - Math.sin(la) * 4] : CAMP, F = new Frame(), D = new Frame(), land = field(BASE.x0, BASE.z0, X1, Z1, 5, (x, z) => { const h = high(x, z); return water(x, z) ? Math.min(h, -0.6) : h; }), at = land.at, P = create({ g: 9.8, drag: 0.01, at }), [fx, fz] = SITE.fire, look = Math.atan2(lx + (lot ? 0 : 6) - sx, lz + (lot ? 0 : 5) - sz);
  const w = { slow: true, mode: 'run', P, pal: C, frame: F, fine: D, land, grow: read, lights: [], rides: [], props: P.props, start: { x: sx, y: at(sx, sz), z: sz, yaw: look }, gate: { x: 0, y: -999, z: 0, yaw: 0, r: 3.4, hide: true }, water: 0, sound: 'start', amb: { now: { hour: 11, rain: 0, wet: 0, wind: 0.35, work: false }, put(a) { a.put('sea', seaside); a.put('fire', fx, fz); } }, center: [sx, 8, sz], span: 240, credit: CREDIT, places: [],
    bound: (p) => { p.x = clamp(p.x, BASE.x0 + EDGE, X1 - EDGE); p.z = clamp(p.z, BASE.z0 + EDGE, Z1 - EDGE); } };
  return w;
}
