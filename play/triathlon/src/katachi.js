// 形の型の見本4つを、回して見るページ（katachi.html?k=1..4）。塗りは変えず、形だけを変える。ゲーム本体には使わない
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { TYPES, shape } from './katachi-shape.js';
const K_ = +new URLSearchParams(location.search).get('k'), TYPE = TYPES[K_] ? K_ : 2;

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const VIEW = { front: [0, 0.03, 0], side: [-0.62, 0.03, 0], back: [Math.PI, 0.03, 0], face: [-0.25, 0.02, 1] };
const GO = { stand: 0, walk: 1.35, run: 3.6 };
const st = { act: 'stand', yaw: 0, pitch: 0.03, zoom: 1, near: 0, to: null };
let now = null, t = 0, last = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.05, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
const blot = new T.Mesh(new T.PlaneGeometry(0.78, 0.6).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}' }));
blot.position.y = 0.003; sc.add(blot);
// 光：雨上がりの、晴れた空
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0;
U.uSun.value.set(0.5, 0.72, 0.62).normalize(); U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

// 1人を読んで、主役の服を着せる
async function load(id) {
  const [K, C] = await Promise.all([cast('frame.bin?v=11'), closet('wear-hero.bin?v=1')]), h = K.make(id), ink = [0.14, 0.2, 0.29];
  h.makeup('bare'); h.look.uInk.value.setRGB(...ink); h.look.uTint.value = 1; h.look.uMus.value = 0;
  h.w = C.dress(h, TYPES[TYPE].look(structuredClone(HERO[id].at(-1))), { px: innerWidth < 800 ? 700 : 900 }); now = h; sc.add(h.root); for (let i = 0; i < 90; i++) step(1 / 60); h.shape = shape(h, TYPES[TYPE]);
}
const step = (dt) => { t += dt; const v = GO[st.act]; now.set({ mode: 'run', hold: true, x: 0, y: now.w.lift, z: 0, yaw: 0, v, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); now.w.step(dt, { v, yaw: 0, hold: 1 }); if (now.shape) now.shape.step(); };
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  if (!now) return; const asp = w / h, H = now.shape ? now.shape.at(now.head()) : now.head(), k = st.near, y = 0.80 * (1 - k) + (H.y + 0.03) * k, need = Math.max(1.86 * (1 - k) + 0.52 * k, (1.02 * (1 - k) + 0.42 * k) / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom + 0.2 * (1 - k), c = Math.cos(st.pitch), x = H.x * k, z = H.z * k;
  cam.aspect = asp; cam.position.set(x + Math.sin(st.yaw) * c * D, y + Math.sin(st.pitch) * D, z + Math.cos(st.yaw) * c * D); cam.lookAt(x, y, z); cam.updateProjectionMatrix(); blot.visible = !st.dark; gl.render(sc, cam);
}
const seen = (n) => { for (const b of $('views').children) if (b.dataset.v) b.setAttribute('aria-pressed', b.dataset.v === n); };
$('acts').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.act = b.dataset.v; for (const q of $('acts').children) q.setAttribute('aria-pressed', q === b); });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'dark') { st.dark = !st.dark; b.setAttribute('aria-pressed', st.dark); $('cv').classList.toggle('dark', st.dark); return; } st.to = VIEW[b.dataset.v]; st.zoom = 1; st.yaw = Math.atan2(Math.sin(st.yaw), Math.cos(st.yaw)); seen(b.dataset.v); });
{ const P = new Map(), cv = $('cv'); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; st.to = null; });
  cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { st.yaw -= (e.clientX - p[0]) * 0.009; st.pitch = clamp(st.pitch + (e.clientY - p[1]) * 0.005, -0.25, 0.9); seen(''); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) st.zoom = clamp(st.zoom * d0 / d, 0.3, 1.6); d0 = d; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { P.delete(e.pointerId); d0 = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.zoom = clamp(st.zoom * Math.exp(e.deltaY * 0.001), 0.3, 1.6); }, { passive: false });
  cv.addEventListener('keydown', (e) => { const d = { ArrowLeft: -0.15, ArrowRight: 0.15 }[e.key]; if (d) { st.to = null; st.yaw += d; seen(''); e.preventDefault(); } }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now) return; if (st.to) { const a = 1 - Math.exp(-dt * 9), [y, p, k] = st.to; st.yaw += (y - st.yaw) * a; st.pitch += (p - st.pitch) * a; st.near += (k - st.near) * a; } step(dt); draw(); }
window.__v = { st, step, draw, VIEW, cam, get now() { return now; } };
for (const a of $('types').children) a.setAttribute('aria-current', +a.dataset.k === TYPE ? 'page' : 'false'); $('say').textContent = TYPES[TYPE].say;
load('nagi').then(() => { $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); }); }).catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
