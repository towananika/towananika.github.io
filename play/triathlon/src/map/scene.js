// 世界を画面に置く。動かない線はマス目に分けて、見えない所を描かない。動く物（灯・門・風車・魚・電車・押せる物）は毎コマ引き直す
// 使い方：const st = stage(w, { props }); scene.add(st.root); 毎コマ st.tick(t, dt, camera, lit, 上から, 物理の時計)
// props: false なら、押せる物は描かない（ゲームでは view.js が面つきで描く）。物理の時計は、当たりのある動く物（電車）を当たりと同じ所に描くため
import * as T from 'three';
import { Frame, Live, sky, uniforms as U } from '../draw.js';

const TAU = Math.PI * 2, CELL = 56, mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// Frame を、縦横 CELL m のマスごとの Frame に分ける。空（組5）と水面（組7）は分けない
function split(F) {
  const M = new Map(), get = (g, x, z) => { const k = g === 5 || g === 7 ? 'all' + g : Math.floor(x / CELL) + ',' + Math.floor(z / CELL); let f = M.get(k); if (!f) { f = new Frame(); f.box3 = new T.Box3(); f.all = k[0] === 'a'; M.set(k, f); } return f; }, v = new T.Vector3();
  const { p, pg, a, b, c, g } = F, tint = Object.keys(F).filter((k) => k !== 'p' && !['a', 'b', 'c'].includes(k) && Array.isArray(F[k]) && p.length && F[k].length === p.length); // 面の色の列
  for (let i = 0; i < pg.length; i += 3) { const o = i * 3, f = get(pg[i], (p[o] + p[o + 3] + p[o + 6]) / 3, (p[o + 2] + p[o + 5] + p[o + 8]) / 3); for (let k = 0; k < 9; k++) f.p.push(p[o + k]); for (const n of tint) for (let k = 0; k < 9; k++) f[n].push(F[n][o + k]); f.pg.push(pg[i], pg[i], pg[i]); for (let k = 0; k < 9; k += 3) f.box3.expandByPoint(v.set(p[o + k], p[o + k + 1], p[o + k + 2])); }
  for (let i = 0; i < a.length; i += 3) { const n = i / 3 * 2, f = get(g[n], (a[i] + b[i]) / 2, (a[i + 2] + b[i + 2]) / 2); f.a.push(a[i], a[i + 1], a[i + 2]); f.b.push(b[i], b[i + 1], b[i + 2]); f.c.push(c[i], c[i + 1], c[i + 2]); f.g.push(g[n], g[n + 1]); f.box3.expandByPoint(v.set(a[i], a[i + 1], a[i + 2])).expandByPoint(v.set(b[i], b[i + 1], b[i + 2])); }
  return [...M.values()];
}

export function stage(w, o = {}) {
  const C = w.pal, root = new T.Group(), parts = [], lids = [], live = new Live(14000), lit = [0, 0, 0, 0, 0, 7, 1, 1];
  const setPal = () => { U.uBg.value.setRGB(...C.bg, T.LinearSRGBColorSpace); U.uTop.value.setRGB(...C.top, T.LinearSRGBColorSpace); U.uFog.value = C.fog; U.uDay.value = C.day; }; setPal();
  root.add(sky());
  const add = (F, far, o) => { for (const f of split(F.sort())) { const G = f.mesh(Object.assign({ still: 1 }, o)); const s = f.box3.getBoundingSphere(new T.Sphere()); s.radius += 3; for (const m of G.children) { m.material.side = T.DoubleSide; if (f.all) continue; m.geometry.boundingSphere = s; m.frustumCulled = true; } root.add(G); if (!f.all) parts.push({ G, s, far }); else if (w.water == null) lids.push(G); } };
  const reach = C.reach || 3.6 / C.fog; add(w.frame, reach); if (w.fine) add(w.fine, C.fine || 90); if (w.weed) add(w.weed, reach, { sway: w.weedBase });
  const mills = (w.mills || []).map((m) => { const G = m.frame.sort().mesh(); G.lines.material.side = T.DoubleSide; G.position.set(m.x, m.y, m.z); G.rotation.order = 'YXZ'; G.rotation.y = m.yaw || 0; root.add(G); return { G, m }; });
  live.mesh.material.side = T.DoubleSide; root.add(live.mesh);

  const L = (a, b, c, wd) => live.line(a, b, c, wd), R = (M, r, n, c, wd) => { let p = M(r, 0); for (let i = 1; i <= n; i++) { const t = i / n * TAU, q = M(Math.cos(t) * r, Math.sin(t) * r); L(p, q, c, wd); p = q; } };
  const flat = (x, y, z) => (a, b) => [x + a, y, z + b], face = (x, y, z, yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); return (a, b) => [x + a * c, y + b, z - a * s]; };

  // 灯：つくまでは小さく息をする光、ついたら柱になる
  function lamp(l, n, k, t) { const u = l.wake == null ? 1 : l.wake, c = mix(C.bg, l.col || C.lamp, 0.2 + 0.8 * u), y = l.y + (l.float ? 0 : 1.2), r = 0.42 + 0.06 * Math.sin(t * 2 + n), M = (e) => (a, b) => [l.x + a * Math.cos(e), y + b, l.z + a * Math.sin(e)]; for (let i = 0; i < 3; i++) R(M(t * 0.5 + i * TAU / 6), r, 14, c, 1.8); R(flat(l.x, l.y + (l.float ? -1 : 0.1), l.z), 1.3 + 0.5 * ((t * 0.5) % 1), 20, c, 1); const h = 5 * u + k * 34; for (const [a, b] of [[0.16, 0], [-0.16, 0], [0, 0.16], [0, -0.16]]) L([l.x + a, y + 0.6, l.z + b], [l.x + a, y + h, l.z + b], mix(C.bg, c, 0.35 + 0.65 * k), 1 + k); }
  function gate(g, k, t) { const c = mix(C.ink, C.lamp, k), M = g.up ? flat(g.x, g.y, g.z) : face(g.x, g.y + g.r * 0.96, g.z, g.yaw); for (let i = 0; i < 3; i++) R(M, g.r * (1 - i * 0.07), 40, c, 1.6 - i * 0.3); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * (0.1 + k * 0.5), p = Math.cos(a), q = Math.sin(a); L(M(p * g.r, q * g.r), M(p * g.r * 1.12, q * g.r * 1.12), c, 1.6); } if (k > 0.05) for (let i = 0; i < 5; i++) R(M, g.r * ((i / 5 + t * 0.12) % 1), 30, mix(C.bg, c, k), 0.9); }
  // 押せる物：面のある形を1つずつ作り、物理の位置と向きを毎コマ写す
  const props = o.props === false ? [] : w.props.map((b) => { const f = new Frame(), c = b.col || C.lamp; if (b.r) { const v = (i, j) => { const e = Math.PI * i / 6, a = TAU * j / 10; return [Math.sin(e) * Math.cos(a) * b.r, Math.cos(e) * b.r, Math.sin(e) * Math.sin(a) * b.r]; }; f.fc = c; for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) f.quad(v(i, j), v(i, j + 1), v(i + 1, j + 1), v(i + 1, j)); for (const M of [(x, y) => [x, y, 0], (x, y) => [0, x, y], (x, y) => [x, 0, y]]) f.ring(M, b.r * 1.005, 16, c, 0, 1.2); } else if (b.cone) f.tube(0, -b.hy, 0, b.hx * 1.2, 0.03, b.hy * 2, 8, c, { w: 1.1 }).ring((x, z) => [x, -b.hy * 0.1, z], b.hx * 0.7, 8, c, 0, 1.4); else { f.fc = c; f.box(0, -b.hy, 0, b.hx * 2, b.hy * 2, b.hz * 2, 0, c, { w: 1.2 }); if (b.hx > 0.3) for (const z of [b.hz, -b.hz]) f.line([-b.hx, -b.hy, z], [b.hx, b.hy, z], c); } const G = f.mesh(); G.lines.material.side = T.DoubleSide; G.matrixAutoUpdate = false; root.add(G); return G; }), qt = new T.Quaternion(), p3 = new T.Vector3(), one = new T.Vector3(1, 1, 1);
  function prop(b, G) { if (b.r) G.matrix.compose(p3.set(...b.c), qt.set(...b.rot), one); else { const [X, Y, Z, c] = w.P.basis(b); G.matrix.set(X[0], Y[0], Z[0], c[0], X[1], Y[1], Z[1], c[1], X[2], Y[2], Z[2], c[2], 0, 0, 0, 1); } G.matrixWorldNeedsUpdate = true; }
  const near = (x, z, d) => Math.abs(x - cam.x) + Math.abs(z - cam.z) < d, cam = new T.Vector3();
  function whale(o, t) { const a = t * (o.v || 0.06), x = (o.x || 0) + Math.cos(a) * o.r, z = (o.z || 0) + Math.sin(a) * o.r, y = o.y + Math.sin(t * 0.2) * 3, k = o.k || 1, c = Math.cos(-a), s = Math.sin(-a), M = (u, v, d) => [x + u * c + d * s, y + v, z - u * s + d * c], N = 16, rad = (e) => k * 2.7 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + e * 0.94)), 0.75) * (1 - e * 0.45), bend = (e) => k * Math.sin(t * 0.9 - e * 3) * 1.2 * e * e, len = 19 * k; let prev = null;
    for (let i = 0; i <= N; i++) { const e = i / N, d = len * (0.45 - e), r = Math.max(0.12, rad(e)), q = []; for (let j = 0; j < 12; j++) { const f = j / 12 * TAU; q.push(M(Math.cos(f) * r, Math.sin(f) * r * 0.86 + bend(e), d)); } for (let j = 0; j < 12; j++) { L(q[j], q[(j + 1) % 12], C.whale, 0.8); if (prev && j % 2 === 0) L(prev[j], q[j], C.whale, 1); } prev = q; }
    const y1 = bend(1), y2 = y1 + Math.sin(t * 0.9 - 3.4) * 1.3 * k, d = -len * 0.55; for (const m of [1, -1]) { live.poly([M(0, y1, d), M(m * 3.4 * k, y2, d - 2.6 * k), M(m * 2.6 * k, y2, d - 1.6 * k), M(0, y2 * 0.6 + y1 * 0.4, d - 1.2 * k)], C.whale, 0, 1.2); const f = Math.sin(t * 0.7) * 0.8; live.poly([M(m * 2.2 * k, -1 * k, len * 0.2), M(m * 5.6 * k, (-2 + f) * k, len * 0.05), M(m * 4.6 * k, (-2 + f) * k, -len * 0.03), M(m * 2.2 * k, -1 * k, len * 0.1)], C.whale, 0, 1.2); } }
  function jelly(j, t) { const p = 0.5 + 0.5 * Math.sin(t * 1.3 + j.p), y = j.y + Math.sin(t * 0.4 + j.p) * 1.2, r = j.r * (0.86 + 0.2 * p), h = j.r * (0.95 - 0.25 * p), c = C.jelly; for (const [e, f] of [[1, 0], [0.82, 0.5], [0.45, 0.85]]) R(flat(j.x, y + h * f, j.z), r * e, 14, c, 1); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, u = Math.cos(a), v = Math.sin(a); live.poly([[j.x, y + h, j.z], [j.x + u * r * 0.45, y + h * 0.85, j.z + v * r * 0.45], [j.x + u * r * 0.82, y + h * 0.5, j.z + v * r * 0.82], [j.x + u * r, y, j.z + v * r]], c, 0, 0.8); const q = []; for (let k = 0; k <= 5; k++) q.push([j.x + u * r * (1 - k * 0.1) + Math.sin(t * 1.1 + k + i) * 0.12 * k, y - k * j.r * 0.5, j.z + v * r * (1 - k * 0.1) + Math.cos(t * 0.9 + k + i) * 0.12 * k]); live.poly(q, c, 0, 0.6); } }
  function shoal(f, t) { for (let i = 0; i < f.n; i++) { const a = f.a + t * f.v + i * 0.09 + Math.sin(i * 7) * 0.05, r = f.r + Math.sin(i * 3.7) * 1.8, x = (f.x || 0) + Math.cos(a) * r, z = (f.z || 0) + Math.sin(a) * r, y = f.y + Math.sin(i * 5.1) * 1.4 + Math.sin(t + i) * 0.2, tx = -Math.sin(a), tz = Math.cos(a), s = 0.38, w2 = Math.sin(t * 9 + i) * 0.12, P = (u, v, e) => [x + tx * u + Math.cos(a) * e, y + v, z + tz * u + Math.sin(a) * e]; live.poly([P(s, 0, 0), P(0, 0.16, 0), P(-s * 0.7, 0, w2), P(-s * 1.2, 0.15, w2 * 2), P(-s * 1.2, -0.15, w2 * 2), P(-s * 0.7, 0, w2), P(0, -0.16, 0), P(s, 0, 0)], C.fish, 0, 1); } }

  return { root, live, parts, lit,
    tick(t, dt, camera, got, over, clock = t) {
      setPal(); U.uT.value = t; cam.copy(camera.position); const ease = Math.min(1, dt * 1.6);
      for (let n = 0; n < 3; n++) lit[n + 1] += ((got.includes(n) ? 1 : 0) - lit[n + 1]) * ease; const all = got.length > 0; lit[4] += ((all || !w.lights.length ? 1 : 0) - lit[4]) * ease; U.uLit.value = lit;
      for (const p of parts) p.G.visible = over ? p.far > 95 : cam.distanceTo(p.s.center) - p.s.radius < p.far;
      for (const G of lids) G.visible = !over; // 海の中を上から見る時は、水面をはずす
      for (const { G, m } of mills) G.rotation.z = t * (m.v || 0.5);
      if (w.tick) w.tick(t, dt);
      live.begin(); w.lights.forEach((l, n) => lamp(l, n, lit[n + 1], t)); if (w.gate && !w.gate.hide) gate(w.gate, lit[4], t);
      for (const r of w.rings || []) if (near(r.x, r.z, 160)) { const M = face(r.x, r.y, r.z, r.yaw); for (let i = 0; i < 3; i++) R(M, r.r * (1 - 0.12 * ((t * 0.8 + i / 3) % 1)), 26, C.lamp, 1.4); }
      props.forEach((G, i) => { const b = w.props[i]; G.visible = near(b.c[0], b.c[2], 110); if (G.visible) prop(b, G); });
      if (w.whale) for (const o of [].concat(w.whale)) whale(o, t); for (const j of w.jelly || []) if (near(j.x, j.z, 110)) jelly(j, t); for (const f of w.fish || []) shoal(f, t);
      if (w.draw) w.draw(live, clock, C, { ring: R, flat, face, near, mix });
      live.end(); },
    dispose() { root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); root.removeFromParent(); } };
}
