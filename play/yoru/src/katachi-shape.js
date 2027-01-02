// 形の型の見本：頭身・脚の長さ・目・あご・髪・ケープの長さ・飾りを変える。見るページ（katachi.js）だけで使う
import * as T from 'three';
const PLAIN = (L) => { L.wear.find(([n]) => n === 'cape')[1].print = []; return L; };
const RICH = (L) => { const cape = L.wear.find(([n]) => n === 'cape')[1]; cape.print = [{ p: 'ripple', g: 0.1, c: '#f4fdfd', c2: '#4f97a4', c3: '#ffffff' }, ...cape.print]; const knit = L.wear.find(([n]) => n === 'knit')[1]; knit.print = [...[].concat(knit.print || []), { p: 'dots', g: 0.03, w: 0.003, c: '#8fd3e0' }]; return L; };
export const TYPES = {
  1: { say: 'すっきりリアル寄り：7.5頭身、目は小さめ、あごまでの短い髪。', look: PLAIN, head: 0.95, leg: 1.035, k: 0.988, eye: [0.86, 0.70, 0.03], chin: 1.08, hair: { c: [-2.9, -2.3, -1.7, -1.1, 1.1, 1.7, 2.3, 2.9], pull: 0.5, out: [-0.14, -0.24], cut: 0.12 } },
  2: { say: 'いまに近い標準：7.3頭身、いまのネセマのまま。', look: (L) => L },
  3: { say: '華やかアニメ：7頭身、大きな目、長く広がる髪、飾り多め。', look: RICH, head: 1.075, eye: [1.18, 1.28, 0], jaw: 0.95, hair: { c: [-2.8, -1.9, -1.15, 1.15, 1.9, 2.8], pull: 0.66, out: [0.42, 0.05, 0.30], long: [0.12, 0.02, 0.07] }, tip: [0.16, 0.70, 0.76], deco: true },
  4: { say: 'ファッション誌風：8頭身、長い手足、切れ長の目、長いケープ。', look: PLAIN, head: 0.88, leg: 1.17, k: 0.952, width: 0.95, eye: [1.12, 0.60, 0.2], chin: 1.11, jaw: 0.91, cape: 1.6, hair: { c: [-3.1, -2.7, 2.7, 3.1], pull: 0.8, out: [-0.12], long: [0.14] } },
};
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// 世界の座標の変形（頭の大きさ、脚の長さ、全体の大きさ）。GLSL と同じ式
const GL = `uniform vec4 uW;uniform vec3 uN;vec3 warpW(vec3 p){p=mix(p,uN+(p-uN)*uW.x,smoothstep(uN.y-.05,uN.y+.03,p.y));float y=p.y;p.y=y<.2?y:y<.85?.2+(y-.2)*uW.y:y+.65*(uW.y-1.);p.xz*=uW.w;return p*uW.z;}\n`;

export function shape(h, o) {
  const body = h.root.children.filter((m) => m.isMesh && m.geometry.attributes.shade), S = body[0].material.uniforms, lo = S.uLo.value, sz = S.uSz.value, HS = S.uHead ? S.uHead.value : 1;
  const U = { uW: { value: new T.Vector4(o.head || 1, o.leg || 1, o.k || 1, o.width || 1) }, uN: { value: new T.Vector3(0, 1.37, -0.02) } };
  const floatPos = (g) => { if (g.userData.f) return g.attributes.position; const O = g.attributes.position, f = new Float32Array(O.count * 3); for (let i = 0; i < O.count; i++) f.set([O.getX(i), O.getY(i), O.getZ(i)], i * 3); const P = new T.BufferAttribute(f, 3); g.setAttribute('position', P); g.userData.f = 1; return P; };
  const edit = (g, L, M, fn) => { const P = floatPos(g); for (let i = 0; i < P.count; i++) { const q = fn(L.x + P.getX(i) * M.x, L.y + P.getY(i) * M.y, L.z + P.getZ(i) * M.z, i); if (q) P.setXYZ(i, (q[0] - L.x) / M.x, (q[1] - L.y) / M.y, (q[2] - L.z) / M.z); } };
  // 顔と髪：もとの形の座標で
  const rest = (v, c) => c + (v - c) * HS, ex = 0.0345 * HS, ey = rest(1.4421, 1.38627), done = new Set();
  for (const m of body) { const g = m.geometry; if (o.tip && m.material.uniforms.uTip) m.material.uniforms.uTip.value.set(...o.tip); if (done.has(g)) continue; done.add(g); const { sway, shade } = g.attributes;
    edit(g, lo, sz, (x, y, z, i) => { const hair = sway.getX(i) > 0 || Math.abs(shade.getZ(i) - 0.353) < 0.004;
      if (!hair) { if (z < 0 || y < 1.33) return null;
        if (o.eye) { const s = x < 0 ? -1 : 1, dx = x - s * ex, dy = y - ey, w = (1 - ss(0.020, 0.040, Math.hypot(dx / 1.25, dy))) * ss(0, 0.014, Math.abs(x)); /* 鼻の中心線は動かさない */ if (w > 0) { x += dx * (o.eye[0] - 1) * w; y += dy * (o.eye[1] - 1) * w + o.eye[2] * s * dx * w; } }
        if (o.chin && y < ey - 0.02) y -= (ey - 0.02 - y) * (o.chin - 1) * ss(0, 0.03, z);
        if (o.jaw && y < ey - 0.02) x *= 1 - (1 - o.jaw) * ss(0, 0.04, ey - 0.02 - y);
        return [x, y, z]; }
      const H = o.hair; if (!H) return null; const a = Math.atan2(x, z + 0.02), r = Math.hypot(x, z + 0.02), t = ss(1.47, 1.34, y); if (t <= 0 || Math.abs(a) < 0.75) return null;
      let k = 0; for (let j = 1; j < H.c.length; j++) if (Math.abs(H.c[j] - a) < Math.abs(H.c[k] - a)) k = j;
      const a2 = a + (H.c[k] - a) * H.pull * t, r2 = r * (1 + H.out[k % H.out.length] * t);
      if (H.long) y -= H.long[k % H.long.length] * t * t; if (H.cut && y < 1.385) y = 1.385 - (1.385 - y) * H.cut;
      return [Math.sin(a2) * r2, y, Math.cos(a2) * r2 - 0.02]; }); }
  // ケープの長さ
  if (o.cape) for (const M of h.w.made) if (M.name === 'cape') { const u = M.L[0].material.uniforms; for (const g of new Set(M.L.map((e) => e.geometry))) edit(g, u.uLo.value, u.uSz.value, (x, y, z) => (y < 1.24 ? [x * (1 + (o.cape - 1) * 0.12), 1.24 + (y - 1.24) * o.cape, z] : null)); }
  // すべての面に、同じ変形をかける
  const patch = (M) => { if (!M.isShaderMaterial || M.userData.w) return; M.userData.w = 1; M.uniforms = Object.assign({}, M.uniforms, U); const v = M.vertexShader, i = v.lastIndexOf('}'); M.vertexShader = GL + v.slice(0, i) + 'gl_Position+=projectionMatrix*viewMatrix*vec4(warpW(vP)-vP,0.);' + v.slice(i); M.needsUpdate = true; };
  h.root.traverse((m) => { if (m.isMesh) patch(m.material); });
  if (o.deco) deco(h, body[0], U);
  const N = U.uN.value;
  const at = (p) => { let { x, y, z } = p; const w = ss(N.y - 0.05, N.y + 0.03, y), s = U.uW.value.x; x += (N.x + (x - N.x) * s - x) * w; z += (N.z + (z - N.z) * s - z) * w; y += (N.y + (y - N.y) * s - y) * w; const L = U.uW.value.y; y = y < 0.2 ? y : y < 0.85 ? 0.2 + (y - 0.2) * L : y + 0.65 * (L - 1); const k = U.uW.value.z, wd = U.uW.value.w; return new T.Vector3(x * wd * k, y * k, z * wd * k); };
  const step = () => { const H = h.head(); N.set(H.x, H.y - 0.08, H.z + 0.035); };
  step(); return { at, step };
}

// 飾り：髪かざり（細いピン2本と雨つぶ）と、留め具の下のひも。体の1点の骨の重みで、いっしょに動く
function deco(h, body, U) {
  const g = body.geometry, A = g.attributes, S = body.material.uniforms, lo = S.uLo.value, sz = S.uSz.value;
  const restOf = (i) => [lo.x + A.position.getX(i) * sz.x, lo.y + A.position.getY(i) * sz.y, lo.z + A.position.getZ(i) * sz.z];
  const near = (ok, score) => { let best = -1, b = -1e9; for (let i = 0; i < A.position.count; i++) { const p = restOf(i); if (!ok(p, i)) continue; const v = score(p); if (v > b) { b = v; best = i; } } return best; };
  const bind = (i, geo, color) => { const si = new T.Vector4(), sw = new T.Vector4(); si.fromBufferAttribute(A.si, i); sw.fromBufferAttribute(A.sw, i);
    const mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: Object.assign({ uB: S.uB, uH: S.uH, uAt: S.uAt, uSi: { value: si }, uSw: { value: sw }, c: { value: new T.Color(color) } }, U), vertexShader: GL + 'uniform vec4 uB[66],uSi,uSw;uniform vec3 uAt;uniform float uH;varying vec3 vN;vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=uSw[i];if(k<.004)continue;int b=int(uSi[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}void main(){vN=normalize(bone(normal,0.));gl_Position=projectionMatrix*viewMatrix*vec4(warpW(bone(position,1.)*uH+uAt),1.);}', fragmentShader: 'uniform vec3 c;varying vec3 vN;void main(){float d=dot(normalize(vN),normalize(vec3(.5,.72,.62)));vec3 b=c*mix(vec3(.66,.72,.86),vec3(1.),smoothstep(-.05,.12,abs(d)));gl_FragColor=linearToOutputTexel(vec4(b,1.));}' });
    const m = new T.Mesh(geo, mat); m.frustumCulled = false; h.root.add(m); };
  const hairAt = (ang, y) => near((p, i) => (A.sway.getX(i) > 0 || Math.abs(A.shade.getZ(i) - 0.353) < 0.004) && Math.abs(p[1] - y) < 0.008 && Math.abs(Math.atan2(p[0], p[2] + 0.02) - ang) < 0.12, (p) => Math.hypot(p[0], p[2] + 0.02));
  const i = hairAt(0.95, 1.478);
  if (i >= 0) { const p = restOf(i), q = [p[0] + Math.sin(0.95) * 0.004, p[1], p[2] + Math.cos(0.95) * 0.004];
    const bar = (dy, color) => { const b = new T.BoxGeometry(0.034, 0.0055, 0.004); b.rotateY(0.95); b.rotateZ(-0.35); b.translate(q[0], q[1] + dy, q[2]); bind(i, b, color); };
    bar(0.008, 0xe9f1f4); bar(-0.004, 0x8fd3e0);
    const drop = new T.SphereGeometry(0.0052, 12, 10); drop.scale(1, 1.6, 0.8); drop.translate(q[0] + 0.012, q[1] - 0.018, q[2] - 0.006); bind(i, drop, 0xbfeaf2); }
  const c = near((p, k) => A.sway.getX(k) === 0 && p[2] > 0.05 && Math.abs(p[1] - 1.27) < 0.02 && Math.abs(p[0] + 0.05) < 0.02, (p) => p[2]);
  if (c >= 0) for (const [dx, len] of [[-0.03, 0.12], [0.016, 0.15]]) { const top = [-0.05, 1.248, 0.152], pts = [new T.Vector3(...top), new T.Vector3(top[0] + dx * 0.6, top[1] - len * 0.5, 0.168), new T.Vector3(top[0] + dx, top[1] - len, 0.17)]; bind(c, new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.003, 6), 0x2f7c8b); const e = new T.SphereGeometry(0.008, 12, 10); e.scale(1, 1.5, 1); e.translate(pts[2].x, pts[2].y - 0.01, pts[2].z); bind(c, e, 0xdfe9ee); }
}
