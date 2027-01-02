// 地図だけを見るページ（map.html）。歩いてまわる・上から見わたす。ゲームの画面は別（main.js）
import * as T from 'three';
import { stage } from './scene.js';
import { Live, uniforms as U } from '../draw.js';
import { enter, step, build } from '../sim.js';
import { place as town, tria } from '../place.js';
import { figure } from './figure.js';
import { shadows } from './shadow.js';
import { cast } from '../hero.js';
import RA from '../../vendor/rapier.js';

build.real = () => town(false); build.home = () => town(true); ['tria', 'tria1', 'tria2'].forEach((n, i) => (build[n] = () => tria(i))); // 実在の場所の町。ゲーム（sim.js）が切りかえるまでは、この地図のページだけ
const NEXT = { real: ['home', '朝にする'], home: ['real', '夜にする'], tria: ['tria1', '12年後へ'], tria1: ['tria2', '20年後へ'], tria2: ['tria', '5年後へ'] };
const $ = (s) => document.querySelector(s), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
const cv = $('canvas'), R = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }), scene = new T.Scene(), cam = new T.PerspectiveCamera(62, 1, 0.1, 1200), who = new Live(400);
R.outputColorSpace = T.LinearSRGBColorSpace; R.autoClear = true; cam.layers.enable(1); who.mesh.material.side = T.DoubleSide; scene.add(who.mesh);
const shade = shadows(R, scene), LINE = Q.has('dev'); let man = null; // man＝歩く人の体。線だけの仮の人は、つくる人だけ
const dress = () => { if (!man || !G) return; const p = G.w.pal, u = man.look; if (u.uInk) u.uInk.value.setRGB(...p.hero); if (u.uBg) u.uBg.value.setRGB(...p.bg); if (u.uFace) u.uFace.value = 0.32; else if (u.uTint) u.uTint.value = p.day ? 0.25 : 1; };
let G, S, st, k, t = 0, yaw = 0, pitch = 0.16, dist = 5, over = 0, want = 0, spin = 0.6, tilt = 0.95, zoom = 1, pan = [0, 0], place = '', labels = [], fy = null;

function size() { const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.75); R.setPixelRatio(d); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 74 : 60; cam.updateProjectionMatrix(); U.uRes.value.set(w * d, h * d); U.uPx.value = 1.25 * d * (w < 700 ? 0.9 : 1); }
addEventListener('resize', size);

// 光：世界ごとの太陽（月）と、近い街灯6つ
function light(w) { const L = w.pal.light; for (const [u, v] of [['uSun', L.sun], ['uSunC', L.c], ['uSkyC', L.sky], ['uGndC', L.gnd]]) U[u].value.set(...v); U.uSun.value.normalize(); }
function lamps(w, b) { const q = (w.lamps || []).map((l) => [Math.hypot(l[0] - b.x, l[2] - b.z), l]).sort((a, c) => a[0] - c[0]); U.uLamp.value.forEach((v, i) => { const e = q[i]; if (e) v.set(e[1][0], e[1][1], e[1][2], (e[1][3] || 1.1) * clamp((70 - e[0]) / 15, 0, 1)); else v.set(0, -999, 0, 0); }); }
export function go(name) {
  if (st) { st.dispose(); G.space.free(); } k = name; G = enter(k, RA); S = { i: ['real', 'tria', 'athlon', 'home'].indexOf(k.replace(/\d/, '')), lit: [], times: {}, t: 0, done: false }; st = stage(G.w); scene.add(st.root); light(G.w); dress(); yaw = G.b.yaw; pitch = 0.14; pan = [0, 0]; place = ''; $('#here').classList.remove('on'); fy = null;
  document.documentElement.dataset.day = G.w.pal.day ? 1 : 0; document.documentElement.style.setProperty('--bg', `rgb(${G.w.pal.bg.map((v) => v * 255 | 0)})`);
  document.querySelectorAll('[data-w]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.w === k.replace(/\d/, '') || (k === 'home' && b.dataset.w === 'real'))); $('#time').hidden = !NEXT[k]; $('#time').textContent = (NEXT[k] || [])[1] || '';
  $('#credit').hidden = !G.w.credit; const box = $('#labels'); box.textContent = ''; labels = (G.w.places || []).map((p) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.addEventListener('click', () => { warp(p); view(0); }); box.append(b); return { p, b }; });
}
function warp(p) { const b = G.b, a = p.at || [p.x, p.z]; b.x = a[0]; b.z = a[1]; b.y = p.y != null ? p.y : G.w.P.floor(a[0], a[1], 1e4, 0); if (p.yaw != null) yaw = b.yaw = p.yaw; b.vx = b.vy = b.vz = b.v = 0; b.air = false; b.safe = [b.x, b.y, b.z]; b.next = null; G.space.move(b, true); }
function view(v) { want = v; $('#over').setAttribute('aria-pressed', !!v); $('#over').textContent = v ? '歩く' : '見わたす'; document.body.classList.toggle('over', !!v); }

// ---- 入力：キー、左がわを引く＝動く、右がわを引く＝見まわす、上からの時は引く＝動かす・2本指＝拡大
const key = new Set(), KEY = { ArrowUp: 'f', KeyW: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'j', KeyE: 'u', KeyQ: 'd', ShiftLeft: 'd' };
addEventListener('keydown', (e) => { const a = KEY[e.code]; if (a && !e.target.closest('button')) { key.add(a); e.preventDefault(); } if (e.code === 'KeyM') view(want ? 0 : 1); }); addEventListener('keyup', (e) => { key.delete(KEY[e.code]); }); addEventListener('blur', () => key.clear());
const pt = new Map(); let stick = null, jump = false, pinch = 0;
cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); const p = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, move: e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.5 }; pt.set(e.pointerId, p); if (!want && p.move && !stick) stick = p; pinch = 0; hint(); });
cv.addEventListener('pointermove', (e) => { const p = pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (want) { if (pt.size > 1) { const [a, b] = [...pt.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom = clamp(zoom * pinch / d, 0.25, 1.5); pinch = d; } else if (e.shiftKey || e.buttons === 2) { spin -= dx * 0.006; tilt = clamp(tilt + dy * 0.004, 0.25, 1.5); } else { const f = zoom * (G.w.span || 180) * 2.2 / innerHeight, c = Math.cos(spin), s = Math.sin(spin); pan[0] -= (dx * c + dy * s) * f; pan[1] -= (-dx * s + dy * c) * f; } return; } if (p === stick) return; yaw -= dx * 0.0052; pitch = clamp(pitch + dy * 0.004, -0.5, 1.2); });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { if (pt.get(e.pointerId) === stick) stick = null; pt.delete(e.pointerId); pinch = 0; }); for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => e.preventDefault(), { passive: false }); // 引いたすぐあとのボタンが、きかなくなるのをふせぐ
cv.addEventListener('contextmenu', (e) => e.preventDefault());
cv.addEventListener('wheel', (e) => { e.preventDefault(); if (want) zoom = clamp(zoom * Math.exp(e.deltaY * 0.001), 0.25, 1.5); else dist = clamp(dist * Math.exp(e.deltaY * 0.001), 2.4, 14); }, { passive: false });
{ const j = $('#jump'); j.addEventListener('pointerdown', (e) => { jump = true; j.setPointerCapture(e.pointerId); }); for (const n of ['pointerup', 'pointercancel']) j.addEventListener(n, () => { jump = false; }); }
if (Q.has('dev')) { const e = $('[data-w=tria]').cloneNode(); e.dataset.w = e.textContent = 'athlon'; $('[data-w=tria]').after(e); } // つくる人だけ
document.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => { go(b.dataset.w); b.blur(); })); $('#time').addEventListener('click', (e) => { go(NEXT[k][0]); e.target.blur(); }); $('#over').addEventListener('click', (e) => { view(want ? 0 : 1); e.target.blur(); });
const hint = () => $('#hint').classList.add('off');

function input() {
  let x = (key.has('r') ? 1 : 0) - (key.has('l') ? 1 : 0), z = (key.has('f') ? 1 : 0) - (key.has('b') ? 1 : 0), m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; }
  const nub = $('#stick'); if (stick) { const dx = stick.x - stick.x0, dy = stick.y - stick.y0, l = Math.hypot(dx, dy), R0 = 56, q = Math.min(1, l / R0); if (l > 6) { x = dx / l * q; z = -dy / l * q; } nub.hidden = false; nub.style.transform = `translate(${stick.x0}px,${stick.y0}px)`; nub.firstElementChild.style.transform = `translate(${dx / (l || 1) * Math.min(l, R0)}px,${dy / (l || 1) * Math.min(l, R0)}px)`; } else nub.hidden = true;
  if (x || z) hint(); const s = Math.sin(yaw), c = Math.cos(yaw), i = { x: s * z - c * x, z: c * z + s * x, y: 0, hold: key.has('j') || jump };
  if (G.b.mode === 'swim') { const p = pitch - 0.12, q = Math.cos(p); i.x = s * z * q - c * x; i.z = c * z * q + s * x; i.y = clamp(-Math.sin(p) * z + (key.has('u') ? 1 : 0) - (key.has('d') ? 1 : 0), -1, 1); }
  return want ? { x: 0, y: 0, z: 0, hold: false } : i;
}

const eye = new T.Vector3(), aim = new T.Vector3(), e2 = new T.Vector3(), a2 = new T.Vector3(); let clear = 1;
export function frame(dt) {
  t += dt; const i = input(); let left = dt; while (left > 1e-6) { const d = Math.min(1 / 60, left); step(G, S, i, d); left -= d; } G.over = false; G.ev.length = 0; const b = G.b, w = G.w, sw = b.mode === 'swim';
  fy = fy == null || Math.abs(fy - b.y) > 4 ? b.y : fy + (b.y - fy) * Math.min(1, dt * 12); const hy = sw ? 0.3 : 1.35, D = dist * (b.mode === 'bike' ? 1.35 : 1), cp = Math.cos(pitch), A = [b.x, fy + hy, b.z], B = [b.x - Math.sin(yaw) * cp * D, fy + hy + Math.sin(pitch) * D + 0.25, b.z - Math.cos(yaw) * cp * D]; const c = w.P.clear(A, B); clear += (c - clear) * (c < clear ? 1 : Math.min(1, dt * 3)); eye.set(...A.map((v, n) => v + (B[n] - v) * clear)); eye.y = Math.max(eye.y, w.P.at(eye.x, eye.z) + 0.3); aim.set(A[0] + Math.sin(yaw) * 2, A[1] - Math.sin(pitch) * 1.2, A[2] + Math.cos(yaw) * 2);
  over += (want - over) * Math.min(1, dt * 4); if (Math.abs(want - over) < 0.002) over = want; if (over > 0) { const o = w.center || [0, 0, 0], r = (w.span || 180) * 2.1 * zoom * Math.max(1, 0.9 * innerHeight / innerWidth), x = o[0] + pan[0], z = o[2] + pan[1]; e2.set(x + Math.sin(spin) * Math.cos(tilt) * r, o[1] + Math.sin(tilt) * r, z + Math.cos(spin) * Math.cos(tilt) * r); a2.set(x, o[1], z); const q = over * over * (3 - 2 * over); eye.lerp(e2, q); aim.lerp(a2, q); }
  cam.position.copy(eye); cam.lookAt(aim); cam.updateMatrixWorld(); lamps(w, b); st.tick(t, dt, cam, S.lit, over > 0.3, G.space.time); const f0 = U.uFog.value; U.uFog.value = f0 * (1 - 0.93 * over);
  st.foot(man && over < 0.3 && !sw ? b : null, Math.max(0, b.y - w.P.floor(b.x, b.z, b.y, 0.4))); if (man) man.set({ ...b, joy: b.joy > 0 }, t, dt); who.begin(); if (LINE && !man) figure(who, b, t, w.pal, dt); if (over > 0.3) { const y = b.y + 6; for (const a of [0, 2.1, 4.2]) who.line([b.x, y, b.z], [b.x + Math.cos(a) * 3, y + 9, b.z + Math.sin(a) * 3], w.pal.warm || w.pal.lamp, 2.5); } who.end(); shade(over > 0.3 ? null : b, st.fixed); R.render(scene, cam);
  if (over > 0.5) { const v = new T.Vector3(); for (const { p, b: el } of labels) { v.set(p.x, (p.y != null ? p.y : w.P.at(p.x, p.z)) + (p.h || 8), p.z).project(cam); const on = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 0.92; el.hidden = !on; if (on) el.style.transform = `translate(${(v.x * 0.5 + 0.5) * innerWidth}px,${(0.5 - v.y * 0.5) * innerHeight}px) translate(-50%,-100%)`; } }
  else { let n = ''; for (const { p } of labels) if (Math.hypot(p.x - b.x, p.z - b.z) < (p.r || 18) && (p.y == null || !sw || Math.abs(p.y - b.y) < 16)) { n = p.name; break; } if (n !== place) { place = n; $('#here').textContent = n; $('#here').classList.toggle('on', !!n); } }
}
export const debug = { R, scene, cam, get G() { return G; }, get S() { return S; }, get st() { return st; }, set(o) { if (o.yaw != null) yaw = o.yaw; if (o.pitch != null) pitch = o.pitch; if (o.dist) dist = o.dist; if (o.over != null) { view(o.over); over = o.over; } if (o.spin != null) spin = o.spin; if (o.tilt != null) tilt = o.tilt; if (o.zoom) zoom = o.zoom; if (o.lit) S.lit = o.lit; if (o.at) warp({ at: o.at, y: o.y, yaw: o.yaw }); if (o.t) t = o.t; clear = 1; fy = null; } };
if (!LINE) cast('frame.bin?v=12').then((K) => { man = K.make('nagi'); scene.add(man.root); dress(); }).catch((e) => console.error(e)); // 体が読めなくても、町は歩ける
size(); RA.init().then(() => { $('#load').remove(); go(Q.get('w') || 'home'); view(0); if (Q.has('test')) window.MAP = { go, frame, debug }; else { let last = performance.now(); R.setAnimationLoop((n) => { const dt = Math.min(0.05, (n - last) / 1000); last = n; if (dt > 0) frame(dt); }); } }).catch((e) => { console.error(e.stack); if ($('#load')) $('#load').textContent = '読みこめませんでした。開き直してください'; console.error(e); });
