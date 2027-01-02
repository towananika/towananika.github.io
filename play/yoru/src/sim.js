// 遊びの中身。画面なし・node でも動く（test/play.mjs）。体の動き（走る・こぐ・泳ぐ）、灯、門
// inp = { x, z, y, hold }：x・z は世界での向き（長さ 0〜1）、y は泳ぐ時の上下、hold はボタン
'use strict';
import { place } from './place.js';
import { tria } from './tria.js';
import { athlon } from './athlon.js';
import { start } from './start.js';
import { light, open, need } from './rules.js';
import { space } from './space.js';
import { step as echoStep } from './echo.js';
import { park, step as rideStep } from './ride.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), turn = (a, b) => { let d = (b - a) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; };
export const build = { start, real: () => place(false), tria, athlon, home: () => place(true) };
export const REACH = { run: 1.9, bike: 3.4, swim: 3 };

// R＝Rapier（vendor/rapier.js、init ずみ）
// spot＝[x, z]。地形だけの土地で、立つ場所
export function enter(k, R, spot) {
  const w = build[k](k === 'start' ? spot : undefined); park(w, k === 'home'); const s = w.start, b = { mode: w.mode, x: s.x, y: s.y, z: s.z, yaw: s.yaw, v: 0, vx: 0, vy: 0, vz: 0, air: false, slope: 0, bank: 0, pitch: 0, tilt: 0, dash: false, joy: 0, coast: true, acc: 0, warm: 0, buf: 0, coy: 0, load: 0, squat: 0, dip: 0, held: 0, climb: null, was: false, boost: 0, cool: 0, safe: [s.x, s.y, s.z], safeT: 0 };
  return { k, w, ev: [], t: 0, over: false, b, man: { acc: 1, top: 1, jump: 1 }, space: space(R, w.P, w.mode, s, w.water) };
}
// 動かす人の体を入れる（motion/body.js の mass・power）。重さと押す力は物理へ、力は走り出し・いちばん速い時・とぶ高さへ
export function wear(G, o) { G.space.body(o); const p = clamp(o.power, 0.7, 1.4); G.man = { acc: p, top: p ** 0.3, jump: p ** 0.2 }; }
// 跳ぶ高さ m：その場と、走りながら（大人の実測 0.25〜0.45m の間）。速さは v＝√(2gh)。力の差は man.jump。w.leap＝世界ごとの倍率（魔法で高く跳ぶ世界を作る時に使う。ふつうは 1）
export const LEAP = { still: 0.34, run: 0.42 };
const LEDGE = 1.35; // 手をかけて上がれる高さ m。これより低い段は、跳ぶボタンでのぼる
const ledge = (P, b) => { const x = Math.sin(b.yaw), z = Math.cos(b.yaw); for (const d of [0.5, 0.7]) { const y = P.floor(b.x + x * d, b.z + z * d, b.y, LEDGE); if (y - b.y > 0.5) return y; } return null; };
const say = (G, type, v) => G.ev.push({ type, v });
// 灯をともす。さわった時と、光のほうから追いついて来た時（find.js の catch）
export function kindle(G, S, n) { if (!light(S, n)) return false; G.b.joy = 2.5; say(G, 'light', n); if (S.lit.length === need(S)) say(G, 'open'); return true; }

function press(b, i, dt) { b.buf = i.hold && !b.was ? 0.14 : b.buf - dt; b.was = !!i.hold; }
// 海に落ちたら、さっきの場所へもどる。世界のはしでは止まる
function after(G, dt) { const b = G.b, w = G.w, x = b.x, y = b.y, z = b.z; w.bound(b); if (b.mode !== 'swim') { if (!b.air && b.y > 0.35) { if ((b.safeT += dt) > 0.4) { b.safeT = 0; b.safe = b.next || b.safe; b.next = [b.x, b.y, b.z]; } } if ((w.water != null && b.y < w.water - 0.3) || b.y < -60) { say(G, 'splash', { x: b.x, y: w.water, z: b.z }); [b.x, b.y, b.z] = b.safe; b.y += 0.05; b.next = null; b.vx = b.vy = b.vz = b.v = 0; b.air = false; G.space.move(b, true); return; } } if (b.x !== x || b.y !== y || b.z !== z) G.space.move(b); }
const heard = (G, e) => { if (e.land > 0.8) say(G, 'land', e.land); if (e.hit > 0) say(G, 'bump', e.hit); };

function run(G, i, dt) {
  const b = G.b, w = G.w, P = w.P, m = Math.min(1, Math.hypot(i.x, i.z)); press(b, i, dt); b.warm = clamp(b.warm + (m > 0.8 && b.v > 4 ? dt / 2.5 : -dt / 0.6), 0, 1); b.dash = b.warm > 0.9; const top = (5.4 + 1.3 * b.warm) * G.man.top;
  // 跳ぶ：しゃがんでためる → ける → 空中（むきは、ほとんど変えられない）→ 着地で、落ちた高さの分だけ沈む
  b.coy = b.air ? b.coy - dt : 0.12; let up = 0, rise = 0; if (b.buf > 0 && b.coy > 0 && !b.load && !b.climb) { const y = ledge(P, b); b.buf = 0; if (y != null) { b.climb = { y, from: b.y, t: 0 }; say(G, 'jump'); } else b.load = b.v > 2.5 ? 0.06 : 0.13; }
  if (b.load) { b.load = Math.max(0, b.load - dt); if (!b.load && b.coy > 0) { up = Math.sqrt(2 * P.g * (b.v > 2.5 ? LEAP.run : LEAP.still) * (w.leap || 1)) * G.man.jump; b.coy = 0; say(G, 'jump'); } }
  const c = b.climb; if (c) { c.t += dt; if (b.y < c.y + 0.03 && c.t < 1.1) rise = 2; else b.climb = null; } const slow = c ? 0.12 : 1 - 0.6 * (b.held > 0 ? b.dip : 0), hx = c ? Math.sin(b.yaw) * 1.5 : i.x * top * slow, hz = c ? Math.cos(b.yaw) * 1.5 : i.z * top * slow;
  const e = G.space.go(b, { x: hx, z: hz, acc: 22 * G.man.acc, air: c ? 12 : 1.5, up, rise }, dt); heard(G, e); if (e.land > 0.8) { b.dip = clamp(e.land / 7.5, 0.15, 1); b.held = 0.05 + 0.22 * b.dip; }
  b.held -= dt; const low = b.load ? (b.v > 2.5 ? 0.35 : 0.75) : b.held > 0 ? b.dip : 0; b.squat += (low - b.squat) * (1 - Math.exp(-dt / (low > b.squat ? 0.045 : 0.13))); if (b.squat < 0.004) b.squat = 0;
  const v = Math.hypot(b.vx, b.vz), y0 = b.yaw; b.acc += ((v - b.v) / dt - b.acc) * Math.min(1, dt * 8); b.v = v; const want = m > 0.1 && v < 1 ? Math.atan2(i.x, i.z) : v > 0.3 ? Math.atan2(b.vx, b.vz) : b.yaw; b.yaw += turn(b.yaw, want) * Math.min(1, dt * 12); b.bank += (clamp(turn(y0, b.yaw) / dt * v * 0.012, -0.22, 0.22) - b.bank) * Math.min(1, dt * 8);
  const sx = Math.sin(b.yaw), sz = Math.cos(b.yaw); b.slope += ((P.at(b.x + sx, b.z + sz) - P.at(b.x - sx, b.z - sz)) / 2 - b.slope) * Math.min(1, dt * 6); after(G, dt);
}

function bike(G, i, dt) {
  const b = G.b, w = G.w, P = w.P, m = Math.min(1, Math.hypot(i.x, i.z)); press(b, i, dt); b.boost = Math.max(0, b.boost - dt); b.dash = b.boost > 0; let want = 0, bk = 0;
  if (m > 0.1) { want = turn(b.yaw, Math.atan2(i.x, i.z)); const rate = (b.air ? 0.8 : 1) * (3.4 - Math.min(1.4, b.v * 0.12)), d = clamp(want * 5, -rate, rate) * dt; b.yaw += d; bk = d / dt * b.v * 0.055; } b.bank += (clamp(bk, -0.55, 0.55) - b.bank) * Math.min(1, dt * 7);
  const top = (b.boost > 0 ? 15 : 10.5) * G.man.top, aim = m * top * (Math.abs(want) > 1.2 ? 0.35 : 1); b.coast = m < 0.1; if (!b.air) { b.v += clamp(aim - b.v, (b.coast ? -2.5 : -9) * dt, (b.boost > 0 ? 14 : 5.5 * G.man.acc) * dt) - b.slope * P.g * 0.32 * dt; b.v = clamp(b.v, 0, 18); }
  let up = 0; if (b.buf > 0 && !b.air) { up = 2.5 * G.man.jump; b.buf = 0; say(G, 'jump'); } const sx = Math.sin(b.yaw), sz = Math.cos(b.yaw), v0 = b.v;
  heard(G, G.space.go(b, { x: sx * b.v, z: sz * b.v, acc: 45, air: 3, up }, dt)); const f = b.vx * sx + b.vz * sz; if (f < b.v * 0.6) { if (v0 > 5) say(G, 'bump', v0); b.v = Math.max(m > 0.1 ? 1.2 : 0, f); }
  const s = (P.floor(b.x + sx * 0.6, b.z + sz * 0.6, b.y) - P.floor(b.x - sx * 0.6, b.z - sz * 0.6, b.y)) / 1.2; b.slope += ((b.air ? 0 : clamp(s, -1, 1)) - b.slope) * Math.min(1, dt * 9); const tl = b.air ? Math.atan2(b.vy, Math.max(4, b.v)) * 0.5 : Math.atan(b.slope); b.tilt += (tl - b.tilt) * Math.min(1, dt * 8);
  (w.rings || []).forEach((r) => { if (b.boost < 1 && Math.hypot(r.x - b.x, r.z - b.z) < r.r + 0.6 && Math.abs(b.y + 0.8 - r.y) < r.r) { b.boost = 1.6; r.hit = G.t; say(G, 'ring', r); } }); after(G, dt);
}

function swim(G, i, dt) {
  const b = G.b, m = Math.min(1, Math.hypot(i.x, i.y || 0, i.z)); press(b, i, dt); b.cool -= dt; b.boost = Math.max(0, b.boost - dt); b.dash = b.boost > 0; let kick = null;
  if (b.buf > 0 && b.cool <= 0) { b.cool = 0.75; b.boost = 0.45; b.buf = 0; const c = Math.cos(b.pitch), d = m > 0.1 ? [i.x / m, (i.y || 0) / m, i.z / m] : [Math.sin(b.yaw) * c, Math.sin(b.pitch), Math.cos(b.yaw) * c]; kick = d.map((v) => v * 4.2); say(G, 'swish'); }
  const T = 3.7 * G.man.top; heard(G, G.space.go(b, { x: i.x * T, y: (i.y || 0) * T + (m > 0.1 ? 0 : 0.12), z: i.z * T, soft: m > 0.1 ? 1.9 : 0.9, kick }, dt)); after(G, dt);
  const h = Math.hypot(b.vx, b.vz); b.v = Math.hypot(h, b.vy); if (h > 0.25) { const y0 = b.yaw; b.yaw += turn(b.yaw, Math.atan2(b.vx, b.vz)) * Math.min(1, dt * 5); b.bank += (clamp(turn(y0, b.yaw) / dt * 0.25, -0.5, 0.5) - b.bank) * Math.min(1, dt * 4); } b.pitch += ((b.v > 0.4 ? Math.atan2(b.vy, Math.max(0.3, h)) : 0) - b.pitch) * Math.min(1, dt * 4);
}

const MOVE = { run, bike, swim };
// 体1つ分だけを動かす（crew.js の、いっしょに歩く人。世界は、動かす人の番に進む）
export function move(c, i, dt) { MOVE[c.b.mode](c, i, dt); c.b.joy = Math.max(0, c.b.joy - dt); }
export function step(G, S, i, dt) {
  const b = G.b, w = G.w; G.t += dt; if (G.ride) rideStep(G, i, dt); else { MOVE[b.mode](G, i, dt); if (G.echo) { const e = G.echo.who, c = !e || !G.id || e === G.id ? G : G.crew.find((q) => q.id === e); echoStep(G, c ? c.b : b, c === G ? i : (c && c.go) || { x: 0, z: 0 }, dt); } } b.joy = Math.max(0, b.joy - dt); if (G.over) return; const mine = !G.star || G.star === G.id; // 灯をともし、門を通るのは、その夜の主役
  if (G.ride) { // 灯と門は、降りて自分の足で。近くへ来たら、1回だけ知らせる
    const l = w.lights.findIndex((l, n) => !S.lit.includes(n) && l.awake !== false && Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) < 7); if (l >= 0 && G.told !== l) { G.told = l; say(G, 'walk', l); } if (l < 0) G.told = null; return; }
  if (!mine) { const l = w.lights.findIndex((l, n) => !S.lit.includes(n) && l.awake !== false && Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) < 3); if (l >= 0 && G.told !== l) { G.told = l; say(G, 'notme', l); } if (l < 0) G.told = null; return; }
  w.lights.forEach((l, n) => { if (S.lit.includes(n) || l.awake === false) return; const d = l.float ? Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) : Math.abs(l.y - b.y) < 2.5 ? Math.hypot(l.x - b.x, l.z - b.z) : 99; if (d < REACH[b.mode]) kindle(G, S, n); });
  const g = w.gate, d = Math.hypot(g.x - b.x, g.up ? g.y - b.y : 0, g.z - b.z); if (d < g.r * 0.9 && Math.abs(g.y - b.y) < 4) { if (open(S)) { G.over = true; say(G, 'gate'); } else if (!G.near) { G.near = true; say(G, 'shut', need(S) - S.lit.length); } } else if (d > g.r + 3) G.near = false;
}
// 次に行く所（矢印と距離）：近い灯、なければ門
export function next(G, S) { let o = null, bd = 1e9; G.w.lights.forEach((l, n) => { if (S.lit.includes(n)) return; const d = Math.hypot(l.x - G.b.x, l.z - G.b.z); if (d < bd) { bd = d; o = { x: l.x, y: l.y + (l.float ? 0 : 1.2), z: l.z, n }; } }); return o || exit(G); }
export function exit(G) { const g = G.w.gate; return { x: g.x, y: g.y + (g.up ? 0 : 1.6), z: g.z, n: -1 }; }
