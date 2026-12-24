// ひだの短い布（すそ）を、1枚につながった輪で作る。骨も物理エンジンも使わない。
// 腰の座標で考え、太もも2本（太い棒）に当たる向きだけ外へ持ち上げ、となりの列とならし、少しおくれてついてくる。
// 使い方：const S = skirt(T, { y, len, r:(角度)=>半径, flare, cols, rows, mats }); 毎コマ S.step(key, 腰の行列, 太ももの線分[[股,ひざ],[股,ひざ]], dt, 風)
export function skirt(T, o) {
  const C = o.cols || 48, R = o.rows || 6, n = (C + 1) * (R + 1), TH = o.thigh || 0.07, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = [], ix = [], g = new T.BufferGeometry(), v = (x, y, z) => new T.Vector3(x, y, z), base = o.flare == null ? 0.3 : o.flare, D = o.pleat == null ? 0.007 : o.pleat;
  for (let c = 0; c <= C; c++) for (let r = 0; r <= R; r++) { uv.push(c / 2, r / R); if (c < C && r < R) { const a = c * (R + 1) + r, b = a + R + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } }
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); o.mats.forEach((_, i) => g.addGroup(0, ix.length, i));
  const mesh = new T.Mesh(g, o.mats); mesh.frustumCulled = false; const st = {}, inv = new T.Matrix4(), A = v(), B = v(), Q = v(), P = v(), W = v(), MAX = o.max || 1.25, COV = o.cover || 0.106;
  // 列 c を角度 th だけ外へ開いた時、いちばん下までの点が太ももからどれだけ離れるか（負なら、めりこみ）
  const ring = Array.from({ length: C }, (_, c) => { const a = c / C * Math.PI * 2, r = o.r(a); return { s: Math.sin(a), c: Math.cos(a), r }; });
  const point = (q, th, k, out) => { const l = k * o.len; return out.set(q.s * (q.r + Math.sin(th) * l), o.y - Math.cos(th) * l, q.c * (q.r + Math.sin(th) * l)); };
  const away = (q, th, legs) => { let m = 9; for (let i = 2; i <= 5; i++) { point(q, th, i / 5, P); for (const [a, b] of legs) { W.subVectors(b, a); const t = Math.max(0, Math.min(1, Q.subVectors(P, a).dot(W) / W.lengthSq())); m = Math.min(m, Q.copy(a).addScaledVector(W, t).distanceTo(P) - TH * (1 - 0.2 * t)); } } return m; };
  function step(key, M, thighs, dt, wind) {
    const s = st[key] = st[key] || { th: new Float32Array(C).fill(base), w: new Float32Array(C) }; inv.copy(M).invert(); const L = thighs.map(([a, b]) => [a.clone().applyMatrix4(inv), b.clone().applyMatrix4(inv)]), wv = wind ? v().copy(wind).transformDirection(inv).clone().multiplyScalar(wind.length()) : null, need = new Float32Array(C);
    for (let c = 0; c < C; c++) { const q = ring[c], push = wv ? (q.s * wv.x + q.c * wv.z) * (o.wind || 0.35) : 0; let th = Math.max(0.06, base + push); if (away(q, th, L) < 0) { let lo = th, hi = MAX; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (away(q, m, L) < 0) lo = m; else hi = m; } th = hi; } need[c] = th; }
    // となりとならす：いちばん高い所はそのまま、まわりがなだらかに持ち上がる（布がつながって見える）
    for (let k = 0; k < 7; k++) { const p = need.slice(); for (let c = 0; c < C; c++) need[c] = Math.max(p[c], (p[(c + 1) % C] + p[(c + C - 1) % C]) / 2 - 0.012); }
    for (let c = 0; c < C; c++) { if (dt > 0) { s.w[c] += ((need[c] - s.th[c]) * 210 - s.w[c] * 17) * dt; s.th[c] += s.w[c] * dt; } if (s.th[c] < need[c] - 0.05) { s.th[c] = need[c] - 0.05; s.w[c] = Math.max(0, s.w[c]); } }
    for (let c = 0; c <= C; c++) { const q = ring[c % C], th = s.th[c % C]; for (let r = 0; r <= R; r++) { const k = r / R, b = th * (0.55 + 0.45 * k); point(q, b, k, P); const d = (c % 2 ? -1 : 1) * D * Math.min(1, k * 1.6); P.x += q.s * d; P.z += q.c * d; for (const [a, b2] of L) { W.subVectors(b2, a); const t = Math.max(-0.2, Math.min(1, Q.subVectors(P, a).dot(W) / W.lengthSq())); Q.copy(a).addScaledVector(W, t); const e = P.distanceTo(Q), wantR = (COV - 0.022 * Math.max(0, t)) * Math.min(1, 0.55 + k * 1.6) + d * 0.6; if (e < wantR) P.sub(Q).multiplyScalar(wantR / e).add(Q); } P.applyMatrix4(M); P.toArray(pos, (c * (R + 1) + r) * 3); } }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals(); // つなぎ目（列0とC）の向きをそろえる
    for (let r = 0; r <= R; r++) { const a = r * 3, b = (C * (R + 1) + r) * 3; for (let i = 0; i < 3; i++) nor[a + i] = nor[b + i] = (nor[a + i] + nor[b + i]) / 2; }
  }
  return { mesh, step, tris: ix.length / 3 };
}
