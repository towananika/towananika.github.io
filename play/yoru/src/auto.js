// 自動で遊ぶ人（確かめ用）。道にそって灯をまわり、門へ入る。ゲームの決まりは変えず、人と同じ入力（向きとボタン）だけを出す
'use strict';
import { REACH } from './sim.js';
import { BACK } from './find.js';
// back＝ナギの見つけ方で遊ぶ時：灯を1度通りすぎて、少し離れてから、もどってさわる
export function plan(G, back) {
  const again = (l) => { if (!back) return []; const p = [l.x, l.y, l.z], far = l.from.slice().reverse().find((q) => Math.hypot(q[0] - l.x, l.float ? q[1] - l.y : 0, q[2] - l.z) > BACK[b.mode] + 2.5) || l.from[0]; return [p, far]; };
  const w = G.w, q = [], b = G.b; let s = w.W ? w.W.near(b.x, b.z).s : 0; const go = (s1) => { if (w.W) { q.push(...w.route(s, s1)); s = s1; } };
  for (const [n, l] of w.lights.map((v, i) => [i, v]).filter((v) => !v[1].skip).sort((a, c) => (w.W ? w.W.near(a[1].from[0][0], a[1].from[0][2]).s - w.W.near(c[1].from[0][0], c[1].from[0][2]).s : a[0] - c[0]))) { go(w.W ? w.W.near(l.from[0][0], l.from[0][2]).s : 0); q.push(...l.from, ...again(l), Object.assign([l.x, l.y, l.z], { lamp: n }), ...(l.back || l.from.slice().reverse())); }
  go(w.W ? w.W.near(w.gate.x, w.gate.z).s : 0); q.push([w.gate.x, w.gate.y, w.gate.z]); return { q, i: 0, stuck: 0, bd: 1e9, jumps: 0 };
}
export function pilot(G, S, A, dt) {
  const b = G.b, R = b.mode === 'bike' ? 3 : b.mode === 'swim' ? 2.4 : 0.8; let p = A.q[A.i]; const D = (p) => Math.hypot(p[0] - b.x, b.mode === 'swim' ? p[1] - b.y : 0, p[2] - b.z);
  while (A.i < A.q.length - 1 && (p.lamp != null ? S.lit.includes(p.lamp) : D(p) < R)) { p = A.q[++A.i]; A.bd = 1e9; A.stuck = 0; } const d = D(p) || 1; if (d < A.bd - 0.1) { A.bd = d; A.stuck = 0; } else A.stuck += dt; if (A.stuck > 6 && p.lamp == null && A.i < A.q.length - 1) { A.i++; A.stuck = 0; A.bd = 1e9; A.skips = (A.skips || 0) + 1; }
  const x = (p[0] - b.x) / d, y = (p[1] - b.y) / d, z = (p[2] - b.z) / d, h = Math.hypot(x, z) || 1; let hold = false;
  if (b.mode === 'swim') return { x, y, z, hold: Math.floor(G.t * 1.1) % 2 === 0 && d > 6 };
  if (b.mode === 'run') { const f = G.w.P.floor(b.x + x / h * 0.55, b.z + z / h * 0.55, b.y), gap = !b.air && f < b.y - 0.55; hold = gap || (b.air && b.vy > 0) || (A.stuck > 0.8 && G.t % 0.8 < 0.4); }
  const slow = b.mode === 'bike' && d < REACH.bike * 3 && p.lamp != null ? 0.55 : 1; return { x: x / h * slow, y: 0, z: z / h * slow, hold };
}
