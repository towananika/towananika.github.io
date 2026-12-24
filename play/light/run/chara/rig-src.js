// 3Dの体（VRM）を、fig2.js の関節（J）どおりに曲げる。vrm-src.js と cast-src.js で使う
import * as T from 'three';

const V3 = (a) => new T.Vector3(a[0], a[1], a[2]);
const quat = (d0, h0, d, h) => { // はじめの向き(d0,h0) → いまの向き(d,h)
  const b = (x, y) => { const X = x.clone().normalize(), Y = y.clone().addScaledVector(X, -y.dot(X)).normalize(); return new T.Matrix4().makeBasis(X, Y, new T.Vector3().crossVectors(X, Y)); };
  return new T.Quaternion().setFromRotationMatrix(b(V3(d), V3(h)).multiply(b(V3(d0), V3(h0)).transpose()));
};

export function rig(vrm) {
  const hum = vrm.humanoid, N = (n) => hum.getNormalizedBoneNode(n), RAW = (n) => hum.getRawBoneNode(n), wp = (o) => o.getWorldPosition(new T.Vector3()); vrm.scene.updateMatrixWorld(true);
  const rest = {}; for (const n of ['hips', 'leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperArm']) rest[n] = wp(RAW(n));
  const legS = (rest.leftUpperLeg.y - rest.leftFoot.y) / 0.785, hip0 = N('hips').position.clone();
  // ---- 姿勢
  const W = {}, setQ = (n, q, parent) => { W[n] = q; const node = N(n); if (node) node.quaternion.copy(parent ? W[parent].clone().invert().multiply(q) : q); }, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], neg = (v) => v.map((x) => -x), mixv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), sub = (a, b) => a.map((v, i) => v - b[i]), crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function pose(J, o) {
    setQ('hips', quat(Y, X, J.up, J.left)); setQ('spine', quat(Y, X, mixv(J.up, J.cu, 0.4), mixv(J.left, J.cl, 0.35)), 'hips'); setQ('chest', quat(Y, X, mixv(J.up, J.cu, 0.8), mixv(J.left, J.cl, 0.7)), 'spine'); setQ('upperChest', quat(Y, X, J.cu, J.cl), 'chest'); const hl = crs(J.hu, J.hf); setQ('neck', quat(Y, X, mixv(J.cu, J.hu, 0.5), mixv(J.cl, hl, 0.5)), 'upperChest'); setQ('head', quat(Y, X, J.hu, hl), 'neck');
    for (const [s, S, k] of [['left', 'L', 1], ['right', 'R', -1]]) {
      const th = sub(J['kn' + S], J['hi' + S]), sh = sub(J['an' + S], J['kn' + S]), lat = J.left, d0 = neg(Y); setQ(s + 'UpperLeg', quat(d0, X, th, lat), 'hips'); setQ(s + 'LowerLeg', quat(d0, X, sh, lat), s + 'UpperLeg'); setQ(s + 'Foot', quat(Z, Y, J['fw' + S], neg(J['so' + S])), s + 'LowerLeg'); setQ(s + 'Toes', quat(Z, Y, J['tw' + S], mixv(neg(J['so' + S]), Y, 0.2)), s + 'Foot');
      const ad = sub(J['el' + S], J['sh' + S]), fd = J['fd' + S], a0 = [k, 0, 0], h0 = [0, -k, 0]; let hin = crs(ad, fd); if (Math.hypot(...hin) < 0.04) hin = crs(ad, J.cf); const lift = Math.max(0, ad[1] / 0.25 + 0.2) * 0.45, fwd = sub(J['sh' + S], J.che), g = fwd[0] * J.cf[0] + fwd[1] * J.cf[1] + fwd[2] * J.cf[2]; const cld = mixv(mixv(J.cl.map((v) => v * k), J.cu, lift - 0.06 + (o.br || 0) * 0.1), J.cf, g * 3.2); setQ(s + 'Shoulder', quat(a0, Z, cld, J.cf), 'upperChest'); setQ(s + 'UpperArm', quat(a0, h0, ad, hin), s + 'Shoulder'); setQ(s + 'LowerArm', quat(a0, h0, fd, hin), s + 'UpperArm'); setQ(s + 'Hand', W[s + 'LowerArm'].clone(), s + 'LowerArm');
      const c = o.open ? 0.12 : 1; for (const f of ['Index', 'Middle', 'Ring', 'Little']) for (const [p, r] of [['Proximal', 1.15], ['Intermediate', 1.35], ['Distal', 0.8]]) { const n = N(s + f + p); if (n) n.rotation.set(0, 0, -k * r * c); } const tm = N(s + 'ThumbMetacarpal'), tp = N(s + 'ThumbProximal'), td = N(s + 'ThumbDistal'); if (tm) tm.rotation.set(0, k * 0.35 * c, -k * 0.25 * c); if (tp) tp.rotation.set(0, k * 0.55 * c, 0); if (td) td.rotation.set(0, k * 0.6 * c, 0);
    }
    const hy = ((J.hiL[1] + J.hiR[1]) / 2 - 0.07) * legS + rest.leftFoot.y; N('hips').position.set(hip0.x + J.pel[0] * legS, hip0.y + hy - rest.leftUpperLeg.y, hip0.z + J.pel[2] * legS);
  }
  return { N, RAW, wp, rest, legS, pose };
}
