// 瞳のデザインの型を、ネセマの同じ顔に入れて見くらべるページ（eyes.html）。色は同じ茶にして、形と描き方だけを変える
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { cast } from './hero.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { EYES, GLSL } from './eyes-types.js';

const $ = (i) => document.getElementById(i), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), Q = new URLSearchParams(location.search);
const VIEW = { eye: 1.6, face: 1.15, body: 0 };
const st = { k: clamp((+Q.get('k') || 2) - 1, 0, EYES.length - 1), view: 'eye', near: 1.6, yaw: -0.14, pitch: 0.01, zoom: 1, back: true };
const uT = { value: 0 };
let now = null, edit = null, t = 0, last = 0;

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
function patch(h) {
  h.root.traverse((m) => { const M = m.material; if (!m.isMesh || !M.fragmentShader || !M.fragmentShader.includes('if(eye>.5){float iris=') || M.userData.eyes) return; M.userData.eyes = 1;
    M.uniforms.uEyeT = uT; M.fragmentShader = 'uniform float uEyeT;\n' + M.fragmentShader.replace('if(eye>.5){float iris=', GLSL + 'if(eye>.5){float iris='); M.needsUpdate = true; });
}

function apply() {
  const E = EYES[st.k]; uT.value = st.k; if (edit) edit(E);
  $('what').textContent = `${st.k + 1}. ${E.name}`; $('nth').textContent = E.who; $('say').textContent = E.say; $('small').textContent = E.small; $('how').textContent = E.how;
  history.replaceState(null, '', '?k=' + (st.k + 1));
}
const step = (dt) => { t += dt; now.set({ mode: 'run', hold: true, x: 0, y: now.w.lift, z: 0, yaw: 0, v: 0, vy: 0, bank: 0, pitch: 0, tilt: 0, surf: 0, coast: false }, t, dt); now.w.step(dt, { v: 0, yaw: 0, hold: 1 }); };
function aim(near, yaw, asp) {
  const H = now.head(), k = Math.min(1, near), e = Math.max(0, near - 1), y = 0.8 * (1 - k) + (H.y + 0.02 + 0.025 * e) * k, need = Math.max(1.86 * (1 - k) + (0.36 - 0.27 * e) * k, (1.02 * (1 - k) + (0.30 - 0.15 * e) * k) / asp), D = need / 2 / Math.tan(cam.fov * Math.PI / 360) * st.zoom, x = H.x * k, z = H.z * k, c = Math.cos(st.pitch);
  cam.aspect = asp; cam.position.set(x + Math.sin(yaw) * c * D, y + Math.sin(st.pitch) * D, z + Math.cos(yaw) * c * D); cam.lookAt(x, y, z); cam.updateProjectionMatrix();
}
let mini = 0;
function draw() {
  const w = $('stage').clientWidth, h = $('stage').clientHeight, r = Math.min(2, devicePixelRatio || 1);
  if (gl.domElement.width !== Math.floor(w * r) || gl.domElement.height !== Math.floor(h * r)) { gl.setPixelRatio(r); gl.setSize(w, h, false); U.uRes.value.set(w / 2, h / 2); U.uPx.value = 0.62; mini = 0; }
  if (!now) return;
  // 小さい画面での見え方：顔を 64px で描いて、右下に置く（ときどき）
  if (--mini < 0) { mini = 20; const c = $('tiny'), n = 64 * r; aim(1.3, -0.08, 1); gl.render(sc, cam); c.width = c.height = n; const s = Math.min(gl.domElement.width, gl.domElement.height); c.getContext('2d').drawImage(gl.domElement, (gl.domElement.width - s) / 2, (gl.domElement.height - s) / 2, s, s, 0, 0, n, n); }
  aim(st.near, st.yaw, w / h); gl.render(sc, cam);
}
function turn(d) { st.k = (st.k + d + EYES.length) % EYES.length; mini = 0; apply(); }
function view(v) { st.view = v; st.zoom = 1; st.back = true; for (const b of $('views').children) b.setAttribute('aria-pressed', b.dataset.v === v); }
$('prev').addEventListener('click', () => turn(-1)); $('next').addEventListener('click', () => turn(1));
$('views').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) view(b.dataset.v); });
$('list').innerHTML = EYES.map((E, i) => `<li><button type="button" data-k="${i}"><b>${i + 1}. ${E.name}</b><span>${E.say}</span></button></li>`).join('');
$('list').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; st.k = +b.dataset.k; mini = 0; apply(); scrollTo({ top: 0, behavior: 'smooth' }); });
{ const cv = $('cv'); let p = null;
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); p = [e.clientX, e.clientY]; st.back = false; });
  cv.addEventListener('pointermove', (e) => { if (!p) return; st.yaw = clamp(st.yaw - (e.clientX - p[0]) * 0.006, -1.2, 1.2); p = [e.clientX, e.clientY]; });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => (p = null));
  addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); }); }
function frame(n) { if (!st.still) requestAnimationFrame(frame); const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; if (document.hidden || !now) return; const a = 1 - Math.exp(-dt * 8); st.near += (VIEW[st.view] - st.near) * a; if (st.back) st.yaw += (-0.14 - st.yaw) * a; draw(); }
window.__e = { st, step, draw, apply, view, VIEW, get now() { return now; } };
apply();
(async () => {
  const [K, C] = await Promise.all([cast('frame.bin?v=12'), closet('wear-hero.bin?v=1')]), h = K.make('nagi'); h.makeup('day'); h.look.uInk.value.setRGB(0.14, 0.2, 0.29); h.look.uTint.value = 1; h.look.uMus.value = 0;
  h.w = C.dress(h, HERO.nagi.at(-1), { px: innerWidth < 800 ? 700 : 900 }); now = h; sc.add(h.root); edit = editor(h); patch(h); apply(); for (let i = 0; i < 150; i++) step(1 / 60); // くらべやすいように、この姿勢で止める
  $('msg').hidden = true; draw(); requestAnimationFrame((n) => { last = n; frame(n); });
})().catch((e) => { console.error(e); $('msg').textContent = '読みこめませんでした。開き直してください'; });
