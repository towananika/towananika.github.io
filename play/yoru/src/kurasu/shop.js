// 海の見える店。大人の寸法で作り、直すと形と当たりが変わる。中の座標は [横 u, 高さ, 奥行き v]（v が大きいほど入口側、小さいほど海側）
'use strict';
import * as T from 'three';
import { uniforms as U } from '../draw.js';
import { lathe, material, shape, slab } from '../grow/parts.js';

// 質感（kind：0 なし、1 木目、3 石）つきの面を1つの物にする。置く場所は、1つ分の行列で決める（grow/parts.js の材質は、行列をこの形で受けとる）
export const plain = () => ({ ...U, uNight: { value: 0 }, uWay: { value: Array.from({ length: 6 }, () => new T.Vector4(0, -9999, 0, -9999)) }, uWorn: { value: [0, 0, 0, 0, 0, 0] }, uDig: { value: new T.Vector4() } });
export function solid(F, m) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(F.p, 3)); g.setAttribute('fc', new T.Float32BufferAttribute(F.c, 3)); const o = new T.InstancedMesh(g, m, 1); o.setMatrixAt(0, new T.Matrix4()); o.setColorAt(0, new T.Color(1, 1, 1)); o.frustumCulled = false; return o; }
export const PLACE = [254, -146]; const FLOOR = 0.3, OUT = 1.5, BACK = -5, SIDE = 4.4, PAVE = 6.4;
const DECK = [0.7, 0.55, 0.4], WALL = [0.93, 0.88, 0.79], WOOD = [0.58, 0.42, 0.3], DARK = [0.38, 0.28, 0.21], STONE = [0.72, 0.71, 0.68], NEW = [0.9, 0.7, 0.42], BLUE = [0.3, 0.46, 0.62], GREEN = [0.36, 0.56, 0.52], WHITE = [0.97, 0.96, 0.93], BREAD = [0.86, 0.6, 0.32];
export function shop(ground) {
  const [X, Z] = PLACE, at = (u, h, v) => [X - v, base + h, Z + u], local = (x, z) => [z - Z, X - x]; let base = -9; for (let u = -SIDE; u <= SIDE; u += 1.1) for (let v = BACK; v <= PAVE; v += 1.1) base = Math.max(base, ground(X - v, Z + u)); base += 0.02;
  const un = plain(), mats = [0, 1, 3].map((k) => material(un, 1, k)), thing = (F, k) => { const o = solid(world(F), mats[k]); o.layers.enable(3); return o; }, world = (F) => { for (let i = 0; i < F.p.length; i += 3) { const q = at(F.p[i], F.p[i + 1], F.p[i + 2]); F.p[i] = q[0]; F.p[i + 1] = q[1]; F.p[i + 2] = q[2]; } return F; };
  const body = new T.Group(), roof = new T.Group(), shine = new T.Group(); let fix = {}, open = 0, SOL = [], leaf = null; const clearOut = (g) => { for (const o of [...g.children]) { g.remove(o); o.geometry.dispose(); } };
  function build() {
    clearOut(body); clearOut(roof); SOL = []; const F = shape(), P = shape(), M = shape(), R = shape(), f = (k) => fix[k] || 0, box = (u, h, v, w, t, d, c, r = 0.012) => slab(c === WHITE || c[0] === WALL[0] || c.wall ? P : c.stone ? M : F, u, h, v, w, t, d, c, Math.min(r, w / 3, t / 3, d / 3)), hit = (u, v, w, d, lo, hi) => SOL.push({ x: X - v, z: Z + u, hx: d / 2, hz: w / 2, yaw: 0, y0: base + lo, y1: base + hi });
    // 石の前庭と、板の床
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const k = ((i * 7 + j * 5) % 6) / 40; box(-3.68 + i * 1.47, -0.5, OUT + 0.61 + j * 1.225, 1.45, 0.5, 1.205, Object.assign(STONE.map((c) => c - k), { stone: 1 }), 0.015); }
    for (let i = 0; i < 22; i++) box(-SIDE + 0.2 + i * 0.4, 0.02, (OUT + BACK) / 2, 0.392, FLOOR - 0.02, OUT - BACK, DECK.map((c) => c * (0.94 + ((i * 37) % 10) / 90)), 0.008); box(0, -0.4, (OUT + BACK) / 2, SIDE * 2 - 0.1, 0.42, OUT - BACK - 0.1, DARK);
    // 入口の段：スロープ（12分の1）か、半分の段と手すり
    if (f('step') === 1) { const a = 0.9, b = 2.3, q = (u, h, v) => [u, h, v], l = OUT + 3.6; F.fan([q(a, FLOOR, OUT), q(b, FLOOR, OUT), q(b, 0.005, l), q(a, 0.005, l)], NEW); for (const u of [a, b]) { F.fan([q(u, FLOOR, OUT), q(u, 0, l), q(u, 0, OUT)], NEW.map((c) => c * 0.8)); for (const k of [0.05, 0.5, 0.95]) box(u, FLOOR * (1 - k), OUT + 3.6 * k, 0.05, 0.85, 0.05, GREEN); for (const h of [0.6, 0.85]) F.fan([q(u, FLOOR + h, OUT), q(u, h, l), q(u, h - 0.05, l), q(u, FLOOR + h - 0.05, OUT)], GREEN); hit(u, OUT + 1.8, 0.06, 3.5, -1, 1.2); } }
    if (f('step') === 2) { box(-0.2, 0, OUT + 0.2, 2.2, 0.15, 0.4, NEW); for (const v of [OUT - 0.25, OUT + 0.4]) box(1, v > OUT ? 0 : FLOOR, v, 0.05, v > OUT ? 0.85 : 0.75, 0.05, GREEN); for (const h of [0.62, 0.85]) box(1, h + 0.1, OUT + 0.08, 0.05, 0.05, 0.75, GREEN); hit(1, OUT + 0.08, 0.08, 0.75, -1, 1.2); }
    // 店の壁。u −4.2〜1、v −3.4〜1.2
    const L = -4.2, Q = 1, V0 = -3.4, V1 = 1.2, H = 2.5, wall = (u, v, w, d, lo = 0, hi = H) => { for (let h = lo; h < hi - 0.01; h += 0.25) box(u, FLOOR + h, v, w, Math.min(0.246, hi - h), d, Object.assign(WALL.map((c) => c * (0.98 + ((h * 40) % 3) / 90)), { wall: 1 }), 0.006); if (lo < 1) hit(u, v, w, d, lo, FLOOR + hi); };
    const dw = f('door') === 1 ? 0.95 : 0.7, du = -3.1, d0 = du - dw / 2, d1 = du + dw / 2; wall((L + d0) / 2, V1, d0 - L, 0.12); wall((d1 - 1.9) / 2, V1, -1.9 - d1, 0.12); wall(du, V1, dw, 0.12, 2.05); wall(-0.45, V1, 2.9, 0.12, 0, 0.9); wall(-0.45, V1, 2.9, 0.12, 2.05); for (const u of [-1.86, -0.45, 0.96]) box(u, FLOOR + 0.9, V1, 0.08, 1.15, 0.1, WOOD); box(-0.45, FLOOR + 0.88, V1, 2.95, 0.05, 0.24, WOOD);
    wall(L, (V0 + V1) / 2, 0.12, V1 - V0); wall(-2.9, V0, 2.6, 0.12); wall(0.3, V0, 1.4, 0.12); wall(-1, V0, 1.2, 0.12, 0, 0.9); wall(-1, V0, 1.2, 0.12, 2.05); wall(Q, (V0 - 1.5) / 2, 0.12, -1.5 - V0); wall(Q, 0.45, 0.12, 1.5); wall(Q, -0.9, 0.12, 1.2, 2.05); // 右がわは、海のテラスへの出口（はば1.2m）
    // 戸のわく
    for (const u of [d0, d1]) box(u, FLOOR, V1, 0.05, 2.05, 0.15, DARK);
    // カウンター。奥の台にはパン
    const cu = f('counter') === 1 ? 1.2 : 0, top = (u, w, h) => { box(u, FLOOR, -1.4, w, h - 0.05, 0.42, WOOD); for (let i = 0.15; i < w - 0.05; i += 0.3) box(u - w / 2 + i, FLOOR + 0.06, -1.185, 0.26, h - 0.18, 0.02, WOOD.map((c) => c * 1.15)); box(u, FLOOR + h - 0.05, -1.38, w + 0.04, 0.05, 0.56, NEW); hit(u, -1.4, w, 0.5, 0, FLOOR + h); }, bun = (u, h) => { box(u, FLOOR + h, -1.42, 0.34, 0.02, 0.26, WHITE); for (const [a, b] of [[-0.08, 0.03], [0.08, 0.03], [0, -0.06]]) lathe(P, u + a, -1.42 + b, [[FLOOR + h + 0.02, 0.05], [FLOOR + h + 0.05, 0.068], [FLOOR + h + 0.085, 0.045], [FLOOR + h + 0.1, 0.005]], 9, BREAD); };
    top(-1.45 - cu / 2, 3 - cu, 1.1); if (cu) { top(-0.55, 1.2, 0.72); bun(-0.55, 0.72); } bun(-1.6 - cu / 3, 1.1); bun(-2.35, 1.1); if (!cu) bun(-0.7, 1.1);
    const stool = (u, v) => { for (const a of [-0.17, 0.17]) box(u + a, FLOOR, v, 0.04, 0.21, 0.3, GREEN); box(u, FLOOR + 0.2, v, 0.46, 0.05, 0.36, NEW); }; if (f('counter') === 2) stool(-0.9, -0.88);
    // コップの棚
    const shelf = (h) => { box(0.8, FLOOR + h - 0.03, 0.3, 0.28, 0.03, 1.1, WOOD); for (const v of [-0.15, 0.75]) box(0.86, FLOOR + h - 0.18, v, 0.14, 0.15, 0.03, DARK); }, cups = (h) => [-0.1, 0.12, 0.34, 0.56].forEach((v, i) => lathe(P, 0.78, v, [[FLOOR + h, 0.03], [FLOOR + h + 0.09, 0.042], [FLOOR + h + 0.088, 0.034], [FLOOR + h + 0.02, 0.026]], 12, [BLUE, WHITE, GREEN, [0.86, 0.5, 0.4]][i])); shelf(1.75); cups(1.75); if (f('shelf') === 1) { shelf(1); cups(1); } if (f('shelf') === 2) stool(0.35, 0.3);
    // 案内の地図：文字のない、海と道の絵
    const s = f('sign'), lo = s ? 0.8 : 1.3, hi = s === 2 ? 1.9 : s ? 1.4 : 1.9, sv = 2.5, su = 3.7; for (const a of [-0.55, 0.55]) box(su + a, 0, sv - 0.05, 0.07, hi + 0.1, 0.07, DARK); hit(su, sv, 1.25, 0.14, -1, 2); box(su, lo, sv, 1.1, hi - lo, 0.04, WHITE); const maps = s === 2 ? [0.83, 1.37] : [lo + 0.05]; for (const y of maps) { const z = sv + 0.022, p = (a, b, c, d, k, e = 0) => box(su + a, y + b, z + e, c, d, 0.008, k, 0.001); p(0, 0, 1, 0.48, [0.72, 0.8, 0.58]); p(0.36, 0, 0.28, 0.48, [0.45, 0.68, 0.8], 0.003); p(-0.1, 0.2, 0.7, 0.035, WHITE, 0.004); p(-0.2, 0.02, 0.035, 0.44, WHITE, 0.004); for (const [a, b, k] of [[-0.36, 0.3, BLUE], [0.02, 0.28, [0.86, 0.5, 0.4]], [-0.05, 0.07, DARK]]) p(a, b, 0.11, 0.08, k, 0.005); }
    // 海側のさく
    const rh = f('rail') === 2 ? 0.8 : 1.1; const rail = (u, v, w, d) => { const long = Math.max(w, d), n = Math.round(long / 0.2), gap = f('rail') === 1; for (let i = 0; i < n; i++) { const k = -long / 2 + (i + 0.5) * long / n; box(u + (w > d ? k : 0), FLOOR + 0.06, v + (w > d ? 0 : k), w > d ? (gap ? 0.09 : 0.196) : 0.03, rh - 0.1, w > d ? 0.03 : gap ? 0.09 : 0.196, DECK, 0.004); } box(u, FLOOR + rh - 0.05, v, w > d ? w : 0.09, 0.05, w > d ? 0.09 : d, WOOD); hit(u, v, Math.max(w, 0.1), Math.max(d, 0.1), 0, 3); }; rail(0, BACK + 0.06, SIDE * 2, 0.03); rail(SIDE - 0.05, -2.2, 0.03, 5.5); rail(-SIDE + 0.05, -4.2, 0.03, 1.5);
    // テラスの長いす
    box(3.55, FLOOR + 0.4, -1.6, 0.42, 0.05, 1.6, NEW); for (const v of [-2.25, -0.95]) box(3.55, FLOOR, v, 0.36, 0.4, 0.06, DARK); hit(3.55, -1.6, 0.42, 1.6, 0, FLOOR + 0.45);
    // 屋根。上から見る時は外す
    for (let i = 0; i < 14; i++) slab(R, -1.6, FLOOR + H + 0.62 - i * 0.045, V0 - 0.35 + i * 0.41, 5.9, 0.05, 0.43, BLUE.map((c) => c * (0.92 + (i % 3) * 0.05)), 0.01); for (const u of [L, Q]) for (let i = 0; i < 5; i++) slab(R, u, FLOOR + H + 0.05, V0 + 0.45 + i * 0.92, 0.12, 0.5 - i * 0.12 > 0.05 ? 0.5 - i * 0.12 : 0.05, 0.92, WALL, 0.005); slab(R, -1.6, FLOOR + H, V0, 5.3, 0.58, 0.12, WALL, 0.005);
    body.add(thing(F, 1), thing(P, 0), thing(M, 2)); roof.add(thing(R, 1));
    // 戸。中心をちょうつがい（引き戸は横にすべる）
    clearOut(shine); const D = shape(), w = dw - 0.04, y = f('door') ? 0.6 : 1.4, p = (u, h, a, b, d, c) => slab(D, u, h, 0, a, b, d, c, 0.006), c = f('door') === 1 ? NEW : GREEN; p(w / 2, 0.02, w, y - 0.02, 0.045, c); p(w / 2, 1.78, w, 0.25, 0.045, c); for (const u of [w * 0.14, w * 0.86]) p(u, y, w * 0.28, 1.78 - y, 0.045, c); if (f('door') === 2) p(w / 2, 1.2, w * 0.46, 0.2, 0.045, c);
    if (f('door') === 1) for (const z of [-0.05, 0.05]) slab(D, w - 0.1, 0.45, z, 0.035, 0.85, 0.035, DARK, 0.01); else for (const z of [-0.05, 0.05]) slab(D, w - 0.08, 0.97, z, 0.06, 0.06, 0.06, DARK, 0.02);
    leaf = solid(D, mats[1]); leaf.layers.enable(3); leaf.userData = { d0, w, slide: f('door') === 1 }; shine.add(leaf); swing();
  }
  function swing() { const { d0, w, slide } = leaf.userData, q = at(d0 + 0.02 + (slide ? open * w * 0.98 : 0), FLOOR, slide ? 1.32 : 1.2); leaf.setMatrixAt(0, new T.Matrix4().makeRotationY(-Math.PI / 2 + (slide ? 0 : open * 1.5)).setPosition(...q)); leaf.instanceMatrix.needsUpdate = true; }
  const shut = { x: X - 1.2, z: Z - 3.1, hx: 0.06, hz: 0.5, yaw: 0, y0: base, y1: base + 2.4 };
  const api = { body, roof, shine, at, local, get base() { return base; }, get fix() { return fix; }, get open() { return open; }, set(o) { fix = { ...o }; build(); }, solids: () => (open > 0.7 ? SOL : [...SOL, shut]),
    // 床の高さ（世界の y）。店の外は null
    floor(x, z) { const [u, v] = local(x, z); if (Math.abs(u) > SIDE || v < BACK || v > PAVE) return null; if (v <= OUT) return base + FLOOR; if (fix.step === 1 && u > 0.9 && u < 2.3 && v < OUT + 3.6) return base + FLOOR * (1 - (v - OUT) / 3.6); if (fix.step === 2 && u > -1.3 && u < 0.9 && v < OUT + 0.4) return base + 0.15; return base; },
    door(x, z, dt, can) { const [u, v] = local(x, z), near = can && Math.hypot(u + 3.1, v - 1.2) < 1.35, o = Math.max(0, Math.min(1, open + (near ? dt : -dt) * 1.8)); if (o !== open) { open = o; swing(); return true; } return false; } };
  build(); return api;
}
