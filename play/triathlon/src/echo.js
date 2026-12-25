// ナギの力「おくれて届く」：トライアで、近くの物へ向かって進むと押せる。押した力は、DELAY 秒あとに同じ向きへもう一度とどく。画面なし・node でも動く（test/echo.mjs）
// 重い物（heavy）は、2つの力が TOGETHER 秒のうちに重なった時だけ動く
'use strict';
export const E = { DELAY: 3, REACH: 2.6, SPEED: 1.5, PUSH: 3.4, LIFT: 0.9, MAX: 420, REST: 1.2, TOGETHER: 0.7, HEAVY: 3.6 }; // 秒、m、m/秒、物に足す速さ、上への速さ、力の上限（N秒）、同じ物を次に押せるまで、重なりとみなす間、重い物に足す速さ
export const echo = (who) => ({ who, list: [], fx: [], last: new Map() });
const hit = (G, o, d, late) => {
  const X = G.echo, was = o.pushT, now = G.t, both = was != null && now - was < E.TOGETHER; o.pushT = now; let v = Math.min(E.PUSH, E.MAX / o.mass), up = E.LIFT * v / E.PUSH;
  if (o.heavy) { if (both) { v = E.HEAVY; up = 0; o.pushT = null; } else { v = 0.05; up = 0; } }
  o.body.applyImpulse({ x: d[0] * v * o.mass, y: up * o.mass, z: d[1] * v * o.mass }, true); X.fx.push({ o, t: now, late, both: !!(o.heavy && both), no: !!(o.heavy && !both) }); G.ev.push({ type: late ? 'echo' : 'push', v: { o, both: !!(o.heavy && both), no: !!(o.heavy && !both) } });
};
// b＝この力を持つ人の体、i＝その人が進みたい向き（世界での x・z）
export function step(G, b, i, dt) {
  const X = G.echo, now = G.t, m = Math.hypot(i.x, i.z); X.fx = X.fx.filter((f) => now - f.t < 0.9);
  for (const e of X.list.filter((e) => now >= e.t)) hit(G, e.o, e.d, true); X.list = X.list.filter((e) => now < e.t);
  if (m < 0.3 || b.v < E.SPEED) return; const dx = i.x / m, dz = i.z / m; let best = null, bd = 1e9;
  for (const o of G.w.P.props) { if (o.ride) continue; const x = o.c[0] - b.x, z = o.c[2] - b.z, y = o.c[1] - b.y, r = o.r || Math.max(o.hx, o.hz), f = x * dx + z * dz, s = Math.abs(x * dz - z * dx); if (y < -1 || y > 2.6 || f <= 0 || f - r > E.REACH || s > r + 0.5 || now - (X.last.has(o) ? X.last.get(o) : -9) < E.REST) continue; if (f < bd) { bd = f; best = o; } }
  if (best) { X.last.set(best, now); const d = [dx, dz]; hit(G, best, d, false); X.list.push({ o: best, d, t: now + E.DELAY }); }
}
