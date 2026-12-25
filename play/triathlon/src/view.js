// ゲームの画面：世界（map/scene.js の stage）に、キャラを足して描く。遊びの中身（sim.js）は変えない
import * as T from 'three';
import { uniforms as U, DEV, noShadow } from './draw.js';
import { stage } from './map/scene.js';
import { echoView } from './echo-draw.js';
import { rideView } from './ride-draw.js';
import { dust } from './dust.js';

export function view(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, 0.08, 900); gl.autoClear = true; cam.layers.enable(1); // 1＝線と空（影を落とさない）
  // 影：太陽の側から、動かす人のまわり HALF m を1回描いて、深さだけ使う
  const HALF = 42, SIZE = 2048, rt = new T.WebGLRenderTarget(SIZE, SIZE, { depthTexture: new T.DepthTexture(SIZE, SIZE, T.UnsignedIntType) }), sun = new T.OrthographicCamera(-HALF, HALF, HALF, -HALF, 1, 260), at = new T.Vector3(), X = new T.Vector3(), Y = new T.Vector3(), up = new T.Vector3(0, 1, 0), lamps = U.uLamp.value;
  const LIGHTS = { day: { sun: [0.5, 0.72, 0.42], c: [0.5, 0.46, 0.38], sky: [0.66, 0.7, 0.76], gnd: [0.5, 0.5, 0.48] }, night: { sun: [-0.5, 0.72, 0.42], c: [0.3, 0.32, 0.4], sky: [0.36, 0.38, 0.48], gnd: [0.2, 0.21, 0.3] }, sea: { sun: [0.15, 0.95, 0.2], c: [0.34, 0.5, 0.5], sky: [0.5, 0.62, 0.68], gnd: [0.2, 0.28, 0.4] } };
  const base = (w) => Object.assign({}, LIGHTS[w.mode === 'swim' ? 'sea' : w.pal.day ? 'day' : 'night'], w.pal.light);
  function light(L) { U.uSun.value.set(...L.sun).normalize(); U.uSunC.value.set(...L.c); U.uSkyC.value.set(...L.sky); U.uGndC.value.set(...L.gnd); }
  function shadow(b) { const d = U.uSun.value, t = HALF * 2 / SIZE; X.crossVectors(up, d).normalize(); Y.crossVectors(d, X); at.set(b.x, b.y, b.z); const x = Math.round(at.dot(X) / t) * t, y = Math.round(at.dot(Y) / t) * t, z = at.dot(d); at.set(0, 0, 0).addScaledVector(X, x).addScaledVector(Y, y).addScaledVector(d, z); sun.position.copy(at).addScaledVector(d, 130); sun.up.set(0, 1, 0); sun.lookAt(at); sun.updateMatrixWorld(); sun.matrixWorldInverse.copy(sun.matrixWorld).invert();
    U.uShOn.value = 0; U.uSh.value = noShadow; gl.setRenderTarget(rt); gl.clear(); gl.render(sc, sun); gl.setRenderTarget(null); U.uShM.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse); U.uSh.value = rt.depthTexture; U.uShOn.value = 1; }
  // 近い街灯6つ
  function near(w, b) { const q = (w.lamps || []).map((l) => [Math.hypot(l[0] - b.x, l[2] - b.z), l]).sort((a, c) => a[0] - c[0]); for (let i = 0; i < 6; i++) { const e = q[i]; if (e) lamps[i].set(...e[1], 1.1 * Math.min(1, Math.max(0, (70 - e[0]) / 15))); else lamps[i].set(0, -999, 0, 0); } }
  const puffs = dust(); sc.add(puffs.root); let curW = null, rides = null, waves = null, cur = null, pal = null, hero = null, crew = [], friend = null, one = null, ratio = 1.5;
  function world(G) { curW = G.w; if (cur) cur.dispose(); cur = stage(G.w); sc.add(cur.root); if (rides) rides.dispose(); rides = rideView(G); sc.add(rides.root); if (waves) waves.dispose(); waves = echoView(G); sc.add(waves.root); pal = G.w.pal; light(base(G.w)); if (friend) meet(null); for (const h of [hero, ...crew]) if (h) paint(h, pal); }
  const paint = (hero, pal) => { hero.look.uInk.value.setRGB(...pal.hero); hero.look.uBg.value.setRGB(...pal.bg); if (hero.look.uFace) hero.look.uFace.value = 0.32; else hero.look.uTint.value = pal.day ? 0.25 : 1; hero.bikeMat.color.setRGB(...pal.lamp, T.SRGBColorSpace); };
  // h＝動かす人、list＝いっしょに歩く人
  function setHero(h, list) { for (const q of [hero, ...crew]) if (q) sc.remove(q.root); hero = h; crew = list || []; for (const q of [h, ...crew]) { sc.add(q.root); if (pal) paint(q, pal); } }
  // 選ぶ画面：世界をかくして、1人だけを明るい所に立たせる。null でもどす
  const floor = new T.Mesh(new T.CircleGeometry(0.62, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#c9d6da' })), DAY = { hero: [0.14, 0.2, 0.29], bg: [0.93, 0.96, 0.97], lamp: [0.95, 0.42, 0.07], day: 1 }; floor.position.y = -0.004;
  function pick(h) { if (one) sc.remove(one.root, floor); one = h; const on = !!h; for (const q of [cur, rides, waves]) if (q) q.root.visible = !on; for (const q of [hero, ...crew, friend]) if (q && q !== h) q.root.visible = !on; sc.background = on ? new T.Color('#e6eef0') : null; if (on) { h.root.visible = true; sc.add(h.root, floor); paint(h, DAY); light(LIGHTS.day); for (const l of lamps) l.set(0, -999, 0, 0); } else { if (hero) setHero(hero, crew); for (const q of [hero, ...crew]) if (q) q.root.visible = true; if (cur) light(base(curW)); } }
  function meet(h) { if (friend) sc.remove(friend.root); friend = h; if (h) { sc.add(h.root); paint(h, pal); } } // 朝の駅にいる相手
  function draw(G, S, t, dt) { if (one) { if (!DEV) shadow({ x: 0, y: 0, z: 0 }); gl.render(sc, cam); return; } cur.tick(t, dt, cam, S.lit, !!S.over, G.space.time); rides.tick(t, dt, hero, cam); waves.tick(cam); puffs.tick(dt); if (!DEV) { near(G.w, G.b); shadow(G.b); } gl.render(sc, cam); }
  const size = (W, H, dpr) => { ratio = Math.min(dpr, window.devicePixelRatio || 1); gl.setPixelRatio(ratio); gl.setSize(W, H, false); cam.aspect = W / H; U.uRes.value.set(W / 2, H / 2); U.uPx.value = 0.62; };
  return { gl, cam, puff: puffs.puff, world, base, light, meet, setHero, pick, draw, size };
}
