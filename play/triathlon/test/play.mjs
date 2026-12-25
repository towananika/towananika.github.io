// 自動で最後まで遊ばせる（画面なし）。node tools/test.cjs <node_modules のある場所>
import * as R from '../src/rules.js';
import { enter, step } from '../src/sim.js';
import RA from '../vendor/rapier.js';
import { plan, pilot } from '../src/auto.js';
await RA.init(); const DT = 1 / 60; let bad = 0; const S = R.fresh();
while (!S.done) {
  const k = R.id(S), t0 = performance.now(), G = enter(k, RA), A = plan(G), c = {}, build = performance.now() - t0; let far = 0, top = 0, t1 = performance.now(), nan = false;
  while (!G.over && G.t < 400) { const p = [G.b.x, G.b.y, G.b.z]; R.tick(S, DT); step(G, S, pilot(G, S, A, DT), DT); for (const e of G.ev.splice(0)) { c[e.type] = (c[e.type] || 0) + 1; if (process.env.V && /light|open|splash|gate/.test(e.type)) console.log(' ', G.t.toFixed(1), e.type, JSON.stringify(e.v)); } far += Math.hypot(G.b.x - p[0], G.b.y - p[1], G.b.z - p[2]); top = Math.max(top, G.b.v); if (!isFinite(G.b.x + G.b.y + G.b.z)) { nan = true; break; } }
  const ok = G.over && !nan; if (!ok) bad++; console.log(`${ok ? 'OK' : 'NG'} ${k} ${G.t.toFixed(0)}秒 ${far.toFixed(0)}m 最高${top.toFixed(1)}m/s 灯${S.lit.length}/${G.w.lights.length} 線${G.w.frame.a.length / 3} 面${G.w.frame.p.length / 9} 組み立て${build.toFixed(0)}ms 1コマ${((performance.now() - t1) / (G.t / DT)).toFixed(3)}ms 飛ばした点${A.skips || 0} ${JSON.stringify(c)}`);
  if (!ok) { console.log('  止まった所', A.i, '/', A.q.length, A.q[A.i], [G.b.x, G.b.y, G.b.z].map((v) => v.toFixed(1)).join(' ')); S.lit = [0, 1, 2]; }
  R.pass(S);
}
console.log('ぜんぶで', R.clock(R.total(S))); if (bad) process.exitCode = 1;
