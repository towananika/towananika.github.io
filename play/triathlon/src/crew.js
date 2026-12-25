// いっしょに歩く人たち：選んだ1〜3人のうち、動かしていない人の体と、まわりの見え方。画面なし・node でも動く（test/crew.mjs）
// 意志（何をするか）は live/mate.js の mind。ここは、見える物をわたし、返った入力で体を動かし、はなれすぎた時に追いつかせる
'use strict';
import { move } from './sim.js';
import { mind } from './live/mate.js';
export const C = { STEP: 1.5, KEEP: 90, FAR: 45, LAG: 7, BACK: [12, 34] }; // 足あとの間（m）、のこす数、これより遠いか、追いかけて LAG 秒進めない時は、足あとの上（BACK の間）まで来ている事にする
const D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ids＝選んだ人。先頭がいまの G（動かす人）。body(id)＝体の重さと力
export function gather(G, ids, seed) {
  G.id = ids[0]; G.trail = []; G.minds = Object.fromEntries(ids.map((id, i) => [id, mind(id, { seed: (seed || 1) * 97 + i * 13 })]));
  const s = G.w.start, r = { x: Math.cos(s.yaw), z: -Math.sin(s.yaw) }, f = { x: Math.sin(s.yaw), z: Math.cos(s.yaw) };
  G.crew = ids.slice(1).map((id, i) => { const k = i ? -1 : 1, p = { x: s.x + r.x * 1.7 * k + f.x * 0.7, z: s.z + r.z * 1.7 * k + f.z * 0.7 }; p.y = G.b.mode === 'swim' ? s.y : G.w.P.floor(p.x, p.z, s.y + 1); const b = { ...G.b, ...p, safe: [p.x, p.y, p.z] }; return { id, w: G.w, ev: [], t: 0, b, man: { acc: 1, top: 1, jump: 1 }, space: G.space.join(b), out: null, lag: 0, was: 1e9 }; });
}
// 動かす人を替える。体も意志も、その人のまま
export function swap(G, id) {
  const c = G.crew.find((q) => q.id === id); if (!c || G.ride) return false; for (const k of ['id', 'b', 'man', 'space']) [G[k], c[k]] = [c[k], G[k]]; G.space.lead(); c.out = null; c.lag = 0; c.was = 1e9; G.minds[G.id].stop(); G.trail = []; return true;
}
export const ask = (G, c) => G.crew.map((q) => ({ id: q.id, ...G.minds[q.id].ask({ ...c }) }));

// 見える物：目のさめた灯、近くの海。1秒に1回だけ調べる
function things(G, b) {
  const w = G.w, L = w.lights.filter((l) => l.awake !== false && D(l, b) < 14).map((l) => ({ kind: 'lamp', x: l.x, y: l.y + 1, z: l.z })); if (w.water == null || b.mode === 'swim') return L;
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, x = b.x + Math.sin(a) * 12, z = b.z + Math.cos(a) * 12; if (w.P.at(x, z) < w.water - 0.3) { L.push({ kind: 'sea', x, y: w.water, z }); break; } } return L;
}
// step の前に毎コマ呼ぶ。eye＝カメラの向き（見えている所には、とつぜん出さない）
export function together(G, dt, eye) {
  const L = G.b, T = G.trail, P = G.w.P; if (!G.ride && !L.air && (!T.length || D(T[T.length - 1], L) > C.STEP)) { T.push({ x: L.x, y: L.y, z: L.z }); if (T.length > C.KEEP) T.shift(); }
  const all = [G, ...G.crew]; for (const c of G.crew) {
    const b = c.b, d = D(b, L); if ((c.look = (c.look || 0) - dt) <= 0) { c.look = 1; c.things = things(G, b); }
    const o = c.out = G.minds[c.id].step(dt, { me: b, lead: L, near: all.filter((q) => q !== c).map((q) => ({ id: q.id, x: q.b.x, y: q.b.y, z: q.b.z })), things: c.things, path: T.map((p) => [p.x, p.z]) });
    if (d < c.was - 0.5 || d < 16) { c.was = d; c.lag = 0; } else c.lag += dt;
    if ((d > C.FAR || c.lag > C.LAG) && !G.ride) { const q = T.filter((p) => { const e = D(p, L); return e > C.BACK[0] && e < C.BACK[1] && (eye == null || Math.abs(wrap(Math.atan2(p.x - L.x, p.z - L.z) - eye)) > 1.3); }).pop(); if (q) { b.x = q.x; b.z = q.z; b.y = q.y + 0.05; b.vx = b.vy = b.vz = b.v = 0; b.yaw = Math.atan2(L.x - q.x, L.z - q.z); b.safe = [b.x, b.y, b.z]; b.next = null; c.space.move(b, true); c.lag = 0; c.was = 1e9; c.warps = (c.warps || 0) + 1; } }
    let { x, z, hold } = o; const m = Math.hypot(x, z), up = b.mode === 'swim' ? Math.max(-1, Math.min(1, (L.y - b.y) * 0.4)) : 0;
    if (m < 0.05) { if (o.yaw != null) b.yaw += wrap(o.yaw - b.yaw) * Math.min(1, dt * 5); } else if (b.mode !== 'swim' && !b.air && !hold) { // 足もとが海なら、そちらへは行かない。低いかべは、とぶ
      const q = (r) => { const nx = b.x + x / m * r, nz = b.z + z / m * r; return P.floor(nx, nz, b.y + 0.4); }; if (G.w.water != null && q(1.6) < G.w.water + 0.1) { x = z = 0; } else if (b.v < 0.6 && c.slow > 0.5) hold = true; }
    c.slow = m > 0.3 && b.v < 0.6 ? (c.slow || 0) + dt : 0; const top = c.man.top; /* 追いつくまでは、少し速く */ if (o.dash || o.act === 'chase') c.man.top = top * 1.22; c.t = G.t; move(c, { x, y: up, z, hold }, dt); c.man.top = top; c.go = { x, z }; c.ev.length = 0;
  }
}
