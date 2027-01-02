// 乗り物の見た目。線は使わず、色のついた面だけ（draw.js の Frame）。実在のメーカーの形・名前・マークは写さない。色は PAINT を足せば増やせる
import * as T from 'three';
import { Frame, rgb } from './draw.js';
import { KINDS, HEAD, HELM } from './ride.js';

const TAU = Math.PI * 2, DARK = rgb('#23262d'), GREY = rgb('#8b929c'), LIGHT = rgb('#d9dee4'), RED = rgb('#ff4a3a'), LAMP = rgb('#fff0c4');
const PAINT = { scooter: ['#e9e2d0', '#5f9fb0', '#c8574a'].map(rgb), ferry: ['#cf8f6a', '#7fa9b5', '#e8e1cf'].map(rgb) };
const shade = (c, k) => c.map((v) => v * k);

// 断面（{ at: まん中, a, b: 半径, u, v: 断面の2つの向き }）をつないだ、丸みのある形。n＝角の数、e＝四角さ（1 だ円、0.5 角の丸い箱）
function loft(F, S, col, n = 10, e = 0.6, glow) {
  F.fc = col; F.glow = !!glow; const R = S.map((s) => Array.from({ length: n }, (_, i) => { const t = (i + 0.5) / n * TAU, c = Math.cos(t), d = Math.sin(t), x = Math.sign(c) * Math.abs(c) ** e * s.a, y = Math.sign(d) * Math.abs(d) ** e * s.b, u = s.u || [1, 0, 0], v = s.v || [0, 1, 0]; return s.at.map((p, k) => p + u[k] * x + v[k] * y); }));
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < n; i++) F.quad(R[j][i], R[j][(i + 1) % n], R[j + 1][(i + 1) % n], R[j + 1][i]); for (const [r, s] of [[R[0], S[0]], [R[R.length - 1], S[S.length - 1]]]) for (let i = 0; i < n; i++) F.tri(s.at, r[i], r[(i + 1) % n]); F.glow = false; return F;
}
// 2点のあいだの棒
function rod(F, A, B, r, col, n = 6, glow) { const d = B.map((v, i) => v - A[i]), l = Math.hypot(...d) || 1, z = d.map((v) => v / l), h = Math.abs(z[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = [h[1] * z[2] - h[2] * z[1], h[2] * z[0] - h[0] * z[2], h[0] * z[1] - h[1] * z[0]], k = Math.hypot(...u), U = u.map((v) => v / k), V = [z[1] * U[2] - z[2] * U[1], z[2] * U[0] - z[0] * U[2], z[0] * U[1] - z[1] * U[0]]; return loft(F, [{ at: A, a: r, b: r, u: U, v: V }, { at: B, a: r, b: r, u: U, v: V }], col, n, 1, glow); }
// 輪：軸は x。r 半径、w はば、t あつみ
function hoop(F, r, w, t, col, n = 18, glow) { F.fc = col; F.glow = !!glow; const P = (i, a, x) => { const g = i / n * TAU; return [x, Math.cos(g) * a, Math.sin(g) * a]; }, q = [[r, -w * 0.3], [r, w * 0.3], [r - t * 0.35, w * 0.5], [r - t, w * 0.42], [r - t, -w * 0.42], [r - t * 0.35, -w * 0.5]]; for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const [a, x] = q[k], [b, y] = q[(k + 1) % 6]; F.quad(P(i, a, x), P(i, b, y), P(i + 1, b, y), P(i + 1, a, x)); } F.glow = false; return F; }

// ---- 形。どれも、箱のまん中が原点・前が +z。body＝動かない所、front＝ハンドルといっしょに回る所、turn＝回る物（車輪・底の光）
const MAKE = {
  scooter(col) {
    const B = new Frame(), H = new Frame(), W = new Frame(), hy = KINDS.scooter.half[1], y = (v) => v - hy, dark = shade(col, 0.62);
    // 床板、前の板、シートの下の車体
    loft(B, [{ at: [0, y(0.265), -0.2], a: 0.15, b: 0.045 }, { at: [0, y(0.262), 0.05], a: 0.185, b: 0.04 }, { at: [0, y(0.27), 0.3], a: 0.17, b: 0.04 }], DARK, 10, 0.5);
    const back = [0, 0.3, 0.95]; loft(B, [{ at: [0, y(0.24), 0.36], a: 0.15, b: 0.035, v: back }, { at: [0, y(0.45), 0.37], a: 0.2, b: 0.05, v: back }, { at: [0, y(0.7), 0.31], a: 0.19, b: 0.055, v: back }, { at: [0, y(0.86), 0.26], a: 0.1, b: 0.045, v: back }], col, 12, 0.55);
    loft(B, [{ at: [0, y(0.4), -0.1], a: 0.09, b: 0.13 }, { at: [0, y(0.45), -0.22], a: 0.135, b: 0.19 }, { at: [0, y(0.49), -0.5], a: 0.155, b: 0.165 }, { at: [0, y(0.55), -0.78], a: 0.1, b: 0.085 }, { at: [0, y(0.58), -0.86], a: 0.05, b: 0.035 }], col, 12, 0.6);
    loft(B, [{ at: [0, y(0.655), -0.08], a: 0.08, b: 0.03 }, { at: [0, y(0.665), -0.2], a: 0.135, b: 0.045 }, { at: [0, y(0.675), -0.5], a: 0.135, b: 0.045 }, { at: [0, y(0.69), -0.7], a: 0.09, b: 0.03 }], rgb('#4a3a33'), 12, 0.6);
    // 後ろの車輪のささえ、尾灯、荷台、立てる足
    for (const s of [1, -1]) rod(B, [s * 0.075, y(0.3), -0.3], [s * 0.075, y(0.22), -0.6], 0.028, GREY); loft(B, [{ at: [0, y(0.57), -0.85], a: 0.07, b: 0.03 }, { at: [0, y(0.57), -0.885], a: 0.06, b: 0.022 }], RED, 8, 0.6, true); for (const s of [1, -1]) rod(B, [s * 0.09, y(0.72), -0.6], [s * 0.09, y(0.74), -0.88], 0.012, GREY, 5); rod(B, [0.09, y(0.74), -0.88], [-0.09, y(0.74), -0.88], 0.012, GREY, 5); rod(B, [0.09, y(0.735), -0.74], [-0.09, y(0.735), -0.74], 0.012, GREY, 5);
    // 前：ハンドルの棒、フォーク、どろよけ、灯。軸 HEAD のまわりで回すので、z は軸から
    const z = (v) => v - HEAD.scooter; rod(H, [0, y(0.86), z(0.25)], [0, y(0.99), z(0.21)], 0.045, dark, 8); for (const s of [1, -1]) { rod(H, [0, y(0.985), z(0.21)], [s * 0.18, y(0.985), z(0.19)], 0.017, GREY); rod(H, [s * 0.18, y(0.985), z(0.19)], [s * 0.31, y(0.965), z(0.155)], 0.02, DARK); rod(H, [s * 0.2, y(0.99), z(0.2)], [s * 0.25, y(1.13), z(0.23)], 0.007, GREY, 5); loft(H, [{ at: [s * 0.26, y(1.17), z(0.24)], a: 0.055, b: 0.036 }, { at: [s * 0.26, y(1.17), z(0.215)], a: 0.055, b: 0.036 }], DARK, 8, 0.8); rod(H, [s * 0.075, y(0.22), 0.64 - HEAD.scooter], [s * 0.07, y(0.5), z(0.48)], 0.022, GREY); }
    loft(H, [{ at: [0, y(0.93), z(0.2)], a: 0.1, b: 0.06 }, { at: [0, y(0.95), z(0.3)], a: 0.1, b: 0.065 }, { at: [0, y(0.94), z(0.345)], a: 0.075, b: 0.05 }], col, 10, 0.75); loft(H, [{ at: [0, y(0.94), z(0.34)], a: 0.062, b: 0.042 }, { at: [0, y(0.94), z(0.362)], a: 0.05, b: 0.034 }], LAMP, 10, 0.9, true);
    H.fc = col; const arc = (a, r, x) => [x, y(0.22) + Math.cos(a) * r, z(0.64) + Math.sin(a) * r]; for (let i = 0; i < 7; i++) { const a = -1.35 + i * 0.3, b = a + 0.3; H.quad(arc(a, 0.255, -0.07), arc(a, 0.255, 0.07), arc(b, 0.255, 0.07), arc(b, 0.255, -0.07)); for (const s of [1, -1]) H.quad(arc(a, 0.255, s * 0.07), arc(a, 0.2, s * 0.075), arc(b, 0.2, s * 0.075), arc(b, 0.255, s * 0.07)); }
    hoop(W, 0.22, 0.1, 0.07, DARK); hoop(W, 0.15, 0.06, 0.02, LIGHT, 14); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; rod(W, [0, 0, 0], [0, Math.cos(a) * 0.14, Math.sin(a) * 0.14], 0.016, LIGHT, 5); } rod(W, [-0.075, 0, 0], [0.075, 0, 0], 0.03, GREY, 8);
    return { body: B, front: H, hub: [0, 0, HEAD.scooter], turn: W, wheels: [[0, 0.22 - hy, 0.64 - HEAD.scooter, 1], [0, 0.22 - hy, -0.6, 0]] };
  },
  ferry(col) {
    const B = new Frame(), H = new Frame(), W = new Frame(), K = KINDS.ferry, hy = K.half[1], glow = rgb('#7fe6c8'), wood = rgb('#b98f5e'), rim = rgb('#6f5338');
    // 船体：[z, 横はば, ふちの高さ, 底の上がり] を前へつなぐ。うしろは板、前は1点にとがって高くなる
    const S = [[-1.62, 0.46, 0.3, 0.05], [-1.1, 0.64, 0.24, 0], [-0.3, 0.72, 0.22, 0], [0.5, 0.66, 0.24, 0], [1.1, 0.44, 0.31, 0.03], [1.5, 0.2, 0.41, 0.1], [1.78, 0.015, 0.54, 0.24]], at = ([z, w, g, k], s) => ({ keel: [0, -hy + k, z], low: [s * w * 0.6, -hy + k, z], mid: [s * w * 0.95, hy * 0.6 + k * 0.8, z], top: [s * w, hy + g, z], in: [s * w * 0.88, hy + g, z], foot: [s * w * 0.82, hy + 0.01 + k * 0.5, z], line: [0, hy + 0.01 + k * 0.5, z] });
    for (const s of [1, -1]) for (let i = 0; i < S.length - 1; i++) { const a = at(S[i], s), b = at(S[i + 1], s), q = (u, v, c) => { B.fc = c; B.quad(a[u], b[u], b[v], a[v]); }; q('keel', 'low', shade(col, 0.6)); q('low', 'mid', shade(col, 0.82)); q('mid', 'top', col); q('top', 'in', rim); q('in', 'foot', shade(wood, 0.72)); }
    { const l = at(S[0], 1), r = at(S[0], -1); B.fc = shade(col, 0.9); B.quad(l.low, r.low, r.mid, l.mid).quad(l.mid, r.mid, r.top, l.top); }
    // 床板：横に5まい。はしは、船体の細くなる所に合わせる
    const wide = (z) => { let i = 0; while (i < S.length - 2 && z > S[i + 1][0]) i++; const a = S[i], b = S[i + 1], k = (z - a[0]) / (b[0] - a[0]); return (a[1] + (b[1] - a[1]) * k) * 0.84; }; for (let n = 0; n < 5; n++) { const x0 = -0.62 + n * 0.248, x1 = x0 + 0.24; B.fc = shade(wood, [1, 0.92, 1.04, 0.95, 1][n]); for (let i = 0; i < 8; i++) { const z0 = -1.6 + i * 0.38, z1 = z0 + 0.38, a = wide(z0), b = wide(z1), c = (x, w) => Math.max(-w, Math.min(w, x)); B.quad([c(x0, a), hy, z0], [c(x1, a), hy, z0], [c(x1, b), hy, z1], [c(x0, b), hy, z1]); } }
    // 前の腰かけ板と、へさきの魔力の石（前の目じるし）
    B.fc = wood; B.box(0, hy + 0.15, 0.62, 1.08, 0.035, 0.24, 0); loft(B, [{ at: [0, hy + 0.5, 1.72], a: 0.015, b: 0.015, v: [0, 0, 1] }, { at: [0, hy + 0.63, 1.74], a: 0.07, b: 0.07, v: [0, 0, 1] }, { at: [0, hy + 0.84, 1.76], a: 0.008, b: 0.008, v: [0, 0, 1] }], glow, 6, 1, true);
    // かじ：うしろの軸のまわりで回る。水かきの板、立つ軸、手もとへのびる棒
    const g = K.hand, d = g[2] - HEAD.ferry, u = [g[0] / Math.hypot(g[0], d), 0, d / Math.hypot(g[0], d)], tip = [g[0] + u[0] * 0.1, g[1] - 0.005, d + u[2] * 0.1], from = [g[0] - u[0] * 0.16, g[1] - 0.03, d - u[2] * 0.16]; rod(H, [0, -hy, -0.08], [0, hy + 0.62, -0.05], 0.03, rim, 6); rod(H, [0, hy + 0.6, -0.05], from, 0.024, rim, 6); rod(H, from, tip, 0.02, DARK, 6); loft(H, [{ at: [0, -hy - 0.02, -0.25], a: 0.018, b: 0.16, v: [0, 0, 1] }, { at: [0, hy * 0.5, -0.17], a: 0.02, b: 0.1, v: [0, 0, 1] }], shade(col, 0.82), 6, 0.6);
    // 底の光の輪。浮くと回る
    hoop(W, 0.42, 0.05, 0.08, glow, 18, true); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(W, [0, Math.cos(a) * 0.22, Math.sin(a) * 0.22], [0, Math.cos(a) * 0.32, Math.sin(a) * 0.32], 0.02, glow, 4, true); }
    return { body: B, front: H, hub: [0, 0, HEAD.ferry], helm: HELM, turn: W, wheels: [[0, -hy - 0.04, -0.1, 0]], flat: true };
  }
};
// ヘルメット：スクーターに乗っている間だけ、頭にかぶる
function helmet(col) { const F = new Frame(), N = 14, M = 6, P = (i, j, k) => { const a = i / N * TAU, b = j / M * 1.95; return [Math.sin(a) * Math.sin(b) * 0.15 * k, Math.cos(b) * 0.148 * k, Math.cos(a) * Math.sin(b) * (Math.cos(a) < 0 ? 0.178 : 0.162) * k]; }; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = (i + 0.5) / N * TAU, front = Math.cos(a) > 0.35; if (front && j >= 4) continue; F.fc = j === 3 && front ? DARK : col; F.quad(P(i, j, 1), P(i + 1, j, 1), P(i + 1, j + 1, 1), P(i, j + 1, 1)); } return F; }

export function rideView(G) {
  const root = new T.Group(), list = G.w.vehicles || [], M = new T.Matrix4(), hats = new Map(), up = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(); const face = (F) => { const g = F.mesh({ cull: true }); g.lines.visible = F.a.length > 0; g.children[0].geometry.computeBoundingSphere(); g.children[0].geometry.boundingSphere.radius *= 1.3; return g; };
  const items = list.map((o) => { const col = PAINT[o.ride][o.paint % PAINT[o.ride].length], m = MAKE[o.ride](col), g = new T.Group(), front = new T.Group(), spins = []; g.matrixAutoUpdate = false; g.add(face(m.body)); if (m.front) { front.add(face(m.front)); front.position.set(...m.hub); g.add(front); } const w0 = face(m.turn); m.wheels.forEach(([x, y, z, f], i) => { const w = i ? w0.clone() : w0; w.position.set(x, y, z); w.rotation.order = 'YZX'; if (m.flat) w.rotation.z = Math.PI / 2; (f ? front : g).add(w); spins.push(w); }); root.add(g); return { o, m, g, front, spins, col, turn: 0 }; });
  return { root, items,
    tick(t, dt, hero, cam) {
      for (const it of items) { const { o, g, m } = it, on = G.ride && G.ride.o === o; g.visible = Math.abs(o.c[0] - cam.position.x) + Math.abs(o.c[2] - cam.position.z) < 170; if (!g.visible) continue; const [X, Y, Z, c] = G.w.P.basis(o); g.matrix.set(X[0], Y[0], Z[0], c[0], X[1], Y[1], Z[1], c[1], X[2], Y[2], Z[2], c[2], 0, 0, 0, 1); g.matrixWorldNeedsUpdate = true; it.front.rotation.y = o.steer * (m.helm || 1); it.turn += dt * (m.flat ? (on ? 1.6 : 0.25) : 0); for (const w of it.spins) w.rotation.x = m.flat ? it.turn : o.spin; }
      // ヘルメットは、頭の骨と首の骨の向きに合わせる
      const ride = G.ride && G.ride.o.ride === 'scooter' && hero; for (const h of hats.values()) h.visible = false; if (!ride) return; const k = G.ride.o.paint; if (!hats.has(k)) { const h = face(helmet(items.find((i) => i.o === G.ride.o).col)); h.matrixAutoUpdate = false; hats.set(k, h); root.add(h); } const h = hats.get(k); a.copy(hero.bone('head')); b.copy(hero.bone('neck')); up.copy(a).sub(b).normalize(); const y = G.b.yaw, f = new T.Vector3(Math.sin(y), 0, Math.cos(y)); f.addScaledVector(up, -f.dot(up)).normalize(); const s = new T.Vector3().crossVectors(up, f); h.matrix.makeBasis(s, up, f).setPosition(a.x + up.x * 0.1 - f.x * 0.004, a.y + up.y * 0.1, a.z + up.z * 0.1 - f.z * 0.004); h.matrixWorldNeedsUpdate = true; h.visible = G.ride.t > 0.25;
    },
    dispose() { root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); root.removeFromParent(); } };
}
