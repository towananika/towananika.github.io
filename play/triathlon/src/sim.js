// 遊びの中身。画面なし・node でも動く（test/play.mjs）。体の動き（走る・こぐ・泳ぐ）、灯、門
// inp = { x, z, y, hold }：x・z は世界での向き（長さ 0〜1）、y は泳ぐ時の上下、hold はボタン
'use strict';
import { real } from './real.js';
import { tria } from './tria.js';
import { athlon } from './athlon.js';
import { light, open } from './rules.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), turn = (a, b) => { let d = (b - a) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; };
export const build = { real: () => real(false), tria, athlon, home: () => real(true) };
export const REACH = { run: 1.9, bike: 3.4, swim: 3 };

export function enter(k) {
  const w = build[k](), s = w.start;
  return { k, w, ev: [], t: 0, over: false, b: { mode: w.mode, x: s.x, y: s.y, z: s.z, yaw: s.yaw, v: 0, vx: 0, vy: 0, vz: 0, air: false, slope: 0, bank: 0, pitch: 0, tilt: 0, dash: false, joy: 0, coast: true, acc: 0, warm: 0, buf: 0, coy: 0, was: false, gvy: 0, boost: 0, cool: 0, safe: [s.x, s.y, s.z], safeT: 0, water: 0 } };
}
const say = (G, type, v) => G.ev.push({ type, v });

function press(b, i, dt) { b.buf = i.hold && !b.was ? 0.14 : b.buf - dt; b.was = !!i.hold; }
function fallen(G, dt) { const b = G.b, w = G.w; if (!b.air && b.y > 0.35) { if ((b.safeT += dt) > 0.4) { b.safeT = 0; b.safe = b.next || b.safe; b.next = [b.x, b.y, b.z]; } } if (w.water != null && b.y < w.water - 0.3) { say(G, 'splash', { x: b.x, y: w.water, z: b.z }); [b.x, b.y, b.z] = b.safe; b.next = null; b.vx = b.vy = b.vz = b.v = 0; b.air = false; } }

function run(G, i, dt) {
  const b = G.b, P = G.w.P, m = Math.min(1, Math.hypot(i.x, i.z)); press(b, i, dt); b.warm = clamp(b.warm + (m > 0.8 && b.v > 4 ? dt / 2.5 : -dt / 0.6), 0, 1); b.dash = b.warm > 0.9;
  const top = 5.4 + 1.3 * b.warm, dx = i.x * top - b.vx, dz = i.z * top - b.vz, l = Math.hypot(dx, dz), k = l ? Math.min(1, (b.air ? 7 : 22) * dt / l) : 0; b.vx += dx * k; b.vz += dz * k;
  b.coy = b.air ? b.coy - dt : 0.12; if (b.buf > 0 && b.coy > 0) { b.vy = 4.8; b.air = true; b.buf = b.coy = 0; say(G, 'jump'); } if (b.air && b.vy > 1.6 && !i.hold) b.vy -= 14 * dt;
  const x0 = b.x, z0 = b.z; b.x += b.vx * dt; b.z += b.vz * dt; const h = P.push(b, 0.32, 1.7); if (h) { const d = b.vx * h[0] + b.vz * h[1]; if (d < 0) { b.vx -= d * h[0]; b.vz -= d * h[1]; } } G.w.bound(b);
  const f = P.floor(b.x, b.z, b.y); if (b.air) { b.vy -= P.g * dt; b.y += b.vy * dt; if (b.vy <= 0 && b.y <= f) { say(G, 'land', -b.vy); b.y = f; b.vy = 0; b.air = false; } } else if (f < b.y - 0.5) { b.air = true; b.vy = 0; } else b.y += (f - b.y) * Math.min(1, dt * 24);
  const v = Math.hypot(b.vx, b.vz), mv = Math.hypot(b.x - x0, b.z - z0) / dt; b.acc += ((v - b.v) / dt - b.acc) * Math.min(1, dt * 8); b.v = Math.min(v, mv + 0.5);
  const y0 = b.yaw; if (v > 0.3) b.yaw += turn(b.yaw, Math.atan2(b.vx, b.vz)) * Math.min(1, dt * 12); b.bank += (clamp(turn(y0, b.yaw) / dt * v * 0.012, -0.22, 0.22) - b.bank) * Math.min(1, dt * 8);
  const sx = Math.sin(b.yaw), sz = Math.cos(b.yaw); b.slope += ((P.at(b.x + sx, b.z + sz) - P.at(b.x - sx, b.z - sz)) / 2 - b.slope) * Math.min(1, dt * 6); fallen(G, dt);
}

function bike(G, i, dt) {
  const b = G.b, w = G.w, P = w.P, m = Math.min(1, Math.hypot(i.x, i.z)); press(b, i, dt); b.boost = Math.max(0, b.boost - dt); b.dash = b.boost > 0; let want = 0, bk = 0;
  if (m > 0.1) { want = turn(b.yaw, Math.atan2(i.x, i.z)); const rate = (b.air ? 0.8 : 1) * (3.4 - Math.min(1.4, b.v * 0.12)), d = clamp(want * 5, -rate, rate) * dt; b.yaw += d; bk = d / dt * b.v * 0.055; } b.bank += (clamp(bk, -0.55, 0.55) - b.bank) * Math.min(1, dt * 7);
  const top = b.boost > 0 ? 15 : 10.5, aim = m * top * (Math.abs(want) > 1.2 ? 0.35 : 1); b.coast = m < 0.1;
  if (!b.air) { b.v += clamp(aim - b.v, (b.coast ? -2.5 : -9) * dt, (b.boost > 0 ? 14 : 5.5) * dt) - b.slope * P.g * 0.32 * dt; b.v = clamp(b.v, 0, 18); }
  if (b.buf > 0 && !b.air) { b.vy = 3.6 + Math.max(0, b.gvy * 0.6); b.air = true; b.buf = 0; say(G, 'jump'); }
  const sx = Math.sin(b.yaw), sz = Math.cos(b.yaw), x0 = b.x, z0 = b.z; b.vx = sx * b.v; b.vz = sz * b.v; b.x += b.vx * dt; b.z += b.vz * dt; if (P.push(b, 0.5, 1.6)) { const mv = Math.hypot(b.x - x0, b.z - z0) / dt; if (mv < b.v * 0.6) { if (b.v > 5) say(G, 'bump', b.v); b.v = Math.max(1.2, mv); } } w.bound(b);
  const f = P.floor(b.x, b.z, b.y); if (b.air) { b.vy -= P.g * dt; b.y += b.vy * dt; if (b.y <= f) { say(G, 'land', Math.max(0, -b.vy)); b.y = f; b.air = false; b.gvy = 0; } }
  else { const g = (f - b.y) / dt; if (f < b.y - 0.35 || (b.gvy > 0.9 && b.gvy - g > 2.6)) { b.air = true; b.vy = Math.max(0, b.gvy); b.y += b.vy * dt; } else { b.gvy += (g - b.gvy) * Math.min(1, dt * 14); b.y = f; } }
  const s = (P.floor(b.x + sx * 0.6, b.z + sz * 0.6, b.y) - P.floor(b.x - sx * 0.6, b.z - sz * 0.6, b.y)) / 1.2; b.slope += ((b.air ? 0 : clamp(s, -1, 1)) - b.slope) * Math.min(1, dt * 9); const tl = b.air ? Math.atan2(b.vy, Math.max(4, b.v)) * 0.5 : Math.atan(b.slope); b.tilt += (tl - b.tilt) * Math.min(1, dt * 8);
  (w.rings || []).forEach((r) => { if (b.boost < 1 && Math.hypot(r.x - b.x, r.z - b.z) < r.r + 0.6 && Math.abs(b.y + 0.8 - r.y) < r.r) { b.boost = 1.6; r.hit = G.t; say(G, 'ring', r); } }); fallen(G, dt);
}

function swim(G, i, dt) {
  const b = G.b, P = G.w.P, m = Math.min(1, Math.hypot(i.x, i.y || 0, i.z)); press(b, i, dt); b.cool -= dt; b.boost = Math.max(0, b.boost - dt); b.dash = b.boost > 0;
  if (b.buf > 0 && b.cool <= 0) { b.cool = 0.75; b.boost = 0.45; b.buf = 0; const c = Math.cos(b.pitch), d = m > 0.1 ? [i.x / m, (i.y || 0) / m, i.z / m] : [Math.sin(b.yaw) * c, Math.sin(b.pitch), Math.cos(b.yaw) * c]; b.vx += d[0] * 4.2; b.vy += d[1] * 4.2; b.vz += d[2] * 4.2; say(G, 'swish'); }
  const e = 1 - Math.exp(-dt * (m > 0.1 ? 1.9 : 0.9)), T = 3.7; b.vx += (i.x * T - b.vx) * e; b.vy += ((i.y || 0) * T + (m > 0.1 ? 0 : 0.12) - b.vy) * e; b.vz += (i.z * T - b.vz) * e;
  b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; const q = { x: b.x, y: b.y - 0.5, z: b.z }; if (P.push(q, 0.5, 1, 0.1)) { b.x = q.x; b.z = q.z; } const f = P.floor(b.x, b.z, b.y - 0.7, 0.5) + 0.7; if (b.y < f) { b.y = f; b.vy = Math.max(0, b.vy); } G.w.bound(b);
  const h = Math.hypot(b.vx, b.vz); b.v = Math.hypot(h, b.vy); if (h > 0.25) { const y0 = b.yaw; b.yaw += turn(b.yaw, Math.atan2(b.vx, b.vz)) * Math.min(1, dt * 5); b.bank += (clamp(turn(y0, b.yaw) / dt * 0.25, -0.5, 0.5) - b.bank) * Math.min(1, dt * 4); } b.pitch += ((b.v > 0.4 ? Math.atan2(b.vy, Math.max(0.3, h)) : 0) - b.pitch) * Math.min(1, dt * 4);
}

const MOVE = { run, bike, swim };
export function step(G, S, i, dt) {
  if (G.over) return; const b = G.b, w = G.w; G.t += dt; MOVE[b.mode](G, i, dt); b.joy = Math.max(0, b.joy - dt);
  const low = b.mode === 'swim' ? 0.7 : 0, hit = w.P.step(dt, { x: b.x, y: b.y - low, z: b.z, vx: b.vx, vy: b.air || low ? b.vy : 0, vz: b.vz, r: b.mode === 'bike' ? 0.5 : 0.38, tall: low ? 1.3 : 1.7 }); if (hit) say(G, 'bump', hit);
  w.lights.forEach((l, n) => { if (S.lit.includes(n)) return; const d = l.float ? Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) : Math.abs(l.y - b.y) < 2.5 ? Math.hypot(l.x - b.x, l.z - b.z) : 99; if (d < REACH[b.mode] && light(S, n)) { b.joy = 2.5; say(G, 'light', n); if (open(S)) say(G, 'open'); } });
  const g = w.gate, d = Math.hypot(g.x - b.x, g.up ? g.y - b.y : 0, g.z - b.z); if (d < g.r * 0.9 && Math.abs(g.y - b.y) < 4) { if (open(S)) { G.over = true; say(G, 'gate'); } else if (!G.near) { G.near = true; say(G, 'shut', w.lights.length - S.lit.length); } } else if (d > g.r + 3) G.near = false;
}
// 次に行く所（矢印と距離）：近い灯、なければ門
export function next(G, S) { let o = null, bd = 1e9; G.w.lights.forEach((l, n) => { if (S.lit.includes(n)) return; const d = Math.hypot(l.x - G.b.x, l.z - G.b.z); if (d < bd) { bd = d; o = { x: l.x, y: l.y + (l.float ? 0 : 1.2), z: l.z, n }; } }); const g = G.w.gate; return o || { x: g.x, y: g.y + (g.up ? 0 : 1.6), z: g.z, n: -1 }; }
