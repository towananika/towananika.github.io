// ゲームの画面：世界（map/scene.js の stage）に、キャラと、押せる物を足して描く。遊びの中身（sim.js）は変えない
import * as T from 'three';
import { Frame, uniforms as U } from './draw.js';
import { stage } from './map/scene.js';

export function view(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, 0.08, 900); gl.autoClear = true; sc.matrixWorldAutoUpdate = true;
  let cur = null, hero = null, ratio = 1.5;
  // 動く物1つの絵。大きさは物理の箱・円すい・玉に合わせる
  const prop = (b, pal) => { const f = new Frame(), c = b.col || pal.lamp; if (b.r) { for (const P of [(a, d) => [a, d, 0], (a, d) => [0, a, d], (a, d) => [a, 0, d]]) f.ring(P, b.r, 14, c, 0, 1.1); f.fc = c; f.tube(0, -b.r * 0.7, 0, b.r * 0.66, b.r * 0.93, b.r * 0.7, 8).tube(0, 0, 0, b.r * 0.93, b.r * 0.66, b.r * 0.7, 8); } else if (b.cone) f.tube(0, -b.hy, 0, b.hx, 0.03, b.hy * 2, 8, c, { w: 1.1 }).tube(0, -b.hy * 0.1, 0, b.hx * 0.56, b.hx * 0.42, 0.1, 8, c); else { const X = b.hx, Y = b.hy, Z = b.hz; f.box(0, -Y, 0, X * 2, Y * 2, Z * 2, 0, c, { w: 1.1 }); f.line([-X, -Y, Z], [X, Y, Z], c).line([-X, -Y, -Z], [X, Y, -Z], c); } const g = f.mesh(); g.matrixAutoUpdate = false; return g; };
  function world(G) { if (cur) { cur.st.dispose(); for (const g of cur.props) { sc.remove(g); g.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); } } const w = G.w, st = stage(w, { props: false }), props = w.props.map((b) => { const g = prop(b, w.pal); sc.add(g); return g; }); sc.add(st.root); if (hero) paint(w.pal); cur = { G, st, props }; }
  const paint = (pal) => { hero.look.uInk.value.setRGB(...pal.hero); hero.look.uBg.value.setRGB(...pal.bg); if (hero.look.uFace) hero.look.uFace.value = 0.32; else hero.look.uTint.value = pal.day ? 0.25 : 1; hero.bikeMat.color.setRGB(...pal.lamp, T.SRGBColorSpace); };
  function setHero(h) { if (hero) sc.remove(hero.root); hero = h; sc.add(h.root); if (cur) paint(cur.G.w.pal); }
  function draw(G, S, t, dt) { const w = G.w; cur.props.forEach((g, i) => { const b = w.props[i]; g.visible = Math.abs(b.c[0] - cam.position.x) + Math.abs(b.c[2] - cam.position.z) < 150; if (!g.visible) return; if (b.r) g.matrix.compose(new T.Vector3(...b.c), new T.Quaternion(...b.rot), new T.Vector3(1, 1, 1)); else { const [X, Y, Z, c] = w.P.basis(b); g.matrix.set(X[0], Y[0], Z[0], c[0], X[1], Y[1], Z[1], c[1], X[2], Y[2], Z[2], c[2], 0, 0, 0, 1); } g.matrixWorldNeedsUpdate = true; });
    cur.st.tick(t, dt, cam, S.lit, 0, G.space.time); gl.render(sc, cam); }
  const size = (W, H, dpr) => { ratio = Math.min(dpr, window.devicePixelRatio || 1); gl.setPixelRatio(ratio); gl.setSize(W, H, false); cam.aspect = W / H; U.uRes.value.set(W / 2, H / 2); U.uPx.value = 0.62; };
  return { gl, cam, world, setHero, draw, size };
}
