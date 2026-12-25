// 部屋の明るさ：窓から見える空の広さを、部屋の中のます目ごとに先に計算しておく（窓のそばは明るく、奥とすみは暗く）
import * as THREE from 'three';
import { FLOOR, wx, wz } from './house.js';
export const U = { uVol: { value: null }, uMin: { value: new THREE.Vector3() }, uSize: { value: new THREE.Vector3(1, 1, 1) }, uIn: { value: 1 }, uWarm: { value: 0 } };
export function hook(m) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform highp sampler3D uVol; uniform vec3 uMin, uSize; uniform float uIn, uWarm;')
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
      { vec3 q = (vWP + vWN * .17 - uMin) / uSize; if (all(greaterThan(q, vec3(0.))) && all(lessThan(q, vec3(1.)))) { vec4 v = texture(uVol, q); vec3 d = v.gba * 2. - 1.; float e = v.r * .62 + max(0., dot(d, normalize(vWN)) * .5 + v.r * .12);
        vec3 k = vec3(1.0, .955, .885) * (.2 + uWarm * v.r * .5) + vec3(1.03, .99, .925) * e * 1.25; reflectedLight.indirectDiffuse *= mix(vec3(1.4), k, uIn); reflectedLight.indirectSpecular *= mix(1., min(1., .15 + e), uIn); } }`);
  };
  m.customProgramCacheKey = () => 'indoor1';
}
export function bake(P) {
  const [bx, bn, bw, bd] = P.box, pad = .5, X0 = bx - pad, N0 = bn - pad, W = bw + pad * 2, D = bd + pad * 2, H = 3.9, C = .26, nx = Math.ceil(W / C), nn = Math.ceil(D / C), ny = 11, dx = W / nx, dn = D / nn, dy = H / ny;
  const inside = (x, n) => P.found.some(([a, b, w, d]) => x > a && x < a + w && n > b && n < b + d), wins = [], segs = [];
  for (const w of P.ext) { const [x0, n0, x1, n1] = w.p, L = Math.hypot(x1 - x0, n1 - n0), ux = (x1 - x0) / L, un = (n1 - n0) / L; segs.push({ p: w.p, o: w.o }); for (const o of w.o) { const k = Math.max(1, Math.round((o.b - o.a) / .8)), a = (o.b - o.a) / k, m = o.z1 - o.z0 > 1.3 ? 2 : 1, h = (o.z1 - o.z0) / m; for (let i = 0; i < k; i++) for (let j = 0; j < m; j++) wins.push({ x: x0 + ux * (o.a + a * (i + .5)), n: n0 + un * (o.a + a * (i + .5)), z: o.z0 + h * (j + .5), A: a * h * (o.t === 'entry' ? .8 : .72), ix: -un, in: ux, own: segs.length - 1 }); } }
  for (const w of P.inn) segs.push({ p: w.p, o: w.o });
  const block = (x, n, z, q) => { const rx = q.x - x, rn = q.n - n; for (let i = 0; i < segs.length; i++) { if (i === q.own) continue; const [a, b, c, d] = segs[i].p, sx = c - a, sn = d - b, k = rx * sn - rn * sx; if (Math.abs(k) < 1e-6) continue; const t = ((a - x) * sn - (b - n) * sx) / k, u = ((a - x) * rn - (b - n) * rx) / k; if (t <= .001 || t >= .999 || u < 0 || u > 1) continue; const s = u * Math.hypot(sx, sn), y = z + (q.z - z) * t; if (!segs[i].o.some(o => s > o.a && s < o.b && y > o.z0 && y < o.z1)) return true; } return false; };
  const N = nx * nn * ny, S = new Float32Array(N), V = new Float32Array(N * 3), I = new Uint8Array(nx * nn), id = (i, k, j) => (j * ny + k) * nx + i;   // 奥行き＝北から南（世界の z）
  for (let j = 0; j < nn; j++) for (let i = 0; i < nx; i++) {
    const x = X0 + (i + .5) * dx, n = N0 + D - (j + .5) * dn; if (!inside(x, n)) continue; I[j * nx + i] = 1;
    for (let k = 0; k < ny; k++) { const z = (k + .5) * dy; let s = 0, vx = 0, vy = 0, vz = 0; for (const q of wins) { const a = x - q.x, b = n - q.n, c = z - q.z, r2 = a * a + b * b + c * c, r = Math.sqrt(r2), co = (a * q.ix + b * q.in) / r; if (co <= 0 || block(x, n, z, q)) continue; const w = Math.min(1.6, q.A * co / (r2 + .15)) * (c < 0 ? 1.15 : .8); s += w; vx -= w * a / r; vy -= w * c / r; vz += w * b / r; } const o = id(i, k, j); S[o] = s; V[o * 3] = vx; V[o * 3 + 1] = vy; V[o * 3 + 2] = vz; }
  }
  // 外の、かべに近いますは、となりの部屋の値をうつす
  const near = new Uint8Array(I); for (let pass = 0; pass < 2; pass++) { const J = new Uint8Array(near); for (let j = 0; j < nn; j++) for (let i = 0; i < nx; i++) { if (J[j * nx + i]) continue; const L = []; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = i + a, q = j + b; if (p >= 0 && q >= 0 && p < nx && q < nn && J[q * nx + p]) L.push([p, q]); } if (!L.length) continue; near[j * nx + i] = 1; for (let k = 0; k < ny; k++) { const o = id(i, k, j); for (const [p, q] of L) { const u = id(p, k, q); S[o] += S[u] / L.length; for (let c = 0; c < 3; c++) V[o * 3 + c] += V[u * 3 + c] / L.length; } } } }
  // はね返りの光：まわりとならした値を足す
  let B = Float32Array.from(S); for (let pass = 0; pass < 6; pass++) { const Q = new Float32Array(N); for (let j = 0; j < nn; j++) for (let k = 0; k < ny; k++) for (let i = 0; i < nx; i++) { if (!near[j * nx + i]) continue; let s = 0, c = 0; for (const [a, b, e] of [[0, 0, 0], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const p = i + a, q = k + b, r = j + e; if (p < 0 || q < 0 || r < 0 || p >= nx || q >= ny || r >= nn || !near[r * nx + p]) continue; s += B[id(p, q, r)]; c++; } Q[id(i, k, j)] = s / c; } B = Q; }
  const px = new Uint8Array(N * 4); for (let j = 0; j < nn; j++) for (let k = 0; k < ny; k++) for (let i = 0; i < nx; i++) { const o = id(i, k, j), e = near[j * nx + i], s = e ? 1 - Math.exp(-(S[o] * .5 + B[o] * .75)) : 1; px[o * 4] = s * 255; for (let c = 0; c < 3; c++) { const v = e ? V[o * 3 + c] : 0; px[o * 4 + 1 + c] = 127.5 + 127 * Math.tanh(v * .8); } }
  const t = new THREE.Data3DTexture(px, nx, ny, nn); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  U.uVol.value?.dispose(); U.uVol.value = t; U.uMin.value.set(wx(X0), FLOOR, wz(N0 + D)); U.uSize.value.set(W, H, D);
}
