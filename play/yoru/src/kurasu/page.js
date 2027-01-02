// 目の高さを変えて歩き、使いにくい所を直す試作（kurasu.html）。保存は設定と直した所だけ、端末の中だけ
'use strict';
import * as T from 'three';
import { uniforms as U } from '../draw.js';
import { shadows } from '../map/shadow.js';
import { scenery } from '../../amb/scene.js';
import { lathe, material, shape } from '../grow/parts.js';
import { WORLDS, HOURS } from './world.js';
import { EYES, HIGH, ITEMS, LOW, find, label, short } from './eyes.js';
import { out } from './out.js';
import { plain, solid } from './shop.js';

const $ = (i) => document.getElementById(i), TEST = new URLSearchParams(location.search).has('test'), KEY = 'triathlon-kurasu-v1', clamp = (x, a, b) => Math.max(a, Math.min(b, x)), FOV = [['標準', 62], ['広い', 76], ['せまい', 50]], turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
let set = { hour: 1, sound: true, world: 'sea', eye: '160', fov: 0, fix: {} }; try { Object.assign(set, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* はじめの設定 */ } if (!FOV[set.fov]) set.fov = 0; if (!HOURS[set.hour]) set.hour = 1; if (!set.fix || typeof set.fix !== 'object') set.fix = {}; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) { /* 覚えられなくても遊べる */ } };
const cv = $('cv'), gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }), sc = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, 0.05, 2600), cast = shadows(gl, sc); cam.layers.enable(1); cam.rotation.order = 'YXZ'; gl.debug.checkShaderErrors = TEST;
const amb = scenery({ dir: 'amb/', on: set.sound }), P = (window.__k = { times: {} }), me = { x: 0, z: 0, y: 0, yaw: Math.PI / 2, pitch: -0.05, v: 0, eye: 1.6 }, view = { u: 0, v: 0, far: 1 };
let w = null, body = null, on = false, t = 0, last = 0, hour = HOURS[set.hour][1], ratio = 1, frames = 0, top = false, pick = null, panel = null, now = find(set.eye);

// ---- 世界を用意する
const load = (v) => $('load').style.setProperty('--p', `${Math.round(v * 100)}%`), rest = () => new Promise((r) => setTimeout(r, 20));
(async () => {
  const a = performance.now(); try { load(0.1); await rest(); w = (WORLDS.find((x) => x.id === set.world) || WORLDS[0]).make(); w.shop.set(set.fix); sc.add(w.root); $('credit').textContent = w.credit || ''; [me.x, , me.z] = w.shop.at(innerWidth < innerHeight ? -0.8 : 0.4, 0, 7.4); me.eye = now.eye; body = marker(); sc.add(body); w.tick(hour, t); place(0); P.times.world = Math.round(performance.now() - a); load(0.5); await rest();
    try { await Promise.race([gl.compileAsync(sc, cam), new Promise((r) => setTimeout(r, 8000))]); } catch (e) { /* 描く時に作る */ } load(0.9); draw(0); on = true; $('load').hidden = true; $('ui').hidden = false; show(); hint(matchMedia('(pointer:coarse)').matches ? '左を引くと歩く。右を引くと、まわりを見る' : 'WASDか矢印で歩く。引くと、まわりを見る'); P.times.ready = Math.round(performance.now());
  } catch (e) { console.warn(e); $('load').firstElementChild.textContent = '読みこめませんでした。開き直してください'; }
})();
// 上から見る時の、自分の印。矢印と輪。身長155cmの人だけ、大人の体の比率のまま155cmに合わせた仮の人を立てる
function marker() { const g = new T.Group(), F = shape(), s = 1.55, c = [0.32, 0.52, 0.56], m = new T.MeshBasicMaterial({ color: '#ffc878' }), ring = new T.Mesh(new T.RingGeometry(0.36, 0.44, 32).rotateX(-Math.PI / 2).translate(0, 0.12, 0), m), way = new T.Mesh(new T.CircleGeometry(0.2, 3).rotateX(-Math.PI / 2).rotateY(-Math.PI / 2).translate(0, 0.12, 0.62), m);
  for (const x of [-0.05, 0.05]) lathe(F, x, 0, [[0, 0.032], [0.05, 0.03], [0.27, 0.036], [0.47, 0.052]], 8, [0.27, 0.3, 0.38]); lathe(F, 0, 0, [[0.44, 0.1], [0.52, 0.103], [0.62, 0.078], [0.74, 0.1], [0.81, 0.095], [0.835, 0.035]], 12, c, 0.62); for (const x of [-0.125, 0.125]) lathe(F, x, 0, [[0.44, 0.017], [0.62, 0.021], [0.8, 0.028], [0.82, 0.008]], 7, c); lathe(F, 0, 0, [[0.82, 0.026], [0.87, 0.03], [0.9, 0.055], [0.95, 0.06], [0.99, 0.03]], 10, [0.88, 0.7, 0.58]); lathe(F, 0, -0.01, [[0.86, 0.045], [0.92, 0.068], [0.965, 0.066], [0.995, 0.03], [1, 0.004]], 10, [0.2, 0.15, 0.13]);
  const p = solid(F, material(plain(), 1)); g.add(ring, way); sc.add(p); g.person = p; g.size = s; p.visible = false; g.visible = false; for (const o of [ring, way]) o.layers.set(1); return g; }

// ---- 画面の文字とボタン
let ht = 0, line = ''; function hint(s) { line = s; clearTimeout(ht); ht = setTimeout(() => { line = ''; show(); }, 6000); show(); }
const uses = (it) => { const k = set.fix[it.id] || 0, a = EYES.filter((e) => it.see(e, k)[0]).map(short), b = EYES.filter((e) => !it.see(e, k)[0]).map(short); return b.length ? `使える ${a.join('、') || 'なし'}\n使いにくい ${b.join('、')}` : 'どの高さからも使える'; };
const button = (s, f, o = {}) => ({ s, f, ...o });
function show() {
  if (!w) return; $('eye').textContent = now.chair ? label(now) : now.name; $('top').textContent = top ? '中に入る' : '上から見る'; const cm = Math.round(now.eye * 100), hi = EYES.filter((e) => e.eye > now.eye + 0.001).pop(), lo = EYES.find((e) => e.eye < now.eye - 0.001); let L = [], A = '', B = '';
  if (panel === 'eye') { A = `目の高さ ${now.name}`; B = `${now.note ? `${now.note}。` : ''}手が届くのは${Math.round(now.reach * 100)}cmまで`; L = [button(hi ? `${short(hi)}へ` : '高く', () => eye(hi.id), { off: !hi }), button(lo ? `${short(lo)}へ` : '低く', () => eye(lo.id), { off: !lo }), button('これで歩く', () => open(null))]; }
  else if (panel === 'set') { A = '設定'; B = '画面はゆれません。酔う時は、広さも変えてみてください'; L = [button(`広さ ${FOV[set.fov][0]}`, () => { set.fov = (set.fov + 1) % FOV.length; size(); }), button(HOURS[set.hour][0], () => { set.hour = (set.hour + 1) % HOURS.length; }), button(set.sound ? '音あり' : '音なし', () => { set.sound = !set.sound; amb.sound(set.sound); })]; }
  else if (pick) { const k = set.fix[pick.id] || 0, [ok, s] = pick.see(now, k); A = `${ok ? '○' : '×'} ${pick.name}`; B = `${s}\n${uses(pick)}`; L = pick.fix.map((n, j) => button(k === j + 1 ? 'もとにもどす' : n, () => mend(pick, k === j + 1 ? 0 : j + 1))); if (top) L.push(button('ここに立つ', () => stand(pick))); }
  else if (line) A = line; else if (top) A = '丸い印をえらぶ';
  $('knob').hidden = panel !== 'eye'; $('knob').value = cm; const key = JSON.stringify([A, B, L.map((b) => [b.s, b.off])]); acts = L; if (key === shown) return; shown = key; $('say').hidden = !A; $('a').textContent = A; $('b').textContent = B; $('acts').replaceChildren(...L.map((b, j) => { const e = document.createElement('button'); e.textContent = b.s; e.disabled = !!b.off; e.onclick = () => { acts[j].f(); save(); show(); }; return e; })); $('more').textContent = panel === 'set' ? 'とじる' : '設定';
}
let shown = '', acts = []; const open = (p) => { panel = panel === p ? null : p; line = ''; show(); };
$('eye').onclick = () => open('eye'); $('more').onclick = () => open('set'); $('top').onclick = () => { top = !top; panel = null; pick = null; line = ''; me.v = 0; keys.clear(); if (top) { const [u, v] = w.shop.local(me.x, me.z); view.u = clamp(u * 0.3, -3, 3); view.v = clamp(v * 0.3, -3, 3); } w.shop.roof.visible = !top; w.change(); show(); };
function eye(id) { now = find(id); set.eye = now.id; }
$('knob').min = LOW; $('knob').max = HIGH; $('knob').oninput = (e) => { eye(e.target.value); save(); show(); };
function mend(it, k) { set.fix[it.id] = k; w.shop.set(set.fix); w.shop.roof.visible = !top; w.change(); }
// 印の前に立ち、印を見る
const FRONT = { step: [0.4, 3.4], door: [-3.1, 2.7], counter: [-0.9, 0], shelf: [-0.5, 0.2], sign: [3.7, 4], rail: [2.7, -3.6] };
function stand(it) { const f = FRONT[it.id], p = w.shop.at(f[0], 0, f[1]), q = w.shop.at(...it.at); me.x = p[0]; me.z = p[2]; me.y = w.ground(me.x, me.z); me.yaw = Math.atan2(q[0] - p[0], q[2] - p[2]); me.pitch = clamp(Math.atan2(q[1] + 0.3 - me.y - now.eye, Math.hypot(q[0] - p[0], q[2] - p[2])) - 0.1, -0.7, 0.5); top = false; w.shop.roof.visible = true; w.change(); }
const dots = ITEMS.map((it) => { const e = document.createElement('button'); e.className = 'dot'; e.setAttribute('aria-label', it.name); e.onclick = () => { if (top) { pick = it; panel = null; show(); } }; $('dots').append(e); return e; }), V = new T.Vector3();
function mark() { // 印を画面の上に置き、1人称では、いちばん正面の近い物を選ぶ
  let best = null, b0 = 0.55; const [iu, iv] = w.shop.local(me.x, me.z), inside = iu < 1.1 && iv < 1.2 && iv > -3.4; ITEMS.forEach((it, i) => { const q = w.shop.at(...it.at), y = q[1] + 0.3, dx = q[0] - me.x, dz = q[2] - me.z, d = Math.hypot(dx, dz), e = dots[i]; V.set(q[0], y, q[2]).project(cam); const ok = V.z < 1 && Math.abs(V.x) < 0.98 && Math.abs(V.y) < 0.95 && (top || (d < 9 && d > 0.3)); e.hidden = !ok; if (ok) { e.style.transform = `translate(${((V.x + 1) / 2 * innerWidth - 28).toFixed(1)}px,${((1 - V.y) / 2 * innerHeight - 28).toFixed(1)}px)`; const s = `dot${top ? ' big' : ''}${it.see(now, set.fix[it.id] || 0)[0] ? ' ok' : ''}${pick === it ? ' on' : ''}`; if (e.className !== s) e.className = s; } if (!top && d < 2.7 && (!it.room || inside)) { const a = Math.abs(turn(Math.atan2(dx, dz) - me.yaw)); if (a < b0) { b0 = a; best = it; } } });
  if (!top && best !== pick) { pick = best; show(); }
}

// ---- 歩く、見る
const keys = new Set(), MOVE = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] }; let stick = null, look = null;
addEventListener('keydown', (e) => { if (MOVE[e.code] && on && e.target.id !== 'knob' && !e.ctrlKey && !e.metaKey) { keys.add(e.code); e.preventDefault(); } }); addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
cv.addEventListener('wheel', (e) => { if (top) view.far = clamp(view.far * Math.exp(e.deltaY * 0.001), 0.5, 1.6); e.preventDefault(); }, { passive: false });
cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); const o = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; if (!top && e.pointerType !== 'mouse' && e.clientX < innerWidth / 2 && !stick) { stick = o; $('stick').hidden = false; $('stick').style.transform = `translate(${o.x - 48}px,${o.y - 48}px)`; } else look = o; };
cv.onpointermove = (e) => { if (stick && stick.id === e.pointerId) { stick.dx = clamp((e.clientX - stick.x) / 48, -1, 1); stick.dy = clamp((stick.y - e.clientY) / 48, -1, 1); $('stick').firstElementChild.style.transform = `translate(${stick.dx * 24}px,${-stick.dy * 24}px)`; } else if (look && look.id === e.pointerId) { const dx = e.clientX - look.x, dy = e.clientY - look.y; if (top) pan(-dx * 0.02, -dy * 0.02); else { me.yaw += dx * 0.0045; me.pitch = clamp(me.pitch + dy * 0.0035, -1.2, 1); } look.x = e.clientX; look.y = e.clientY; } };
cv.onpointerup = cv.onpointercancel = (e) => { if (stick && stick.id === e.pointerId) { stick = null; $('stick').hidden = true; $('stick').firstElementChild.style.transform = ''; } if (look && look.id === e.pointerId) look = null; };
const pan = (u, v) => { view.u = clamp(view.u + u, -7, 7); view.v = clamp(view.v + v, -7, 8); };
function walk(dt) {
  let x = stick ? stick.dx : 0, y = stick ? stick.dy : 0; for (const k of keys) { x += MOVE[k][0]; y += MOVE[k][1]; } if (top) { if (x || y) pan(x * dt * 6, -y * dt * 6); return; }
  const l = Math.hypot(x, y), max = now.speed * Math.min(1, l); me.v += clamp(max - me.v, -8 * dt, 6 * dt); if (l > 0.05) me.dir = [x / l, y / l]; if (me.v < 0.01 || !me.dir) return;
  const s = Math.sin(me.yaw), c = Math.cos(me.yaw), [a, b] = me.dir, X = (s * b - c * a) * me.v * dt, Z = (c * b + s * a) * me.v * dt, S = w.solids(), h0 = w.ground(me.x, me.z);
  for (const [ax, az] of [[X, Z], [X, 0], [0, Z]]) { const q = out(S, me.x + ax, me.z + az, now.half, h0 + 0.36), h = w.ground(q[0], q[1]); if (!w.ok(q[0], q[1]) || h - h0 >= Math.max(now.step, 0.02) && steep(q, h, h0) || h0 - h > now.down) continue; me.x = q[0]; me.z = q[1]; break; } // 上がれない段は、横へすべる
}
const steep = (q, h, h0) => h - h0 > 0.05 || now.step > 0.05; // なだらかな坂は、車輪でも上がれる
function place(dt) {
  const g = w.ground(me.x, me.z), k = dt ? 1 - Math.exp(-dt * 9) : 1; me.y += (g - me.y) * k; me.eye += (now.eye - me.eye) * (dt ? 1 - Math.exp(-dt * 4) : 1); body.visible = top; body.position.set(me.x, g, me.z); body.rotation.y = me.yaw; if ((body.person.visible = top && now.id === '144')) { body.person.setMatrixAt(0, new T.Matrix4().makeRotationY(me.yaw).scale(V.setScalar(body.size)).setPosition(me.x, g, me.z)); body.person.instanceMatrix.needsUpdate = true; }
  if (top) { const f = (cam.aspect < 1 ? 19 : 12.5) * view.far, q = w.shop.at(view.u, 0, view.v + f * 0.52); cam.position.set(q[0], q[1] + f, q[2]); cam.rotation.set(-1.09, Math.PI / 2 + Math.PI, 0); } else { cam.position.set(me.x, me.y + me.eye, me.z); cam.rotation.set(me.pitch, me.yaw + Math.PI, 0); } cam.updateMatrixWorld();
}
let heard = -1; function hear() { if (t - heard < 0.3 && heard >= 0) return; heard = t; const d = Math.hypot(me.x - w.fire[0], me.z - w.fire[1]); amb.show({ hour, wind: 0.35, wet: 0, rain: 0, fire: d < 22 ? clamp(2 / d, 0, 1) : 0, sea: clamp(0.35 + (me.x - 238) / 90, 0.15, 0.8), pan: { fire: clamp(Math.sin(Math.atan2(w.fire[0] - me.x, w.fire[1] - me.z) - me.yaw) * -0.7, -1, 1) } }); }
const tick = (dt) => { t += dt; const d = ((HOURS[set.hour][1] - hour + 36) % 24) - 12; hour = (hour + clamp(d, -dt * 3, dt * 3) + 24) % 24; walk(dt); if (w.shop.door(me.x, me.z, dt, !top && now.wide <= (set.fix.door === 1 ? 0.95 : 0.7))) w.change(); };
function draw(dt) { w.tick(hour, t); place(dt); const c = top ? w.shop.at(0, 0, 0) : [me.x, me.y, me.z]; cast({ x: c[0], y: c[1], z: c[2] }, w.fixed, false, w.again); gl.render(sc, cam); mark(); hear(); frames++; }
// 細かさ：1 から始め、おそければ下げ、はやい端末では上げる
const size = () => { gl.setPixelRatio(Math.min(ratio, devicePixelRatio || 1)); gl.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = FOV[set.fov][1] + (cam.aspect < 1 ? 8 : 0); cam.updateProjectionMatrix(); U.uRes.value.set(innerWidth / 2, innerHeight / 2); }; size(); addEventListener('resize', size);
let n0 = 0, sum = 0, good = 0; function pace(r) { if (r > 0.25) return; n0++; sum += r; if (sum < 2) return; const f = n0 / sum; n0 = sum = 0; if (f < 45 && ratio > 0.6) { ratio = Math.max(0.6, ratio * 0.8); good = -9; size(); } else if (f > 57 && ++good >= 2 && ratio < Math.min(1.5, devicePixelRatio || 1)) { ratio = Math.min(1.5, ratio + 0.25, devicePixelRatio || 1); good = 0; size(); } }
function loop(n) { requestAnimationFrame(loop); const r = (n - last) / 1000; last = n; if (!on || document.hidden) return; const dt = Math.min(0.05, r); pace(r); tick(dt); draw(dt); }
Object.defineProperties(P, Object.getOwnPropertyDescriptors({ get w() { return w; }, me, set, tick, draw, gl, EYES, ITEMS, get on() { return on; }, get now() { return now; }, get ratio() { return ratio; }, get frames() { return frames; }, eye: (id) => { eye(id); show(); }, go: (id) => { stand(ITEMS.find((i) => i.id === id)); show(); }, mend: (id, k) => { mend(ITEMS.find((i) => i.id === id), k); show(); }, hourTo: (h) => { set.hour = h; hour = HOURS[h][1]; } })); // 確かめと測定のため
if (!TEST) requestAnimationFrame((n) => { last = n; loop(n); });
