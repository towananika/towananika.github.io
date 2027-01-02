// 顔の筋肉を動かすページ（kao.html）。筋肉を1つずつ、表情を1つずつ大きく見せ、同じ数字を3人に流してくせのちがいを見せる（2026-12-25 本人「筋肉の動きで各キャラの表情を一括表現できる」）
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { LIST, NO, blank } from './muscle/list.js';
import { MIX } from './muscle/mix.js';
import { WHO, LEVEL } from './muscle/who.js';
import { attach } from './muscle/skin.js';
import { drive } from './muscle/drive.js';
import { STAND } from './motion/people-new.js';

STAND.kaya = { ...STAND.kaya, aR: [-0.27, -0.96, 0.02], fR: [-0.04, -0.95, 0.3] }; // 顔のとなりに上げた腕が入らないように、このページだけ下ろす

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search), IDS = ['nagi', 'ren', 'kaya'];
const MUS = LIST.filter((m) => m.no < 29 || ["tear", "glint", "dull"].includes(m.id) || m.id === 'blush'), FEEL = Object.keys(MIX).filter((k) => k !== 'calm'), TRIO = [...FEEL.filter((k) => ['smile', 'laugh', 'startle', 'joy', 'shy', 'sad', 'tears', 'cry', 'angry', 'pain', 'relief'].includes(k)), 'hurt'];
const TWO = { eyeX: 1 }, NEAR = { mus: 0.215, feel: 0.27, trio: 0.27 };
const st = { tab: ['mus', 'feel', 'trio'].includes(Q.get('tab')) ? Q.get('tab') : 'feel', who: IDS.includes(Q.get('who')) ? Q.get('who') : 'nagi', mus: Math.max(0, MUS.findIndex((m) => m.id === (Q.get('m') || 'zyg'))), feel: Math.max(0, FEEL.indexOf(Q.get('f'))), trio: Math.max(0, TRIO.indexOf(Q.get('t'))), side: 'both', lv: LEVEL[Q.get('lv')] ? Q.get('lv') : 'B', red: true, amt: null, yaw: 0.27, pitch: 0.01, zoom: 1 };
const P = {}; let t = 0, last = 0, since = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.02, 60);
gl.setClearColor(0, 0); gl.autoClear = false; cam.layers.enable(1);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize(); U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

const on = () => (st.tab === 'trio' ? IDS : [st.who]).filter((i) => P[i]);
// 1人の1コマ：筋肉の列を進める → 体を動かす（首と肩と息）→ 顔の点を動かす
function step(id, dt) {
  const p = P[id], one = st.tab === 'mus'; let A = p.d.A;
  if (one) { const m = MUS[st.mus], v = st.amt == null ? clamp(0.62 - 0.75 * Math.cos((t - since) * 2.1), 0, 1) : st.amt; p.d.step(dt); A = p.B; A.L.fill(0); A.R.fill(0); if (st.side !== 'right') A.L[m.no] = v; if (st.side !== 'left' && !TWO[m.id]) A.R[m.no] = v; if (TWO[m.id] && st.side === 'right') A.R[m.no] = v; p.v = v; } else p.d.step(dt); if (st.raw) for (const k in st.raw) { const v = [].concat(st.raw[k]); A.L[NO[k]] = v[0]; A.R[NO[k]] = v[1] ?? v[0]; }
  const q = one ? { at: [st.yaw, st.pitch], feel: {} } : p.d.pose([st.yaw, st.pitch]), H = p.h.head(), [a, b] = q.at;
  p.h.set({ mode: 'run', hold: !!p.w, x: 0, y: p.w ? p.w.lift : 0, z: 0, yaw: 0, v: 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false, feel: q.feel, look: [H.x + Math.sin(a) * 2, H.y + 0.06 + Math.tan(b) * 2, H.z + Math.cos(a) * 2] }, 1 + 0.4 * Math.sin(t * 0.5), dt); // 立っている時の大きなしぐさは止め、首は筋肉の数字だけで動かす
  p.f.follow(A, { t, see: one && st.red ? 1 : 0 }); if (p.w) p.w.step(dt, { v: 0, yaw: 0, hold: 1 }); p.A = A;
}
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1), c = $('cv');
  if (c.width !== Math.floor(w * r) || c.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uPx.value = 0.62; }
  const ids = on(), n = ids.length, wide = w > h * 1.1; gl.setScissorTest(false); gl.clear();
  ids.forEach((id, i) => { const p = P[id], W = n > 1 && wide ? w / n : w, Hh = n > 1 && !wide ? h / n : h, X = wide ? i * W : 0, Y = wide ? 0 : h - (i + 1) * Hh, asp = W / Hh, H = p.at, need = Math.max(NEAR[st.tab], NEAR[st.tab] * 0.86 / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom, cp = Math.cos(st.pitch), y = H.y + 0.036 + (st.dy || 0);
    for (const k of IDS) if (P[k]) P[k].h.root.visible = k === id; U.uRes.value.set(W / 2, Hh / 2); gl.setViewport(X, Y, W, Hh); gl.setScissor(X, Y, W, Hh); gl.setScissorTest(true);
    cam.aspect = asp; const ax = H.x + 0.012; cam.position.set(ax + Math.sin(st.yaw) * cp * D, y + Math.sin(st.pitch) * D, H.z + Math.cos(st.yaw) * cp * D); cam.lookAt(ax, y, H.z); cam.updateProjectionMatrix(); gl.render(sc, cam); });
  $('trio').dataset.wide = wide;
}

const name = { mus: () => MUS[st.mus].name, feel: () => MIX[FEEL[st.feel]].name, trio: () => (TRIO[st.trio] === 'hurt' ? '傷ついた時' : MIX[TRIO[st.trio]].name) }, size = { mus: MUS.length, feel: FEEL.length, trio: TRIO.length };
let bars = [];
function show() {
  document.body.dataset.tab = st.tab; for (const b of $('tabs').children) b.setAttribute('aria-selected', b.dataset.v === st.tab);
  for (const b of $('who').children) b.setAttribute('aria-pressed', b.dataset.v === st.who); for (const b of $('level').children) b.setAttribute('aria-pressed', b.dataset.v === st.lv); for (const b of $('side').children) b.setAttribute('aria-pressed', b.dataset.v === st.side); $('red').setAttribute('aria-pressed', st.red);
  $('what').textContent = name[st.tab](); $('nth').textContent = `${st[st.tab] + 1} / ${size[st.tab]}`; const m = MUS[st.mus];
  $('sub').textContent = st.tab === 'mus' ? `${m.muscle}　${m.use}` : st.tab === 'feel' ? MIX[FEEL[st.feel]].use : TRIO[st.trio] === 'hurt' ? '出る順番が、3人でちがう' : '同じ数字を、3人に流しています';
  const a = st.tab === 'feel' ? MIX[FEEL[st.feel]].a : {}; bars = Object.keys(a).filter((k) => NO[k] < 29).sort((x, y) => Math.max(...[a[y]].flat()) - Math.max(...[a[x]].flat())).slice(0, 5).map((k) => { const li = document.createElement('li'), s = document.createElement('span'), i = document.createElement('i'), u = document.createElement('u'); s.textContent = LIST.find((q) => q.id === k).name; i.append(u); li.append(s, i); return { k, li, u }; }); $('bars').replaceChildren(...bars.map((b) => b.li));
  const q = new URLSearchParams({ tab: st.tab }); if (st.tab !== 'trio' && st.who !== 'nagi') q.set('who', st.who); if (st.tab !== 'mus' && st.lv !== 'B') q.set('lv', st.lv); q.set(...{ mus: ['m', m.id], feel: ['f', FEEL[st.feel]], trio: ['t', TRIO[st.trio]] }[st.tab]); history.replaceState(null, '', '?' + q);
}
function go() { since = t; for (const id of on()) { const d = P[id].d; if (st.tab === 'mus') d.rest(); else if (st.tab === 'feel') d.play(FEEL[st.feel]); else if (TRIO[st.trio] === 'hurt') d.hurt(); else d.play(TRIO[st.trio]); } }
function turn(d) { st[st.tab] = (st[st.tab] + d + size[st.tab]) % size[st.tab]; st.amt = null; $('amt').value = 100; show(); go(); }
const pick = (el, f) => $(el).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.dataset.v, b); });
$('prev').addEventListener('click', () => turn(-1)); $('next').addEventListener('click', () => turn(1)); $('again').addEventListener('click', go);
pick('tabs', async (v) => { st.tab = v; st.zoom = 1; show(); await need(); go(); }); pick('who', async (v) => { st.who = v; show(); await need(); go(); }); const level = (v) => { st.lv = v; for (const id of IDS) if (P[id]) P[id].d = drive(id, { level: v, plain: !!st.plain }); };
pick('level', (v) => { level(v); show(); go(); }); pick('side', (v) => { st.side = v; show(); });
$('red').addEventListener('click', () => { st.red = !st.red; show(); }); $('amt').addEventListener('input', (e) => { st.amt = e.target.value / 100; });
$('src').addEventListener('click', () => $('papers').showModal()); $('close').addEventListener('click', () => $('papers').close());
{ const cv = $('cv'), pt = new Map(); let d0 = 0;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; });
  cv.addEventListener('pointermove', (e) => { const p = pt.get(e.pointerId); if (!p) return; if (pt.size === 1) { st.yaw = clamp(st.yaw - (e.clientX - p[0]) * 0.006, -1.3, 1.3); st.pitch = clamp(st.pitch + (e.clientY - p[1]) * 0.004, -0.3, 0.5); } p[0] = e.clientX; p[1] = e.clientY; if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) st.zoom = clamp(st.zoom * d0 / d, 0.5, 2.2); d0 = d; } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { pt.delete(e.pointerId); d0 = 0; });
  cv.addEventListener('wheel', (e) => { e.preventDefault(); st.zoom = clamp(st.zoom * Math.exp(e.deltaY * 0.001), 0.5, 2.2); }, { passive: false });
  addEventListener('keydown', (e) => { if (e.target.id === 'amt' || $('papers').open) return; if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); }); }
IDS.forEach((id) => { const d = document.createElement('div'), b = document.createElement('b'), p = document.createElement('p'); b.textContent = WHO[id].name; p.textContent = WHO[id].say.join('。') + '。'; d.append(b, p); $('trio').append(d); });

// 使う人だけを、必要になった時に作る
let K = null, C = null;
async function need() { for (const id of st.tab === 'trio' ? IDS : [st.who]) { if (P[id]) continue; const h = K.make(id); h.face(false); h.makeup('day'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0; const p = { h, d: drive(id, { level: st.lv }), B: blank(), w: HERO[id] ? C.dress(h, HERO[id].at(-1), { px: 700 }) : null }; p.f = attach(h); P[id] = p; sc.add(h.root); for (let i = 0; i < 60; i++) step(id, 1 / 60); p.at = h.head().clone(); await 0; } }
function tick(dt) { t += dt; for (const id of on()) step(id, dt); if (st.tab === 'feel' && P[st.who]) for (const b of bars) b.u.style.width = Math.min(100, Math.round(100 * Math.max(P[st.who].A.L[NO[b.k]], P[st.who].A.R[NO[b.k]]))) + '%'; if (st.tab === 'mus' && st.amt == null && P[st.who]) $('amt').value = 100 * P[st.who].v; }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden) return; tick(dt); draw(); }
window.__k = { st, P, FEEL, tick, draw, go, show, turn, need, level, raw: (a) => { st.raw = a; } }; // 見本を撮る時に使う
show();
(async () => { [K, C] = await Promise.all([cast('frame.bin?v=16'), closet('wear-hero.bin?v=1')]); await need(); go(); $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); }); })().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
