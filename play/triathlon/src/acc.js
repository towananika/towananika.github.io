// おすすめのアクセサリーを3人の3Dに付けて、1つずつ大きく見るページ（accessories.html）
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO, LOOKS } from './wear/looks.js';
import { WHO, ITEMS, build } from './acc-items.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
const st = { who: WHO[Q.get('who')] ? Q.get('who') : 'nagi', k: clamp((+Q.get('k') || 1) - 1, 0, 2), view: ['item', 'body', 'back'].includes(Q.get('v')) ? Q.get('v') : 'item', all: false, run: false, drag: 0, tilt: 0 };
const men = {};
let t = 0, last = 0, mini = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.02, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize();
U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

const now = () => men[st.who];
function step(dt) {
  const m = now(), h = m.h; t += dt;
  h.set({ mode: 'run', hold: WHO[st.who].hold, x: 0, y: h.w ? h.w.lift : 0, z: 0, yaw: 0, v: st.run ? 2.8 : 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); if (h.w) h.w.step(dt, { v: st.run ? 2.8 : 0, yaw: 0, hold: WHO[st.who].hold ? 1 : 0 });
  for (const it of m.items) if (it && it.update) it.update();
}
// 走りの決まった姿勢にそろえる
function settle() { t = 0; for (let i = 0; i < 150; i++) step(1 / 60); }
function visible() { const m = now(); for (const [who, o] of Object.entries(men)) o.h.root.visible = who === st.who; m.items.forEach((it, i) => it && it.parts.forEach((p) => (p.visible = st.all || i === st.k))); }

function aim(view, asp, drag) {
  const m = now(), I = ITEMS[st.who][st.k], it = m.items[st.k], H = m.h.head(), body = view !== 'item' || !it || st.all;
  const at = body ? new T.Vector3(H.x * 0.3, 0.82, H.z * 0.3) : it.at(), yaw = (view === 'back' ? 2.75 : view === 'body' ? (st.all ? -0.35 : I.yaw * 0.8) : st.all ? -0.35 : I.yaw) + drag;
  const need = body ? Math.max(1.86, 1.05 / asp) : Math.max(I.size * 1.25, I.size / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360), pitch = 0.04 + st.tilt, c = Math.cos(pitch);
  cam.aspect = asp; cam.position.set(at.x + Math.sin(yaw) * c * D, at.y + Math.sin(pitch) * D, at.z + Math.cos(yaw) * c * D); cam.lookAt(at); cam.updateProjectionMatrix();
}
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; mini = 0; }
  if (!now()) return;
  // ゲームの画面くらいの小ささ（全身が高さ96px）でどう見えるかを、右下に置く
  if (--mini < 0) { mini = 20; const c = $('tiny'), W = 64 * r, H = 96 * r; aim(st.view === 'back' ? 'back' : 'body', 2 / 3, st.drag); cam.aspect = 2 / 3; const s = Math.min(1, gl.domElement.width / gl.domElement.height / (2 / 3)); gl.setViewport(0, 0, (h * s * 2) / 3, h * s); gl.clear(); gl.render(sc, cam); c.width = W; c.height = H; const sw = Math.floor((h * s * 2 * r) / 3), sh = Math.floor(h * s * r); c.getContext('2d').drawImage(gl.domElement, 0, gl.domElement.height - sh, sw, sh, 0, 0, W, H); gl.setViewport(0, 0, w, h); }
  aim(st.view, w / h, st.drag); gl.render(sc, cam);
}

function apply() {
  const I = ITEMS[st.who][st.k];
  $('what').textContent = st.all ? '3つをまとめて付けたところ' : I.name; $('nth').textContent = `${WHO[st.who].name}のおすすめ ${st.all ? '1〜3' : st.k + 1 + '番目'}`;
  $('say').textContent = st.all ? ITEMS[st.who].map((x) => x.name).join('、') : I.say; $('why').textContent = st.all ? '同時に全部は付けず、ふだんは1番だけにするのがおすすめです。' : I.why; $('small').textContent = st.all ? '' : I.small;
  for (const [id, v] of [['who', st.who], ['views', st.view]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v);
  $('all').setAttribute('aria-pressed', st.all); $('run').setAttribute('aria-pressed', st.run);
  history.replaceState(null, '', `?who=${st.who}&k=${st.k + 1}&v=${st.view}`);
  if (now()) { visible(); mini = 0; }
}
function show(o) { const changed = o.who && o.who !== st.who; Object.assign(st, o); st.drag = 0; st.tilt = 0; apply(); if (changed && now()) { settle(); mini = 0; } }
$('who').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show({ who: b.dataset.v, k: 0, all: false }); });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show({ view: b.dataset.v }); });
const turn = (d) => show({ k: (st.k + d + 3) % 3, all: false });
$('prev').addEventListener('click', () => turn(-1)); $('next').addEventListener('click', () => turn(1));
$('all').addEventListener('click', () => show({ all: !st.all, view: st.all ? 'item' : 'body' }));
$('run').addEventListener('click', () => { st.run = !st.run; if (!st.run && now()) settle(); apply(); });
{ const cv = $('cv'); let p = null;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); p = e.clientX; });
  cv.addEventListener('pointermove', (e) => { if (p === null) return; st.drag -= (e.clientX - p) * 0.008; p = e.clientX; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => (p = null));
  addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now()) return; if (st.run) step(dt); draw(); }
window.__a = { st, step, draw, show, settle, men };
apply();
(async () => {
  const [K, hero, wear] = await Promise.all([cast('frame.bin?v=14'), closet('wear-hero.bin?v=1'), closet('wear.bin?v=4')]), px = innerWidth < 800 ? 700 : 900;
  for (const who of Object.keys(WHO)) {
    const h = K.make(who); h.makeup('day'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0;
    h.w = who === 'nagi' ? hero.dress(h, HERO.nagi.at(-1), { px }) : wear.dress(h, LOOKS[who][0], { px });
    sc.add(h.root); men[who] = { h, items: [] };
  }
  const want = st.who;
  for (const who of Object.keys(WHO)) { st.who = who; settle(); men[who].items = build(men[who].h, who); settle(); }
  st.who = want; visible(); settle();
  $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); });
})().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
