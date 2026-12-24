// 見本の3Dモデル（VRM）を、fig2.js と同じ関節で走らせる。vrm.js はこのファイルをまとめたもの：
//   npm i three @pixiv/three-vrm esbuild && npx esbuild vrm-src.js --bundle --minify --format=esm --outfile=vrm.js
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { rig } from './rig-src.js';
export { cast } from './cast-src.js';
export { lite, BONES, LIGHT } from './lite-src.js';
export { WHO } from './who-src.js';
export * as THREE from 'three';

const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };

export async function load(canvas, url, onProgress) {
  const gl = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.05, 60);
  const key = new T.DirectionalLight(0xfff0e0, 2.7); key.position.set(-1.2, 2.2, 1.6); scene.add(key, new T.AmbientLight(0xc8ccff, 0.75));
  const loader = new GLTFLoader(); loader.register((p) => new VRMLoaderPlugin(p));
  const vrm = (await loader.loadAsync(url, (e) => onProgress && onProgress(e.loaded / (e.total || 2.88e6)))).userData.vrm, hum = vrm.humanoid; scene.add(vrm.scene); vrm.scene.traverse((o) => { o.frustumCulled = false; }); VRMUtils.removeUnnecessaryVertices(vrm.scene);
  const { RAW, wp, rest, pose } = rig(vrm);
  RAW('head').scale.setScalar(0.94); // 大人の頭身に

  // ---- 色：同じユニフォームに
  const meshes = []; vrm.scene.traverse((o) => { if (o.isMesh) meshes.push(o); }); const mats = (o) => [].concat(o.material), of = (re) => meshes.filter((o) => mats(o).some((m) => re.test(m.name)));
  const tint = (m, a, b, line, rim) => { m.color.set(a); m.shadeColorFactor.set(b); if (m.isOutline) m.outlineColorFactor.set(line); m.parametricRimColorFactor.set(rim || '#ffb88a').multiplyScalar(0.55); m.parametricRimFresnelPowerFactor = 3.4; m.parametricRimLiftFactor = 0.02; m.needsUpdate = true; };
  for (const [re, a, b, l, r] of [[/Tops/, '#ff5638', '#a82a48', '#5e1230'], [/Bottoms/, '#8f9ce0', '#4a5298', '#0c0f26', '#1a2050'], [/Shoes/, '#ffffff', '#a6b0dc', '#2a2a50'], [/Hair/, '#5b4660', '#2f2140', '#140a1a', '#000000'], [/EyeIris/, '#ff9a80', '#d06a60', '#000000']]) for (const o of of(re)) for (const m of mats(o)) if (re.test(m.name)) tint(m, a, b, l, r);
  for (const o of of(/SKIN/)) for (const m of mats(o)) if (/SKIN/.test(m.name)) { m.shadeColorFactor.set('#f0a896'); m.parametricRimColorFactor.set('#ffc8a0').multiplyScalar(0.3); m.parametricRimFresnelPowerFactor = 4; }
  // 肌の手足を、タイツと長そでに分ける（骨ごとに面を拾う）
  const owner = (b) => { const names = Object.keys(hum.humanBones); for (let q = b; q; q = q.parent) { const n = names.find((k) => RAW(k) === q); if (n) return n; } return ''; };
  for (const o of of(/Body_00_SKIN/)) {
    const g = o.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, own = o.skeleton.bones.map(owner), kind = (v) => { let best = 0, w = -1; for (let k = 0; k < 4; k++) { const x = sw.getComponent(v, k); if (x > w) { w = x; best = si.getComponent(v, k); } } const n = own[best]; return /Leg|Foot|Toes/.test(n) ? 1 : /(Upper|Lower)Arm$/.test(n) ? 2 : 0; };
    const ix = g.index, L = [[], [], []]; for (let i = 0; i < ix.count; i += 3) { const a = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)], k = a.map(kind); L[k[0] === k[1] || k[0] === k[2] ? k[0] : k[1]].push(...a); }
    const base = mats(o), mk = (list, a, b, l, r) => { const h = new T.BufferGeometry(); for (const n in g.attributes) h.setAttribute(n, g.attributes[n]); h.setIndex(list); const ms = base.map((m) => { const c = m.clone(); c.map = null; c.shadeMultiplyTexture = null; c.normalMap = null; tint(c, a, b, l, r); return c; }); ms.forEach((_, i) => h.addGroup(0, list.length, i)); const s = new T.SkinnedMesh(h, ms); s.bind(o.skeleton, o.bindMatrix); s.frustumCulled = false; o.parent.add(s); };
    mk(L[1], '#3a3558', '#1a1734', '#0d0a1c', '#5a62b8'); mk(L[2], '#fbf6f8', '#aeb0d8', '#5a5480'); const h = g.clone(); h.setIndex(L[0]); h.clearGroups(); base.forEach((_, i) => h.addGroup(0, L[0].length, i)); o.geometry = h;
  }

  let hem = 9; for (const o of of(/Tops/)) { const p = o.geometry.attributes.position, ix = o.geometry.index; for (let i = 0; i < ix.count; i++) hem = Math.min(hem, p.getY(ix.getX(i))); }
  for (const o of of(/Bottoms/)) { const g = o.geometry, ix = g.index, p = g.attributes.position, top = hem + 0.018, L = []; for (let i = 0; i < ix.count; i += 3) { const a = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (a.some((v) => p.getY(v) < top)) L.push(...a); } const n = g.groups.length || 1; g.setIndex(L); g.clearGroups(); for (let i = 0; i < n; i++) g.addGroup(0, L.length, i); } // 上着の下にかくれる所は消す（つき抜け防止）

  // ---- たすきとゼッケン：立ち姿の服の表面に、光を当てて場所を決める
  const tops = of(/Tops/), bots = of(/Bottoms/), ray = new T.Raycaster(), yT = rest.leftUpperArm.y + 0.012, yB = rest.hips.y - 0.02, cz = rest.chest.z;
  const at = (h, a, off) => { const y = T.MathUtils.lerp(yB, yT, h), d = new T.Vector3(Math.sin(a), 0, Math.cos(a)); ray.set(new T.Vector3(0, y, cz).addScaledVector(d, 0.6), d.clone().negate()); const hit = ray.intersectObjects(tops.concat(bots), false).filter((q) => q.point.clone().sub(new T.Vector3(0, y, cz)).dot(d) > 0.02)[0], r = hit ? 0.6 - hit.distance : 0.09; return { y, r: Math.min(r, 0.2) + off, a }; };
  const BN = ['hips', 'spine', 'chest', 'upperChest'].map((n) => ({ b: RAW(n), y: rest[n].y, inv: RAW(n).matrixWorld.clone().invert() })), pin = (p) => { let i = 0; while (i < BN.length - 1 && BN[i + 1].y < p.y) i++; const A = BN[i], B = BN[Math.min(BN.length - 1, i + 1)], w = A === B ? 0 : T.MathUtils.clamp((p.y - A.y) / (B.y - A.y), 0, 1), k = T.MathUtils.smoothstep(w, 0, 1); return { A, B, k, a: p.clone().applyMatrix4(A.inv), b: p.clone().applyMatrix4(B.inv) }; };
  const now = (q, out) => { out.copy(q.a).applyMatrix4(q.A.b.matrixWorld); if (q.k) out.lerp(TMP.copy(q.b).applyMatrix4(q.B.b.matrixWorld), q.k); return out; }, TMP = new T.Vector3(), PT = new T.Vector3();
  const grid = (rows, map, side) => { const n = rows.length, m = rows[0].length, g = new T.BufferGeometry(), pos = new Float32Array(n * m * 3), uv = [], ix = []; rows.forEach((r, i) => r.forEach((_, j) => { uv.push(j / (m - 1), 1 - i / (n - 1)); if (i && j) { const a = (i - 1) * m + j - 1; ix.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); } })); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const me = new T.Mesh(g, new T.MeshBasicMaterial({ map, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: map === sashTex ? -10 : -4, polygonOffsetUnits: map === sashTex ? -260 : -120 })); me.frustumCulled = false; scene.add(me); return { me, pos, rows, set() { rows.forEach((r, i) => r.forEach((q, j) => { now(q, PT); pos.set([PT.x, PT.y, PT.z], (i * m + j) * 3); })); g.attributes.position.needsUpdate = true; } }; };
  const surf = (h, a, off) => { const q = at(h, a, off); return new T.Vector3(Math.sin(a) * q.r, q.y, cz + Math.cos(a) * q.r); };
  const sashTex = cv(64, 8, (c, w, h) => { c.fillStyle = '#fff6ea'; c.fillRect(0, 0, w, h); ['#4fd6a4', '#6a9dff', '#ff6a4d'].forEach((k, i) => { c.fillStyle = k; c.fillRect(6 + i * 17.4, 0, 17.6, h); }); c.fillStyle = 'rgba(80,30,80,.3)'; c.fillRect(0, 0, 2, h); c.fillRect(56, 0, 8, h); });
  const loop = []; { const M = 26, P = []; for (let i = 0; i <= M; i++) { const k = i / M; P.push([0.97 - 0.82 * Math.pow(k, 0.95), T.MathUtils.lerp(-0.75, 1.25, k)]); } for (let i = M; i >= 0; i--) { const k = i / M; P.push([0.97 - 0.82 * Math.pow(k, 0.95), Math.PI - T.MathUtils.lerp(-0.75, 1.25, k)]); } let C = P.map(([h, a]) => surf(h, a, 0.013)); for (let s = 0; s < 2; s++) C = C.map((p, i) => p.clone().multiplyScalar(2).add(C[(i + 1) % C.length]).add(C[(i + C.length - 1) % C.length]).multiplyScalar(0.25)); // 服のしわで波うたないよう、ならす
    const n = C.length; for (let i = 0; i <= n; i++) { const p = C[i % n], d = C[(i + 1) % n].clone().sub(C[(i + n - 1) % n]).normalize(), out = new T.Vector3(p.x, 0, p.z - cz).normalize(), s = new T.Vector3().crossVectors(d, out).normalize().multiplyScalar(0.021); loop.push([pin(p.clone().add(s)), pin(p.clone()), pin(p.clone().sub(s))]); } }
  const sash = grid(loop, sashTex); const knot = loop[26][1];
  const bibTex = cv(256, 180, (c, w, h) => { c.fillStyle = '#fffaf2'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4553c'; c.fillRect(0, 0, w, 20); c.strokeStyle = '#8a4a5a'; c.lineWidth = 5; c.strokeRect(2, 2, w - 4, h - 4); c.fillStyle = '#2a2f5a'; c.font = '800 150px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('3', w / 2, 108); });
  const bib = [0, Math.PI].map((b) => { const R = []; for (let i = 0; i <= 5; i++) { const r = []; for (let j = 0; j <= 8; j++) r.push(pin(surf(T.MathUtils.lerp(0.72, 0.47, i / 5), b + T.MathUtils.lerp(-0.66, 0.66, j / 8), 0.005))); R.push(r); } return grid(R, bibTex); });
  const tailG = [0, 1].map(() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(36), 3)); const uv = [], ix = []; for (let i = 0; i < 6; i++) { uv.push(0, i / 5, 1, i / 5); if (i) { const a = i * 2 - 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: sashTex, side: T.DoubleSide })); m.frustumCulled = false; scene.add(m); return g; });

  const springs = [...(vrm.springBoneManager ? vrm.springBoneManager.joints : [])].map((j) => ({ hair: /hair/i.test(j.bone.name), s: j.settings, g: j.settings.gravityPower, d: j.settings.gravityDir.clone(), st: j.settings.stiffness, dr: j.settings.dragForce }));
  let sized = '';
  return {
    draw(J, S, o) {
      pose(J, o); const e = o.face, x = vrm.expressionManager, bk = 1 - (e.eye == null ? 1 : e.eye); if (x) { x.setValue('blink', e.smile > 0.8 ? 0 : Math.min(1, bk)); x.setValue('happy', Math.max(0, e.smile) * (e.smile > 0.8 ? 1 : 0.35)); x.setValue('sad', Math.max(0, -(e.smile || 0)) * 0.55); x.setValue('aa', e.smile > 0.8 ? 0 : (e.mouth || 0) * 0.55); x.setValue('angry', Math.max(0, e.brow || 0) * 0.18); }
      if (vrm.lookAt) { vrm.lookAt.autoUpdate = false; vrm.lookAt.yaw = (o.gaze || 0) * 12; vrm.lookAt.pitch = 0; }
      const r = o.run; for (const j of springs) { if (!j.hair) { j.s.dragForce = 0.7; continue; } j.s.gravityDir.set(0, -1, 0).lerp(FW, r * 0.62).normalize(); j.s.gravityPower = j.g + 0.22 * r + 0.05; j.s.dragForce = Math.min(0.9, j.dr + 0.3); }
      vrm.scene.updateMatrixWorld(true); vrm.update(Math.min(o.dt, 1 / 30)); vrm.scene.updateMatrixWorld(true); sash.set(); bib.forEach((b) => b.set());
      const K = now(knot, new T.Vector3()); if (S && S.ch.t1) ['t1', 't2'].forEach((n, q) => { const c = S.ch[n], p = tailG[q].attributes.position; for (let i = 0; i < 6; i++) { const u = Math.min(c.length - 1, i), d = c[u].p.map((v, j) => (v - c[0].p[j]) * 0.95), w = 0.019 - q * 0.003, zz = Math.sin(o.t * 9 + i * 0.9 + q) * 0.012 * i / 5 * r; p.setXYZ(i * 2, K.x + 0.012 + d[0] + zz, K.y + d[1], K.z + d[2] - w * 0.9); p.setXYZ(i * 2 + 1, K.x + 0.012 + d[0] + zz * 0.6, K.y + d[1] + w * 0.4, K.z + d[2] + w * 0.9); } p.needsUpdate = true; });
      const c = o.cam, k = c.w + 'x' + c.h + 'x' + c.dpr; if (k !== sized) { sized = k; gl.setPixelRatio(c.dpr); gl.setSize(c.w, c.h, false); } cam.aspect = c.w / c.h; cam.fov = 2 * Math.atan(c.h / 2 / c.F) * 180 / Math.PI; cam.position.set(...c.C); cam.up.set(0, 1, 0); cam.lookAt(...c.T); cam.updateProjectionMatrix(); gl.render(scene, cam);
    },
    head: () => wp(RAW('head')).toArray(), info: () => gl.info.render, vrm
  };
}
const FW = new T.Vector3(0, 0.05, -1);
