// 髪：頭の形にそって落ちる「ふさ」を1本ずつ計算で作り、風と重さでゆらす。モデルの髪は使わない
import * as T from 'three';

const C = new T.Vector3(0, 1.488, -0.02), R = new T.Vector3(0.096, 0.113, 0.115), D = Math.PI / 180, UP = new T.Vector3(0, 1, 0);
const v3 = (x, y, z) => new T.Vector3(x, y, z), nrm = (p) => v3((p.x - C.x) / R.x / R.x, (p.y - C.y) / R.y / R.y, (p.z - C.z) / R.z / R.z).normalize(), lev = (p) => Math.hypot((p.x - C.x) / R.x, (p.y - C.y) / R.y, (p.z - C.z) / R.z);
export const onHead = (az, el, off) => v3(Math.sin(az * D) * Math.cos(el * D) * R.x, Math.sin(el * D) * R.y, Math.cos(az * D) * Math.cos(el * D) * R.z).multiplyScalar(1 + (off || 0)).add(C);

// 1本の道すじ。az＝前から左右の角度、el＝高さ、len＝長さ(m)、sweep＝横へ流す、flare＝外へはねる、wave＝うねり、tuck＝内へ入れる
export function guide(o) {
  const n = o.n || Math.max(5, Math.round(o.len / 0.024) + 2), st = o.len / (n - 1), off = o.off == null ? 0.05 : o.off, p = o.from ? v3(...o.from) : onHead(o.az, o.el, off), P = [p.clone()], sweep = o.sweep || 0; let d = o.dir ? v3(...o.dir).normalize() : null, free = -1;
  for (let i = 1; i < n; i++) {
    const k = i / (n - 1), N = nrm(p), loose = o.from || N.y < 0.12, down = v3(0, -1, 0); let t;
    if (!loose) { t = down.clone().addScaledVector(N, N.y); if (t.length() < 0.05) t = v3(N.x, 0, N.z); t.normalize(); t.addScaledVector(v3().crossVectors(N, t).normalize(), sweep * (1 - k * 0.4)).normalize(); }
    else { if (free < 0) free = i - 1; const out = v3(p.x - C.x, 0, p.z - C.z).normalize(), side = v3().crossVectors(UP, out); t = down.clone().addScaledVector(out, (o.flare || 0) * k * k * 2.2 - (0.16 + (o.tuck || 0)) * k * k * 2.2 * (p.y > 1.36 ? 1 : 0)).addScaledVector(side, sweep * 0.35 + (o.curl || 0) * k); if (o.wave) t.addScaledVector(side, Math.sin(i * st * 38 + (o.ph || 0)) * o.wave).addScaledVector(out, Math.cos(i * st * 38 + (o.ph || 0)) * o.wave * 0.7); if (d) t.lerp(d, o.keep == null ? 0.55 : o.keep * (1 - k)); t.normalize(); }
    if (d && !loose) t.lerp(d, 0.25).normalize(); d = t; p.addScaledVector(t, st);
    if (!o.from) { const l = lev(p), w = 1 + off * (1 - 0.35 * k) + (o.lift || 0) * Math.sin(k * 3.14); if (l < w && p.y > 1.4) p.sub(C).multiplyScalar(w / l).add(C); }
    P.push(p.clone());
  }
  return { P, free: o.from ? 1 : free < 0 ? n - 1 : Math.max(1, free) };
}

const PROF = { lock: (k) => (0.62 + 0.38 * Math.min(1, k * 3)) * Math.pow(Math.max(0, 1 - Math.pow(k, 2.6)), 0.8), blunt: (k) => (0.62 + 0.38 * Math.min(1, k * 3)) * (k > 0.93 ? Math.max(0, 1 - (k - 0.93) / 0.07 * 0.75) : 1), tail: (k) => (0.45 + 0.55 * Math.min(1, k * 4)) * Math.pow(Math.max(0, 1 - Math.pow(k, 4)), 0.8), tube: () => 1 };

// list ＝ [{ g:道すじ, w:はば, t:厚み, prof, col:0か1, off:(i,k)=>[横,外], stiff }]
export function hair(list, mats, tex) {
  const pts = [], G = [], vert = [], uv = [], ix = [];
  for (const o of list) {
    const { P, free } = o.g, n = P.length, base = pts.length, len = P.reduce((s, p, i) => s + (i ? p.distanceTo(P[i - 1]) : 0), 0); let s = 0; G.push({ base, n, free: Math.min(free, o.free == null ? 99 : o.free), flex: o.flex != null ? o.flex : o.stiff > 0.3 ? 0.12 : Math.min(1, Math.max(0.14, (len - 0.1) * 2.4)) });
    const M = 8, row0 = vert.length, prof = PROF[o.prof || 'lock'], cu = 1 / (o.flat ? 0.5 : 0.105);
    P.forEach((p, i) => { if (i) s += p.distanceTo(P[i - 1]); const k = i / (n - 1), w = o.w * prof(k) / 2, th = o.t * (0.35 + 0.65 * prof(k)), of = o.off ? o.off(i, k) : [0, 0]; pts.push(p.clone());
      for (let m = 0; m < M; m++) { const a = m / M * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), cb = x * w, cn = y > 0 ? y * th - x * x * w * w * cu * 0.5 : y * th * 0.35 - x * x * w * w * cu * 0.5; let nb = x * th + x * w * cu * 0.35 * th * 4, nn = y * w; const L = Math.hypot(nb, nn) || 1; vert.push([base + i, cb + of[0], cn + of[1], nb / L, nn / L]); uv.push(((o.col || 0) + 0.06 + 0.88 * (x * 0.5 + 0.5)) / 2, o.v ? o.v + y * 0.06 : THREEclamp((1.612 - p.y) / 0.62)); } });
    for (let i = 1; i < n; i++) for (let m = 0; m < M; m++) { const a = row0 + (i - 1) * M + m, b = row0 + (i - 1) * M + (m + 1) % M; ix.push(a, a + M, b, b, a + M, b + M); }
  }
  const nV = vert.length, pos = new Float32Array(nV * 3), nor = new Float32Array(nV * 3), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); mats.forEach((_, i) => g.addGroup(0, ix.length, i));
  const mesh = new T.Mesh(g, mats); mesh.frustumCulled = false; const state = {}, seg = pts.map((p, i) => i ? p.distanceTo(pts[i - 1]) : 0), F = pts.map(() => [v3(), v3()]), inv = new T.Matrix4(), hp = v3(), tmp = v3(), TT = v3(), B = v3(), N = v3(), c0 = v3();
  // ゆれ：ふさごとに「なびく向き」を2つ（中ほどと毛先。毛先は遅れてついてくる）持ち、根もとから順に曲げていく。点どうしを引っぱり合わせないので、くずれない
  const hv = v3(), last = {};
  function step(key, M, dt, wind, chest) { // M＝頭の動き（立ち姿から）、wind＝なびく強さと向き
    let S = state[key]; const fresh = !S; if (fresh) { S = state[key] = pts.map(() => ({ p: v3() })); S.L = G.map(() => ({ a: v3(), av: v3(), b: v3(), bv: v3() })); } inv.copy(M).invert(); c0.copy(C).applyMatrix4(M); const q = last[key] || (last[key] = { c: c0.clone(), v: v3() });
    if (dt > 0) { hv.copy(c0).sub(q.c).divideScalar(dt); q.acc = q.acc || v3(); q.acc.lerp(tmp.copy(hv).sub(q.v).divideScalar(dt).clampLength(0, 40), 0.5); q.v.copy(hv); q.c.copy(c0); }
    G.forEach((l, g) => { const s = S.L[g], fx = l.flex, K = 70 / (0.35 + fx), cc = 2 * Math.sqrt(K) * 0.42, it = Math.max(1, Math.ceil(dt / 0.012)), h = dt / it; tmp.copy(wind).multiplyScalar(fx * (0.85 + 0.3 * Math.sin(g * 5.1))); if (q.acc) tmp.addScaledVector(q.acc, -0.035 * fx);
      for (let z = 0; z < it; z++) { s.av.addScaledVector(hv.copy(tmp).sub(s.a).multiplyScalar(K).addScaledVector(s.av, -cc), h); s.a.addScaledVector(s.av, h); s.bv.addScaledVector(hv.copy(s.a).sub(s.b).multiplyScalar(K * 0.8).addScaledVector(s.bv, -cc), h); s.b.addScaledVector(s.bv, h); } if (fresh) { s.a.copy(tmp); s.b.copy(tmp); }
      for (let i = 0; i < l.n; i++) { const j = l.base + i, o = S[j].p; if (i <= l.free) { o.copy(pts[j]).applyMatrix4(M); continue; } const k = (i - l.free) / (l.n - l.free); TT.copy(pts[j]).sub(pts[j - 1]).transformDirection(M); TT.y -= fx * 0.5 * k; TT.addScaledVector(s.a, (1 - k) * Math.min(1, k * 3)).addScaledVector(s.b, k).normalize(); o.copy(S[j - 1].p).addScaledVector(TT, seg[j]);
        hp.copy(o).applyMatrix4(inv); if (hp.y > 1.40) { const e = lev(hp); if (e < 1.02) o.copy(hp.sub(C).multiplyScalar(1.02 / e).add(C).applyMatrix4(M)); } if (chest) for (const [c, r] of chest) { const d = o.distanceTo(c); if (d < r) o.sub(c).multiplyScalar(r / d).add(c); } } });
    for (const l of G) for (let i = 0; i < l.n; i++) { const j = l.base + i, a = S[l.base + Math.max(0, i - 1)].p, b = S[l.base + Math.min(l.n - 1, i + 1)].p; TT.copy(b).sub(a).normalize(); hp.copy(pts[j]); if (hp.y > 1.44) N.copy(nrm(hp)); else N.set(hp.x - C.x, 0.0, hp.z - C.z).normalize(); N.transformDirection(M); N.addScaledVector(TT, -N.dot(TT)).normalize(); B.crossVectors(TT, N); F[j][0].copy(B); F[j][1].copy(N); }
    for (let v = 0; v < nV; v++) { const [j, cb, cn, nb, nn] = vert[v], p = S[j].p, b = F[j][0], n = F[j][1], q = v * 3; pos[q] = p.x + b.x * cb + n.x * cn; pos[q + 1] = p.y + b.y * cb + n.y * cn; pos[q + 2] = p.z + b.z * cb + n.z * cn; nor[q] = b.x * nb + n.x * nn; nor[q + 1] = b.y * nb + n.y * nn; nor[q + 2] = b.z * nb + n.z * nn; }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  return { mesh, step, tris: ix.length / 3 };
}
const THREEclamp = (x) => Math.max(0.002, Math.min(0.998, x));

// 髪の絵：上から下へ、根もと→つや→毛先。左半分がふつうの色、右半分が内側やさし色
export function hairTex(c) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d');
  [[c.a, c.b, c.tip || c.a], [c.in || c.a, c.in2 || c.in || c.b, c.in || c.tip || c.a]].forEach(([a, b, t], q) => { const X = q * 128, g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, b); g.addColorStop(0.07, a); g.addColorStop(0.3, a); g.addColorStop(0.62, t); g.addColorStop(1, t); x.fillStyle = g; x.fillRect(X, 0, 128, 512); x.save(); x.beginPath(); x.rect(X, 0, 128, 512); x.clip();
    for (let i = 0; i < 9; i++) { const u = X + 8 + i * 14 + Math.sin(i * 7.3) * 4; x.globalAlpha = 0.28; x.strokeStyle = b; x.lineWidth = i % 3 ? 1.6 : 3; x.beginPath(); x.moveTo(u, 0); x.lineTo(u, 512); x.stroke(); } x.globalAlpha = 0.6; x.fillStyle = c.hi; const y0 = 512 * 0.072, y1 = 512 * 0.098; x.beginPath(); x.moveTo(X, y0 + 6); for (let i = 0; i <= 16; i++) x.lineTo(X + i * 8, y0 + (i % 2 ? 0 : 7) + Math.sin(i * 2.1) * 2); for (let i = 16; i >= 0; i--) x.lineTo(X + i * 8, y1 + (i % 2 ? 9 : -5) + Math.sin(i * 1.7) * 4); x.fill(); x.restore(); });
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; return t;
}
