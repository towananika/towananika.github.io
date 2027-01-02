// 筋肉の数字から、顔の点を動かす。表情ごとの絵や形は持たない。もとの顔が変わっても、目・まゆ・口の場所を形から測りなおすので、そのまま動く
// attach(h) → { move(A, o), follow(A) }。A＝list.js の列 { L, R }。o＝{ blink まばたき 0〜1、t いまの秒（なみだの流れ）、see 動く所を赤く見せる 0〜1 }
// ゲームの中では、h.set のあとに毎コマ follow(A) を呼ぶ（まばたきと視線は、alive.js の動きに足す）
// 動きの式：骨につく所から皮ふを引く筋肉（Waters 1987 の考え方）を、場所ごとの山（ガウス）で表す。まぶたをとじる向き（mb）と、口がひらく向き（ma）だけは、もとの形が持つ1点ずつの向きを、上と下に分けて筋肉1つずつの向きとして使う
import * as T from 'three';
import { NO, FACE } from './list.js';

const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, ga = (x, s) => Math.exp(-x * x / (2 * s * s)), mm = 0.001;
const CX = 1.38627, CZ = -0.02471, WIDE = 64, MO1 = 0.03; // 頭の大きさを変える時の中心、表のはば、形の向き（mb・ma）の大きさ
const N = Object.fromEntries(Object.entries(NO).filter(([, v]) => v < FACE)), USE = [N.frontM, N.frontL, N.corr, N.proc, N.palp, N.orb, N.nas, N.levL, N.zygm, N.zyg, N.can, N.bucc, N.dep, N.depL, N.ment, N.puck, N.ris, N.press, N.part, N.jaw, N.mass, N.puff], NU = USE.length;

// 筋肉ごとの、皮ふの動き [横（＋＝外）, 上, 前]（mm）。x は顔のまん中からの遠さ、M＝目じるし、k＝点の種類（0 肌、1 まつげ、2 まゆ、3 白目、4 口の中）、up・dn＝口がひらく時に上へ・下へ動く向き
function fields(M) {
  const { ex, ey, ew, eh, bi, bo, by, mx, my } = M, bw = bo - bi;
  const brow = (y, k) => (k === 2 ? 1 : ga(y - by, 0.010)), inn = (x) => 1 - ss(bi + bw * 0.12, bi + bw * 0.78, x), out = (x) => ss(bi + bw * 0.25, bi + bw * 0.8, x) * (1 - ss(bo, bo + 0.012, x) * 0.5);
  const cor = (x, y, s = 0.0085) => ga(x - mx, s) * ga(y - my, s), lip = (x, y) => (1 - ss(mx * 0.9, mx * 1.9, x)) * ga(y - my, 0.008), low = (x, y) => ga(x - ex, ew * 0.8) * ga(y - (ey - eh), 0.0060);
  return {
    frontM: (x, y, k) => [0, 8.8 * brow(y, k) * inn(x), 0],
    frontL: (x, y, k) => [0, 6.4 * brow(y, k) * out(x) + 2.2 * brow(y, k) * inn(x) * (k === 2 ? 1 : 0.6), 0],
    corr: (x, y, k) => [-4.6 * brow(y, k) * inn(x) * ss(0.002, 0.014, x), -6.3 * brow(y, k) * inn(x) + 1.0 * brow(y, k) * out(x), 0.7 * ga(x - 0.010, 0.006) * ga(y - by + 0.004, 0.007)],
    proc: (x, y, k) => [0, -3.4 * brow(y, k) * inn(x) - 1.6 * ga(x, 0.010) * ga(y - by + 0.010, 0.007), 0.5 * ga(x, 0.006) * ga(y - ey - 0.010, 0.006)],
    palp: (x, y, k) => [0, k === 2 ? -0.6 : 3.6 * low(x, y), 0],
    orb: (x, y, k) => { const c = ga(x - ex - 0.002, 0.019) * ga(y - (ey - eh - 0.012), 0.0100); return k === 2 ? [0, -0.9, 0] : [-0.5 * c, 5.2 * low(x, y) + 3.4 * c, 1.9 * c]; },
    nas: (x, y, k) => [0, (k === 2 ? -1.8 * inn(x) : 0) + 3.0 * ga(x - 0.010, 0.007) * ga(y - 1.407, 0.010) + 2.4 * ga(x - mx * 0.6, 0.007) * ga(y - my - 0.004, 0.005), 0.8 * ga(x - 0.008, 0.005) * ga(y - 1.425, 0.008)],
    levL: (x, y, k, up) => [up[0] * 0.4, up[1] * 0.95 + 1.4 * ga(x - 0.016, 0.009) * ga(y - my - 0.012, 0.008), up[2] * 0.6],
    zygm: (x, y) => [1.6 * cor(x, y, 0.007), 2.6 * ga(x - mx * 0.75, 0.006) * ga(y - my - 0.002, 0.006), 0],
    zyg: (x, y) => { const c = ga(x - mx, 0.0072 + 0.18 * mx) * ga(y - my, 0.0085), h = ga(x - 0.034, 0.013) * ga(y - 1.402, 0.011); return [5.6 * c + 0.8 * h, 5.2 * c - 0.3 * ga(x, mx * 0.55) * ga(y - my, 0.007) + 2.6 * h, -0.6 * c + 1.5 * h]; },
    can: (x, y) => { const c = cor(x, y, 0.0065); return [0.6 * c, 4.8 * c, 0]; },
    bucc: (x, y) => { const c = cor(x, y, 0.0065); return [2.6 * c, 0.3 * c, -1.6 * c]; },
    dep: (x, y) => { const c = cor(x, y, 0.0080); return [1.0 * c, -5.8 * c + 1.0 * ga(x, mx * 0.55) * ga(y - my, 0.007), 0]; },
    depL: (x, y, k, up, dn) => [dn[0] * 0.3, dn[1] * 0.45, dn[2] * 0.45],
    ment: (x, y) => [0, 2.8 * ga(x, 0.013) * ga(y - my + 0.012, 0.008) + 1.9 * ga(x, mx * 0.6) * ga(y - my + 0.001, 0.0045), 1.0 * ga(x, 0.010) * ga(y - my + 0.012, 0.007)],
    puck: (x, y) => { const c = lip(x, y); return [-x * 1000 * 0.42 * c, -(y - my) * 1000 * 0.10 * c, 3.0 * c]; },
    ris: (x, y) => { const c = cor(x, y, 0.0085); return [5.4 * c, -0.4 * c, -0.8 * c]; },
    press: (x, y) => { const c = lip(x, y); return [-x * 1000 * 0.05 * c, -(y - my) * 1000 * 0.42 * c, -1.0 * c]; },
    part: (x, y, k, up, dn) => [0, up[1] * 0.26 + dn[1] * 0.20, dn[2] * 0.2],
    jaw: (x, y, k, up, dn) => { const c = ss(my - 0.004, my - 0.028, y) * (1 - ss(0.040, 0.068, x)); return [dn[0] * 0.35 + up[0] * 0.2, Math.min(dn[1] * 1.12, -7.0 * c) + up[1] * 0.22, dn[2] * 0.95 - 0.9 * c]; },
    mass: (x, y) => { const c = ga(x - 0.052, 0.010) * ga(y - my - 0.004, 0.013), l = lip(x, y); return [1.1 * c, -(y - my) * 1000 * 0.25 * l, 0.6 * c]; },
    puff: (x, y) => { const c = ga(x - 0.036, 0.018) * ga(y - my - 0.007, 0.017); return [3.4 * c, 0.4 * c, 3.0 * c]; },
  };
}

const near = (a, i, r, g, b) => Math.abs(a.getX(i) * 255 - r) + Math.abs(a.getY(i) * 255 - g) + Math.abs(a.getZ(i) * 255 - b) < 9;
const swap = (s, a, b, what) => { if (!s.includes(a)) { console.warn('muscle/skin.js: 見つからない所', what); return s; } return s.replaceAll(a, b); };

export function attach(h) {
  const meshes = []; h.root.traverse((o) => { if (o.isMesh && o.geometry.attributes.mb && /uniform vec4 uMo/.test(o.material.vertexShader || '')) meshes.push(o); });
  const body = meshes.find((m) => /vec3 mime\(\)/.test(m.material.vertexShader) && !m.material.transparent), U = body && body.material.uniforms; if (!U || !U.uHead) return null; // 新しい頭のキャラだけ
  const hd = U.uHead.value, lo = U.uLo.value, sz = U.uSz.value, F = U.uAtF.value, A0 = body.geometry.attributes;
  // 1. 顔の点を集める（同じ場所の点は1つにする）
  const rows = [], at = new Map(), key = (G, i) => { const p = G.position.array, s = i * 3; return `${p[s]},${p[s + 1]},${p[s + 2]},${G.glow.array[i]},${G.shade.array[s + 1]}`; }, face = (G, i) => {
    if (Math.round(G.si.getX(i)) !== 5 || G.sway.getX(i) > 0.004) return -1; const k = near(G.shade, i, 240, 176, 164) ? 0 : near(G.shade, i, 255, 255, 255) ? 1 : near(G.shade, i, 220, 211, 220) ? 3 : near(G.shade, i, 200, 154, 154) ? 4 : -1; if (k < 0) return -1; const z = ((lo.z + G.position.getZ(i) * sz.z) - CZ) / hd + CZ, y = ((lo.y + G.position.getY(i) * sz.y) - CX) / hd + CX; return z < -0.045 || y < 1.335 ? -1 : k === 1 && y > 1.468 ? 2 : k; };
  const read = (G) => { const n = G.position.count, id = new Float32Array(n).fill(-1); for (let i = 0; i < n; i++) { const k = face(G, i); if (k < 0) continue; const q = key(G, i); let r = at.get(q); if (r === undefined) { r = rows.length; at.set(q, r); const g3 = (a) => [a.getX(i) * MO1 / hd, a.getY(i) * MO1 / hd, a.getZ(i) * MO1 / hd]; rows.push({ k, x: (lo.x + G.position.getX(i) * sz.x) / hd, y: ((lo.y + G.position.getY(i) * sz.y) - CX) / hd + CX, z: ((lo.z + G.position.getZ(i) * sz.z) - CZ) / hd + CZ, b: g3(G.mb), a: g3(G.ma), nz: G.normal.getZ(i) }); } id[i] = r; } return id; };
  const ids = new Map(); for (const m of meshes) if (!ids.has(m.geometry)) ids.set(m.geometry, read(m.geometry.attributes)); for (const [g, id] of ids) g.setAttribute('fid', new T.BufferAttribute(id, 1));
  // 2. 目じるしを、形から測る
  const L = (k, f = () => true) => rows.filter((r) => r.k === k && r.x > 0.004 && f(r)), span = (a, d) => [Math.min(...a.map((r) => r[d])), Math.max(...a.map((r) => r[d]))], wh = L(3), br = L(2), [e0, e1] = span(wh, 'x'), [y0, y1] = span(wh, 'y'), [b0, b1] = span(br, 'x'), inner = br.filter((r) => r.x < b0 + (b1 - b0) * 0.7), lips = L(0, (r) => Math.abs(r.y - F.x) < 0.006 && Math.abs(r.a[1]) < 0.0022 && r.a[0] > 0.0018), mx = lips.length ? lips.reduce((s, r) => s + r.x, 0) / lips.length : 0.0150;
  const M = { ex: (e0 + e1) / 2, ew: (e1 - e0) / 2, ey: (y0 + y1) / 2, eh: (y1 - y0) / 2, bi: b0, bo: b1, by: inner.reduce((s, r) => s + r.y, 0) / inner.length, mx, my: F.x + 0.0006 }, f = fields(M);
  // 3. 点ごとに、筋肉ごとの動きを計算しておく：D[点×筋肉] = [横, 上, 前]。顔の丸みにそって、前後にも動かす
  const skin = rows.filter((r) => r.k === 0 && r.z > -0.02 && r.nz > 0.15), zAt = (x, y) => { let a = 0, b = 0; for (const r of skin) { const d = (r.x - x) ** 2 + (r.y - y) ** 2 + 9e-6, w = 1 / (d * d); a += w * r.z; b += w; } return a / b; }, e = 0.005, n = rows.length, D = new Float32Array(n * NU * 3), mid = new Float32Array(n), side = new Uint8Array(n), hi = new Float32Array(n * 3), lw = new Float32Array(n * 3), arc = new Float32Array(n), yl = (U.uSeam.value.x || M.ey - 0.0116) - 0.0024; // yl＝下まぶたのふちの高さ
  rows.forEach((r, j) => { const x = Math.abs(r.x), s = r.x < 0 ? -1 : 1, wz = ss(-0.045, -0.005, r.z), lipz = r.k === 0 || r.k === 4; side[j] = s < 0 ? 1 : 0; mid[j] = 0.5 * (1 - ss(0, 0.004, x));
    const up = lipz && r.a[1] > 0 ? r.a.map((v, d) => v * (d ? 1 : s) / mm) : [0, 0, 0], dn = lipz && r.a[1] < 0 ? r.a.map((v, d) => v * (d ? 1 : s) / mm) : [0, 0, 0]; if (lipz && Math.abs(r.a[1]) < 0.0022) for (let d = 0; d < 3; d++) dn[d] = r.a[d] * (d ? 1 : s) / mm; // 口の角は、両方のまん中
    let zx = 0, zy = 0; if (r.z > 0.005 && r.k !== 3) { zx = cl((zAt(x + e, r.y) - zAt(x - e, r.y)) / (2 * e), -1.4, 1.4); zy = cl((zAt(x, r.y + e) - zAt(x, r.y - e)) / (2 * e), -1.2, 1.2); }
    USE.forEach((no, c) => { if (r.k === 3) return; const nm = Object.keys(N).find((q) => N[q] === no); if (r.k === 1 && nm !== 'palp' && nm !== 'orb') return; const v = f[nm](x, r.y, r.k, up, dn), o = (j * NU + c) * 3, slide = r.k !== 4 && !['jaw', 'depL', 'levL', 'part'].includes(nm); D[o] = v[0] * mm * wz; D[o + 1] = v[1] * mm * wz; D[o + 2] = (v[2] * mm + (slide ? zx * v[0] * mm + zy * v[1] * mm : 0)) * wz; });
    // まぶた：とじる時に下へ動く点＝上まぶた、上へ動く点＝下まぶた。白目は奥へ下がるだけ
    const t = r.b[1] <= 0 ? hi : lw; for (let d = 0; d < 3; d++) t[j * 3 + d] = r.b[d]; const u = (x - M.ex) / M.ew; arc[j] = r.k === 0 || r.k === 1 ? Math.max(0, 1 - u * u * 0.9) * (r.b[1] < -0.001 ? cl(-r.b[1] / 0.012) : r.k === 1 ? 1 : r.y < yl + 0.006 ? ss(yl - 0.014, yl - 0.001, r.y) : 0) : 0; });
  // 4. 毎コマの場所を入れる、小さな表（1点＝1ます）
  const H = Math.ceil(n / WIDE), tex = new Float32Array(WIDE * H * 4), map = new T.DataTexture(tex, WIDE, H, T.RGBAFormat, T.FloatType); map.magFilter = map.minFilter = T.NearestFilter; map.needsUpdate = true;
  const V = { uFmT: { value: map }, uFmLid: { value: 0 }, uFmArc: { value: new T.Vector2() }, uFmGap: { value: new T.Vector3() }, uFmFur: { value: new T.Vector4() }, uFmSm: { value: new T.Vector4() }, uFmTear: { value: new T.Vector3() }, uFmIris: { value: new T.Vector3() }, uFmSee: { value: 0 }, uFmHeat: { value: new T.Color('#ff5a3c') } };
  const MUS = `attribute float fid;uniform highp sampler2D uFmT;uniform float uFmLid;vec4 mus4(){if(fid<0.)return vec4(0.);int i=int(fid+.5);return texelFetch(uFmT,ivec2(i%${WIDE},i/${WIDE}),0);}\n`, MO = '(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)', LID = '(uLo.x+position.x*uSz.x<0.?uFmLid:uMo.x)';
  for (const m of meshes) { const mat = m.material; let v = mat.vertexShader, g = mat.fragmentShader; const toon = /vec3 mime\(\)/.test(v), solid = m === body || (toon && m.material.transparent);
    v = swap(v, MO, 'mus4().xyz', '顔の点'); if (toon) { v = v.replace(/vec3 mime\(\)\{/, 'vec3 mime(){return vec3(0.);}\nvec3 mimeOld(){'); v = swap(v, 'smoothstep(.021,.029,uMo.x)', `smoothstep(.021,.029,${LID})`, '目の玉'); v = v.replace(/float k=max\(uMo\.z,uMo\.y\)\/\.03/, 'float k=uFmGap.y').replace(/vMo=vec3\(o\.x,k,[^;]*;/, 'vMo=vec3(o.x,k,o.y-uFmGap.x+x2*uFmGap.z);'); v = 'uniform vec3 uFmGap;varying float vHot;' + v.replace(/void main\(\)\{/, 'void main(){vHot=mus4().w;'); }
    mat.vertexShader = MUS + v;
    if (solid) { g = swap(g, 'vec3 b=t.rgb,', 'vec3 b=vGw>.1&&vGw<.14?wet(iris(t.rgb)):vGw>.04&&vGw<.055?wet(t.rgb):t.rgb,', '瞳'); g = g.replace(/void main\(\)\{/, IRIS(M) + 'void main(){'); g = g.replace(/void main\(\)\{/, 'float lidM(){return vH.x<0.?uFmLid:uMo.x;}\nvoid main(){'); const i = g.indexOf('void main(){'); g = g.slice(0, i) + g.slice(i).replaceAll('uMo.x', 'lidM()'); g = swap(g, 'lidM()/.03)+.0010)discard', 'lidM()/.03)+.0010+(vH.x<0.?uFmArc.y:uFmArc.x)*max(0.,1.-u*u*.9))discard', 'まぶたの線');
      g = swap(g, 'vec2 q=vec2(a-uChkS.x', FOLD(M) + 'vec2 q=vec2(a-uChkS.x', 'しわ'); g = 'uniform float uFmLid,uFmSee;uniform vec2 uFmArc;uniform vec4 uFmFur,uFmSm;uniform vec3 uFmHeat,uFmTear,uFmIris;varying float vHot;' + g; g = g.replace(/gl_FragColor=vec4\(fogged\(clamp\(c,0\.,1\.\),vP\),1\.\);/, 'if(uFmSee>.01&&eye<.5)c=mix(c,mix(c*uFmHeat*1.25,uFmHeat,.35),uFmSee*.62*smoothstep(.04,1.,vHot));$&'); }
    else { const i = g.indexOf('void main(){'); g = g.slice(0, i).replace('uniform vec4 uMo;', 'uniform vec4 uMo;uniform float uFmLid;') + g.slice(i).replaceAll('uMo.x', '(vH.x<0.?uFmLid:uMo.x)'); }
    mat.fragmentShader = g; Object.assign(mat.uniforms, V); mat.needsUpdate = true; }

  // 上くちびるのふちの2点（まん中と、角の近く）：歯の下のふちを、いまの口の形にそわせる
  const rim = (x) => { let q = 0, best = 9; rows.forEach((r, j) => { if ((r.k !== 4 && r.k !== 0) || r.a[1] < 0.003 || Math.abs(r.y - my0) > 0.012 || r.z < 0.055) return; const d = r.y - my0 + Math.max(0, Math.abs(r.x - x) - 0.0012) * 6; if (d < best) { best = d; q = j; } }); return q; }, my0 = F.x, r0 = rim(0), r1 = rim(mx * 0.68);
  const w = new Float32Array(NU * 2), GAIN = USE.map((no) => (no === N.jaw || no === N.part ? 1 : 1)), lid = [0, 0];
  const got = { marks: M, points: n, V,
    // 1コマの顔。A＝{ L, R }
    move(A, o = {}) {
      const blink = cl(o.blink || 0), jaw = Math.max(A.L[N.jaw], A.R[N.jaw]), a2 = [0, 0], up2 = [0, 0], lo2 = [0, 0];
      USE.forEach((no, c) => { w[c] = A.L[no] * GAIN[c]; w[c + NU] = A.R[no] * GAIN[c]; });
      for (let s = 0; s < 2; s++) { const B = s ? A.R : A.L, joy = B[N.orb], c0 = cl(B[N.shut] + 0.30 * joy + 0.17 * B[N.palp] + 0.10 * B[N.nas] + 0.10 * B[N.corr] - 0.12 * B[N.lev]), c = c0 + (1 - c0) * ss(0.64, 0.80, c0), t = cl(Math.max(c, blink + c * (1 - blink)), 0, 1); lid[s] = t; up2[s] = t - 0.14 * B[N.lev] * (1 - t) * (1 - 0.6 * joy); lo2[s] = t; a2[s] = joy * ss(0.35, 1, t) * 0.0125 * ss(0.3, 0.9, joy); }
      // 口を結ぶ力と、あごを下げる力がぶつかる時は、あごが勝つ
      const free = 1 - 0.85 * cl(jaw * 2.2); for (const no of [N.press, N.ment, N.puff]) { const c = USE.indexOf(no); w[c] *= free; w[c + NU] *= free; }
      for (let j = 0; j < n; j++) { const s = side[j], own = s * NU, oth = NU - own, m = mid[j], p = j * 4; let x = 0, y = 0, z = 0, hot = 0;
        for (let c = 0; c < NU; c++) { const a = w[own + c], b = w[oth + c]; if (a < 0.003 && b < 0.003) continue; const i = (j * NU + c) * 3, q = a * (1 - m) + b * m, r = a * (1 - m) - b * m, dx = D[i], dy = D[i + 1], dz = D[i + 2]; x += dx * r; y += dy * q; z += dz * q; hot += (Math.abs(dx) + Math.abs(dy) + Math.abs(dz)) * q; }
        if (s) x = -x; const u = up2[s], l = lo2[s], i = j * 3; x += hi[i] * u + lw[i] * l; y += hi[i + 1] * u + lw[i + 1] * l + arc[j] * a2[s]; z += hi[i + 2] * u + lw[i + 2] * l;
        const heat = o.see ? hot + Math.abs(hi[i + 1]) * Math.abs(up2[s] - blink) : 0; tex[p] = x * hd; tex[p + 1] = y * hd; tex[p + 2] = z * hd; tex[p + 3] = heat / 0.005; }
      map.needsUpdate = true; const lift = Math.max(A.L[N.levL], A.R[N.levL]), part = Math.max(A.L[N.part], A.R[N.part]), gap = cl(jaw * 1.1 + lift * 0.8 + part * 0.5 + 0.5 * Math.max(A.L[N.depL], A.R[N.depL]));
      U.uMo.value.set(lid[0] * 0.03, 0, 0, 0); V.uFmLid.value = lid[1] * 0.03; V.uFmArc.value.set(a2[0], a2[1]); const q0 = rows[r0].y + tex[r0 * 4 + 1] / hd, q1 = rows[r1].y + tex[r1 * 4 + 1] / hd, x0 = rows[r0].x, x1 = rows[r1].x + tex[r1 * 4] / hd, bow = cl((q0 - q1) / Math.max(2e-5, x1 * x1 - x0 * x0), -40, 40); V.uFmGap.value.set(q0 - 0.0026 * gap + bow * x0 * x0, gap, bow); U.uOpen.value = ss(0.06, 0.26, gap); U.uFace.value.set(0, 0, 0, 0);
      V.uFmFur.value.set(cl((A.L[N.corr] + A.R[N.corr]) / 2), cl((A.L[N.nas] + A.R[N.nas]) / 2), cl((A.L[N.ment] + A.R[N.ment]) / 2) * free, 0); V.uFmSm.value.set(cl(0.7 * A.L[N.zyg] + 0.6 * A.L[N.levL] + 0.5 * A.L[N.bucc]), cl(0.7 * A.R[N.zyg] + 0.6 * A.R[N.levL] + 0.5 * A.R[N.bucc]), cl(A.L[N.orb]), cl(A.R[N.orb])); V.uFmIris.value.set(cl(Math.max(A.L[NO.pupL], A.R[NO.pupL]) - Math.max(A.L[NO.pupS], A.R[NO.pupS]), -1, 1), A.L[NO.glint], A.L[NO.dull]); V.uFmTear.value.set(A.L[NO.tear], A.R[NO.tear], o.t || 0); V.uFmSee.value = o.see || 0; } };
  // h.set のすぐあとに呼ぶ：もとのまばたきと視線はそのまま使い、筋肉の分を足す
  let red = 0, mark = U.uMark.value.z;
  got.iris = V.uFmIris.value;
  got.follow = (A, o = {}) => { const G = U.uGaze.value, { L: a, R: b } = A, x = a[N.eyeX] - b[N.eyeX], y = (a[N.eyeU] + b[N.eyeU]) / 2 - (a[N.eyeD] + b[N.eyeD]) / 2; G.x = cl(G.x / 0.0046 + x, -1, 1) * 0.0046; G.y = cl(G.y / 0.0030 + y, -1, 1) * 0.0030;
    got.move(A, { ...o, blink: Math.max(o.blink || 0, U.uMo.value.x / MO1) }); G.z = -0.007 * cl(Math.max(lid[0], lid[1]) * 2 - 1);
    if (U.uMark.value.z !== red) mark = U.uMark.value.z; red = U.uMark.value.z = mark + 0.55 * Math.max(a[NO.blush], b[NO.blush]); };
  return got;
}

// 筋肉が強く入った時だけ出る、細い影：まゆの間、鼻のつけ根、笑った時のほおの線、涙袋、あごの先。色は肌の影の色だけで、力が抜けると消える
const FOLD = (M) => `{float z0=0.;vec2 g=vec2(a-.0062-(y-${(M.by - 0.004).toFixed(4)})*.16,y-${(M.by - 0.003).toFixed(4)});z0+=uFmFur.x*uFmFur.x*.75*gs(g.x,.00085)*smoothstep(.0085,.0035,abs(g.y));z0+=uFmFur.y*.5*gs(y-1.4440-a*.25,.0009)*smoothstep(.009,.004,a);z0+=uFmFur.y*.35*gs(y-1.4395-a*.25,.0009)*smoothstep(.008,.004,a);
float sm=x>0.?uFmSm.x:uFmSm.y,ob=x>0.?uFmSm.z:uFmSm.w,t=(1.4035-y)/.020,nx=.0165+.0100*t+.0035*t*t+.002*sm;z0+=sm*sm*.13*gs(a-nx,.0013)*smoothstep(-.05,.25,t)*smoothstep(1.05,.6,t);
float ue=(a-${M.ex.toFixed(4)})/${(M.ew * 0.8).toFixed(4)};z0+=ob*.24*(1.-.7*clamp(lidM()/.03,0.,1.))*gs(y-(${(M.ey - M.eh - 0.0045).toFixed(4)}+ob*.0035+ue*ue*.004),.0010)*smoothstep(1.,.5,abs(ue));z0+=uFmFur.z*uFmFur.z*.40*gs(y-(${(M.my - 0.0098).toFixed(4)}-x*x*14.),.0011)*smoothstep(.0085,.004,a);
b*=mix(vec3(1.),vec3(.80,.55,.52),clamp(z0,0.,.85));
float tr=x>0.?uFmTear.x:uFmTear.y;if(tr>.02){float lo=${(M.ey - M.eh - 0.0016).toFixed(4)}+ob*.002+ue*ue*.0035,run=clamp(tr*2.-1.,0.,1.),tx=a-${(M.ex + 0.004).toFixed(4)}+(y-lo)*.10+.0006*sin(y*420.),ph=fract(uFmTear.z*.55+(x>0.?0.:.43)),dy=lo-.004-ph*.047,wl=.0007+.0003*sin(y*700.);
float st=run*smoothstep(wl+.0004,wl-.0002,abs(tx))*step(y,lo)*smoothstep(lo-.052*run-.004,lo-.052*run,y),q=length(vec2(tx,(y-dy)*(y>dy?.55:1.))),dr=run*smoothstep(.0023,.0018,q)*smoothstep(1.,.85,ph);
b=mix(b,vec3(.90,.96,1.),max(st*.62,dr*.88));b=mix(b,vec3(1.),dr*smoothstep(.0009,.0005,length(vec2(tx+.0006,y-dy-.0007))));}}`;
// 瞳：瞳孔の大きさは、もとの絵の読む場所を中心へよせて変える（絵は1枚のまま）。光の量と、なみだのゆれも、ここで足す
const IRIS = (M) => `vec3 wet(vec3 b){float u=(abs(vH.x)-${M.ex.toFixed(4)})/${M.ew.toFixed(4)},lo=${(M.ey - 0.0140).toFixed(4)}+u*u*.0060,tr=clamp(max(uFmTear.x,uFmTear.y)*2.,0.,1.);b=mix(b,vec3(1.,.80,.78),tr*.45*smoothstep(lo+.008,lo,vH.y));return mix(b,vec3(1.15),tr*smoothstep(.0017,.0007,abs(vH.y-lo-.0010-.0003*sin(uFmTear.z*3.+vH.x*300.))));}
vec3 iris(vec3 o){vec2 s=vec2(.0128,.0138),e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/s;float r=length(e),R=.39*(1.+uFmIris.x*(uFmIris.x>0.?.62:.52)),k=r<R?.39/R:(.39+(r-R)*(1.-.39)/(1.-R))/max(r,.001);vec2 d=e*(min(k,3.)-1.)*s*vec2(vH.x<0.?-1.:1.,1.),hx=dFdx(vH.xy),hy=dFdy(vH.xy);float de=hx.x*hy.y-hx.y*hy.x,te=max(uFmTear.x,uFmTear.y);
vec3 b=o;if(r<1.&&abs(uFmIris.x)>.01&&abs(de)>1e-14){vec2 q=vec2(d.x*hy.y-d.y*hy.x,hx.x*d.y-hx.y*d.x)/de;b=texture2D(map,vU+q.x*dFdx(vU)+q.y*dFdy(vU)).rgb;float w=smoothstep(.70,.85,min(o.r,min(o.g,o.b))),w2=smoothstep(.70,.85,min(b.r,min(b.g,b.b)));b=mix(b,o,max(w,w2));if(w2>w)b=mix(b,o,.6);}
float lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.55,.85,min(b.r,min(b.g,b.b)));b=mix(b,vec3(.30,.24,.25)+b*.12,uFmIris.z*wh*.85);b=mix(b,vec3(lu)*.72,uFmIris.z*.45);
vec2 p=vec2(vH.x<0.?-e.x:e.x,e.y);float g=max(uFmIris.y,te*.8),wv=te*.05*sin(uFmTear.z*7.+p.x*9.);b+=g*vec3(.34,.27,.20)*smoothstep(.95,.55,r)*smoothstep(.05,-.75,e.y+wv);
float sp=smoothstep(.17,.12,length((p-vec2(-.42,-.42+wv))*vec2(1.,1.15)))+smoothstep(.10,.06,length(p-vec2(.10,-.62-wv)));b=mix(b,vec3(1.),clamp(sp,0.,1.)*g);return b;}\n`;
