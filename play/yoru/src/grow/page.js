// 街が建っていく試し画面。早回し（はじめから）と、いまの街（本物の時刻。はじめて開いた日の朝9時から数える）
'use strict';
import * as T from 'three';
import { uniforms as U } from '../draw.js';
import { shadows } from '../map/shadow.js';
import { CREDIT, high } from '../land/base.js';
import { town, part } from './town.js';
import { world, DAYS } from './try.js';
import { weather, light, heaven, rain, AIR } from './weather.js';

const $ = (s) => document.querySelector(s), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), KEY = 'triathlon-grow-try', RUN = 24; // 早回しの長さ（秒）
$('#credit').textContent = CREDIT;
const cv = $('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: devicePixelRatio < 2, powerPreference: 'low-power' }); R.outputColorSpace = T.LinearSRGBColorSpace; const scene = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, 0.3, 2600);
const B = town(), shade = shadows(R, scene); const drops = rain(); cam.layers.enable(1); scene.add(heaven(), drops, B.root);

let first = 0; try { first = +localStorage.getItem(KEY) || 0; } catch (e) { /* 保存できない時は、毎回はじめから */ }
if (!first) { const d = new Date(); d.setHours(9, 0, 0, 0); first = +d; if (first > Date.now()) first -= 864e5; try { localStorage.setItem(KEY, first); } catch (e) { /* 同じ */ } }
const now = () => (Date.now() - first) / 36e5; let mode = 'fast', from = 0, yaw = -1.0, pitch = 0.2, dist = 25, t = 0, last = 0, turned = 0, said = '', frames = 0;
const NAME = { home: '家' }, WHAT = { wood: '木', stone: '石', glass: 'ガラス' };
function say(W, h) {
  const s = W.site, x = s ? part(s) : 0, got = s ? s.of.haul - s.haul : 0, m = s && (got < s.need.wood ? 'wood' : got < s.need.wood + s.need.stone ? 'stone' : 'glass'), k = s && (has(s, 'keep') ? '古い壁を残して、' : '') + NAME[s.k], a = !s ? (W.built.length ? (U.uDay.value < 0.5 ? '灯がともりました' : '家ができました') : '海と、丘と、猫') : x < 0.3 ? `${WHAT[m]}を運んでいます` : x < 0.55 ? `${k}の骨組みを立てています` : x < 0.85 ? `${k}の壁をつくっています` : `${k}の屋根をのせています`, b = `${Math.floor((W.hour + 9) / 24) + 1}日め ${String(Math.floor(h)).padStart(2, '0')}時${mode === 'live' ? String(Math.floor(h % 1 * 60)).padStart(2, '0') + '分' : ''}`; if (a + b !== said) { said = a + b; $('#say b').textContent = a; $('#say span').textContent = b; }
}
const has = (b, f) => b.fix.includes(f);
const pick = (m) => { mode = m; from = t; $('#fast').setAttribute('aria-pressed', m === 'fast'); $('#live').setAttribute('aria-pressed', m === 'live'); }; $('#fast').onclick = () => pick('fast'); $('#live').onclick = () => pick('live');
const P = new Map(); cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); }; cv.onpointerup = cv.onpointercancel = (e) => P.delete(e.pointerId);
cv.onpointermove = (e) => { const p = P.get(e.pointerId); if (!p) return; const q = [e.clientX, e.clientY]; if (P.size === 2) { const o = [...P].find(([i]) => i !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(q[0] - o[0], q[1] - o[1]); dist = clamp(dist * a / Math.max(1, b), 12, 90); } else { yaw -= (q[0] - p[0]) * 0.005; pitch = clamp(pitch + (q[1] - p[1]) * 0.004, 0.06, 1.3); } P.set(e.pointerId, q); turned = t; }; cv.addEventListener('wheel', (e) => { e.preventDefault(); dist = clamp(dist * Math.exp(e.deltaY * 0.001), 12, 90); }, { passive: false });
const center = new T.Vector3(231, high(231, -168) + 1.8, -168); const size = () => { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 1.5)); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 62 : 46; if (w < h) { center.set(226, high(226, -171) + 1.2, -171); if (!turned) dist = 30; } cam.updateProjectionMatrix(); }; size(); addEventListener('resize', size);

let sun = -1, dirty = true;
export function draw(dt) {
  t += dt; let hour = now(); if (mode === 'fast') { const k = (t - from) / RUN; hour = Math.min(1, k) * DAYS * 24; if (k > 1.12) { pick('live'); hour = now(); } } const h = (hour + 9) % 24, W = world(hour); light(h, weather(hour), mode === 'fast' ? 2 : 6); drops.visible = AIR.uRain.value > 0.01; dirty = B.set(W, t) || dirty; if (!P.size && t - turned > 4) yaw += dt * 0.022;
  cam.position.set(center.x + Math.sin(yaw) * Math.cos(pitch) * dist, center.y + Math.sin(pitch) * dist, center.z + Math.cos(yaw) * Math.cos(pitch) * dist); cam.position.y = Math.max(cam.position.y, high(cam.position.x, cam.position.z) + 1.2); cam.lookAt(center); cam.updateMatrixWorld(); U.uT.value = t; B.tick(W, h, t); say(W, h);
  // 影：動かない物だけ。日が動いた時と、段が変わった時に描き直す（組み上がる間は1秒に2回まで）
  const key = Math.round(U.uSun.value.x * 1e4), redo = key !== sun || (dirty && Math.floor(t * 2) !== Math.floor((t - dt) * 2)); if (redo) { sun = key; dirty = false; } shade(center, B.fixed, false, redo); R.render(scene, cam); frames++; return W;
}
export const info = () => ({ frames, calls: R.info.render.calls, tris: R.info.render.triangles, mode }), set = (o) => { if (o.yaw != null) yaw = o.yaw; if (o.pitch != null) pitch = o.pitch; if (o.dist) dist = o.dist; if (o.k != null) { pick('fast'); from = t - o.k * RUN; } if (o.t != null) t = o.t; turned = t + 1e6; };
const test = new URLSearchParams(location.search).has('test'); draw(0); $('#go').hidden = false; pick('fast'); if (test) window.GROW = { draw, info, set, R, scene, cam, B, world }; else requestAnimationFrame(function loop(n) { requestAnimationFrame(loop); if (document.hidden) return; const dt = Math.min(0.1, (n - last) / 1000); if (dt < 0.024) return; last = n; draw(dt); }); // 30コマで十分（電池と軽さ）
