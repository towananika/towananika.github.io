// 化粧品、手入れ、肌の種類、カラーコンタクトを、同じ顔で着せかえて見るページ（hada.html）。1つずつ大きく見せる（2026-12-25 本人「写真一つずつにして、みにくい」）
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { SKIN, LENS } from './toon.js';
import { COSME, SETS, CARE, TIRED, careOf } from './cosme.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
const pair = (o) => Object.entries(o).map(([k, v]) => [k, v.name || v.n, v.say || '']);
const LIST = { skin: [['', 'もとの肌', ''], ...pair(SKIN)], lens: pair(LENS), set: pair(SETS), care: [...pair(CARE), ['all', 'ぜんぶ', '上の品を、全部使った時']] };
for (const k in COSME) LIST[k] = [['', 'つけない', ''], ...pair(COSME[k].of)];
const KIND = [['set', 'ひとそろい'], ...Object.keys(COSME).filter((k) => !COSME[k].wait).map((k) => [k, COSME[k].n])], TAB = { make: '化粧', care: '手入れ', skin: '肌', lens: 'コンタクト' };
// 見る所：[横の向き, 縦の向き, 近さ（0 全身、1 顔、2 目）, 高さのずれ, 遠さの倍率]
const VIEW = { face: [-0.22, 0.02, 1, 0, 0.86], eye: [-0.12, 0.02, 2, 0.002, 1], lip: [0.12, 0.02, 2, -0.05, 0.6], body: [-0.5, 0.03, 0, 0, 1] };
const LOOK = { lid: 'eye', line: 'eye', lash: 'eye', brow: 'eye', lip: 'lip', warm: 'eye', lens: 'eye' };
const SKY = { day: [[0.5, 0.46, 0.38], [0.66, 0.7, 0.76], [0.5, 0.5, 0.48]], dusk: [[0.62, 0.38, 0.22], [0.5, 0.48, 0.62], [0.42, 0.36, 0.36]], cloud: [[0.14, 0.14, 0.14], [0.8, 0.84, 0.88], [0.6, 0.62, 0.64]] };
const has = (k, v) => LIST[k].some(([n]) => n === v), get = (k, d) => (has(k, Q.get(k)) ? Q.get(k) : d);
const st = { tab: TAB[Q.get('tab')] ? Q.get('tab') : 'make', kind: KIND.some(([k]) => k === Q.get('kind')) ? Q.get('kind') : 'set', skin: get('skin', ''), lens: get('lens', 'none'), set: get('set', 'after'), sel: {}, care: get('care', 'lotion'), hour: 3, before: false, light: 'day', yaw: -0.22, pitch: 0.02, near: 1, dy: 0, zoom: 0.86, to: null };
Object.assign(st.sel, SETS[st.set].of); for (const k in COSME) if (has(k, Q.get(k))) st.sel[k] = Q.get(k);
let now = null, t = 0, last = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.02, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize();
const light = () => { const L = SKY[st.light]; U.uSunC.value.set(...L[0]); U.uSkyC.value.set(...L[1]); U.uGndC.value.set(...L[2]); $('stage').dataset.light = st.light; };

// いま選んでいる種類（化粧の時は、その中の種類）と、その値
const key = () => (st.tab === 'make' ? st.kind : st.tab), val = (k = key()) => (COSME[k] ? st.sel[k] || '' : st[k]);
// 手入れ：1日よく歩いたあとの、つかれた肌から始める。日焼け止めは、日なたですごした時の赤みでくらべる
const skinNow = (id, h) => { const c = careOf(TIRED), sun = id === 'sun' ? 1 : 0; if (id === 'all') for (const k in CARE) c.use(k); else if (id) c.use(id); return c.step(h, sun).now(); };
function wear() { if (!now) return; now.skin(st.skin); now.lens(st.lens); const k = key(); let sel = { ...st.sel }; if (st.tab === 'care') sel = {}; else if (st.before) { if (k === 'set') sel = {}; else delete sel[k]; } now.cosme(sel);
  now.care(st.tab !== 'care' ? {} : st.before ? careOf(TIRED).step(st.hour, st.care === 'sun' ? 1 : 0).now() : skinNow(st.care, st.hour)); }
const step = (dt) => { t += dt; now.set({ mode: 'run', hold: true, x: 0, y: now.w.lift, z: 0, yaw: 0, v: 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); now.w.step(dt, { v: 0, yaw: 0, hold: 1 }); };
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  if (!now) return; const asp = w / h, H = now.head(), k = Math.min(1, st.near), e = Math.max(0, st.near - 1), y = 0.8 * (1 - k) + (H.y + 0.02 + 0.025 * e) * k + st.dy, need = Math.max(1.86 * (1 - k) + (0.38 - 0.27 * e) * k, (1.02 * (1 - k) + (0.32 - 0.16 * e) * k) / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom + 0.2 * (1 - k), c = Math.cos(st.pitch), x = H.x * k, z = H.z * k;
  cam.aspect = asp; cam.position.set(x + Math.sin(st.yaw) * c * D, y + Math.sin(st.pitch) * D, z + Math.cos(st.yaw) * c * D); cam.lookAt(x, y, z); cam.updateProjectionMatrix(); gl.render(sc, cam);
}

function show() { const k = key(), L = LIST[k], i = L.findIndex(([n]) => n === val(k)), c = st.tab === 'care';
  for (const b of $('tabs').children) b.setAttribute('aria-selected', b.dataset.v === st.tab); $('kinds').hidden = st.tab !== 'make'; for (const b of $('kinds').children) { const n = b.dataset.v; b.setAttribute('aria-pressed', n === st.kind); b.classList.toggle('on', n !== 'set' && !!st.sel[n]); }
  $('what').textContent = i < 0 ? '自分で合わせた化粧' : L[i][1]; $('say').textContent = i < 0 ? '' : L[i][2]; $('nth').textContent = i < 0 ? '' : `${i + 1} / ${L.length}`;
  $('ba').hidden = !(st.tab === 'make' || c); for (const b of $('ba').children) b.setAttribute('aria-pressed', (b.dataset.v === '1') === st.before); $('time').hidden = !c; $('hour').value = st.hour; $('hn').textContent = st.care === 'sun' ? `日なたで ${st.hour}時間` : `使ってから ${st.hour}時間`; $('fict').hidden = !(st.tab === 'make' || c);
  const q = new URLSearchParams(); if (st.skin) q.set('skin', st.skin); if (st.lens !== 'none') q.set('lens', st.lens); if (st.tab !== 'make') q.set('tab', st.tab); if (c) q.set('care', st.care); if (st.tab === 'make') { if (st.kind !== 'set') q.set('kind', st.kind); if (st.set) q.set('set', st.set); const o = SETS[st.set] ? SETS[st.set].of : {}; for (const n in COSME) if ((st.sel[n] || '') !== (o[n] || '')) q.set(n, st.sel[n] || ''); } history.replaceState(null, '', q.size ? '?' + q : location.pathname); }
function turn(d) { const k = key(), L = LIST[k], i = L.findIndex(([n]) => n === val(k)), v = L[(Math.max(i, 0) + d + L.length) % L.length][0]; st.before = false;
  if (COSME[k]) { if (v) st.sel[k] = v; else delete st.sel[k]; } else st[k] = v; if (k === 'set') st.sel = { ...SETS[v].of }; if (k === 'care') { st.hour = v === 'sun' ? 6 : 3; aim(); } wear(); show(); }
const look = (n) => { st.to = VIEW[n]; for (const b of $('views').children) if (b.dataset.v) b.setAttribute('aria-pressed', b.dataset.v === n); };
const aim = () => look(LOOK[st.tab === 'care' ? st.care : key()] || 'face');
for (const [k, n] of KIND) { const b = document.createElement('button'); b.dataset.v = k; b.textContent = n; $('kinds').append(b); }
$('kinds').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.kind = b.dataset.v; st.before = false; if (COSME[st.kind] && !st.sel[st.kind]) st.sel[st.kind] = LIST[st.kind][1][0]; b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); wear(); show(); aim(); });
$('ba').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.before = b.dataset.v === '1'; wear(); show(); });
$('hour').addEventListener('input', () => { st.hour = +$('hour').value; wear(); show(); });
$('prev').addEventListener('click', () => turn(-1)); $('next').addEventListener('click', () => turn(1));
$('tabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.tab = b.dataset.v; st.before = false; wear(); show(); aim(); });
const SUN = { day: '晴れ', dusk: '夕方', cloud: 'くもり' };
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v) return look(b.dataset.v); const K = Object.keys(SUN); st.light = K[(K.indexOf(st.light) + 1) % K.length]; $('sun').textContent = SUN[st.light]; light(); });
{ const cv = $('cv'), P = new Map(); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; st.to = null; });
  cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; if (P.size === 1) { st.yaw -= (e.clientX - p[0]) * 0.008; st.pitch = clamp(st.pitch + (e.clientY - p[1]) * 0.004, -0.3, 0.7); } p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) st.zoom = clamp(st.zoom * d0 / d, 0.3, 1.8); d0 = d; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { P.delete(e.pointerId); d0 = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.zoom = clamp(st.zoom * Math.exp(e.deltaY * 0.001), 0.3, 1.8); }, { passive: false });
  addEventListener('keydown', (e) => { if (e.target.id === 'hour') return; if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now) return; if (st.to) { const a = 1 - Math.exp(-dt * 8), [y, p, k, d, m] = st.to; st.yaw += (y - st.yaw) * a; st.pitch += (p - st.pitch) * a; st.near += (k - st.near) * a; st.dy += (d - st.dy) * a; st.zoom += (m - st.zoom) * a; } step(dt); draw(); }
window.__h = { st, step, draw, wear, show, light, VIEW, LIST, get now() { return now; } };
if (st.care === 'sun') st.hour = 6; light(); show(); aim(); { const b = $('kinds').querySelector('[aria-pressed=true]'); if (b) b.scrollIntoView({ inline: 'center', block: 'nearest' }); } [st.yaw, st.pitch, st.near, st.dy, st.zoom] = st.to;
(async () => { const [K, C] = await Promise.all([cast('cast.pk.bin?v=16'), closet('wear-hero.pk.bin?v=3')]), h = K.make('nagi'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0; h.w = C.dress(h, HERO.nagi.at(-1), { px: innerWidth < 800 ? 700 : 900 }); now = h; sc.add(h.root); wear(); for (let i = 0; i < 90; i++) step(1 / 60); $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); }); })().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
