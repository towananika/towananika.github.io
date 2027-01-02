// 瞳の2回目の見本（eyes2.html）。奥行き、まぶたの影、白目の陰、下まぶたのうるみ、光の点の動きを足し、3人の顔で動かして見せる
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO, LOOKS } from './wear/looks.js';
import { EYES, GLSL } from './eyes-types.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
// 型の番号（EYES の何番目か）と、本人の目の色 [こい, 中, 明るい, 光]
const WHO = {
  nagi: { name: 'ネセマ', k: 1, col: [[.11, .06, .045], [.43, .25, .15], [.85, .62, .36], [1, .85, .62]], say: '雨つぶの光。下の三日月の照り返しと、雨つぶの光の点で、水をのぞいたような透明さを出します。' },
  ren: { name: 'ビモナ', k: 4, col: [[.05, .09, .06], [.20, .33, .22], [.56, .70, .40], [.90, .94, .66]], say: '陽だまり。瞳の中心から光の筋が広がります。色は章の色に寄せた緑です。' },
  kaya: { name: 'カピマ', k: 6, col: [[.08, .05, .10], [.30, .22, .34], [.66, .52, .70], [.92, .80, .94]], say: '切れ長。目の開きを横に長くして目じりを少し上げ、光は横長に1つです。' },
};
const st = { who: WHO[Q.get('who')] ? Q.get('who') : 'nagi', two: Q.get('v') !== '1', view: Q.get('view') === 'face' ? 'face' : 'eye', light: true, drag: 0, still: false };
const uT = { value: 1 }, uTwo = { value: 1 }, uPar = { value: new T.Vector2() }, uLit = { value: new T.Vector2() }, col = [0, 1, 2, 3].map(() => ({ value: new T.Vector3() }));
const men = {};
let t = 0, last = 0;

const gl = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, alpha: true, preserveDrawingBuffer: true }), sc = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.02, 60);
gl.setClearColor(0, 0); cam.layers.enable(1);
U.uBg.value.setRGB(0.9, 0.95, 0.97); U.uTop.value.setRGB(0.8, 0.9, 0.96); U.uFog.value = 0; U.uDay.value = 1; U.uKeep.value = 0; U.uSun.value.set(0.5, 0.72, 0.62).normalize();
U.uSunC.value.set(0.5, 0.46, 0.38); U.uSkyC.value.set(0.66, 0.7, 0.76); U.uGndC.value.set(0.5, 0.5, 0.48);

// 目の形を変える：もとの頂点を覚えておき、型ごとに作り直す。瞳（glow .12）は丸さを保ち、大きさだけ変える
function editor(h) {
  const body = h.root.children.filter((m) => m.isMesh && m.geometry.attributes.shade), S = body[0].material.uniforms, lo = S.uLo.value, sz = S.uSz.value, HS = S.uHead ? S.uHead.value : 1, list = [], done = new Set();
  for (const m of body) {
    const g = m.geometry; if (done.has(g)) continue; done.add(g);
    const O = g.attributes.position, f = new Float32Array(O.count * 3); for (let i = 0; i < O.count; i++) f.set([O.getX(i), O.getY(i), O.getZ(i)], i * 3);
    const P = new T.BufferAttribute(f.slice(), 3); g.setAttribute('position', P); list.push({ g, P, f });
  }
  const ex = 0.0345 * HS, ey = 1.38627 + (1.4421 - 1.38627) * HS, ss = (a, b, x) => { const v = clamp((x - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  return (o) => {
    for (const { g, P, f } of list) {
      const { glow, sway, shade } = g.attributes, ic = [[0, 0, 0], [0, 0, 0]];
      for (let i = 0; i < P.count; i++) if (glow && glow.getX(i) > 0.1 && glow.getX(i) < 0.14) { const x = lo.x + f[i * 3] * sz.x, c = ic[x < 0 ? 0 : 1]; c[0] += x; c[1] += lo.y + f[i * 3 + 1] * sz.y; c[2]++; }
      for (let i = 0; i < P.count; i++) {
        let x = lo.x + f[i * 3] * sz.x, y = lo.y + f[i * 3 + 1] * sz.y; const z = lo.z + f[i * 3 + 2] * sz.z;
        if (glow && glow.getX(i) > 0.1 && glow.getX(i) < 0.14) { const c = ic[x < 0 ? 0 : 1], k = o.iris || 1; x = c[0] / c[2] + (x - c[0] / c[2]) * k; y = c[1] / c[2] + (y - c[1] / c[2]) * k; }
        else if (o.eye && z > 0 && y > 1.33 && !(sway.getX(i) > 0 || Math.abs(shade.getZ(i) - 0.353) < 0.004)) { /* 髪は動かさない */ const s = x < 0 ? -1 : 1, dx = x - s * ex, dy = y - ey, w = (1 - ss(0.020, 0.040, Math.hypot(dx / 1.25, dy))) * ss(0, 0.014, Math.abs(x)); /* 鼻の中心線は動かさない */ if (w > 0) { x += dx * (o.eye[0] - 1) * w; y += dy * (o.eye[1] - 1) * w + o.eye[2] * s * dx * w; } }
        P.setXY(i, (x - lo.x) / sz.x, (y - lo.y) / sz.y);
      }
      P.needsUpdate = true;
    }
  };
}

// 1回目の描き方に、2回目の足し分を差しこむ。uTwo が 0 なら1回目と同じ
function source() {
  let g = GLSL.replace('vec2 e=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/vec2(.0128,.0138);', 'vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/vec2(.0128,.0138),e=e0+uPar*uTwo*max(0.,1.-dot(e0,e0));')
    .replace("vec3 dk=vec3(.11,.06,.045),md=vec3(.43,.25,.15),lt=vec3(.85,.62,.36),gw=vec3(1.,.85,.62),w3=vec3(1.),g=md;", 'vec3 dk=uC0,md=uC1,lt=uC2,gw=uC3,w3=vec3(1.),g=md;')
    .replace('length((e-(c))/vec2(rx,ry))', 'length((mix(e,e0-uLit,uTwo)-(c))/vec2(rx,ry))');
  // 光の反対側に集まる明るさ（コースティクス）と、細い繊維のむら
  g = g.replace(' b=g;}', ' if(uTwo>.5){float ring=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*ring*(1.-smoothstep(.8,.95,g.b));g+=gw*.34*ring*(1.-smoothstep(.8,.95,g.b))*smoothstep(.1,.9,dot(e/max(r,.001),-normalize(vec2(-.4,.45)+uLit*3.)));}\n b=g;}');
  return g;
}
const AFTER = `if(eye>.5&&uTwo>.5){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411);
 c*=mix(vec3(1.),vec3(.62,.58,.72),smoothstep(1.4425,1.4525,vH.y)*.8);
 c*=mix(vec3(1.),vec3(.80,.76,.82),(1.-ir)*smoothstep(.0105,.0215,ex));
 c+=vec3(.20,.17,.16)*exp(-pow((vH.y-1.4318-ex*ex*9.)/.00075,2.))*smoothstep(.017,.006,ex);}`;
function patch(h) {
  h.root.traverse((m) => { const M = m.material; if (!m.isMesh || !M.fragmentShader || !M.fragmentShader.includes('if(eye>.5){float iris=') || M.userData.eyes) return; M.userData.eyes = 1;
    Object.assign(M.uniforms, { uEyeT: uT, uTwo, uPar, uLit, uC0: col[0], uC1: col[1], uC2: col[2], uC3: col[3] });
    let f = M.fragmentShader.replace('if(eye>.5){float iris=', source() + 'if(eye>.5){float iris=');
    const end = 'gs(vH.y-1.4340,.0040));}', i = f.indexOf(end); if (i >= 0) f = f.slice(0, i + end.length) + AFTER + f.slice(i + end.length); else console.warn('目の仕上げを差しこむ場所がない');
    M.fragmentShader = 'uniform float uEyeT,uTwo;uniform vec2 uPar,uLit;uniform vec3 uC0,uC1,uC2,uC3;\n' + f; M.needsUpdate = true; });
}

const now = () => men[st.who];
function step(dt) { const h = now().h; t += dt; h.set({ mode: 'run', hold: st.who === 'nagi', x: 0, y: h.w.lift, z: 0, yaw: 0, v: 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); h.w.step(dt, { v: 0, yaw: 0, hold: st.who === 'nagi' ? 1 : 0 }); }
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; }
  if (!now()) return;
  const eye = st.view === 'eye', H = now().h.head(), asp = w / h, yaw = -0.1 + st.drag, need = Math.max(eye ? 0.1 : 0.36, (eye ? 0.17 : 0.3) / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360), y = H.y + (eye ? 0.045 : 0.03);
  cam.aspect = asp; cam.position.set(H.x + Math.sin(yaw) * D, y, H.z + Math.cos(yaw) * D); cam.lookAt(H.x, y, H.z); cam.updateProjectionMatrix();
  uPar.value.set(clamp(-st.drag * 0.45, -0.3, 0.3) - 0.04, -0.03);
  uLit.value.set(st.light ? 0.16 * Math.sin(t * 1.1) : 0, st.light ? 0.07 * Math.cos(t * 1.7) : 0);
  gl.render(sc, cam);
}
function apply() {
  const W = WHO[st.who]; uT.value = W.k; uTwo.value = st.two ? 1 : 0; W.col.forEach((c, i) => col[i].value.set(...c));
  $('say').textContent = W.say;
  for (const [id, v] of [['who', st.who], ['ver', st.two ? '2' : '1'], ['views', st.view]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v);
  $('light').setAttribute('aria-pressed', st.light);
  for (const [who, o] of Object.entries(men)) o.h.root.visible = who === st.who;
  history.replaceState(null, '', `?who=${st.who}&v=${st.two ? 2 : 1}&view=${st.view}`);
}
function show(o) { Object.assign(st, o); apply(); }
$('who').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show({ who: b.dataset.v, drag: 0 }); });
$('ver').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show({ two: b.dataset.v === '2' }); });
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show({ view: b.dataset.v }); });
$('light').addEventListener('click', () => show({ light: !st.light }));
{ const cv = $('cv'); let p = null;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); p = e.clientX; });
  cv.addEventListener('pointermove', (e) => { if (p === null) return; st.drag = clamp(st.drag - (e.clientX - p) * 0.006, -0.8, 0.8); p = e.clientX; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => (p = null)); }
function frame(n) { requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (st.still || document.hidden || !now()) return; step(dt); draw(); }
window.__e = { st, step, draw, show };
apply();
(async () => {
  const [K, hero, wear] = await Promise.all([cast('frame.bin?v=14'), closet('wear-hero.bin?v=1'), closet('wear.bin?v=4')]), px = innerWidth < 800 ? 700 : 900;
  for (const who of Object.keys(WHO)) {
    const h = K.make(who); h.makeup('day'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0;
    h.w = who === 'nagi' ? hero.dress(h, HERO.nagi.at(-1), { px }) : wear.dress(h, LOOKS[who][0], { px });
    sc.add(h.root); men[who] = { h }; patch(h); const E = EYES[WHO[who].k]; editor(h)(E);
  }
  const want = st.who; for (const who of Object.keys(WHO)) { st.who = who; for (let i = 0; i < 90; i++) step(1 / 60); } st.who = want;
  apply(); $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); });
})().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
