// 乗り物の採点：置く・乗る・進む・曲がる・止まる・降りる。node tools/ride-test.cjs <esbuild のある場所>
import RA from '../vendor/rapier.js';
import { field, create } from '../src/phys.js';
import { space } from '../src/space.js';
import { enter, step } from '../src/sim.js';
import { park, mount, dismount, toggle, nearby, step as rideStep, speed, KINDS } from '../src/ride.js';
import { from } from '../src/rules.js';
await RA.init(); let bad = 0; const DT = 1 / 60, show = (ok, n, s) => { if (!ok) bad++; console.log(ok ? 'OK' : 'NG', n, s == null ? '' : s); }, near = (n, got, want, tol, u = '') => show(Math.abs(got - want) <= tol, n, `${got.toFixed(2)}${u}（正しい値 ${want.toFixed(2)}、ゆるす差 ${tol}）`);
// 広い平らな試し場。h(x, z)＝地面の高さ、solids＝かべなど
function yard(kind, o = {}) {
  const K = KINDS[kind], P = create({ g: o.g == null ? 9.81 : o.g, drag: o.drag || 0, at: field(-150, -150, 150, 150, 3, o.h || (() => 0)).at }); (o.solids || []).forEach((s) => P.solid(s)); const start = { x: 0, y: P.at(0, 0), z: 0, yaw: 0 };
  const w = { mode: 'run', pal: { day: 0 }, P, start, props: P.props, lights: [], water: o.water == null ? null : o.water, bound() {}, rides: [{ kind, x: 0, z: 0, yaw: 0 }] }; park(w); const p = o.at || [K.half[0] + 0.6, P.at(K.half[0] + 0.6, 0), 0];
  const b = { mode: 'run', x: p[0], y: p[1], z: p[2], yaw: 0, v: 0, vx: 0, vy: 0, vz: 0, bank: 0, tilt: 0, slope: 0, air: false }, G = { w, b, ev: [], space: space(RA, P, 'run', b, w.water) }, v = w.vehicles[0]; const T = { G, b, v, K, S: G.space, idle(t) { for (let i = 0; i < t / DT; i++) G.space.go(b, { x: 0, y: 0, z: 0, acc: 22, air: 7, soft: 1 }, DT); }, run(t, i, f) { for (let k = 0; k < Math.round(t / DT); k++) { const q = typeof i === 'function' ? i(k * DT) : i; if (!G.ride) { G.space.go(b, { x: 0, y: 0, z: 0, acc: 22, air: 7, soft: 1 }, DT); continue; } rideStep(G, { x: 0, y: 0, z: 0, hold: false, ...q }, DT); if (f) f(k * DT); } } };
  return T;
}
const Y = (T) => T.G.w.P.basis(T.v)[1][1];
const GRAV = { scooter: 9.81, ferry: 5.2 };
for (const kind of Object.keys(KINDS)) {
  const K = KINDS[kind], T = yard(kind, { g: GRAV[kind] }), n = K.name; T.idle(2); show(Math.hypot(T.v.c[0], T.v.c[2]) < 0.02 && Y(T) > 0.999, `${n} 置いたまま動かない`); show(nearby(T.G) === T.v, `${n} 近くで「のる」が出る`);
  show(toggle(T.G) === 'on', `${n} 乗れる`); T.run(1.5, {}); { show(Y(T) > 0.995, `${n} 乗って止まっていて、たおれない`, `かたむき ${(Math.acos(Math.min(1, Y(T))) * 57.3).toFixed(1)}度`); near(`${n} 箱の底と地面のすきま`, T.v.c[1] - K.half[1], K.rest - K.sag, 0.03, 'm'); }
  let t9 = 0, top = 0; T.run(8, { z: 1 }, (t) => { const s = speed(T.v); top = Math.max(top, s); if (!t9 && s > K.top * 0.9) t9 = t; }); near(`${n} いちばん速い時`, speed(T.v), K.top, K.top * 0.08, 'm/秒'); show(top < K.top * 1.08, `${n} 決めた速さをこえない`, top.toFixed(2)); show(t9 > 1 && t9 < 6, `${n} 9割の速さまでの時間`, t9.toFixed(1) + '秒'); show(Math.abs(T.v.c[0]) < 0.3, `${n} まっすぐ進む`, `横のずれ ${T.v.c[0].toFixed(2)}m`);
  let lean = 0, tip = 1; const y0 = T.b.yaw; T.run(4, { x: 1 }, () => { lean = Math.max(lean, Math.abs(T.b.bank)); tip = Math.min(tip, Y(T)); }); show(Math.abs(T.b.yaw - Math.PI / 2) < 0.12, `${n} 右へ90度曲がる`, `${((T.b.yaw - y0) * 57.3).toFixed(0)}度`); show(tip > 0.75, `${n} 曲がってもたおれない`, `いちばん傾いた時 ${(lean * 57.3).toFixed(0)}度`); 
  show(['L', 'R'].every((s) => !T.b.ride.hands || !T.b.ride.hands[s] || T.b.ride.hands[s].every(Number.isFinite)) && Number.isFinite(T.v.steer), `${n} ハンドル・かじを持つ手の場所が、数になっている`);
  T.run(9, { x: -1 }); show(Math.abs(Math.abs(T.b.yaw) - Math.PI / 2) < 0.2 && T.b.yaw < 0, `${n} うしろへ向きなおれる`, `${(T.b.yaw * 57.3).toFixed(0)}度`);
  toggle(T.G); T.run(7, {}); show(!T.G.ride, `${n} 走っていても、止まってから降りる`, T.G.ev.map((e) => e.type).join(' ')); const p = [T.b.x, T.b.y, T.b.z]; T.idle(1.5); show(Math.hypot(T.b.x - p[0], T.b.z - p[2]) < 0.05 && Math.abs(T.b.y) < 0.02 && Y(T) > 0.99, `${n} 降りた人も乗り物も、その場に立つ`, `${(T.b.y * 100).toFixed(1)}cm`); T.G.space.free();
}
// スクーターの止まる長さ v²/2a（ブレーキのボタン）
{ const T = yard('scooter'); mount(T.G, T.v); T.run(6, { z: 1 }); const v = speed(T.v), z = T.v.c[2]; T.run(4, { z: 1, hold: true }); near('スクーターの止まる長さ v²/2a', T.v.c[2] - z, v * v / 2 / KINDS.scooter.brake, 1.5, 'm'); T.S.free(); }
// 曲がる時の横の力は、タイヤの限度をこえない
{ const T = yard('scooter'); mount(T.G, T.v); T.run(4, { z: 1 }); let m = 0, y = T.b.yaw; T.run(6, (t) => ({ x: Math.sin(t * 1.2), z: Math.cos(t * 1.2) }), () => { const d = Math.atan2(Math.sin(T.b.yaw - y), Math.cos(T.b.yaw - y)); y = T.b.yaw; m = Math.max(m, Math.abs(d / DT * T.b.v)); }); show(m < 0.95 * 9.81, 'スクーターの横の力は、重さの0.95倍まで', (m / 9.81).toFixed(2) + '倍'); T.S.free(); }
// 坂・段・かべ
{ const T = yard('scooter', { h: (x, z) => Math.max(0, z - 10) * 0.12 }); mount(T.G, T.v); T.run(9, { z: 1 }); show(T.v.c[2] > 40, 'スクーターで、かたむき12%の坂をのぼる', `${T.v.c[2].toFixed(0)}m、${speed(T.v).toFixed(1)}m/秒`); T.run(4, { hold: true }); const z = T.v.c[2]; T.run(3, { hold: true }); show(Math.abs(T.v.c[2] - z) < 0.1, '坂でブレーキをかけて、止まっていられる', `${((T.v.c[2] - z) * 100).toFixed(1)}cm`); T.S.free(); }
{ const at = (y1) => { const T = yard('scooter', { solids: [{ x: 0, z: 14, hx: 3, hz: 4, y0: -1, y1 }] }); mount(T.G, T.v); let up = 0; T.run(5, { z: 1 }, () => { up = Math.max(up, T.v.c[1] - 0.52); }); T.S.free(); return [T.v.c[2], up, Y(T)]; }, a = at(0.1), b = at(0.35); show(a[0] > 20 && a[2] > 0.95, 'スクーターで、10cmの段はこえる', `${a[0].toFixed(0)}m`); show(b[0] < 11 && b[1] < 0.3, 'スクーターで、35cmの段（階段）は登れない', `${b[0].toFixed(1)}m`); }
for (const kind of ['scooter', 'ferry']) { const T = yard(kind, { g: GRAV[kind], solids: [{ x: 0, z: 25, hx: 30, hz: 0.3, y0: -1, y1: 4 }] }); mount(T.G, T.v); T.run(7, { z: 1 }); const K = T.K; show(T.v.c[2] + K.half[2] < 24.85 && Y(T) > 0.8, `${K.name}で、かべをすりぬけない`, `先とかべ ${(24.7 - T.v.c[2] - K.half[2]).toFixed(2)}m`); T.run(8, { x: 1 }); show(T.v.c[0] > 12, `${K.name}で、かべの前から出られる`, `横へ ${T.v.c[0].toFixed(0)}m`); T.S.free(); }
// かべぎわでは、かべの中へ降りない
{ const T = yard('scooter', { at: [-0.95, 0, 0], solids: [{ x: 0.95, z: 0, hx: 0.3, hz: 20, y0: -1, y1: 4 }] }); mount(T.G, T.v); T.run(0.5, {}); show(dismount(T.G) && T.b.x < 0.3, 'かべぎわでは、あいている側へ降りる', `x ${T.b.x.toFixed(2)}m`); T.S.free(); }
// 浮き舟：陸から海へ出て、海の上では降りられず、陸へもどると降りられる
{ const T = yard('ferry', { g: 5.2, water: 0, h: (x, z) => 1 - Math.max(0, z - 8) * 0.25 }); mount(T.G, T.v); T.run(10, { z: 1 }); const wet = T.v.c[2] > 30 && T.v.c[1] > 0.3; show(wet, '浮き舟で、海の上へ出てもしずまない', `高さ ${(T.v.c[1] - 0.14).toFixed(2)}m、${T.v.c[2].toFixed(0)}m`); toggle(T.G); T.run(7, {}); show(!!T.G.ride && T.G.ev.some((e) => e.type === 'noexit'), '海の上では降りられない'); T.run(16, { z: -1 }); toggle(T.G); T.run(7, {}); show(!T.G.ride && T.b.y > 0.5, '陸へもどれば降りられる', `高さ ${T.b.y.toFixed(2)}m`); T.S.free(); }
// スクーターで海に落ちたら、さっきの場所へもどる
{ const T = yard('scooter', { water: 0, h: (x, z) => z > 20 ? -4 : 1 }); mount(T.G, T.v); T.run(6, (t) => ({ z: T.G.ev.some((e) => e.type === 'splash') ? 0 : 1 })); show(T.G.ev.some((e) => e.type === 'splash') && T.v.c[1] > 1 && Y(T) > 0.9, 'スクーターで海に落ちたら、岸へもどる', `高さ ${(T.v.c[1] - 0.52).toFixed(2)}m`); T.S.free(); }
// 本物の世界：置き場所があり、乗って動いて降りられる
for (const k of ['real', 'tria']) {
  const G = enter(k, RA), S = from(k), V = G.w.vehicles, ev = []; show(V.length >= 1, `${k} 乗り物の数`, `${V.length}（${V.map((o) => o.home.c.map((v) => v.toFixed(0)).join(',')).join(' / ')}）`); let ms = 0, most = 0; const W = enter(k, RA); for (let i = 0; i < 300; i++) step(W, S, { x: 0, y: 0, z: 0 }, DT); const f0 = performance.now(); for (let i = 0; i < 900; i++) step(W, S, { x: Math.sin(i / 200) * 0.9, y: 0, z: Math.cos(i / 200) * 0.9 }, DT); const foot = (performance.now() - f0) / 900; W.space.free(); S.lit.length = 0;
  for (const o of V) { const K = o.K, c = o.home.c; for (let i = 0; i < 30; i++) step(G, S, { x: 0, y: 0, z: 0 }, DT); show(Math.hypot(...o.c.map((v, i) => v - c[i])) < 0.12, `${k} 置いた所に立っている`, `ずれ ${(Math.hypot(...o.c.map((v, i) => v - c[i])) * 100).toFixed(1)}cm`); const [X] = G.w.P.basis(o), d = K.half[0] + 0.65; G.b.x = o.c[0] + X[0] * d; G.b.z = o.c[2] + X[2] * d; G.b.y = G.w.P.floor(G.b.x, G.b.z, o.c[1], 0.4); G.space.move(G.b, true); for (let i = 0; i < 20; i++) step(G, S, { x: 0, y: 0, z: 0 }, DT); const on = toggle(G) === 'on', p = o.c.slice(); let far = 0, low = 1; const t0 = performance.now(); for (let i = 0; i < 900; i++) { const a = o.home.rot[1] * 2 + Math.sin(i / 200) * 2.4, t = performance.now(); step(G, S, { x: Math.sin(a), y: 0, z: Math.cos(a) }, DT); most = Math.max(most, performance.now() - t); far = Math.max(far, Math.hypot(o.c[0] - p[0], o.c[2] - p[2])); low = Math.min(low, o.c[1] - K.half[1] - G.w.P.at(o.c[0], o.c[2])); } ms = Math.max(ms, (performance.now() - t0) / 900); show(on && far > 8, `${k} ${K.name}で15秒動く`, `いちばん遠く ${far.toFixed(0)}m、地面にいちばん近い時 ${(low * 100).toFixed(0)}cm`); if (G.ride) { toggle(G); for (let i = 0; i < 480 && G.ride; i++) step(G, S, { x: 0, y: 0, z: 0 }, DT); } const wet = G.ride && G.w.water != null && G.w.P.at(o.c[0], o.c[2]) < G.w.water + 0.1; show(!G.ride || wet, `${k} 降りられる`, wet ? '海の上なので、降りられないのが正しい' : `${o.c.map((v) => v.toFixed(1))} 地面 ${G.w.P.at(o.c[0], o.c[2]).toFixed(1)}`); if (G.ride) dismount(G, true); }
  show(ms < Math.max(1.5, foot * 2), `${k} 乗っている時の1コマの計算`, `${ms.toFixed(2)}ms（自分で動く時 ${foot.toFixed(2)}ms、いちばん重い1コマ ${most.toFixed(1)}ms）`); show(!S.lit.length, `${k} 乗ったままでは灯はともらない`); G.space.free();
}
console.log(bad ? `だめな所 ${bad}` : '乗り物は全部OK'); if (bad) process.exitCode = 1;
