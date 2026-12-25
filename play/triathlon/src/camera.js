// カメラ：うしろから追う。引くと見まわせて、しばらくすると進む向きへもどる。家や地面にめりこまない
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), ease = (dt, t) => 1 - Math.exp(-dt / t), mix = (a, b, k) => a + (b - a) * k;
const FAR = { run: [4.0, 4.8, 1.25], bike: [5.2, 6.2, 1.2], swim: [4.6, 5.4, 0.1] }; // 横長の時の距離、縦長の時、見る高さ
export const PITCH = 0.17;
export function camera() {
  const C = { mid: null, // 会話の時：2人のまん中。ここを横から映す
    yaw: 0, pitch: PITCH, free: 0, k: 1, y: 0, far: 4 };
  C.reset = (b) => { C.yaw = b.yaw; C.pitch = PITCH; C.free = 0; C.k = 1; C.y = b.y; };
  C.look = (a, p) => { C.yaw = wrap(C.yaw + a); C.pitch = clamp(C.pitch + p, -1.0, 1.15); C.free = 2.2; };
  // 入力 → 世界での向き。泳ぐ時は、見ている方へ上下にも進む
  C.steer = (i, mode) => { const s = Math.sin(C.yaw), c = Math.cos(C.yaw); if (mode !== 'swim') return { x: s * i.y - c * i.x, y: 0, z: c * i.y + s * i.x, hold: i.hold }; const p = C.pitch - PITCH, cp = Math.cos(p); let v = [s * cp * i.y - c * i.x, -Math.sin(p) * i.y + i.qe, c * cp * i.y + s * i.x]; const l = Math.hypot(...v); if (l > 1) v = v.map((x) => x / l); return { x: v[0], y: v[1], z: v[2], hold: i.hold }; };
  C.step = (b, i, dt) => { C.free -= dt; const go = Math.hypot(i.x, i.y); if (go > 0.1 && C.free <= 0) { C.yaw = wrap(C.yaw + clamp(wrap(b.yaw - C.yaw), -1.4, 1.4) * ease(dt, 1.2) * (i.y > -0.3 ? 1 : 0)); if (b.mode !== 'swim') C.pitch += (PITCH - C.pitch) * ease(dt, 1.6); } C.y = b.air || b.mode === 'swim' ? mix(C.y, b.y, ease(dt, 0.08)) : mix(C.y, b.y, ease(dt, 0.12)); };
  // out：目の場所と、見る所
  C.place = (cam, G, dt, title, t) => { const b = G.b, port = cam.aspect < 1, F = b.ride && G.ride ? G.ride.K.far : FAR[b.mode], fast = clamp((b.v - 6) / 10, 0, 1); let a = C.yaw, p = C.pitch, far = (port ? F[1] : F[0]) + fast * 1.2; if (title) { a = b.yaw + 2.5 + Math.sin(t * 0.13) * 0.35; p = 0.06; far = port ? 5.6 : 5; }
    if (C.mid && !title) far = port ? 4.5 : 3.1;
    const L = C.mid && !title ? [C.mid.x, C.mid.y + (port ? 1.0 : 1.12), C.mid.z] : [b.x, C.y + F[2], b.z], cp = Math.cos(p), E = [L[0] - Math.sin(a) * cp * far, L[1] + 0.3 + Math.sin(p) * far, L[2] - Math.cos(a) * cp * far], f = Math.min(G.w.P.clear(L, E), G.space.sight(L, E)); C.k = Math.min(f, C.k + (f - C.k) * ease(dt, 0.35)); const e = L.map((v, i) => mix(v, E[i], C.k)); e[1] = Math.max(e[1], G.w.P.at(e[0], e[2]) + 0.3); if (G.w.water != null) e[1] = Math.max(e[1], G.w.water + 0.35);
    cam.position.set(...e); let look = [L[0] + Math.sin(a) * 1.6, L[1] + 0.1, L[2] + Math.cos(a) * 1.6]; if (title) look = port ? [L[0], L[1] - 1.35, L[2]] : [L[0] + Math.cos(a) * 1.55, L[1] - 0.1, L[2] - Math.sin(a) * 1.55]; cam.lookAt(...look); cam.fov = (port ? 62 : C.mid && !title ? 46 : 52) + fast * 8; cam.updateProjectionMatrix(); };
  return C;
}
