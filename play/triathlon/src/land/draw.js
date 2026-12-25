// 基本地図を2Dのキャンバスに1回だけ描く：paint(canvas, after(20), { px: 1m を何ピクセルで描くか })。返り＝{ X, Z }（世界の m → 絵のピクセル）
// 描き直すのは大きさか年が変わった時だけ。動かす時は、この絵を動かす・のばすだけにすると軽い。出典（base.js の CREDIT）を画面に出すこと
'use strict';
import { BASE as B, high } from './base.js';

export function paint(cv, A, o = {}) {
  const px = o.px || 1, W = cv.width = Math.round((B.nx - 1) * B.st * px), H = cv.height = Math.round((B.nz - 1) * B.st * px), c = cv.getContext('2d'), X = (x) => (x - B.x0) * px, Z = (z) => (z - B.z0) * px, q = 4;
  // 高さの色：4m ごとに塗った小さな絵を、のばして使う
  const g = document.createElement('canvas'), w = g.width = (B.nx - 1) * B.st / q, h = g.height = (B.nz - 1) * B.st / q, k = g.getContext('2d'), im = k.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = B.x0 + (i + 0.5) * q, z = B.z0 + (j + 0.5) * q, y = high(x, z), s = (high(x + 4, z + 4) - high(x - 4, z - 4)) * -9; im.data.set(y < B.sea ? [118 + y * 9, 170 + y * 8, 196 + y * 5, 255] : [164 + s - y * 2, 184 + s - y, 132 + s - y * 2, 255], (j * w + i) * 4); } k.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(g, 0, 0, W, H);
  const path = (p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(X(p[i]), Z(p[i + 1])); }; c.lineJoin = 'round';
  c.strokeStyle = '#e6d8b4'; c.lineWidth = 14 * px; for (const p of B.coast) { path(p); c.stroke(); } c.lineWidth = 6 * px; for (const p of B.river) { path(p); c.closePath(); c.stroke(); } // 砂
  c.fillStyle = c.strokeStyle = '#7fb0c4'; for (const p of [...B.river, ...B.pond]) { path(p); c.fill(); } c.lineWidth = 2 * px; for (const p of B.stream) { path(p); c.stroke(); }
  c.strokeStyle = 'rgba(120,116,110,.7)'; for (const b of A.bits) { c.lineWidth = b[4] * px; c.beginPath(); c.moveTo(X(b[0]), Z(b[1])); c.lineTo(X(b[2]), Z(b[3])); c.stroke(); }
  for (const [x, z, w2, d, a, wall] of A.pads) { c.save(); c.translate(X(x), Z(z)); c.scale(px, px); c.rotate(-a); c.fillStyle = 'rgba(190,182,166,.9)'; c.fillRect(-w2 / 2, -d / 2, w2, d); if (wall > 0.6) { c.strokeStyle = '#6f675c'; c.lineWidth = 1; c.strokeRect(-w2 / 2, -d / 2, w2, d); } c.restore(); }
  c.fillStyle = 'rgba(74,116,66,.85)'; for (const [x, z, y] of A.trees) { c.beginPath(); c.arc(X(x), Z(z), y * 0.32 * px, 0, 7); c.fill(); }
  return { X, Z };
}
