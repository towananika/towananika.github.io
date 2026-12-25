// 心臓と息を見るページ（heart.html）。立つ・走る・止まって落ち着くまでを、3Dの体と、3人の数字の線で見る。計算は heart.js
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { heart, say } from './heart.js';

const $ = (i) => document.getElementById(i), Q = new URLSearchParams(location.search), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const WHO = { nagi: ['ネセマ', '#257de0'], ren: ['ビモナ', '#f47230'], kaya: ['カピマ', '#00b894'] }, ACT = { stand: ['立つ', 0], walk: ['歩く', 1.4], run: ['走る', 2.8], fast: ['速く走る', 4] };
const SHOW = [['stand', 20], ['run', 100], ['stand', 150]], SPAN = 270, GAP = 0.25; // 通しの順番（秒）、線に出す長さ（秒）、線の点の間
const st = { who: WHO[Q.get('who')] ? Q.get('who') : 'nagi', act: 'stand', hot: false, hill: false, speed: 1, auto: 0, yaw: -0.5, pitch: 0.04, zoom: 1 };
const H = {}, men = {}, log = { t: [], act: [], beat: {}, breath: {} }, wave = []; let now = 0, t = 0, last = 0, next = 0, hover = null, ink = 0;
for (const id in WHO) { H[id] = heart(id, { seed: 5 }); H[id].step(30, {}); log.beat[id] = []; log.breath[id] = []; H[id].soft = H[id].s.breath; }

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: Q.has('still') }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.05, 60); gl.setClearColor(0, 0); cam.layers.enable(1);
const blot = new T.Mesh(new T.PlaneGeometry(0.78, 0.6).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}' })); blot.position.y = 0.003; sc.add(blot);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize(); U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

// 1コマ。数字は速さの倍率ぶん進め、体はえらんだ1人だけ動かす
function step(dt) {
  const go = dt * st.speed; now += go; t += dt; if (st.auto > 0 || st.auto === 0 && st.on) { st.auto += go; let s = st.auto, i = 0; while (i < SHOW.length - 1 && s > SHOW[i][1]) s -= SHOW[i++][1]; if (st.act !== SHOW[i][0]) { st.act = SHOW[i][0]; press(); } if (i === SHOW.length - 1 && s > SHOW[i][1]) { st.on = false; st.auto = 0; press(); } }
  const v = ACT[st.act][1], e = { v, slope: st.hill ? 0.08 : 0, hot: st.hot ? 1 : 0 }, m = men[st.who];
  for (const id in H) { const h = H[id]; h.step(go, id === st.who && m && st.speed === 1 && v > 2.2 ? { ...e, stride: m.run.ph } : e); h.soft += (h.s.breath - h.soft) * (1 - Math.exp(-go / 2)); }
  if (now >= next) { next = now + GAP; log.t.push(now); log.act.push(st.act); for (const id in H) { log.beat[id].push(H[id].s.beat); log.breath[id].push(H[id].soft); } while (log.t[0] < now - SPAN) { log.t.shift(); log.act.shift(); for (const id in H) { log.beat[id].shift(); log.breath[id].shift(); } } }
  const s = H[st.who].s; wave.push([now, s.swell, s.beats]); while (wave[0][0] < now - 20 * st.speed) wave.shift();
  if (m) m.set({ mode: 'run', x: 0, y: 0, z: 0, yaw: 0, v, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, slope: e.slope, coast: false, body: s, feel: { brow: H[st.who].q.j * 0.9, knit: H[st.who].q.N * 0.4, tire: 0 } }, t, Math.max(dt, 1e-3));
}
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1); if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  const asp = w / h, need = Math.max(1.84, 1.05 / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom, c = Math.cos(st.pitch), y = 0.8 + 0.42 * clamp((1 - st.zoom) / 0.5, 0, 1); cam.aspect = asp; cam.position.set(Math.sin(st.yaw) * c * D, y + Math.sin(st.pitch) * D, Math.cos(st.yaw) * c * D); cam.lookAt(0, y, 0); cam.updateProjectionMatrix(); gl.render(sc, cam);
}

// ---- 線。1つの図に1つの目もり。3人の色は決まっていて、えらんだ人だけ太い
const INK = '#16324a', SOFT = '#4d6475', GRID = '#dbe5e9', BAND = '#e8eff2', FONT = 'system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif';
function board(cv) { const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.font = `13px ${FONT}`; g.lineJoin = g.lineCap = 'round'; return [g, w, h]; }
function chart(cv, data, lo, hi, ticks) {
  const [g, w, h] = board(cv), L = 34, R = 98, top = 8, B = 24, X = (s) => L + (w - L - R) * (1 - (now - s) / SPAN), Y = (v) => top + (h - top - B) * (1 - (v - lo) / (hi - lo)), T0 = log.t; if (!T0.length) return;
  // 動いていた時を、うすい帯にする
  for (let i = 0, a = -1; i <= T0.length; i++) { const on = i < T0.length && log.act[i] !== 'stand'; if (on && a < 0) a = i; if (a >= 0 && (!on || log.act[i] !== log.act[a])) { const x0 = X(T0[a]), x1 = X(T0[Math.min(i, T0.length - 1)]), n = ACT[log.act[a]][0]; g.fillStyle = BAND; g.fillRect(x0, top, x1 - x0, h - top - B); g.fillStyle = SOFT; g.textAlign = 'left'; g.textBaseline = 'top'; if (g.measureText(n).width + 10 < x1 - x0) g.fillText(n, x0 + 5, top + 4); a = on ? i : -1; } }
  g.lineWidth = 1; g.textBaseline = 'middle'; for (const v of ticks) { g.strokeStyle = GRID; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w - R, Y(v)); g.stroke(); g.fillStyle = SOFT; g.textAlign = 'right'; g.fillText(v, L - 6, Y(v)); }
  g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillStyle = SOFT; for (let k = 0; k <= SPAN / 60; k++) { const x = X(now - k * 60); g.fillText(k ? `${k}分前` : 'いま', clamp(x, L + 12, w - R), h - 4); }
  const ids = Object.keys(WHO).sort((a, b) => (a === st.who) - (b === st.who)); g.save(); g.beginPath(); g.rect(L, 0, w - L - R + 6, h); g.clip(); for (const id of ids) { const D = data[id]; g.strokeStyle = WHO[id][1]; g.lineWidth = id === st.who ? 3 : 1.75; g.beginPath(); D.forEach((v, i) => { const x = X(T0[i]), y = Y(clamp(v, lo, hi)); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); } g.restore();
  // 線のはしに、名前と数字。重なる時は上下にずらす
  let i = T0.length - 1; if (hover != null) { const s = now - SPAN * (1 - clamp((hover - L) / (w - L - R), 0, 1)); i = 0; while (i < T0.length - 1 && T0[i] < s) i++; g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(X(T0[i]), top); g.lineTo(X(T0[i]), h - B); g.stroke(); }
  const E = Object.keys(WHO).map((id) => ({ id, v: data[id][i], y: Y(clamp(data[id][i], lo, hi)) })).sort((a, b) => a.y - b.y), G = 18; for (let k = 1; k < 3; k++) E[k].y0 = E[k].y; let p = -99; for (const q of E) { q.l = Math.max(q.y, p + G); p = q.l; } const over = p - (h - B - 4); if (over > 0) { let m = h - B - 4; for (const q of E.reverse()) { q.l = Math.min(q.l, m); m = q.l - G; } }
  for (const q of E) { const x = X(T0[i]); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, q.y, 6, 0, 7); g.fill(); g.fillStyle = WHO[q.id][1]; g.beginPath(); g.arc(x, q.y, 4, 0, 7); g.fill(); g.fillRect(w - R + 10, q.l - 5, 10, 10); g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = `${q.id === st.who ? '700 ' : ''}13px ${FONT}`; g.fillText(`${WHO[q.id][0]} ${Math.round(q.v)}`, w - R + 24, q.l); }
}
// いまの息の波と、心臓の1拍ごとの点
function ripple() { const [g, w, h] = board($('wave')), L = 34, R = 98, len = 20 * st.speed, X = (s) => L + (w - L - R) * (1 - (now - s) / len), Y = (v) => 10 + (h - 40) * (1 - (v + 0.75) / 2.05); g.strokeStyle = GRID; g.lineWidth = 1; g.beginPath(); g.moveTo(L, h - 16); g.lineTo(w - R, h - 16); g.stroke(); g.strokeStyle = WHO[st.who][1]; g.lineWidth = 3; g.beginPath(); wave.forEach(([s, v], i) => { if (i) g.lineTo(X(s), Y(v)); else g.moveTo(X(s), Y(v)); }); g.stroke(); g.fillStyle = INK; for (let i = 1; i < wave.length; i++) if (wave[i][2] !== wave[i - 1][2]) { g.beginPath(); g.arc(X(wave[i][0]), h - 16, 3, 0, 7); g.fill(); } g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('息', w - R + 10, Y(0.15)); g.fillText('心臓の1拍', w - R + 10, h - 16); g.fillStyle = SOFT; g.textAlign = 'right'; g.fillText('吸う', L - 4, 18); g.fillText('吐く', L - 4, h - 40); g.textAlign = 'left'; }
function table() { $('rows').innerHTML = Object.keys(WHO).map((id) => { const s = H[id].s; return `<tr><th scope="row">${WHO[id][0]}</th><td>${Math.round(s.mean)}</td><td>${Math.round(H[id].soft)}</td><td>${Math.round(s.effort * 100)}%</td></tr>`; }).join(''); }
function ui() { chart($('beat'), log.beat, 40, 200, [40, 80, 120, 160, 200]); chart($('breath'), log.breath, 0, 60, [0, 20, 40, 60]); ripple(); const s = `${WHO[st.who][0]}：${say(H[st.who].s)}`; if ($('now').textContent !== s) $('now').textContent = s; if ($('more').open) table(); }

const mark = (i, v) => { for (const b of $(i).children) b.setAttribute('aria-pressed', b.dataset.v === String(v)); };
function press() { mark('who', st.who); mark('act', st.act); mark('speed', st.speed); $('hot').setAttribute('aria-pressed', st.hot); $('hill').setAttribute('aria-pressed', st.hill); $('play').textContent = st.on ? '通しをやめる' : '通しで見る'; for (const id in men) men[id].root.visible = id === st.who; }
const row = (i, o) => { $(i).innerHTML = Object.entries(o).map(([k, n]) => `<button data-v="${k}">${n}</button>`).join(''); }; row('who', Object.fromEntries(Object.entries(WHO).map(([k, v]) => [k, `<i style="background:${v[1]}"></i>${v[0]}`]))); row('act', Object.fromEntries(Object.entries(ACT).map(([k, v]) => [k, v[0]])));
const on = (i, f) => $(i).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { f(b.dataset.v); press(); } });
on('who', (v) => { st.who = v; wave.length = 0; }); on('act', (v) => { st.act = v; st.on = false; st.auto = 0; }); on('speed', (v) => { st.speed = +v; wave.length = 0; }); on('feel', (v) => { for (const id in H) v === 'startle' ? H[id].startle(0.8) : v === 'tense' ? H[id].tense(1) : H[id].deep(5); });
$('hot').addEventListener('click', () => { st.hot = !st.hot; press(); }); $('hill').addEventListener('click', () => { st.hill = !st.hill; press(); }); $('play').addEventListener('click', () => { st.on = !st.on; st.auto = 0; press(); });
for (const i of ['beat', 'breath']) { const c = $(i); c.addEventListener('pointermove', (e) => { hover = e.offsetX; }); c.addEventListener('pointerdown', (e) => { hover = e.offsetX; }); for (const n of ['pointerleave', 'pointercancel']) c.addEventListener(n, () => { hover = null; }); }
{ const cv = $('cv'); let p = null; cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); p = e.clientX; }); cv.addEventListener('pointermove', (e) => { if (p != null) { st.yaw -= (e.clientX - p) * 0.009; p = e.clientX; } }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { p = null; }); cv.addEventListener('keydown', (e) => { const d = { ArrowLeft: -0.15, ArrowRight: 0.15 }[e.key]; if (d) { st.yaw += d; e.preventDefault(); } }); $('near').addEventListener('click', () => { st.zoom = st.zoom === 1 ? 0.5 : 1; $('near').setAttribute('aria-pressed', st.zoom !== 1); }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden) return; step(dt); draw(); if ((ink -= dt) <= 0) { ink = 0.05; ui(); } }
// 見る前の1分は、静かに立っていた分を入れておく
for (let i = 0; i < 60 / GAP; i++) { now += GAP; log.t.push(now); log.act.push('stand'); for (const id in H) { const h = H[id]; h.step(GAP, {}); h.soft += (h.s.breath - h.soft) * (1 - Math.exp(-GAP / 2)); log.beat[id].push(h.s.beat); log.breath[id].push(h.soft); } } next = now + GAP;
window.__h = { st, H, step, draw, ui, press, men };
press(); ui(); cast('frame.bin?v=16').then((K) => { for (const id in WHO) { const h = K.make(id); h.makeup('bare'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; men[id] = h; sc.add(h.root); } st.on = !Q.has('still'); press(); $('msg').hidden = true; requestAnimationFrame((n) => { last = n; frame(n); }); }).catch((e) => { console.error(e); $('msg').textContent = 'キャラを読めませんでした。開き直してください'; });
