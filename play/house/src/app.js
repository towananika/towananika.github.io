// 画面：間取りをくらべる、外から見る、中を歩く、1日をたどる
import { World, DEF, THREE } from './main.js';
import { PLANS, FLOW } from './plans.js';
import { PLACES, SEASON } from './land.js';
import { Grid, pathLen } from './walk.js';
import { OUTER, ROOFC, FLOORS, CLOTH, FLOOR, wx, wz } from './house.js';
import { swatch } from './tex.js';
import { drawPlan } from './plan2d.js';
import { WHY } from './evidence.js';

if (!document.getElementById('app')) throw 'measure only';
const $ = id => document.getElementById(id), KEY = 'play-house-v1', root = $('app');
const S = { ...structuredClone(DEF), plan: 'a', season: 'spring', hour: 9 };
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o) { for (const [k, t] of [['plan', PLANS], ['season', SEASON], ['place', PLACES], ['roofc', ROOFC], ['outer', OUTER], ['floor', FLOORS], ['cloth', CLOTH]]) if (o[k] in t) S[k] = o[k]; if (o.hour >= 5 && o.hour <= 23) S.hour = +o.hour; S.solar = !!o.solar; for (const k in S.g) if (o.g && k in o.g) S.g[k] = !!o.g[k]; } } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ plan: S.plan, season: S.season, hour: S.hour, place: S.place, roofc: S.roofc, outer: S.outer, floor: S.floor, cloth: S.cloth, solar: S.solar, g: S.g })); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clock = h => `${Math.floor(h)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;

// ---- 立体 ----
let W = null, grid = null, dirty = true, mode = 'out', hourTween = null;
const lite = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
const orb = { az: .5, el: .3, d: 21, taz: .5, tel: .3, td: 21 }, me = { x: 0, z: 0, y: 0, yaw: 0, pitch: -.12, path: null, yawTo: null, go: null };
const center = () => { const [x, n, w, d] = PLANS[S.plan].box; return [wx(x + w / 2), wz(n + d / 2)]; };
const HOME = { out: () => ({ az: .52, el: .27, d: PLANS[S.plan].box[2] * 1.05 + 11 }), top: () => ({ az: 0, el: 1.12, d: PLANS[S.plan].box[2] * .85 + 8.5 }) };
function aim(m, snap) { const h = HOME[m](), k = fitK(); orb.taz = h.az; orb.tel = h.el; orb.td = h.d * k; if (snap || calm) Object.assign(orb, { az: orb.taz, el: orb.tel, d: orb.td }); }
function fitK() { const a = W ? W.cam.aspect : 1.4; return a < 1.35 ? Math.min(1.75, 1.35 / a) : 1; }
function rebuild(what) { W.build(S, what); grid = new Grid(W.obst, PLANS[S.plan], S.place); dirty = true; }
let relightAt = 0; function relight() { W.light(S); relightAt = performance.now(); dirty = true; }
function place(s) { const [x, n, y] = PLANS[S.plan].spots[s]; const p = grid.near(wx(x), wz(n)); me.x = p[0]; me.z = p[1]; me.y = grid.height(me.x, me.z); me.yaw = y * Math.PI / 180; me.pitch = -.12; me.path = null; dirty = true; }
function walkTo(x, z, yaw, done) { const p = grid.path([me.x, me.z], [x, z]); if (!p) { done && done(); return; } if (calm) { const e = p[p.length - 1]; me.x = e[0]; me.z = e[1]; if (yaw != null) me.yaw = yaw; dirty = true; done && done(); return; } me.path = p.slice(1); me.yawTo = yaw; me.go = done || null; me.pitchBack = true; }
function goSpot(s, done) { if (mode !== 'walk') { setMode('walk', true); place('genkan'); } const [x, n, y] = PLANS[S.plan].spots[s]; walkTo(wx(x), wz(n), y * Math.PI / 180, done); }
const near = a => Math.atan2(Math.sin(a), Math.cos(a));
const keys = {};
function stepWalk(dt) {
  let mv = false;
  const f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0), r = (keys.d ? 1 : 0) - (keys.a ? 1 : 0), t = (keys.arrowright ? 1 : 0) - (keys.arrowleft ? 1 : 0);
  if (t) { me.yaw += t * dt * 1.7; mv = true; }
  if (f || r) { stopFlow(); me.path = null; const v = 1.7 * dt / Math.hypot(f, r), dx = (Math.sin(me.yaw) * f + Math.cos(me.yaw) * r) * v, dz = (-Math.cos(me.yaw) * f + Math.sin(me.yaw) * r) * v; if (grid.free(me.x + dx, me.z)) me.x += dx; if (grid.free(me.x, me.z + dz)) me.z += dz; mv = true; }
  if (me.path) {
    mv = true; let left = 1.75 * dt; while (me.path.length && left > 0) { const [x, z] = me.path[0], d = Math.hypot(x - me.x, z - me.z); if (d <= left) { me.x = x; me.z = z; left -= d; me.path.shift(); } else { me.x += (x - me.x) / d * left; me.z += (z - me.z) / d * left; left = 0; } }
    const rest = me.path.length ? pathLen([[me.x, me.z], ...me.path]) : 0; let to = me.yawTo; if (rest > .7 || (to == null && rest > .25)) { let a = null, s = .9; let q = [me.x, me.z]; for (const p of me.path) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d >= s) { a = [q[0] + (p[0] - q[0]) * s / d, q[1] + (p[1] - q[1]) * s / d]; break; } s -= d; q = p; a = p; } to = Math.atan2(a[0] - me.x, -(a[1] - me.z)); }
    if (to != null) me.yaw += near(to - me.yaw) * (1 - Math.exp(-dt * 3.6)); if (me.pitchBack) me.pitch += (-.12 - me.pitch) * (1 - Math.exp(-dt * 3));
    if (!me.path.length && (me.yawTo == null || Math.abs(near(me.yawTo - me.yaw)) < .02)) { me.path = null; me.pitchBack = false; const g = me.go; me.go = null; g && g(); }
  }
  const h = grid.height(me.x, me.z); if (Math.abs(h - me.y) > .002) { me.y += (h - me.y) * (1 - Math.exp(-dt * 9)); mv = true; }
  return mv;
}
let slow = 0, pr = 1, last = 0, amb = 0, slowN = 0;
function frame(now) {
  requestAnimationFrame(frame); if (!W || document.hidden) { last = now; return; }
  const dt = Math.min(.1, (now - last) / 1000 || .016); last = now; let mv = dirty; dirty = false;
  if (hourTween) { hourTween.t = Math.min(1, hourTween.t + dt / hourTween.s); S.hour = hourTween.a + (hourTween.b - hourTween.a) * hourTween.t; if (now - relightAt > 90 || hourTween.t === 1) { relight(); showHour(); } if (hourTween.t === 1) { hourTween = null; save(); } mv = true; }
  if (mode === 'walk') { mv = stepWalk(dt) || mv; const c = W.cam, y = me.y + 1.5; c.position.set(me.x, y, me.z); c.lookAt(me.x + Math.sin(me.yaw) * Math.cos(me.pitch), y + Math.sin(me.pitch), me.z - Math.cos(me.yaw) * Math.cos(me.pitch)); }
  else { const k = 1 - Math.exp(-dt * 6); for (const q of ['az', 'el', 'd']) { const e = orb['t' + q] - orb[q]; if (Math.abs(e) > .0008) { orb[q] += e * k; mv = true; } } const [cx, cz] = center(), y = mode === 'top' ? .2 : 1.3, h = Math.cos(orb.el) * orb.d; const px = cx + Math.sin(orb.az) * h, pz = cz + Math.cos(orb.az) * h; W.cam.position.set(px, Math.max(1.2, y + Math.sin(orb.el) * orb.d), pz); W.cam.lookAt(cx, y, cz + (mode === 'top' ? .5 : 0)); }
  const ex = mode === 'walk' && FLOOR - .02 < me.y && inHouse() ? 1.3 : W.el < 0 ? 1.35 : mode === 'top' ? 1.08 : .96, R = W.R; if (Math.abs(ex - R.toneMappingExposure) > .004) { R.toneMappingExposure += (ex - R.toneMappingExposure) * (1 - Math.exp(-dt * 3)); mv = true; }
  amb += dt; if (!mv && (slow > .07 || calm || amb < .045)) return;      // 風と水だけの時は、ゆっくり描く。重い端末では止める
  const t0 = performance.now(); W.render(Math.min(.1, amb)); amb = 0; const el = Math.max(dt * (mv ? 1 : 0), (performance.now() - t0) / 1000); if (mv) { slow = slow * .9 + el * .1; if (++slowN > 24) { slowN = 0; if (slow > .042 && pr > .6) { pr = Math.max(.6, pr * .82); fit(); } } }
  dot();
}
function inHouse() { const x = me.x + 3.75, n = 3.3 - me.z; return PLANS[S.plan].found.some(([a, b, w, d]) => x > a && x < a + w && n > b && n < b + d); }
function fit() { const r = $('view').getBoundingClientRect(); if (!r.width || !W) return; const a = r.width / r.height; W.cam.fov = mode === 'walk' ? (a < 1 ? 78 : 64) : 38; W.size(r.width, r.height, Math.min(devicePixelRatio || 1, lite ? 1.6 : 1.75) * pr); dirty = true; }

// ---- さわって動かす ----
const cv = $('view'), ptr = new Map(); let moved = 0, pinch = 0;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); moved = 99; } });
cv.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (mode !== 'walk') zoom(pinch / q); pinch = q; dirty = true; return; }
  if (mode === 'walk') { if (moved > 6) { me.yaw -= dx * .0042; me.pitch = Math.max(-1.1, Math.min(.9, me.pitch + dy * .0042)); me.pitchBack = false; } } else { orb.taz -= dx * .006; orb.tel = Math.max(.04, Math.min(1.5, orb.tel + dy * .005)); orb.az = orb.taz; orb.el = orb.tel; } dirty = true;
});
const up = e => { const had = ptr.delete(e.pointerId); if (had && e.type === 'pointerup' && moved < 7 && mode === 'walk' && !ptr.size) tap(e); };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', e => { if (mode === 'walk') return; e.preventDefault(); zoom(Math.exp(e.deltaY * .0011)); }, { passive: false });
function zoom(k) { orb.td = Math.max(7, Math.min(46, orb.td * k)); orb.d = orb.td; dirty = true; }
function tap(e) { stopFlow(); const r = cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), W.cam); rc.far = 24; const T = W.house.children[0].children.filter(m => m.name !== 'glass' && m.name !== 'curtain'), h = rc.intersectObjects(T, false)[0]; let p = h && h.point; if (p && h.face.normal.y < .7) { const d = rc.ray.direction, q = Math.hypot(d.x, d.z) || 1; p.x -= d.x / q * .8; p.z -= d.z / q * .8; } if (!p) { const o = rc.ray.origin, d = rc.ray.direction; if (d.y > -.03) return; p = o.clone().addScaledVector(d, Math.min(20, -o.y / d.y)); } walkTo(p.x, p.z, null); }
addEventListener('keydown', e => { if (mode !== 'walk' || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.metaKey || e.ctrlKey) return; const k = e.key.toLowerCase(); if (k === 'escape') { setMode('out'); return; } if (/^(w|a|s|d|arrow(up|down|left|right))$/.test(k)) { keys[k] = 1; e.preventDefault(); } });
addEventListener('keyup', e => { delete keys[e.key.toLowerCase()]; }); addEventListener('blur', () => { for (const k in keys) delete keys[k]; });

// ---- 見方 ----
function setMode(m, quiet) {
  if (!W) return; mode = m; root.dataset.mode = m; for (const b of $('modes').children) b.setAttribute('aria-pressed', b.dataset.m === m); if (m !== 'walk') { stopFlow(); aim(m, false); }
  W.setRoof(m !== 'top'); if (m === 'walk' && !quiet) place('genkan'); $('hint').textContent = { out: 'なぞってまわす・つまんで近づく', top: '屋根を外したところ。部屋の配置を見る', walk: '床をタップで歩く・なぞって見まわす' }[m]; if (m === 'walk') me.yaw = quiet ? me.yaw : Math.PI / 2; fit(); requestAnimationFrame(fit); dirty = true;
}
$('modes').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };

// ---- 時刻と季節 ----
const showHour = () => { $('hour').value = S.hour; $('hourT').textContent = clock(S.hour); $('hour').style.setProperty('--p', (S.hour - 5) / 18 * 100 + '%'); };
let hq = 0; $('hour').oninput = e => { stopFlow(); hourTween = null; S.hour = +e.target.value; showHour(); if (!hq) hq = requestAnimationFrame(() => { hq = 0; W && relight(); }); }; $('hour').onchange = save;
$('season').onclick = e => { const b = e.target.closest('button'); if (!b || !W) return; S.season = b.dataset.v; marks(); busy(() => rebuild('all')); save(); };
function busy(f) { root.classList.add('busy'); requestAnimationFrame(() => setTimeout(() => { try { f(); } finally { root.classList.remove('busy'); } }, 20)); }

// ---- 間取り ----
const SN = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };
$('season').innerHTML = Object.keys(SEASON).map(k => `<button data-v="${k}">${SN[k]}</button>`).join('');
$('tabs').innerHTML = Object.entries(PLANS).map(([k, p]) => `<button data-v="${k}">${drawPlan(p, { thumb: true }).svg}<b>${p.name}</b><span>${p.size[0]}㎡（${p.size[1]}坪）</span></button>`).join('');
let dir = null;
function showPlan() {
  const P = PLANS[S.plan]; dir = drawPlan(P); $('plan').innerHTML = dir.svg; $('pname').textContent = P.name; $('ptag').textContent = P.tag; $('idea').textContent = P.idea; $('weak').textContent = P.weak; $('fit').textContent = P.fit; $('walkM').textContent = `約${P.m.walk} m`;
  $('rooms').innerHTML = ROOMS.map(([s, n]) => `<button data-s="${s}">${n}</button>`).join(''); marks(); route();
}
const ROOMS = [['genkan', '玄関'], ['sofa', '居間'], ['table', '食卓'], ['kitchen', '台所'], ['bed', '寝室'], ['basin', '洗面'], ['desk', '机'], ['laundry', '家事室'], ['deck', '縁側'], ['outside', '外']];
const R2S = { '居間・台所': 'sofa', '寝室': 'bed', '玄関': 'genkan', '家事': 'laundry', '水まわり': 'bath', '学ぶ机': 'desk' };
$('rooms').onclick = e => { const b = e.target.closest('button'); if (!b || !W) return; stopFlow(); goSpot(b.dataset.s); };
$('plan').onclick = e => { const g = e.target.closest('.rm'); if (g && W) { stopFlow(); goSpot(R2S[g.dataset.room]); up3d(); } };
const up3d = () => { if (innerWidth < 900) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.v === S.plan) return; stopFlow(); S.plan = b.dataset.v; showPlan(); save(); if (W) busy(() => { rebuild('house'); if (mode === 'walk') place('genkan'); else aim(mode); route(); }); };
function route() { // 朝の道すじ：ベッド→洗面→服→台所→食卓→玄関
  const el = $('plan').querySelector('.rt'); if (!grid || grid.plan !== S.plan && W.info.plan !== PLANS[S.plan]) return; const at = s => { const q = PLANS[S.plan].spots[s]; return [wx(q[0]), wz(q[1])]; }, L = ['bed', 'basin', 'closet', 'kitchen', 'table', 'genkan']; let d = ''; for (let i = 1; i < L.length; i++) { const p = grid.path(at(L[i - 1]), at(L[i])); if (p) d += p.map(([x, z], j) => `${j ? 'L' : 'M'}${(x + 3.75).toFixed(2)} ${dir.Y(3.3 - z).toFixed(2)}`).join(''); } el.setAttribute('d', d); el.style.display = $('showRoute').checked ? '' : 'none';
}
$('showRoute').onchange = () => { const el = $('plan').querySelector('.rt'); el.style.display = $('showRoute').checked ? '' : 'none'; };
function dot() { const g = $('plan').querySelector('.me'); if (!g) return; if (mode !== 'walk') { g.setAttribute('visibility', 'hidden'); return; } g.setAttribute('visibility', 'visible'); g.setAttribute('transform', `translate(${(me.x + 3.75).toFixed(2)} ${dir.Y(3.3 - me.z).toFixed(2)}) rotate(${(me.yaw * 57.2958).toFixed(0)})`); }
const ROW = [['sun', '冬至、居間の床に日があたる広さ', v => `たたみ約${(v / 1.62).toFixed(1).replace('.0', '')}枚`, 8], ['day', '1日に家の中で歩く（下の「1日の流れ」のとおり）', v => `約${v} m`, 80], ['out', '外にふれるかべと屋根（小さいほど暖めやすい）', v => `${v}㎡`, 260]];
$('cmp').innerHTML = ROW.map(([k, n, f, mx]) => `<div class="cmp"><h4>${n}</h4>${Object.entries(PLANS).map(([id, p]) => `<div data-v="${id}"><span>${p.name}</span><i style="--w:${p.m[k] / mx * 100}%"></i><b>${f(p.m[k])}</b></div>`).join('')}</div>`).join('');

// ---- 1日 ----
let flow = null;
$('flow').innerHTML = FLOW.map((f, i) => `<li><button data-i="${i}"><time>${clock(f.h)}</time><b>${f.t}</b><span>${f.d}</span></button></li>`).join('');
$('flow').onclick = e => { const b = e.target.closest('button'); if (b && W) { play(+b.dataset.i, false); up3d(); } };
function play(i, auto) {
  const first = mode !== 'walk'; if (first) { setMode('walk', true); place(FLOW[i ? i - 1 : 0].s); } clearTimeout(flow?.timer); const f = FLOW[i]; flow = { i, auto, timer: 0 }; root.classList.add('flowing'); $('cap').innerHTML = `<time>${clock(f.h)}</time><div><b>${f.t}</b><span>${f.d}</span></div>`; $('pp').textContent = auto ? '止める' : 'つづける'; for (const b of $('flow').querySelectorAll('button')) b.setAttribute('aria-current', +b.dataset.i === i);
  hourTween = { a: S.hour, b: f.h, t: 0, s: calm ? .01 : 1.6 }; const id = flow; goSpot(f.s, () => { if (flow !== id || !flow.auto) return; id.timer = setTimeout(() => { if (flow === id) i + 1 < FLOW.length ? play(i + 1, true) : stopFlow(); }, 4600); });
}
function stopFlow() { if (!flow) return; clearTimeout(flow.timer); flow = null; me.go = null; root.classList.remove('flowing'); for (const b of $('flow').querySelectorAll('button')) b.removeAttribute('aria-current'); }
$('day').onclick = () => { if (W) { play(0, true); up3d(); } }; $('prev').onclick = () => flow && play((flow.i + FLOW.length - 1) % FLOW.length, false); $('next').onclick = () => flow && play((flow.i + 1) % FLOW.length, false); $('pp').onclick = () => { if (!flow) return; if (flow.auto) { flow.auto = false; clearTimeout(flow.timer); $('pp').textContent = 'つづける'; } else play((flow.i + 1) % FLOW.length, true); }; $('quit').onclick = stopFlow;

// ---- さわるところ ----
const MAT = [['floor', '床', FLOORS, v => [v[1], v[2]]], ['cloth', '布', CLOTH, v => ['cloth', v[1]]], ['outer', '外のかべ', OUTER, v => [v[1], v[2]]], ['roofc', '屋根', ROOFC, v => [v[1], v[2]]]];
$('mats').innerHTML = MAT.map(([k, n, T, f]) => `<fieldset data-k="${k}"><legend>${n}</legend><div class="sw">${Object.entries(T).map(([id, v]) => `<button data-v="${id}"><img alt="" src="${swatch(...f(v))}"><span>${v[0]}</span></button>`).join('')}</div><p></p></fieldset>`).join('');
$('mats').onclick = e => { const b = e.target.closest('button'); if (!b) return; S[b.closest('fieldset').dataset.k] = b.dataset.v; marks(); save(); if (W) busy(() => rebuild('house')); };
const TG = [['tree', '大きな木'], ['veg', '小さな畑'], ['flowers', '花'], ['hedge', '生けがき'], ['lights', '庭の灯り'], ['solar', '太陽の板']];
$('garden').innerHTML = TG.map(([k, n]) => `<button data-k="${k}">${n}</button>`).join('');
$('garden').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; if (k === 'solar') S.solar = !S.solar; else S.g[k] = !S.g[k]; marks(); save(); if (W) busy(() => rebuild('house')); };
$('places').innerHTML = Object.entries(PLACES).map(([k, v]) => `<button data-v="${k}">${v.name}</button>`).join('');
$('places').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.place = b.dataset.v; marks(); save(); if (W) busy(() => rebuild('all')); };
$('why').innerHTML = WHY.map(w => `<details><summary><b>${w.t}</b><em class="c${w.c}">${['', 'まだ弱い', 'ほどほど', '強い'][w.c]}</em><span>${w.do}</span></summary><p>${w.ev}</p><p class="lim">${w.lim}</p><p class="src">${w.src.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</p></details>`).join('');
function marks() {
  const on = (q, v) => { for (const b of $(q).querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.v === v); }; on('tabs', S.plan); on('season', S.season); on('places', S.place);
  for (const f of $('mats').children) { const k = f.dataset.k; for (const b of f.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.v === S[k]); const v = MAT.find(m => m[0] === k)[2][S[k]]; f.querySelector('p').textContent = v[v.length - 1]; }
  for (const b of $('garden').children) b.setAttribute('aria-pressed', b.dataset.k === 'solar' ? S.solar : S.g[b.dataset.k]); for (const d of $('cmp').querySelectorAll('[data-v]')) d.classList.toggle('on', d.dataset.v === S.plan);
}
marks(); showPlan(); showHour();
requestAnimationFrame(() => setTimeout(() => {
  try { W = new World(cv, lite); } catch (e) { root.classList.add('no3d'); root.classList.remove('busy'); return; }
  rebuild('all'); route(); fit(); aim('out', true); setMode('out'); root.classList.remove('busy'); new ResizeObserver(fit).observe(cv); requestAnimationFrame(frame); window.__house = { S, W, me, orb, setMode, goSpot, play, get mode() { return mode; }, get slow() { return slow; } };
}, 30));
