// ゲームの画面：世界（map/scene.js の stage）に、キャラを足して描く。遊びの中身（sim.js）は変えない
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { stage } from './map/scene.js';

export function view(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, 0.08, 900); gl.autoClear = true; sc.matrixWorldAutoUpdate = true;
  let cur = null, pal = null, hero = null, ratio = 1.5;
  function world(G) { if (cur) cur.dispose(); cur = stage(G.w); sc.add(cur.root); pal = G.w.pal; if (hero) paint(pal); }
  const paint = (pal) => { hero.look.uInk.value.setRGB(...pal.hero); hero.look.uBg.value.setRGB(...pal.bg); if (hero.look.uFace) hero.look.uFace.value = 0.32; else hero.look.uTint.value = pal.day ? 0.25 : 1; hero.bikeMat.color.setRGB(...pal.lamp, T.SRGBColorSpace); };
  function setHero(h) { if (hero) sc.remove(hero.root); hero = h; sc.add(h.root); if (pal) paint(pal); }
  function draw(G, S, t, dt) { cur.tick(t, dt, cam, S.lit, false, G.space.time); gl.render(sc, cam); }
  const size = (W, H, dpr) => { ratio = Math.min(dpr, window.devicePixelRatio || 1); gl.setPixelRatio(ratio); gl.setSize(W, H, false); cam.aspect = W / H; U.uRes.value.set(W / 2, H / 2); U.uPx.value = 0.62; };
  return { gl, cam, world, setHero, draw, size };
}
