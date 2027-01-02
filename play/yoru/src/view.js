// ゲームの画面：世界（map/scene.js の stage）に、キャラを足して描く。遊びの中身（sim.js）は変えない
import * as T from 'three';
import { uniforms as U, DEV } from './draw.js';
import { stage } from './map/scene.js';
import { growStage, FAR } from './start-scene.js';
import { echoView } from './echo-draw.js';
import { rideView } from './ride-draw.js';
import { dust } from './dust.js';
import { shadows } from './map/shadow.js';
import { quick, perf } from './quick.js';

export function view(canvas) {
  if (new URLSearchParams(location.search).has('perf')) perf(canvas);
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, 0.08, 900); gl.autoClear = true; cam.layers.enable(1); // 1＝線と空（影を落とさない）
  const cast = shadows(gl, sc), lamps = U.uLamp.value; let cheap = 0, turn = 0; // 影：動かない物は焼いておく（map/shadow.js）。cheap＝重い端末で、動く物の影を3コマに1回にする
  gl.debug.checkShaderErrors = DEV;
  const LIGHTS = { day: { sun: [0.5, 0.72, 0.42], c: [0.5, 0.46, 0.38], sky: [0.66, 0.7, 0.76], gnd: [0.5, 0.5, 0.48] }, night: { sun: [-0.5, 0.72, 0.42], c: [0.3, 0.32, 0.4], sky: [0.36, 0.38, 0.48], gnd: [0.2, 0.21, 0.3] }, sea: { sun: [0.15, 0.95, 0.2], c: [0.34, 0.5, 0.5], sky: [0.5, 0.62, 0.68], gnd: [0.2, 0.28, 0.4] } };
  const base = (w) => Object.assign({}, LIGHTS[w.mode === 'swim' ? 'sea' : w.pal.day ? 'day' : 'night'], w.pal.light);
  function light(L) { U.uSun.value.set(...L.sun).normalize(); U.uSunC.value.set(...L.c); U.uSkyC.value.set(...L.sky); U.uGndC.value.set(...L.gnd); }
  const none = new T.Group(), shadow = (b, f, again) => cast(b, f, cheap && ++turn % 3, again);
  // 近い街灯6つ
  function near(w, b) { const q = (w.lamps || []).map((l) => [Math.hypot(l[0] - b.x, l[2] - b.z), l]).sort((a, c) => a[0] - c[0]); for (let i = 0; i < 6; i++) { const e = q[i]; if (e) lamps[i].set(...e[1], 1.1 * Math.min(1, Math.max(0, (70 - e[0]) / 15))); else lamps[i].set(0, -999, 0, 0); } }
  const puffs = dust(); sc.add(puffs.root); let curW = null, rides = null, waves = null, cur = null, pal = null, hero = null, crew = [], friend = null, one = null, ratio = 1.5;
  function world(G) { curW = G.w; if (cur) cur.dispose(); cur = G.w.grow ? growStage(G.w) : stage(G.w); cam.far = G.w.grow ? FAR : 900; cam.updateProjectionMatrix(); sc.add(cur.root); if (rides) rides.dispose(); rides = rideView(G); sc.add(rides.root); if (waves) waves.dispose(); waves = echoView(G); sc.add(waves.root); pal = G.w.pal; light(base(G.w)); if (friend) meet(null); for (const h of [hero, ...crew]) if (h) paint(h, pal); }
  const paint = (hero, pal) => { hero.look.uInk.value.setRGB(...pal.hero); hero.look.uBg.value.setRGB(...pal.bg); if (hero.look.uFace) hero.look.uFace.value = 0.32; else hero.look.uTint.value = pal.day ? 0.25 : 1; hero.bikeMat.color.setRGB(...pal.lamp, T.SRGBColorSpace); };
  // h＝動かす人、list＝いっしょに歩く人
  function setHero(h, list) { for (const q of [hero, ...crew]) if (q) sc.remove(q.root); hero = h; crew = list || []; for (const q of [h, ...crew]) { sc.add(q.root); if (pal) paint(q, pal); } soon(); }
  // 選ぶ画面：世界をかくして、1人だけを明るい所に立たせる。null でもどす
  const floor = new T.Mesh(new T.CircleGeometry(0.62, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#c9d6da' })), DAY = { hero: [0.14, 0.2, 0.29], bg: [0.93, 0.96, 0.97], lamp: [0.95, 0.42, 0.07], day: 1 }; floor.position.y = -0.004;
  function pick(h) { if (one) sc.remove(one.root, floor); one = h; const on = !!h; for (const q of [cur, rides, waves]) if (q) q.root.visible = !on; for (const q of [hero, ...crew, friend]) if (q && q !== h) q.root.visible = !on; sc.background = on ? new T.Color('#e6eef0') : null; if (on) { h.root.visible = true; sc.add(h.root, floor); soon(); paint(h, DAY); light(LIGHTS.day); for (const l of lamps) l.set(0, -999, 0, 0); } else { if (hero) setHero(hero, crew); for (const q of [hero, ...crew]) if (q) q.root.visible = true; if (cur) light(base(curW)); } }
  function meet(h) { if (friend) sc.remove(friend.root); friend = h; if (h) { sc.add(h.root); paint(h, pal); } soon(); } // 朝の駅にいる相手
  // 行き先の光の柱（1本だけ）と、寄り道の小さな光。G.aim＝柱を立てる所、G.finds＝{ x, y, z, got }
  const post = new T.Mesh(new T.CylinderGeometry(0.6, 0.6, 60, 12, 1, true).translate(0, 30, 0), new T.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false, fog: false, side: T.DoubleSide })), bits = new T.InstancedMesh(new T.OctahedronGeometry(0.2, 0), new T.MeshBasicMaterial({ fog: false }), 6), bm = new T.Matrix4(); post.visible = bits.visible = false; bits.frustumCulled = false; post.layers.set(1); bits.layers.set(1); sc.add(post, bits);
  function marks(G, t) { const a = G.aim, d = a ? Math.hypot(a.x - G.b.x, a.z - G.b.z) : 0; post.visible = !!a && d > 12; if (post.visible) { post.position.set(a.x, a.y, a.z); post.scale.set(Math.max(1, d / 90), 1, Math.max(1, d / 90)); post.material.color.setRGB(...pal.lamp, T.SRGBColorSpace); post.material.opacity = 0.5 * Math.min(1, (d - 12) / 10); }
    const f = G.finds; bits.visible = !!f && f.some((q) => !q.got); if (bits.visible) { bits.material.color.setRGB(...pal.lamp, T.SRGBColorSpace); for (let i = 0; i < 6; i++) { const q = f[i], k = q && !q.got ? 1 + 0.15 * Math.sin(t * 3 + i) : 0; bm.makeRotationY(t * 1.4 + i).scale(p3.set(k, k * 1.5, k)); if (q) bm.setPosition(q.x, q.y + 1 + 0.12 * Math.sin(t * 1.7 + i * 2), q.z); bits.setMatrixAt(i, bm); } bits.instanceMatrix.needsUpdate = true; } }
  const p3 = new T.Vector3();
  function draw(G, S, t, dt) { if (warming) return; marks(G, t); if (one) { post.visible = bits.visible = false; if (!DEV) shadow({ x: 0, y: 0, z: 0 }, none); gl.render(sc, cam); return; } cur.tick(t, dt, cam, S.lit, !!S.over, G.space.time); rides.tick(t, dt, hero, cam); waves.tick(cam); puffs.tick(dt); if (!DEV) { if (!G.w.grow) near(G.w, G.b); shadow(G.b, cur.fixed, cur.again); } gl.render(sc, cam); }
  // 描く部品（シェーダー）を、画面を止めずに裏で作る。できるまで draw は何も描かない
  const Qk = quick(); const people = () => [hero, ...crew, friend, one].filter(Boolean);
  const soon = () => { if (!DEV) for (const h of people()) Qk.soon(h.root); };
  let warming = 0; function warm(o) { if (o && !DEV) Qk.soon(o); soon(); const all = !o; if (all) warming++; return Promise.race([o ? gl.compileAsync(o, cam, sc) : gl.compileAsync(sc, cam), new Promise((r) => setTimeout(r, 12000))]).catch(() => {}).then(() => { if (all) warming--; }); }
  const size = (W, H, dpr) => { ratio = Math.min(dpr, window.devicePixelRatio || 1); gl.setPixelRatio(ratio); gl.setSize(W, H, false); cam.aspect = W / H; U.uRes.value.set(W / 2, H / 2); U.uPx.value = 0.62; };
  return { gl, cam, puff: puffs.puff, world, base, light, meet, setHero, pick, draw, size, warm, soon, cheap: (v) => { cheap = v; } };
}
