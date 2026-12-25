// いっしょに歩く人が、ついて来られるか・道をふさがないか・交代できるか。node tools/test.cjs から
import { enter, step } from '../src/sim.js';
import { from } from '../src/rules.js';
import { plan, pilot } from '../src/auto.js';
import { gather, together, swap, ask } from '../src/crew.js';
import RA from '../vendor/rapier.js';
let bad = 0; const ok = (v, n, x) => { console.log(v ? 'OK' : 'NG', n, x == null ? '' : x); if (!v) bad++; }, DT = 1 / 60, D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z); await RA.init();
for (const [k, ids] of [['tria', ['nagi', 'ren', 'kaya']], ['real', ['kaya', 'nagi', 'ren']], ['tria', ['rina', 'sora']]]) {
  const G = enter(k, RA), S = from(k); gather(G, ids, 7); const A = plan(G), far = {}, sum = {}, under = []; let n = 0, close = 0, ms = 0, worst = 0; for (const c of G.crew) far[c.id] = sum[c.id] = 0;
  while (!G.over && G.t < 400) { const t0 = performance.now(); together(G, DT, null); step(G, S, pilot(G, S, A, DT), DT); const m = performance.now() - t0; ms += m; worst = Math.max(worst, m); G.ev.length = 0; n++;
    for (const c of G.crew) { const d = D(c.b, G.b); far[c.id] = Math.max(far[c.id], d); sum[c.id] += d; if (c.b.y < G.w.P.at(c.b.x, c.b.z) - 0.3) under.push(c.id); if (d < 0.35) close++; } }
  ok(G.over, `${k} ${ids.join('・')}：主役は最後まで行ける`, `${G.t.toFixed(0)}秒`); for (const c of G.crew) ok(sum[c.id] / n < 16 && far[c.id] < 70, `　${c.id} がついて来る`, `ふだん ${(sum[c.id] / n).toFixed(1)}m、いちばん遠い時 ${far[c.id].toFixed(0)}m、追いつかせた回数 ${c.warps || 0}`);
  ok(!under.length, '　地面にうまらない'); ok(close / n < 0.05, '　重ならない', `重なった間 ${(close / n * 100).toFixed(1)}%`); console.log(`   1コマの計算 ${(ms / n).toFixed(2)}ms、いちばん重い1コマ ${worst.toFixed(1)}ms`); G.space.free();
}
{ const G = enter('tria', RA), S = from('tria'); G.star = 'nagi'; gather(G, ['nagi', 'ren'], 3); const go = (s, i) => { for (let t = 0; t < s; t += DT) { together(G, DT, null); step(G, S, i || { x: 0, z: 0 }, DT); } }; const a = { ...G.b }, r = G.crew[0].b; ok(swap(G, 'ren') && G.id === 'ren' && G.b === r && G.crew[0].id === 'nagi', '動かす人を替えられる'); go(2, { x: Math.sin(a.yaw), z: Math.cos(a.yaw) }); ok(D(G.b, a) > 5, '替えたあと、その人が動く', D(G.b, a).toFixed(1) + 'm');
  const l = G.w.lights[0]; l.awake = true; G.b.x = l.x; G.b.z = l.z; G.b.y = G.w.P.floor(l.x, l.z, l.y + 1); G.space.move(G.b, true); go(0.5); ok(!S.lit.length && G.ev.some((e) => e.type === 'notme'), '灯は、主役でないとともらない'); ok(swap(G, 'nagi'), 'もとにもどせる'); const c = G.crew[0]; c.b.x = G.b.x + 8; c.b.z = G.b.z; c.b.y = G.w.P.floor(c.b.x, c.b.z, G.b.y + 3); c.space.move(c.b, true); const d0 = D(c.b, G.b); ask(G, { kind: 'come' }); go(0.5); const d1 = D(c.b, G.b); go(4); ok(d1 < d0 - 0.2 && D(c.b, G.b) < 3, '「来て」で、0.5秒のうちに動き出して来る', `${d0.toFixed(1)} → ${d1.toFixed(1)} → ${D(c.b, G.b).toFixed(1)}m`); G.space.free(); }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : 'いっしょに歩く人は全部OK');
