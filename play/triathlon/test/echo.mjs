// 「おくれて届く」の確かめ：node tools/test.cjs /tmp/b
import RA from '../vendor/rapier.js';
import { create, field } from '../src/phys.js';
import { space } from '../src/space.js';
import { step, echo, E } from '../src/echo.js';
await RA.init(); let bad = 0; const ok = (v, n, x) => { console.log(v ? 'OK' : 'NG', n, x || ''); if (!v) bad++; };
const DT = 1 / 60, me = { x: 0, y: 0, z: -40, vx: 0, vy: 0, vz: 0, air: false }, scene = (add) => { const P = create({ g: 5.2, at: field(-60, -60, 60, 60, 4, () => 0).at }), start = { x: 0, y: 0, z: -40, yaw: 0 }; const o = add(P), sp = space(RA, P, 'bike', start, null), G = { t: 0, ev: [], w: { P }, b: { x: 0, y: 0, z: 0, v: 0, mode: 'bike' }, echo: echo(), space: sp }; return { G, o, run(sec, push) { const seen = []; for (let k = 0; k < sec * 60; k++) { G.t += DT; const p = push && push(G.t); if (p) { G.b.x = o.c[0]; G.b.z = o.c[2] - (o.r || o.hz) - 1.5; G.b.v = 4; } else G.b.v = 0; step(G, G.b, p ? { x: 0, z: 1 } : { x: 0, z: 0 }, DT); sp.go(me, { x: 0, z: 0, acc: 45, air: 3 }, DT); seen.push(o.c[2]); } return seen; } }; };
{ const s = scene((P) => P.box(0, 0, 0, 0.46, 0.42, 0.46, 0, {})), z = s.run(6, (t) => t < 0.03), at = (t) => z[Math.round(t * 60)]; ok(at(1.5) > 0.4 && Math.abs(at(2.9) - at(1.5)) < 0.1 && at(5) - at(2.9) > 0.4, `押した物が、${E.DELAY}秒あとにもう一度動く`, `${at(2.9).toFixed(2)}m → ${at(5).toFixed(2)}m`); }
{ const s = scene((P) => P.box(0, 0, 0, 0.9, 0.9, 0.9, 0, { heavy: true, mass: 600 })), z = s.run(7, (t) => t < 0.03); ok(z.at(-1) < 0.05, '重い物は、1回押しても、おくれて届いた力だけでも動かない', z.at(-1).toFixed(3) + 'm'); }
{ const s = scene((P) => P.box(0, 0, 0, 0.9, 0.9, 0.9, 0, { heavy: true, mass: 600 })), z = s.run(6, (t) => t < 0.03 || (t > 2.9 && t < 2.93)); ok(z.at(-1) > 1, 'もどって重ねて押すと、重い物が動く', z.at(-1).toFixed(2) + 'm'); }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : 'おくれて届く力は全部OK');
