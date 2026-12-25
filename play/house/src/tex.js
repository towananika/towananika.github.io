// 絵のファイルを使わず、その場で作る模様（木・瓦・しっくい・葉など）
import * as THREE from 'three';

export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cv(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const g = v => `rgb(${v | 0},${v | 0},${v | 0})`;

function speckle(x, w, h, r, n, a, lo, hi, s = 2) {
  for (let i = 0; i < n; i++) { x.globalAlpha = a * r(); x.fillStyle = g(lo + (hi - lo) * r()); const q = 1 + r() * s; x.fillRect(r() * w, r() * h, q, q); }
  x.globalAlpha = 1;
}
function grain(x, x0, y0, w, h, r, base, vertical) {
  x.save(); x.beginPath(); x.rect(x0, y0, w, h); x.clip();
  x.fillStyle = g(base); x.fillRect(x0, y0, w, h);
  for (let i = 0; i < 26; i++) {
    x.globalAlpha = .05 + r() * .1; x.strokeStyle = r() < .7 ? g(base - 60) : g(255); x.lineWidth = .6 + r() * 1.6; x.beginPath();
    const p = r(), am = 1 + r() * 3, f = .01 + r() * .02;
    for (let t = 0; t <= 1.001; t += .1) {
      const a = vertical ? x0 + p * w + Math.sin(t * h * f + i) * am : x0 + t * w, b = vertical ? y0 + t * h : y0 + p * h + Math.sin(t * w * f + i) * am;
      t ? x.lineTo(a, b) : x.moveTo(a, b);
    }
    x.stroke();
  }
  x.restore();
}
// どれも「明るさだけ」の模様。色は材料の側でかける。size = 1枚が何メートルか
const DRAW = {
  floor(x, w, h, r) { const n = 8, ph = h / n; for (let i = 0; i < n; i++) { const off = r() * w; for (let k = -2; k < 3; k++) { const x0 = off + k * w * .5 - w * .1; grain(x, x0, i * ph, w * .5 + 1, ph, r, 236 + r() * 16, false); x.fillStyle = 'rgba(0,0,0,.24)'; x.fillRect(x0, i * ph, 1.2, ph); } x.fillStyle = 'rgba(0,0,0,.24)'; x.fillRect(0, i * ph, w, 1.2); } },
  ceil(x, w, h, r) { const n = 12, ph = h / n; for (let i = 0; i < n; i++) { grain(x, 0, i * ph, w, ph, r, 238 + r() * 10, false); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(0, i * ph, w, 1.4); } },
  boards(x, w, h, r) { const n = 8, pw = w / n; for (let i = 0; i < n; i++) { grain(x, i * pw, 0, pw, h, r, 212 + r() * 38, true); x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(i * pw, 0, 2.5, h); } },
  deck(x, w, h, r) { const n = 8, ph = h / n; for (let i = 0; i < n; i++) { grain(x, 0, i * ph, w, ph, r, 210 + r() * 40, false); x.fillStyle = 'rgba(0,0,0,.7)'; x.fillRect(0, i * ph, w, 3); } },
  wood(x, w, h, r) { grain(x, 0, 0, w, h, r, 238, false); grain(x, 0, 0, w, 0, r, 238, false); },
  plaster(x, w, h, r) { x.fillStyle = g(244); x.fillRect(0, 0, w, h); speckle(x, w, h, r, 5000, .16, 190, 255, 3); },
  brick(x, w, h, r) { x.fillStyle = g(205); x.fillRect(0, 0, w, h); const n = 12, bh = h / n, m = 6, bw = w / m; for (let i = 0; i < n; i++) for (let k = -1; k < m; k++) { x.fillStyle = g(185 + r() * 70); x.fillRect(k * bw + (i % 2 ? bw / 2 : 0) + 2, i * bh + 2, bw - 4, bh - 4); } speckle(x, w, h, r, 5000, .18, 120, 255, 2); },
  tile(x, w, h, r) { const n = 6, m = 6, bh = h / n, bw = w / m; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) { const v = 205 + r() * 40, gr = x.createLinearGradient(k * bw, 0, (k + 1) * bw, 0); gr.addColorStop(0, g(v * .55)); gr.addColorStop(.25, g(v)); gr.addColorStop(.6, g(v * .92)); gr.addColorStop(1, g(v * .5)); x.fillStyle = gr; x.fillRect(k * bw, i * bh, bw, bh); const s = x.createLinearGradient(0, i * bh, 0, (i + 1) * bh); s.addColorStop(0, 'rgba(0,0,0,.6)'); s.addColorStop(.18, 'rgba(0,0,0,0)'); s.addColorStop(.86, 'rgba(255,255,255,.12)'); s.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = s; x.fillRect(k * bw, i * bh, bw, bh); } },
  seam(x, w, h, r) { x.fillStyle = g(236); x.fillRect(0, 0, w, h); speckle(x, w, h, r, 1500, .06, 160, 255, 3); for (let k = 0; k < 4; k++) { const a = k * w / 4; x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(a, 0, 3, h); x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(a + 3, 0, 4, h); } },
  sod(x, w, h, r) { x.fillStyle = g(190); x.fillRect(0, 0, w, h); speckle(x, w, h, r, 9000, .5, 110, 255, 3); },
  stone(x, w, h, r) { x.fillStyle = g(150); x.fillRect(0, 0, w, h); const n = 4; for (let i = 0; i < n; i++) { let a = 0; const o = r() * .3; for (const f of [.3 + o * .3, .38 - o * .3, .32]) { x.fillStyle = g(205 + r() * 45); x.beginPath(); x.roundRect(a * w + 2, i * h / n + 2, f * w - 4, h / n - 4, 8); x.fill(); a += f; } } speckle(x, w, h, r, 7000, .14, 110, 255, 3); },
  tatami(x, w, h, r) { x.fillStyle = g(232); x.fillRect(0, 0, w, h); for (let i = 0; i < h; i += 2) { x.fillStyle = `rgba(0,0,0,${.05 + r() * .09})`; x.fillRect(0, i, w, 1); } x.fillStyle = 'rgba(20,50,40,.75)'; x.fillRect(0, 0, w, 7); x.fillRect(0, h / 2, w, 7); },
  ground(x, w, h, r) { x.fillStyle = g(218); x.fillRect(0, 0, w, h); speckle(x, w, h, r, 14000, .34, 140, 255, 4); },
  cloth(x, w, h, r) { x.fillStyle = g(240); x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 3) { x.fillStyle = `rgba(0,0,0,${r() * .09})`; x.fillRect(i, 0, 1.5, h); x.fillStyle = `rgba(0,0,0,${r() * .09})`; x.fillRect(0, i, w, 1.5); } },
  asphalt(x, w, h, r) { x.fillStyle = g(214); x.fillRect(0, 0, w, h); speckle(x, w, h, r, 12000, .3, 130, 255, 2); },
};
const cache = {};
export function canvasOf(name) {
  if (cache[name]) return cache[name];
  const s = 512, c = cv(s); DRAW[name](c.getContext('2d'), s, s, rng(name.length * 977 + name.charCodeAt(0)));
  return cache[name] = c;
}
const tcache = {};
export function tex(name, size) {
  const k = name + size; if (tcache[k]) return tcache[k];
  const t = new THREE.CanvasTexture(canvasOf(name)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / size, 1 / size); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return tcache[k] = t;
}
// 見本（ボタンの絵）
export function swatch(name, color, px = 88) {
  const c = cv(px), x = c.getContext('2d'); x.fillStyle = color; x.fillRect(0, 0, px, px);
  if (name) { x.globalCompositeOperation = 'multiply'; x.drawImage(canvasOf(name), 0, 0, 330, 330, 0, 0, px, px); }
  return c.toDataURL('image/jpeg', .85);
}
// 葉のかたまり（透明つき）
export function leafTex(kind) {
  const s = 256, c = cv(s), x = c.getContext('2d'), r = rng(kind.length * 31 + 7);
  const n = kind === 'needle' ? 150 : kind === 'bloom' ? 46 : 58;
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * s * .39, px = s / 2 + Math.cos(a) * d, py = s / 2 + Math.sin(a) * d, v = 165 + r() * 90;
    x.save(); x.translate(px, py); x.rotate(kind === 'needle' ? a + (r() - .5) : r() * 6.283); x.fillStyle = g(v);
    if (kind === 'needle') { x.fillRect(-2, -20, 4, 40); }
    else if (kind === 'bloom') { for (let k = 0; k < 5; k++) { x.rotate(1.2566); x.beginPath(); x.ellipse(0, 9, 6.5, 9.5, 0, 0, 7); x.fill(); } x.fillStyle = g(150); x.beginPath(); x.arc(0, 0, 3, 0, 7); x.fill(); }
    else { x.beginPath(); x.moveTo(0, -19); x.quadraticCurveTo(13, -2, 0, 19); x.quadraticCurveTo(-13, -2, 0, -19); x.fill(); }
    x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function softDot() { const c = cv(64), x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.4, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; }
// 水面の波（つなぎ目なしの法線）
export function waveNormal() {
  const s = 256, d = new Uint8Array(s * s * 4), r = rng(5), w = [];
  for (let i = 0; i < 22; i++) w.push([Math.round((r() - .5) * 18), Math.round((r() - .5) * 18), r() * 6.28, .3 + r()]);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { let a = 0, b = 0; for (const [kx, ky, p, m] of w) { const c = Math.cos((kx * i + ky * j) / s * 6.28319 + p) * m; a += c * kx; b += c * ky; } const k = (j * s + i) * 4; d[k] = 128 + Math.max(-127, Math.min(127, a * 2.1)); d[k + 1] = 128 + Math.max(-127, Math.min(127, b * 2.1)); d[k + 2] = 255; d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, s, s); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
// 床のすみの、やわらかい影（家具と壁のまわり）。rects は家の間取りの座標
export function floorAO(x0, n0, w, d, walls, rects) {
  const W = 192, H = Math.round(W * d / w); let a = new Float32Array(W * H);
  const put = (r, v) => { for (let j = Math.max(0, Math.floor((r[1] - n0) / d * H)); j < Math.min(H, Math.ceil((r[3] - n0) / d * H)); j++) for (let i = Math.max(0, Math.floor((r[0] - x0) / w * W)); i < Math.min(W, Math.ceil((r[2] - x0) / w * W)); i++) a[j * W + i] = Math.max(a[j * W + i], v); };
  walls.forEach(r => put(r, 1)); rects.forEach(r => put(r, .85));
  const out = new Float32Array(W * H);
  for (const [R, m] of [[4, .5], [12, .5]]) { let b = a; for (let p = 0; p < 2; p++) b = blur(b, W, H, R); for (let i = 0; i < out.length; i++) out[i] += b[i] * m; }
  const px = new Uint8Array(W * H * 4); for (let i = 0; i < W * H; i++) { const v = 255 * Math.max(.3, 1 - out[i] * 1.05) * .86; px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v; px[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(px, W, H); t.magFilter = t.minFilter = THREE.LinearFilter; t.channel = 1; t.needsUpdate = true; return t;
}
function blur(a, W, H, R) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), n = 2 * R + 1;
  for (let j = 0; j < H; j++) { let s = 0; for (let i = -R; i <= R; i++) s += a[j * W + Math.min(W - 1, Math.max(0, i))]; for (let i = 0; i < W; i++) { t[j * W + i] = s / n; s += a[j * W + Math.min(W - 1, i + R + 1)] - a[j * W + Math.max(0, i - R)]; } }
  for (let i = 0; i < W; i++) { let s = 0; for (let j = -R; j <= R; j++) s += t[Math.min(H - 1, Math.max(0, j)) * W + i]; for (let j = 0; j < H; j++) { o[j * W + i] = s / n; s += t[Math.min(H - 1, j + R + 1) * W + i] - t[Math.max(0, j - R) * W + i]; } }
  return o;
}
export function wallAO() { const H = 64, d = new Uint8Array(H * 4); for (let i = 0; i < H; i++) { const y = i / H * 3.2, v = 255 * .86 * (1 - .34 * Math.exp(-y * 3.2)); d.set([v, v, v, 255], i * 4); } const t = new THREE.DataTexture(d, 1, H); t.magFilter = t.minFilter = THREE.LinearFilter; t.channel = 1; t.needsUpdate = true; return t; }
