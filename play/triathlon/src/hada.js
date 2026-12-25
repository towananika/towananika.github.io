// 肌の種類とカラーコンタクトを、同じ顔で着せかえて見るページ（hada.html）。1つずつ大きく見せる（2026-12-25 本人「写真一つずつにして、みにくい」）
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { SKIN, LENS } from './toon.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
const LIST = { skin: [['', 'もとの肌'], ...Object.entries(SKIN).map(([k, v]) => [k, v.name])], lens: Object.entries(LENS).map(([k, v]) => [k, v.name]) };
const VIEW = { face: [-0.22, 0.02, 1], eye: [-0.12, 0.0, 2], body: [-0.5, 0.03, 0] };
const SKY = { day: [[0.5, 0.46, 0.38], [0.66, 0.7, 0.76], [0.5, 0.5, 0.48]], dusk: [[0.62, 0.38, 0.22], [0.5, 0.48, 0.62], [0.42, 0.36, 0.36]], cloud: [[0.14, 0.14, 0.14], [0.8, 0.84, 0.88], [0.6, 0.62, 0.64]] };
const has = (k, v) => LIST[k].some(([n]) => n === v), st = { tab: Q.get('tab') === 'lens' ? 'lens' : 'skin', skin: has('skin', Q.get('skin')) ? Q.get('skin') : '', lens: has('lens', Q.get('lens')) ? Q.get('lens') : 'none', light: 'day', yaw: -0.22, pitch: 0.02, near: 1, zoom: 1, to: null };
let now = null, t = 0, last = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.02, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize();
const light = () => { const L = SKY[st.light]; U.uSunC.value.set(...L[0]); U.uSkyC.value.set(...L[1]); U.uGndC.value.set(...L[2]); $('stage').dataset.light = st.light; };

function wear() { if (!now) return; now.skin(st.skin); now.lens(st.lens); }
const step = (dt) => { t += dt; now.set({ mode: 'run', hold: true, x: 0, y: now.w.lift, z: 0, yaw: 0, v: 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); now.w.step(dt, { v: 0, yaw: 0, hold: 1 }); };
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  if (!now) return; const asp = w / h, H = now.head(), k = Math.min(1, st.near), e = Math.max(0, st.near - 1), y = 0.8 * (1 - k) + (H.y + 0.02 + 0.025 * e) * k, need = Math.max(1.86 * (1 - k) + (0.38 - 0.27 * e) * k, (1.02 * (1 - k) + (0.32 - 0.16 * e) * k) / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom + 0.2 * (1 - k), c = Math.cos(st.pitch), x = H.x * k, z = H.z * k;
  cam.aspect = asp; cam.position.set(x + Math.sin(st.yaw) * c * D, y + Math.sin(st.pitch) * D, z + Math.cos(st.yaw) * c * D); cam.lookAt(x, y, z); cam.updateProjectionMatrix(); gl.render(sc, cam);
}

const nameOf = (k) => LIST[k].find(([n]) => n === st[k])[1];
function show() { for (const b of $('tabs').children) b.setAttribute('aria-selected', b.dataset.v === st.tab); $('what').textContent = nameOf(st.tab); const o = st.tab === 'skin' ? 'lens' : 'skin'; $('other').textContent = (o === 'lens' ? 'コンタクト：' : '肌：') + nameOf(o); const L = LIST[st.tab], i = L.findIndex(([n]) => n === st[st.tab]); $('nth').textContent = `${i + 1} / ${L.length}`; const q = new URLSearchParams(); if (st.skin) q.set('skin', st.skin); if (st.lens !== 'none') q.set('lens', st.lens); if (st.tab === 'lens') q.set('tab', 'lens'); history.replaceState(null, '', q.size ? '?' + q : location.pathname); }
function turn(d) { const L = LIST[st.tab], i = L.findIndex(([n]) => n === st[st.tab]); st[st.tab] = L[(i + d + L.length) % L.length][0]; wear(); show(); }
const look = (n) => { st.to = VIEW[n]; st.zoom = 1; for (const b of $('views').children) if (b.dataset.v) b.setAttribute('aria-pressed', b.dataset.v === n); };
$('prev').addEventListener('click', () => turn(-1)); $('next').addEventListener('click', () => turn(1));
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.tab = b.dataset.v; show(); look(st.tab === 'lens' ? 'eye' : 'face'); });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) look(b.dataset.v); });
$('lights').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.light = b.dataset.v; for (const q of $('lights').children) q.setAttribute('aria-pressed', q === b); light(); });
{ const cv = $('cv'), P = new Map(); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; st.to = null; });
  cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { st.yaw -= (e.clientX - p[0]) * 0.008; st.pitch = clamp(st.pitch + (e.clientY - p[1]) * 0.004, -0.3, 0.7); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) st.zoom = clamp(st.zoom * d0 / d, 0.4, 1.8); d0 = d; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { P.delete(e.pointerId); d0 = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.zoom = clamp(st.zoom * Math.exp(e.deltaY * 0.001), 0.4, 1.8); }, { passive: false });
  addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now) return; if (st.to) { const a = 1 - Math.exp(-dt * 8), [y, p, k] = st.to; st.yaw += (y - st.yaw) * a; st.pitch += (p - st.pitch) * a; st.near += (k - st.near) * a; } step(dt); draw(); }
window.__h = { st, step, draw, wear, show, light, VIEW, LIST, get now() { return now; } };
light(); show(); if (st.tab === 'lens') look('eye');
(async () => { const [K, C] = await Promise.all([cast('frame.bin?v=13'), closet('wear-hero.bin?v=1')]), h = K.make('nagi'); h.makeup('day'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0; h.w = C.dress(h, HERO.nagi.at(-1), { px: innerWidth < 800 ? 700 : 900 }); now = h; sc.add(h.root); wear(); for (let i = 0; i < 90; i++) step(1 / 60); $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); }); })().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
