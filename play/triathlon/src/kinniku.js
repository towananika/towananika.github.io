// 腕と脚の起伏の強さを、5段階で見くらべるページ（kinniku.html）。しくみは limb.js
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { relief, NAMES } from './limb.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), q = new URLSearchParams(location.search);
// 見る所：[見る高さ m, 向き, 見下ろす角度, たての見える長さ m]
const VIEW = { legs: [0.50, 0.25, 0.04, 1.02], back: [0.50, Math.PI + 0.2, 0.04, 1.02], arm: [1.02, 0.45, 0.05, 0.78], all: [0.82, 0.2, 0.03, 1.86] };
const WHO = { nagi: 'ネセマ', ren: 'ビモナ', kaya: 'カピマ' }, GO = { stand: 0, run: 3.6 };
// おすすめの段階（Claude の案）。体の設定（筋肉と脂肪の量）で、同じ段階でも人ごとに強さが変わる
const PICK = { nagi: 2, ren: 2, kaya: 2 };
const pick = (v, T0, d) => (v in T0 ? v : d);
const st = { who: pick(q.get('who'), WHO, 'nagi'), lv: q.has('lv') ? clamp(+q.get('lv') || 0, 0, 4) : 2, act: pick(q.get('act'), GO, 'stand'), view: pick(q.get('view'), VIEW, 'legs'), flex: q.get('flex') !== '0', yaw: 0, pitch: 0, zoom: 1, y: 0, len: 1, to: null, still: q.has('still') };
let K = null, now = null, t = 0, last = 0, eff = 0; const made = {};

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, 0.05, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
const blot = new T.Mesh(new T.PlaneGeometry(0.78, 0.6).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}' }));
blot.position.y = 0.003; sc.add(blot);
// 光：雨上がりの、晴れた空（look.html と同じ）
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0;
U.uSun.value.set(0.5, 0.72, 0.62).normalize(); U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

function show(id) {
  if (now) sc.remove(now.root);
  if (!made[id]) { const h = K.make(id); h.makeup('bare'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0; h.rl = relief(h); made[id] = h; }
  now = made[id]; sc.add(now.root); now.rl.set(st.lv); eff = 0; for (let i = 0; i < 90; i++) step(1 / 60);
}
// 力の入り方：脚の筋肉の張り（hero.js の act。前もも・裏もも・ふくらはぎ）の、左右のうち強いほう
const effort = () => { const A = now.act; if (!A || !A.L) return 0; let m = 0; for (const s of ['L', 'R']) for (let i = 1; i <= 3; i++) m = Math.max(m, A[s][i] || 0); return clamp(m, 0, 1); };
function step(dt) { t += dt; const v = GO[st.act]; now.set({ mode: 'run', x: 0, y: 0, z: 0, yaw: 0, v, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); eff += ((v > 2 ? 1 : 0) - eff) * (1 - Math.exp(-dt / 0.4)); now.rl.flex(st.flex ? 0.55 * eff : 0); }
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  if (!now) return; const asp = w / h, need = Math.max(st.len, st.len * 0.52 / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom, c = Math.cos(st.pitch), H = now.bone('hips'), x = H.x, z = H.z;
  cam.aspect = asp; cam.position.set(x + Math.sin(st.yaw) * c * D, st.y + Math.sin(st.pitch) * D, z + Math.cos(st.yaw) * c * D); cam.lookAt(x, st.y, z); cam.updateProjectionMatrix(); blot.position.set(x, 0.003, z); gl.render(sc, cam);
}
const press = (id, v) => { for (const b of $(id).children) if (b.dataset.v != null) b.setAttribute('aria-pressed', b.dataset.v === String(v)); };
function say() { const s = now.rl.level; $('say').textContent = `${WHO[st.who]}　${st.lv}　${NAMES[st.lv]}${st.lv === 3 ? '（いままでの形）' : ''}${st.lv === PICK[st.who] ? '　おすすめ' : ''}`; press('who', st.who); press('lv', st.lv); press('acts', st.act); press('views', st.view); $('flex').setAttribute('aria-pressed', st.flex); return s; }
function aim(n, jump) { st.view = n; const [y, yaw, p, len] = VIEW[n]; st.to = [yaw, p, y, len]; st.zoom = 1; st.yaw = Math.atan2(Math.sin(st.yaw), Math.cos(st.yaw)); if (jump) { st.yaw = yaw; st.pitch = p; st.y = y; st.len = len; st.to = null; } }
$('who').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !K) return; st.who = b.dataset.v; show(st.who); say(); });
$('lv').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !now) return; st.lv = +b.dataset.v; now.rl.set(st.lv); say(); });
$('acts').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'flex') st.flex = !st.flex; else st.act = b.dataset.v; say(); });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; aim(b.dataset.v); say(); });
{ const P = new Map(), cv = $('cv'); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; st.to = null; });
  cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { st.yaw -= (e.clientX - p[0]) * 0.009; st.pitch = clamp(st.pitch + (e.clientY - p[1]) * 0.005, -0.25, 0.9); press('views', ''); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) st.zoom = clamp(st.zoom * d0 / d, 0.3, 1.8); d0 = d; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { P.delete(e.pointerId); d0 = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.zoom = clamp(st.zoom * Math.exp(e.deltaY * 0.001), 0.3, 1.8); }, { passive: false });
  cv.addEventListener('keydown', (e) => { const d = { ArrowLeft: -0.15, ArrowRight: 0.15 }[e.key]; if (d) { st.to = null; st.yaw += d; press('views', ''); e.preventDefault(); } }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now) return; if (st.to) { const a = 1 - Math.exp(-dt * 9), [y, p, h, l] = st.to; st.yaw += (y - st.yaw) * a; st.pitch += (p - st.pitch) * a; st.y += (h - st.y) * a; st.len += (l - st.len) * a; } step(dt); draw(); }
window.__v = { st, step, draw, aim, say, show, get now() { return now; } };
cast('frame.bin?v=14').then((k) => { K = k; aim(st.view, true); show(st.who); say(); $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); }); }).catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
