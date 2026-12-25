// 物理と決まりの確かめ
import assert from 'node:assert';
import { field, create, path } from '../src/phys.js';
import * as R from '../src/rules.js';
const flat = (g) => create({ g, drag: 0.01, at: field(-20, -20, 20, 20, 2, () => 0).at }), far = { x: 0, y: 0, z: 9, vx: 0, vy: 0, vz: 0, r: 0.3, tall: 1.7 }, ok = (n, f) => { f(); console.log('OK', n); };
ok('地面の高さは、点のあいだでなめらか', () => { const F = field(0, 0, 10, 10, 1, (x, z) => x * 2 + z); assert(Math.abs(F.at(3.3, 4.6) - 11.2) < 1e-4); });
ok('落ちる速さは世界の重さどおり', () => { for (const g of [9.8, 5.2]) { const P = flat(g), b = P.ball(0, 5, 0, 0.3); P.wake(b); const y0 = b.c[1]; for (let i = 0; i < 30; i++) P.step(1 / 60, far); assert(Math.abs(y0 - b.c[1] - g * 0.125) < g * 0.012, `${g}: ${y0 - b.c[1]}`); } });
ok('箱は床で止まり、形をたもつ', () => { const P = flat(9.8), b = P.box(0, 2, 0, 0.4, 0.4, 0.4, 0.3); P.wake(b); for (let i = 0; i < 400; i++) P.step(1 / 60, far); assert(!b.awake, 'まだ動いている'); assert(Math.abs(b.c[1] - 0.4) < 0.06, b.c[1]); for (const [i, j, l] of b.link) assert(Math.abs(Math.hypot(...b.q[i].map((v, k) => v - b.q[j][k])) - l) < 0.05); });
ok('積んだ箱は、さわるまで動かない', () => { const P = flat(9.8), b = [0, 1, 2].map((i) => P.box(0, i * 0.8, 0, 0.4, 0.4, 0.4, 0)); for (let i = 0; i < 60; i++) P.step(1 / 60, far); assert(b.every((v, i) => !v.awake && Math.abs(v.c[1] - 0.4 - i * 0.8) < 1e-6)); });
ok('ぶつかると、進む向きへ動く', () => { const P = flat(9.8), b = P.box(0, 0, 0, 0.4, 0.4, 0.4, 0); const w = { ...far, z: -2, vz: 6 }; for (let i = 0; i < 60; i++) { w.z += 0.1; P.step(1 / 60, w); } assert(b.c[2] > 0.5, b.c[2]); });
ok('かべの中へ入れない・階段は登れる・坂の上に立てる', () => { const P = flat(9.8); P.solid({ x: 0, z: 0, hx: 1, hz: 1, yaw: 0.5, y0: 0, y1: 3 }); const p = { x: 0.2, y: 0, z: -1.1 }; P.push(p, 0.3, 1.7); assert(Math.hypot(p.x, p.z) > 1.25); P.solid({ x: 5, z: 0, hx: 1, hz: 1, yaw: 0, y0: 0, y1: 0.3 }); assert(P.floor(5, 0, 0) > 0.29 && P.floor(5, 0, -1) === 0); P.solid({ x: 9, z: 0, hx: 1, hz: 2, yaw: 0, y0: 0, y1: 0.1, slope: 1 }); assert(Math.abs(P.floor(9, 0, 0.6) - 0.6) < 1e-6); });
// 道は曲線なので、直線からの距離でなく、道を細かくたどった答えとくらべる
ok('道の近い所', () => { const W = path([[0, 0], [0, 50], [40, 90]]); for (const [x, z] of [[3, 20], [-9, 48], [30, 70], [50, 99]]) { let m = 1e9; for (let s = 0; s <= W.L + 0.02; s += 0.02) { const p = W.at(s); m = Math.min(m, Math.hypot(p[0] - x, p[1] - z)); } assert(Math.abs(W.near(x, z).d - m) < 0.01, `${x},${z}`); } });
ok('灯が3つそろうまで門は開かない', () => { const S = R.fresh(); assert(!R.pass(S)); R.light(S, 0); R.light(S, 0); R.light(S, 1); assert(!R.open(S) && !R.light(S, 7)); R.light(S, 2); R.tick(S, 9); assert(R.pass(S) && R.id(S) === 'tria' && S.times.real === 9 && !S.lit.length); });
ok('最後まで進むと終わる・記録は速いほう', () => { const S = R.from('home'); assert(R.pass(S) && S.done && !R.pass(S)); assert.deepEqual(R.best({ real: 80, x: 1, tria: 'a' }, { real: 90, tria: 70 }), { real: 80, tria: 70 }); });
