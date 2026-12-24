// 髪：頭の形にそって落ちる「ふさ」を1本ずつ計算で作り、風と重さでゆらす。モデルの髪は使わない
import * as T from 'three';

const C = new T.Vector3(0, 1.488, -0.02), R = new T.Vector3(0.096, 0.113, 0.115), D = Math.PI / 180, UP = new T.Vector3(0, 1, 0);
const v3 = (x, y, z) => new T.Vector3(x, y, z), nrm = (p) => v3((p.x - C.x) / R.x / R.x, (p.y - C.y) / R.y / R.y, (p.z - C.z) / R.z / R.z).normalize(), lev = (p) => Math.hypot((p.x - C.x) / R.x, (p.y - C.y) / R.y, (p.z - C.z) / R.z);
export const onHead = (az, el, off) => v3(Math.sin(az * D) * Math.cos(el * D) * R.x, Math.sin(el * D) * R.y, Math.cos(az * D) * Math.cos(el * D) * R.z).multiplyScalar(1 + (off || 0)).add(C);

// 1本の道すじ。az＝前から左右の角度、el＝高さ、len＝長さ(m)、sweep＝横へ流す、flare＝外へはねる、wave＝うねり、tuck＝内へ入れる
export function guide(o) {
  const n = o.n || Math.max(5, Math.round(o.len / 0.018) + 2), st = o.len / (n - 1), off = o.off == null ? 0.05 : o.off, p = o.from ? v3(...o.from) : onHead(o.az, o.el, off), P = [p.clone()], sweep = o.sweep || 0; let d = o.dir ? v3(...o.dir).normalize() : null, free = -1;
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

const PROF = { tip: (k) => (0.5 + 0.5 * Math.min(1, k * 2.6)) * Math.pow(Math.max(0, 1 - Math.pow(k, 2.1)), 0.95), leaf: (k) => (0.5 + 0.5 * Math.min(1, k * 2.4)) * Math.pow(Math.max(0, 1 - Math.pow(k, 1.9)), 0.72), lock: (k) => (0.62 + 0.38 * Math.min(1, k * 3)) * Math.pow(Math.max(0, 1 - Math.pow(k, 2.6)), 0.8), blunt: (k) => (0.62 + 0.38 * Math.min(1, k * 3)) * (k > 0.93 ? Math.max(0, 1 - (k - 0.93) / 0.07 * 0.75) : 1), tail: (k) => (0.45 + 0.55 * Math.min(1, k * 4)) * Math.pow(Math.max(0, 1 - Math.pow(k, 4)), 0.8), tube: () => 1, panel: (k) => 0.78 + 0.5 * k, ribbon: (k) => (0.55 + 0.45 * Math.min(1, k * 2.5)) * (k > 0.97 ? 0.35 : 1) };

// 髪の面：つむじから、前・横・後ろへ下りる1枚の丸い形（[つむじからの横の距離, 高さ]）。ふさは、すべてこの面にそって流す。頭の形は、ここだけで決まる
const FORM = { f: [[0, 1.622], [0.05, 1.617], [0.094, 1.6], [0.126, 1.57], [0.142, 1.53], [0.146, 1.49], [0.142, 1.45], [0.135, 1.41], [0.128, 1.37]], s: [[0, 1.622], [0.044, 1.612], [0.079, 1.587], [0.101, 1.547], [0.109, 1.5], [0.109, 1.452], [0.104, 1.408], [0.095, 1.372], [0.084, 1.338]], b: [[0, 1.622], [0.05, 1.613], [0.089, 1.589], [0.115, 1.55], [0.122, 1.507], [0.114, 1.46], [0.094, 1.416], [0.073, 1.378], [0.06, 1.342]] }, AX = -0.032;
const onCurve = (F, s) => { const n = F.length - 1, x = Math.max(0, Math.min(1.3, s)) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i, a = F[Math.max(0, i - 1)], b = F[i], c = F[i + 1], d = F[Math.min(n, i + 2)], h = (q) => k > 1 ? c[q] + (c[q] - b[q]) * (k - 1) : 0.5 * (2 * b[q] + (c[q] - a[q]) * k + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * k * k + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * k * k * k); return [h(0), h(1)]; };
export const onForm = (az, s, off) => { const c = Math.cos(az * D), n = Math.sin(az * D), A = onCurve(c > 0 ? FORM.f : FORM.b, s), B = onCurve(FORM.s, s), rz = A[0] + 1e-5, rx = B[0] + 1e-5, r = 1 / Math.sqrt(c * c / rz / rz + n * n / rx / rx) + (off || 0) * Math.min(1, s * 5), y = A[1] * c * c + B[1] * n * n + (off || 0) * Math.max(0, 1 - s * 3.2); return v3(n * r, y, AX + c * r); };
// 面にそった1ふさ。az→to＝根もとから毛先への向き、s＝はじまり、y＝毛先の高さ、bow＝とちゅうのふくらみ、off＝浮かせる、flick＝毛先を外へ、lean＝毛先を横へ
export function flow(o) { const to = o.to == null ? o.az : o.to, s0 = o.s == null ? 0.1 : o.s; let a = s0, b = 1.3; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (onForm(to, m).y > o.y) a = m; else b = m; } const n = o.n || 13, P = []; let free = n - 1;
  for (let i = 0; i < n; i++) { const k = i / (n - 1), q = 1 - Math.pow(1 - k, 1.18), s = s0 + (a - s0) * q, e = k * k * (3 - 2 * k), az = o.az + (to - o.az) * e + (o.bow || 0) * Math.sin(k * Math.PI), p = onForm(az, s, (o.off || 0) * (0.35 + 0.65 * Math.min(1, k * 3)) + (o.flick || 0) * k * k * k); if (o.lean) { p.x += Math.cos(az * D) * o.lean * k * k * k; p.z -= Math.sin(az * D) * o.lean * k * k * k; } if (free === n - 1 && p.y < 1.5) free = Math.max(1, i); P.push(p); } return { P, free }; }

// list ＝ [{ g:道すじ, w:はば, t:厚み, prof, col:0か1, off:(i,k)=>[横,外], stiff }]
// opt.cols＝絵の列の数、opt.cloth＝リボンや すその布（絵は、根もとから先まで1枚ぶん）
export function hair(list, mats, tex, opt) { const cols = (opt && opt.cols) || 4, cloth = opt && opt.cloth, frontIx = [];
  const pts = [], G = [], vert = [], uv = [], ix = [];
  for (const o of list) {
    const { P, free } = o.g, n = P.length, base = pts.length, len = P.reduce((s, p, i) => s + (i ? p.distanceTo(P[i - 1]) : 0), 0); let s = 0; G.push({ base, n, free: Math.min(free, o.free == null ? 99 : o.free), flex: o.flex != null ? o.flex : o.stiff > 0.3 ? 0.12 : Math.min(1, Math.max(0.14, (len - 0.1) * 2.4)) });
    const M = 6, row0 = vert.length, prof = PROF[o.prof || 'lock'], cu = 1 / (o.flat ? 0.5 : 0.105);
    P.forEach((p, i) => { if (i) s += p.distanceTo(P[i - 1]); const k = i / (n - 1), w = o.w * prof(k) / 2, pk = prof(k), th = o.t * (0.35 + 0.65 * pk) * Math.min(1, pk * 2.6 + 0.04), of = o.off ? o.off(i, k) : [0, 0]; pts.push(p.clone());
      for (let m = 0; m < M; m++) { const a = m / M * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), cb = x * w, cn = y > 0 ? y * th - x * x * w * w * cu * 0.5 : y * th * 0.35 - x * x * w * w * cu * 0.5; let nb = x * th + x * w * cu * 0.35 * th * 4, nn = y * w; if (opt && opt.round && !cloth) nb *= opt.round; const L = Math.hypot(nb, nn) || 1; vert.push([base + i, cb + of[0], cn + of[1], nb / L, nn / L]); uv.push(((o.col || 0) + 0.06 + 0.88 * (x * 0.5 + 0.5)) / cols, cloth ? 0.01 + 0.98 * k : o.v ? o.v + y * 0.06 : THREEclamp((1.612 - p.y + 0.1 * p.z + 0.013 * Math.sin(G.length * 12.9) + (o.w < 0.018 ? 0.02 : 0)) / 0.62)); } });
    const front = P.some((q) => q.z > 0.045), ix0 = ix.length; // 顔に影を落とすのは、前の髪だけ
    for (let i = 1; i < n; i++) for (let m = 0; m < M; m++) { const a = row0 + (i - 1) * M + m, b = row0 + (i - 1) * M + (m + 1) % M; ix.push(a, a + M, b, b, a + M, b + M); } if (front) for (let i = ix0; i < ix.length; i++) frontIx.push(ix[i]);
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
        hp.copy(o).applyMatrix4(inv); if (hp.y > 1.40 && !cloth) { const e = lev(hp); if (e < 1.02) o.copy(hp.sub(C).multiplyScalar(1.02 / e).add(C).applyMatrix4(M)); } if (chest) for (const [c, r] of chest) { const d = o.distanceTo(c); if (d < r) o.sub(c).multiplyScalar(r / d).add(c); } } });
    for (const l of G) for (let i = 0; i < l.n; i++) { const j = l.base + i, a = S[l.base + Math.max(0, i - 1)].p, b = S[l.base + Math.min(l.n - 1, i + 1)].p; TT.copy(b).sub(a).normalize(); hp.copy(pts[j]); if (hp.y > 1.44) N.copy(nrm(hp)); else N.set(hp.x - C.x, 0.0, hp.z - C.z).normalize(); N.transformDirection(M); N.addScaledVector(TT, -N.dot(TT)).normalize(); B.crossVectors(TT, N); F[j][0].copy(B); F[j][1].copy(N); }
    for (let v = 0; v < nV; v++) { const [j, cb, cn, nb, nn] = vert[v], p = S[j].p, b = F[j][0], n = F[j][1], q = v * 3; pos[q] = p.x + b.x * cb + n.x * cn; pos[q + 1] = p.y + b.y * cb + n.y * cn; pos[q + 2] = p.z + b.z * cb + n.z * cn; nor[q] = b.x * nb + n.x * nn; nor[q + 1] = b.y * nb + n.y * nn; nor[q + 2] = b.z * nb + n.z * nn; }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
  }
  return { mesh, frontIx, step, tris: ix.length / 3 };
}
const THREEclamp = (x) => Math.max(0.002, Math.min(0.998, x));

// 髪の絵：上から下へ、根もと→つや→毛先。4列＝外の髪・内がわの色・差し色・少し明るい毛。c.dip＝[はじまり,おわり]（高さ0〜1）で毛先の色に変わる
export function hairTex(c) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; const x = cv.getContext('2d'); x.scale(2, 2); const M = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString(), dip = c.dip, ac = c.ac || c.in || c.hi;
  [[c.a, c.b, c.tip || c.a], [c.in || c.a, c.in2 || c.in || c.b, c.in || c.tip || c.a], [ac, M(ac, c.b, 0.45), c.acTip || ac], [M(c.a, c.hi, 0.16), M(c.b, c.hi, 0.08), c.tip || c.a]].forEach(([a, b, t], q) => {
    const X = q * 128, g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, b); g.addColorStop(0.07, a); if (dip && q !== 1) { g.addColorStop(dip[0], a); g.addColorStop((dip[0] + dip[1]) / 2, M(a, t, 0.62)); g.addColorStop(dip[1], t); g.addColorStop(1, c.tip2 || t); } else { g.addColorStop(0.3, a); g.addColorStop(0.62, t); g.addColorStop(1, t); }
    x.save(); x.beginPath(); x.rect(X, 0, 128, 512); x.clip(); x.fillStyle = g; x.fillRect(X, 0, 128, 512);
    if (c.lux) { const e = x.createLinearGradient(X, 0, X + 128, 0); e.addColorStop(0, 'rgba(12,4,30,.5)'); e.addColorStop(0.3, 'rgba(12,4,30,0)'); e.addColorStop(0.62, 'rgba(255,235,230,.10)'); e.addColorStop(1, 'rgba(12,4,30,.42)'); x.fillStyle = e; x.fillRect(X, 0, 128, 512); }
    for (let i = 0; i < (c.lux ? 5 : 9); i++) { const u = X + 8 + i * (c.lux ? 26 : 14) + Math.sin(i * 7.3) * 4; x.globalAlpha = c.lux ? 0.2 : 0.28; x.strokeStyle = b; x.lineWidth = i % 3 ? 1.6 : 3; x.beginPath(); x.moveTo(u, 0); x.lineTo(u, 512); x.stroke(); }
    if (c.lux) { // つや：ふさ1つに1つ、上はなめらかで下がぎざぎざの、はっきりした形。頭の上で輪にならぶ
const lens = (cx, y0, hw, hh, col, al) => { x.globalAlpha = al; x.fillStyle = col; x.beginPath(); x.moveTo(X + cx - hw, y0); x.quadraticCurveTo(X + cx, y0 - hh * 0.3, X + cx + hw, y0); x.quadraticCurveTo(X + cx + hw * 0.45, y0 + hh * 0.3, X + cx + hw * 0.1, y0 + hh); x.quadraticCurveTo(X + cx - hw * 0.5, y0 + hh * 0.3, X + cx - hw, y0); x.fill(); };
      if (c.flow) { for (const [cx, y, w2, h, al] of [[40, 40, 15, 40, 0.42], [64, 37, 17, 52, 0.5], [88, 42, 13, 34, 0.38]]) lens(cx, y, w2, h, c.hi2 || ac, al); for (const [cx, y, w2, h, al] of [[50, 43, 6, 22, 0.55], [67, 40, 9, 32, 0.75], [84, 45, 5, 16, 0.45]]) lens(cx + q * 3, y, w2, h, c.hi, al); } else { lens(64, 44, 48, 34, c.hi2 || ac, 0.5); lens(55 + q * 6, 47, 29, 20, c.hi, 0.8); }
    } else {
    // つや：細いすじを、束ごとに長さを変えて。lux は、下に色のついた2本目
    const shine = (y0, col, k, al) => { x.fillStyle = col; for (let i = 0; i < 26; i++) { const r = Math.sin(i * 12.9 + q) * 0.5 + 0.5, u = X + i * 5 + 1, y = 512 * (y0 + 0.006 * Math.sin(i * 0.9)) + r * 5, h = (5 + r * 13) * k; x.globalAlpha = (0.34 + 0.4 * r) * al; x.beginPath(); x.ellipse(u, y, 1.6 + r * 1.5, h, 0, 0, 7); x.fill(); } }; shine(0.082, c.hi, 1, 1); 
    }
    x.restore(); });
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; return t;
}
