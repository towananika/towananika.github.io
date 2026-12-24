// 走る子の体・第2版（まずリナだけ）。2026-12-23 ひびき「骨格とかキャラをより改善してほしい」。
// 第1版 fig.js との違い：骨の長さと肩・骨盤の動き／筋肉のふくらみがある太さ／つぎ目の線を消す／3色の塗りとふちの光／
// 髪は1ふさずつ、頭のまわりに立体で置く／顔の輪郭は、正面・ななめ・横顔の3枚を混ぜる。関節は3D、塗りは2D。素材なし。
// 3人は大学の駅伝チームの成人（2026-12-23 ひびき「年齢は成人とする」）。見せ方の決まり：美しさは姿勢・動き・表情・服・光で。長そで・ゆったりした短パン・足首までのタイツ、体の強調はしない。
(function (root) {
  'use strict';
  const F1 = root.LightFig || (typeof require !== 'undefined' ? require('./fig.js') : null), { add, sub, dot, len, norm, cross, lerp } = F1.vec, TAU = Math.PI * 2, D2R = Math.PI / 180;
  const mix = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const L = { shin: 0.395, thigh: 0.39, ank: 0.07, lo: 0.15, up: 0.225, neck: 0.062, head: 0.103, hip: 0.078, sh: 0.15, ua: 0.25, fa: 0.225 };

  // ---- 走りの姿勢。ph 0〜1 ＝ 2歩。第1版の足の運びに、肩・骨盤・手首・足首の動きを足す
  function gait(ph, tired, amp) {
    const R = root.LightRun || require('./run.js'), q = R.gait(ph, tired, amp); amp = amp == null ? 1 : amp;
    const tw = Math.cos(TAU * (ph - 0.93)) * amp, tired2 = tired || 0;
    q.pt = tw * 0.16; q.tw = -tw * 0.26; q.pdrop = Math.sin(TAU * (ph - 0.02)) * 0.05 * amp; // 骨盤：回る・遊ぶ足の側が下がる
    for (const [s, k, p] of [['R', -1, ph], ['L', 1, ph + 0.5]]) { // 腕：肩から振る。後ろへ引く時に開き、前で閉じる
      const w = Math.cos(TAU * (p - 0.93)), a = -14 - 40 * amp * w * (1 - tired2 * 0.22), e = 94 - 17 * w * amp - tired2 * 8, out = 0.2 + 0.12 * Math.max(0, w) + tired2 * 0.12, f = (a + e) * D2R;
      q['a' + s] = [k * out, -Math.cos(a * D2R), Math.sin(a * D2R)]; q['f' + s] = [-k * mix(0.06, 0.42, clamp(0.5 - w * 0.5, 0, 1)), -Math.cos(f), Math.sin(f)]; q['g' + s] = -w * 0.028 * amp; // 肩そのものも前後する
    }
    const ln = 0.1 + 0.06 * amp + tired2 * 0.05; q.sp = [Math.sin(TAU * ph) * 0.025 * amp, 1, ln + 0.03]; q.ch = [-Math.sin(TAU * ph) * 0.03 * amp, 1, ln * 0.62 + tired2 * 0.07]; q.hd = [Math.sin(TAU * ph) * 0.02 * (1 + tired2 * 2), 1, 0.03 + tired2 * 0.12 + Math.sin(TAU * 2 * ph) * 0.014];
    return q;
  }

  // すねに対する足の向き。足首は、つま先が上がる側20°・のびる側36°まで（走る人の実測は、上がる側およそ25°・のびる側およそ25°）
  function foot(sd, fwd, p) { const want = norm(lerp(fwd, norm(add(sd, fwd, 0.42)), p)), c0 = dot(want, sd), c = clamp(c0, -0.342, 0.588), n = norm(cross(sd, [1, 0, 0])), t = sub(want, sd.map((x) => x * c0)), side = dot(t, n) > 0.02 ? norm(t) : n; return norm(add(side.map((x) => x * Math.sqrt(1 - c * c)), sd, c)); }
  function joints(fr, pos) {
    const q = fr.q, up = norm(q.sp), side = (u, a, dr) => { const x = [Math.cos(a), dr || 0, -Math.sin(a)], d = dot(u, x); return norm(sub(x, [u[0] * d, u[1] * d, u[2] * d])); }, pl = norm([Math.cos(q.pt || 0), q.pdrop || 0, -Math.sin(q.pt || 0)]), left = side(up, q.pt || 0, (q.pdrop || 0) * 0.6), J = {};
    J.pel = [0, 0, 0]; J.wai = add(J.pel, up, L.lo); const cu = norm(q.ch), cl = side(cu, q.tw || 0, -(q.pdrop || 0) * 0.5), cf = cross(cl, cu), hu = norm(q.hd); J.che = add(J.wai, cu, L.up);
    J.nec = add(add(J.che, norm(lerp(cu, hu, 0.4)), L.neck), cf, 0.008); J.hea = add(add(J.nec, hu, L.head * 0.92), [0, 0, 1], 0.012);
    for (const [s, k] of [['L', 1], ['R', -1]]) {
      const g = q['g' + s] || 0, a = norm(q['a' + s]), lift = Math.max(0, a[1] + 0.25); J['sh' + s] = add(add(add(J.che, cl, (L.sh - lift * 0.022) * k), cu, -0.034 + lift * 0.05 + (q.br || 0) * 0.02), cf, g); J['el' + s] = add(J['sh' + s], a, L.ua); const f = norm(q['f' + s]); J['wr' + s] = add(J['el' + s], f, L.fa); J['fd' + s] = f; J['ha' + s] = add(J['wr' + s], f, 0.075);
      J['hi' + s] = add(add(J.pel, pl, L.hip * k), up, -0.03); const th = norm(q['t' + s]), sd = norm(q['s' + s]); J['kn' + s] = add(J['hi' + s], th, L.thigh); J['an' + s] = add(J['kn' + s], sd, L.shin);
      const p = q['p' + s], y = q['y' + s] || 0, fwd = [Math.sin(y), 0, Math.cos(y)], fl = norm(sub(fwd, [sd[0] * dot(fwd, sd) * 0.3, sd[1] * dot(fwd, sd) * 0.3, sd[2] * dot(fwd, sd) * 0.3])), dir = foot(sd, fwd, clamp(p, 0, 1)), sole = norm(cross([1, 0, 0], dir)); if (sole[1] > 0 && Math.abs(sole[1]) > 0.02 && p < 0.2) sole.forEach((v, i) => sole[i] = -v); const so = dot(sole, sd) < 0 ? sole.map((v) => -v) : sole;
      J['fw' + s] = dir; J['so' + s] = so; J['tw' + s] = norm(add(dir, so, -0.62 * clamp(p, 0, 1) * (sd[2] < -0.1 && sd[1] < -0.5 ? 1 : 0.25))); // つま先は、けるときに反る
      J['he' + s] = add(add(J['an' + s], dir, -0.052), so, L.ank); J['ba' + s] = add(add(J['an' + s], dir, 0.098), so, L.ank); J['to' + s] = add(J['ba' + s], J['tw' + s], 0.062); J['b0' + s] = J['he' + s]; J['b1' + s] = add(J['ba' + s], so, 0.004); J['b2' + s] = J['to' + s];
    }
    let lo = 9; for (const n of ['b0L', 'b1L', 'b2L', 'b0R', 'b1R', 'b2R']) lo = Math.min(lo, J[n][1]); if (fr.lo != null) lo = fr.lo;
    const sz = q.w >= 0 ? mix(J.anL[2], J.anR[2], q.w) : 0, cy = Math.cos(fr.yaw), sy = Math.sin(fr.yaw), cb = Math.cos(fr.bank || 0), sb = Math.sin(fr.bank || 0);
    const W = (v) => { const y = v[1] - lo, x = v[0] * cb - y * sb, y2 = v[0] * sb + y * cb, z = v[2] - sz; return [x * cy + z * sy + pos[0], y2, -x * sy + z * cy + pos[2]]; }, W0 = W([0, 0, 0]), D = (v) => sub(W(v), W0), O = {};
    const VEC = /^(so|fw|tw|fd)[LR]$/; for (const n in J) O[n] = VEC.test(n) ? D(J[n]) : W(J[n]);
    O.low = lo; O.up = D(up); O.left = D(left); O.cu = D(cu); O.cl = D(cl); O.cf = D(cf); O.pf = D(cross(left, up)); O.hu = D(hu); const hy = q.hy || 0, hz = [Math.sin(hy), 0, Math.cos(hy)], hd = dot(hu, hz); O.hf = D(norm(sub(hz, hu.map((v) => v * hd)))); O.bodyL = D([1, 0, 0]); O.ground = [pos[0], 0, pos[2]];
    return O;
  }
  const table = new Map();
  function runLow(g0, ph, tired, amp) { // 足がつく間は足から、空中は放物線
    const tq = Math.round(tired * 4) / 4, aq = Math.round(amp * 8) / 8, key = tq + '|' + aq; if (!table.has(key)) { const g = (p) => joints({ q: gait(p, tq, aq), yaw: 0 }, [0, 0, 0]).low, a = g(0.25), b = g(0.5), T = []; for (let i = 0; i < 32; i++) { const p = i / 64, k = (p - 0.25) / 0.25; T.push(p <= 0.25 ? g(p) : mix(a, b, k) - 0.25 * aq * k * (1 - k)); } table.set(key, T); }
    const T = table.get(key), x = (((ph * 2) % 1) + 1) % 1 * 32, i = Math.floor(x); return mix(T[i % 32], T[(i + 1) % 32], x - i);
  }

  // ---- 色：明るい所・かげ・ふちの光・線（線も、塗りの濃い色）
  const M = {
    shirt: { a: '#f4553c', b: '#b32f45', c: '#ff8a66', l: '#6b1630' }, shorts: { a: '#2c3560', b: '#171c3e', c: '#43508a', l: '#0c0f26' }, tights: { a: '#2e2a45', b: '#191630', c: '#4b4570', l: '#0d0a1c' },
    sleeve: { a: '#f7f3f6', b: '#b6b2d2', c: '#ffffff', l: '#5a5480' }, skin: { a: '#ffe0cf', b: '#eda592', c: '#fff1e6', l: '#a04a40' }, shoe: { a: '#ffffff', b: '#aab2d8', c: '#ffffff', l: '#4a4a78' }, foam: { a: '#ff7a55', b: '#c23c40', c: '#ffa27c', l: '#6b1630' },
    hair: { a: '#4a3850', b: '#2a1e34', c: '#8a6a8c', l: '#120a18', hi: '#a88aa8' }
  };
  const EYE = ['#3c0f1c', '#b8342c', '#ffa066'];

  function draw(c, J, S, pr, o) {
    const rimC = o.rim || '#ffd9b0', parts = [], put = (z, f) => parts.push({ z, f }), zc = (p) => pr(p).z, LX = -0.52, LY = -0.5, near = (v) => dot(v, o.toCam);
    const scr = (p, v, r) => { const a = pr(p), b = pr(add(p, v, 0.04)); return [(b.x - a.x) * 25 * r, (b.y - a.y) * 25 * r]; };
    // 輪：中心・横の向き・前の向き・太さ2つ → 画面での太さ
    const rings = (R) => { const P = R.map((r) => pr(r[0])); return R.map((r, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), p = P[i], m = Math.min(r[3], r[4]) * p.s; let w = m; if (d > 0.5) { const nx = -dy / d, ny = dx / d, X = scr(r[0], r[1], r[3]), Y = scr(r[0], r[2], r[4]); w = Math.hypot(X[0] * nx + X[1] * ny, Y[0] * nx + Y[1] * ny); } return { x: p.x, y: p.y, r: Math.max(w, m * 0.85), z: p.z }; }); };
    const fine = (R, n) => { const O = [], at = (i) => R[clamp(i, 0, R.length - 1)]; for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) { const u = k / n, A = at(i - 1), B = at(i), C = at(i + 1), D = at(i + 2), cr = (a, b, e, d) => 0.5 * (2 * b + (e - a) * u + (2 * a - 5 * b + 4 * e - d) * u * u + (3 * b - a - 3 * e + d) * u * u * u); O.push([[0, 1, 2].map((j) => cr(A[0][j], B[0][j], C[0][j], D[0][j])), lerp(B[1], C[1], u), lerp(B[2], C[2], u), cr(A[3], B[3], C[3], D[3]), cr(A[4], B[4], C[4], D[4])]); } O.push(R[R.length - 1]); return O; };
    // 丸と丸をつないだ、ひとつの形（つぎ目の線が出ない）。flat 1=始まりが平ら 2=終わりが平ら
    const U = (a, flat, k, dx, dy) => { const p = new Path2D(); k = k || 1; dx = dx || 0; dy = dy || 0; const Q = a.map((t) => ({ x: t.x + dx * t.r, y: t.y + dy * t.r, r: t.r * k })); const Z = Q.length - 1, cutS = (t) => (flat & 1) && Math.hypot(t.x - Q[0].x, t.y - Q[0].y) < t.r, cutE = (t) => (flat & 2) && Math.hypot(t.x - Q[Z].x, t.y - Q[Z].y) < t.r; Q.forEach((t, i) => { if (!cutS(t) && !cutE(t)) { // 平らな端は、丸をはみ出させない
        p.moveTo(t.x + t.r, t.y); p.arc(t.x, t.y, t.r, 0, TAU); p.closePath(); } const b = Q[i + 1]; if (!b) return; const ex = b.x - t.x, ey = b.y - t.y, d = Math.hypot(ex, ey); if (d < 0.01) return; const nx = -ey / d, ny = ex / d; p.moveTo(t.x - nx * t.r, t.y - ny * t.r); p.lineTo(b.x - nx * b.r, b.y - ny * b.r); p.lineTo(b.x + nx * b.r, b.y + ny * b.r); p.lineTo(t.x + nx * t.r, t.y + ny * t.r); p.closePath(); }); return p; };
    const disc = (p, x, y, rx, ry) => { const P = new Path2D(); for (let i = 0; i <= 20; i++) { const t = i / 20 * TAU, q = pr(add(add(p, x, Math.cos(t) * rx), y, Math.sin(t) * ry)); i ? P.lineTo(q.x, q.y) : P.moveTo(q.x, q.y); } P.closePath(); return P; };
    const S0 = pr(J.che).s, LW = clamp(0.0075 * S0, 0.7, 4.2);
    const ink = (P, m, k) => { c.save(); c.translate(LW * 0.16, LW * 0.2); c.strokeStyle = m.l; c.lineWidth = LW * 2 * (k || 1); c.lineJoin = 'round'; c.stroke(P); c.restore(); };
    const paint = (P, a, m, flat, lit) => { const r = a.reduce((s, t) => s + t.r, 0) / a.length; c.save(); c.clip(P); c.fillStyle = rimC; c.fill(P); c.save(); c.translate(-r * 0.1, r * 0.02); c.fillStyle = m.b; c.fill(P); c.restore(); c.fillStyle = m.a; c.fill(U(a, 0, lit || 0.8, LX * 0.3, LY * 0.14)); if (m.c && !m.dull) { c.globalAlpha *= 0.55; c.fillStyle = m.c; c.fill(U(a, 0, 0.2, LX * 0.72, LY * 0.2)); } c.restore(); };
    const limb = (R, m, flat, k, open) => { const a = rings(R), P = U(a, flat); ink(open ? U(a, flat | open) : P, m, k); paint(P, a, m, flat); return a; };
    const seam = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = w * S0; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => { const q = pr(p); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.stroke(); };
    const frame = (d, lat) => { const k = dot(d, lat), x = norm(sub(lat, d.map((v) => v * k))), y = cross(d, x); return [x, dot(y, J.pf) < 0 && Math.abs(d[1]) > 0.35 ? y.map((v) => -v) : y]; };
    const body = zc(lerp(J.wai, J.che, 0.5));

    // ---- 足
    for (const s of ['L', 'R']) {
      const hi = J['hi' + s], kn = J['kn' + s], an = J['an' + s], td = norm(sub(kn, hi)), sd = norm(sub(an, kn)), lat = J.left, X1 = frame(td, lat)[0], Y1 = cross(X1, td).map((v) => v), X2 = frame(sd, lat)[0], Y2 = cross(X2, sd), sg = dot(cross(X1, [0, -1, 0]), J.pf) > 0 ? 1 : -1, f1 = Y1.map((v) => v * sg), f2 = Y2.map((v) => v * sg), kx = norm(lerp(X1, X2, 0.5)), kf = norm(lerp(f1, f2, 0.5)), bent = clamp((1 - dot(td, sd)) / 1.2, 0, 1);
      const T = (t, rx, ry, off) => [add(lerp(hi, kn, t), f1, off), X1, f1, rx, ry], C = (t, rx, ry, off) => [add(lerp(kn, an, t), f2, off), X2, f2, rx, ry];
      const thigh = [T(0, 0.062, 0.068, 0), T(0.25, 0.066, 0.073, 0.006), T(0.5, 0.06, 0.067, 0.009), T(0.75, 0.05, 0.056, 0.006), T(0.92, 0.044, 0.049, 0.003), [add(kn, kf, 0.004 + bent * 0.006), kx, kf, 0.042, 0.047]];
      const shank = [[add(kn, kf, 0.004 + bent * 0.006), kx, kf, 0.042, 0.047], C(0.12, 0.04, 0.044, -0.002), C(0.27, 0.043, 0.049, -0.011), C(0.42, 0.041, 0.046, -0.012), C(0.62, 0.032, 0.036, -0.007), C(0.84, 0.0245, 0.028, -0.001), C(1, 0.025, 0.029, 0)];
      const low = () => {
        const a = limb(fine(shank, 3), M.tights, 0, 1, 1); { c.save(); c.globalAlpha = 0.5; const p = pr(add(kn, kf, 0.03)); if (near(kf) > 0.2) { c.strokeStyle = M.tights.c; c.lineWidth = 0.006 * S0; c.beginPath(); c.arc(p.x, p.y, 0.024 * p.s, 0.4, 2.2); c.stroke(); } c.restore(); }
        shoe(s, a);
      };
      const upr = () => {
        const op = near(td) > 0.12, e = 0.47, R = [[add(hi, J.up, 0.035), X1, f1, 0.05, 0.062], T(0.1, 0.066, 0.078, 0.002), T(0.28, 0.074, 0.086, 0.002), [add(lerp(hi, kn, e), [0, -1, 0], 0.004), X1, f1, 0.082, 0.094]], D = disc(R[3][0], X1, f1, 0.082, 0.094), tg = () => limb(fine(thigh, 2), M.tights, 0, 1, 2);
        const cloth = () => { const a = rings(fine(R, 3)), P = U(a, 2); ink(P, M.shorts); ink(D, M.shorts); c.fillStyle = M.shorts.b; c.fill(D); paint(P, a, M.shorts, 2, 0.84); // すその線・わきの線・しわ
          c.save(); c.clip(P); const E = lerp(hi, kn, e - 0.03); c.strokeStyle = M.shirt.a; c.lineWidth = 0.011 * S0; c.beginPath(); let on = 0; for (let i = 0; i <= 24; i++) { const t = i / 24 * TAU, n = add(X1.map((v) => v * Math.cos(t)), f1, Math.sin(t)), p = pr(add(add(E, X1, Math.cos(t) * 0.081), f1, Math.sin(t) * 0.093)); if (near(n) > -0.05) { on ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); on = 1; } else on = 0; } c.stroke();
          const sg2 = s === 'L' ? 1 : -1, sd3 = X1.map((v) => v * (dot(X1, J.left) > 0 ? sg2 : -sg2)); if (near(sd3) > 0.1) seam([0.02, 0.2, 0.44].map((t) => add(lerp(hi, kn, t), sd3, 0.08)), M.shirt.a, 0.012); c.globalAlpha = 0.5; seam([add(lerp(hi, kn, 0.05), f1, 0.075), add(add(lerp(hi, kn, 0.25), f1, 0.083), X1, 0.03)], M.shorts.l, 0.004); seam([add(lerp(hi, kn, 0.1), f1, 0.075), add(add(lerp(hi, kn, 0.36), f1, 0.085), X1, -0.025)], M.shorts.l, 0.004); c.restore(); };
        if (op) { cloth(); c.fillStyle = '#0b0d22'; c.fill(D); const cut = fine(thigh, 2).slice(3); limb(cut, M.tights, 1, 1, 2); } else { tg(); cloth(); }
      };
      const zl = zc(lerp(kn, an, 0.45)), zu = Math.max(body + 0.012, zc(lerp(hi, kn, 0.6))); if (bent < 0.16) put(Math.min(zl, zu + 0.001) === zl ? zu + 0.0005 : zu + 0.0005, low), put(zu, upr); else put(zl + 0.01, low), put(zu, upr);
    }
    function shoe(s) {
      const an = J['an' + s], f = J['fw' + s], so = J['so' + s], he = J['he' + s], ba = J['ba' + s], to = J['to' + s], x = norm(cross(f, so)), up = so.map((v) => -v), tw = J['tw' + s], P = (p, a, u, rx, ry) => [add(add(p, f, a), up, u), x, up, rx, ry];
      const upper = [P(he, 0.004, 0.05, 0.026, 0.03), P(he, 0.016, 0.036, 0.029, 0.029), P(he, 0.055, 0.038, 0.029, 0.03), P(he, 0.1, 0.032, 0.033, 0.024), P(ba, 0.008, 0.024, 0.036, 0.018), [add(add(to, tw, -0.012), up, 0.016), x, up, 0.028, 0.012]], col = [[add(an, up, 0.012), x, f, 0.029, 0.033], [add(an, so, 0.02), x, f, 0.029, 0.035]];
      const a = rings(fine(upper, 2)), A = U(a, 0), b = rings(col), B = U(b, 0), sl = [[add(he, f, -0.012), 0.02], [add(he, f, 0.03), 0.015], [add(he, f, 0.08), 0.013], [ba, 0.012], [add(to, tw, 0.004), 0.007]].map(([p, r]) => { const q = pr(add(p, up, r * 0.7)); return { x: q.x, y: q.y, r: r * q.s, z: q.z }; });
      const wide = near(f), w = rings([[add(he, up, 0.01), x, up, 0.029, 0.012], [add(ba, up, 0.008), x, up, 0.037, 0.01], [add(to, up, 0.006), x, up, 0.026, 0.006]]), K = Math.abs(wide) > 0.75 ? U(w, 0) : U(sl, 0); // 底：厚いスポンジ
      ink(B, M.shoe, 0.8); ink(A, M.shoe, 0.8); ink(K, M.foam, 0.8); paint(B, b, M.shoe); paint(A, a, M.shoe); paint(K, sl, M.foam);
      const side = near(x) > 0 ? 1 : -1, sf = (p, k, u) => add(add(add(p, f, k), up, u), x, side * 0.032); if (Math.abs(near(x)) > 0.3) { seam([sf(he, 0.05, 0.024), sf(he, 0.075, 0.05)], M.shirt.a, 0.009); seam([sf(he, 0.075, 0.022), sf(he, 0.1, 0.045)], M.shirt.a, 0.009); } for (const k of [0.085, 0.102, 0.119]) { const m = add(add(he, f, k), up, 0.06 - (k - 0.085) * 0.45); seam([add(m, x, -0.013), add(m, x, 0.013)], M.shoe.b, 0.005); }
      seam([add(he, f, -0.02), add(he, f, 0.08), ba, to], M.shorts.l, 0.006);
    }

    // ---- 胴（ゆったりした上着）
    const SEC = [[J.pel, -0.055, 0.116, 0.1, 0], [J.pel, 0.03, 0.108, 0.093, 0], [J.wai, -0.02, 0.092, 0.08, 1], [J.wai, 0.07, 0.1, 0.085, 1], [J.wai, 0.14, 0.114, 0.09, 1], [J.che, -0.035, 0.124, 0.082, 1], [J.che, 0.004, 0.098, 0.062, 1], [J.che, 0.028, 0.052, 0.05, 1]].map(([p, u, rx, ry, ch], i) => { const wind = i < 2 ? -0.012 * (o.run || 0) * (1 + 0.5 * Math.sin((o.ph || 0) * 2 * TAU)) : 0; return [add(add(p, ch ? J.cu : J.up, u), J.pf, wind), ch ? J.cl : J.left, ch ? J.cf : J.pf, rx, ry]; });
    const surf = (h, ang, g) => { const x = clamp(h, 0, 1) * (SEC.length - 1), i = Math.min(SEC.length - 2, Math.floor(x)), u = x - i, A = SEC[i], B = SEC[i + 1], p = lerp(A[0], B[0], u), X = lerp(A[1], B[1], u), Y = lerp(A[2], B[2], u); return { p: add(add(p, X, Math.sin(ang) * (mix(A[3], B[3], u) + g)), Y, Math.cos(ang) * (mix(A[4], B[4], u) + g)), n: norm(add(X.map((v) => v * Math.sin(ang)), Y, Math.cos(ang))) }; };
    const spl = (P, a, first) => { for (let i = 0; i < a.length - 1; i++) { const p0 = a[Math.max(0, i - 1)], p1 = a[i], p2 = a[i + 1], p3 = a[Math.min(a.length - 1, i + 2)]; if (!i) first ? P.moveTo(p1[0], p1[1]) : P.lineTo(p1[0], p1[1]); P.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } };
    put(body, () => {
      const w = SEC.map(([p, x, y, rx, ry], i) => { const q = pr(p), a = pr(SEC[Math.max(0, i - 1)][0]), b = pr(SEC[Math.min(SEC.length - 1, i + 1)][0]), d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d, ny = (b.x - a.x) / d, X = scr(p, x, rx), Y = scr(p, y, ry); return { x: q.x, y: q.y, nx, ny, r: Math.hypot(X[0] * nx + X[1] * ny, Y[0] * nx + Y[1] * ny) }; });
      const lf = w.map((q) => [q.x + q.nx * q.r, q.y + q.ny * q.r]), rt = w.map((q) => [q.x - q.nx * q.r, q.y - q.ny * q.r]), P = new Path2D(); spl(P, lf, 1); spl(P, rt.slice().reverse()); P.closePath();
      const H = disc(...SEC[0]), caps = ['L', 'R'].map((s) => { const k = s === 'L' ? 1 : -1, e = norm(sub(J['el' + s], J['sh' + s])); return U(rings([[add(add(J.che, J.cl, 0.05 * k), J.cu, -0.018), J.cu, J.cf, 0.04, 0.045], [J['sh' + s], J.cu, J.cf, 0.039, 0.042], [add(J['sh' + s], e, 0.03), J.cu, J.cf, 0.039, 0.042]]), 0); });
      // 首
      const nk = [[add(J.che, J.cu, -0.02), J.cl, J.cf, 0.05, 0.045], [add(J.che, J.cu, 0.022), J.cl, J.cf, 0.037, 0.037], [J.nec, J.cl, J.cf, 0.031, 0.033], [lerp(J.nec, J.hea, 0.45), J.cl, J.cf, 0.031, 0.035]], back = near(J.cf) < -0.1, na = rings(fine(back ? nk.slice(1) : nk, 2)), NP = U(na, 0), neck = () => { ink(NP, M.skin, 0.7); paint(NP, na, M.skin); c.save(); c.clip(NP); const h = pr(add(J.nec, J.hu, 0.02)); c.fillStyle = 'rgba(196,96,96,.5)'; c.beginPath(); c.ellipse(h.x + 0.01 * h.s, h.y, 0.07 * h.s, 0.045 * h.s, 0, 0, TAU); c.fill(); c.restore(); };
      if (!back) neck();
      for (const q of [H, P, ...caps]) ink(q, M.shirt); const all = new Path2D(); all.addPath(P); c.save();
      for (const q of [H, P, ...caps]) { c.fillStyle = M.shirt.b; c.fill(q); } // 明るい所は、光の向きにずらした同じ形
      const r = w[3].r; for (const q of [H, P, ...caps]) { c.save(); c.clip(q); c.fillStyle = rimC; c.fill(q); c.translate(-r * 0.045, 0); c.fillStyle = M.shirt.b; c.fill(q); c.translate(-r * 0.3, -r * 0.05); c.fillStyle = M.shirt.a; c.fill(q); c.restore(); }
      for (const q of caps) { c.save(); c.clip(P); c.fillStyle = M.shirt.a; c.fill(q); c.restore(); } c.restore();
      const line = (h0, a0, h1, a1, col, wd, al) => { const A = []; for (let i = 0; i <= 6; i++) { const s2 = surf(mix(h0, h1, i / 6), mix(a0, a1, i / 6), 0.001); if (near(s2.n) < 0.05) return; A.push(s2.p); } c.save(); c.globalAlpha = al; const q = A.map(pr), n = q.length; c.fillStyle = col; c.beginPath(); const W2 = wd * S0; q.forEach((p, i) => { const k = Math.sin((i + 0.3) / (n - 0.4) * Math.PI) * W2; i ? c.lineTo(p.x - k, p.y) : c.moveTo(p.x, p.y); }); for (let i = n - 1; i >= 0; i--) { const k = Math.sin((i + 0.3) / (n - 0.4) * Math.PI) * W2; c.lineTo(q[i].x + k, q[i].y); } c.closePath(); c.fill(); c.restore(); };
      const st = (a, off) => { for (const [h0, h1] of [[0.02, 0.3], [0.3, 0.62]]) line(h0, a, h1, a, M.sleeve.a, 0.008, 1); }; st(Math.PI / 2 + 0.12); st(-Math.PI / 2 - 0.12); // わきの白い線
      const tw = Math.sin((o.ph || 0) * TAU) * (o.run || 0); for (const b of [0, Math.PI]) { line(0.42, b - 0.9, 0.12, b + 0.1 + tw * 0.35, M.shirt.b, 0.0065, 0.85); line(0.36, b + 1.0, 0.06, b + 0.45 + tw * 0.3, M.shirt.b, 0.0065, 0.85); line(0.68, b - 1.0, 0.52, b - 0.2 + tw * 0.2, M.shirt.b, 0.005, 0.8); line(0.7, b + 1.0, 0.5, b + 0.3 + tw * 0.2, M.shirt.b, 0.005, 0.8); line(0.24, b - 0.35, 0.02, b - 0.2 + tw * 0.2, M.shirt.b, 0.006, 0.7); }
      // ゼッケン
      const bb = (b) => { const Q = [[0.68, -0.62], [0.68, 0.62], [0.43, 0.66], [0.43, -0.66]].map(([h, a]) => surf(h, b ? Math.PI - a : a, 0.003)), m = surf(0.55, b ? Math.PI : 0, 0); if (near(m.n) < 0.22) return; const q = Q.map((v) => pr(v.p)); if (b) { [q[0], q[1]] = [q[1], q[0]]; [q[2], q[3]] = [q[3], q[2]]; } c.beginPath(); q.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.fillStyle = '#fffaf2'; c.fill(); c.strokeStyle = '#8a4a5a'; c.lineWidth = LW * 0.7; c.stroke(); c.save(); const e = b ? 1 : 1, [A, B, , D] = b ? q : q; c.transform((A.x - B.x) / 100 * -e, (A.y - B.y) / 100 * -e, (D.x - A.x) / 70, (D.y - A.y) / 70, A.x, A.y); if ((B.x - A.x) < 0) { c.translate(100, 0); c.scale(-1, 1); } c.fillStyle = '#2a2f5a'; c.font = '800 58px "Arial Black",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('3', 50, 38); c.fillStyle = M.shirt.a; c.fillRect(0, 0, 100, 7); c.restore(); }; bb(0); bb(1);
      // えり
      const cl = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * TAU, v = Math.max(0, Math.cos(t)); cl.push(add(add(add(J.che, J.cu, 0.03 - v * v * 0.034), J.cl, Math.sin(t) * 0.05), J.cf, Math.cos(t) * (0.045 + v * 0.018))); }
      if (o.sash) tasuki(); if (back) neck(); const vis = cl.map((p, i) => near(norm(add(J.cl.map((v) => v * Math.sin(i / 28 * TAU)), J.cf, Math.cos(i / 28 * TAU)))) > -0.35); c.strokeStyle = M.shirt.l; for (const [col, wd] of [[M.shirt.l, 0.014], [M.sleeve.a, 0.0095]]) { c.strokeStyle = col; c.lineWidth = wd * S0; c.lineCap = 'round'; c.beginPath(); let on = 0; cl.forEach((p, i) => { if (!vis[i]) { on = 0; return; } const q = pr(p); on ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); on = 1; }); c.stroke(); }
    });
    // ---- たすき：渡した子の色が1本ずつ重なる
    const band = (pts, w) => { const cs = o.sash, n = cs.length, s = S0, tot = w * s; if (pts.length < 2) return; const go = (col, lw, off, a) => { c.globalAlpha = a == null ? 1 : a; c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); pts.forEach((q, i) => { const b = pts[Math.min(pts.length - 1, i + 1)], p = pts[Math.max(0, i - 1)], d = Math.hypot(b.x - p.x, b.y - p.y) || 1, x = q.x - (b.y - p.y) / d * off, y = q.y + (b.x - p.x) / d * off; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }; c.lineCap = 'butt'; c.lineJoin = 'round'; c.globalCompositeOperation = 'lighter'; go(cs[n - 1], tot * 1.9, 0, 0.12 + 0.2 * (o.glow || 0)); c.globalCompositeOperation = 'source-over'; go('#7a5a6a', tot + LW * 1.8, 0); go('#fff8ec', tot, 0); for (let i = 0; i < n; i++) go(cs[i], tot * 0.8 / n * 1.03, ((i + 0.5) / n - 0.5) * tot * 0.8); go('#5a2a50', tot * 0.2, tot * 0.4, 0.22); go('#ffffff', tot * 0.14, -tot * 0.22, 0.35 + 0.4 * (o.glow || 0)); c.globalAlpha = 1; };
    const strip = (A, B) => { const n = o.sash.length, N = A.length; if (N < 2) return; const e = (u) => A.map((a, i) => [mix(a.x, B[i].x, u), mix(a.y, B[i].y, u)]), poly = (u, v) => { const P = new Path2D(), l = e(u), r = e(v); l.forEach((p, i) => i ? P.lineTo(p[0], p[1]) : P.moveTo(p[0], p[1])); for (let i = N - 1; i >= 0; i--) P.lineTo(r[i][0], r[i][1]); P.closePath(); return P; }, W = poly(0, 1); c.lineJoin = 'round'; c.strokeStyle = '#7a4a5e'; c.lineWidth = LW * 1.5; c.stroke(W); c.fillStyle = '#fff8ec'; c.fill(W); for (let i = 0; i < n; i++) { c.fillStyle = o.sash[i]; c.fill(poly(0.1 + 0.8 * i / n, 0.1 + 0.8 * (i + 1) / n + 0.012)); } c.fillStyle = 'rgba(90,40,90,.24)'; c.fill(poly(0.8, 1)); c.fillStyle = `rgba(255,255,255,${0.28 + 0.4 * (o.glow || 0)})`; c.fill(poly(0.2, 0.32)); };
    function tasuki() { for (const b of [0, 1]) { const Q = []; for (let i = 0; i <= 20; i++) { const k = i / 20, a = mix(-0.72, 1.2, ss(k) * 0.4 + k * 0.6), h = mix(0.985, 0.12, Math.pow(k, 0.92)); Q.push(surf(h, b ? Math.PI - a : a, 0.005)); } let A = [], B = []; const end = () => { strip(A, B); A = []; B = []; }; Q.forEach((q, i) => { if (near(q.n) < 0.02) return end(); const d = norm(sub(Q[Math.min(20, i + 1)].p, Q[Math.max(0, i - 1)].p)), x = norm(cross(d, q.n)); A.push(pr(add(q.p, x, 0.021))); B.push(pr(add(q.p, x, -0.021))); }); end(); } }
    if (o.sash && S && S.ch.t1) for (const n of ['t2', 't1']) put(zc(S.ch[n][2].p) - 0.02, () => band(S.ch[n].map((q) => pr(q.p)), n === 't1' ? 0.036 : 0.03));

    // ---- 腕と手
    for (const s of ['L', 'R']) {
      const k = s === 'L' ? 1 : -1, sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], ad = norm(sub(el, sh)), fd = J['fd' + s], X1 = frame(ad, J.cf)[0], Y1 = cross(ad, X1), X2 = frame(fd, J.cl)[0], Y2 = cross(fd, X2), A = (t, a, b) => [lerp(sh, el, t), X1, Y1, a, b], B = (t, a, b, u) => [add(lerp(el, wr, t), J.cl, (u || 0) * k), X2, Y2, a, b], ex = norm(lerp(X1, X2, 0.5)), ey = norm(lerp(Y1, Y2, 0.5));
      const arm = [A(0.1, 0.036, 0.036), A(0.4, 0.035, 0.034), A(0.75, 0.029, 0.029), [el, ex, ey, 0.0275, 0.0285], B(0.14, 0.03, 0.028, 0.002), B(0.32, 0.03, 0.026, 0.002), B(0.65, 0.0235, 0.0215), B(0.98, 0.0185, 0.0165)];
      const inner = () => { const a = limb(fine(arm, 3), M.sleeve, 2); c.save(); c.clip(U(a, 2)); const out = J.cl.map((v) => v * k); if (near(out) > -0.1) seam([lerp(sh, el, 0.45), lerp(sh, el, 0.8), el, lerp(el, wr, 0.35), lerp(el, wr, 0.98)].map((p, i) => add(p, out, [0.03, 0.028, 0.026, 0.028, 0.018][i])), M.shirt.a, 0.009); c.globalAlpha = 0.8; const e1 = add(el, ad, -0.02); seam([add(e1, X1, 0.02), add(el, X1, 0.004)], M.sleeve.b, 0.005); seam([add(el, fd, 0.03), add(add(el, fd, 0.045), X2, 0.018)], M.sleeve.b, 0.005); c.restore(); tape(); };
      const tape = () => { const a = rings([B(0.86, 0.022, 0.02), B(0.98, 0.0215, 0.0195)]), P = U(a, 3); ink(P, M.sleeve, 0.7); paint(P, a, { a: '#ffffff', b: '#cfc4dc', l: M.sleeve.l }); };
      const R = [A(0, 0.039, 0.042), A(0.2, 0.0415, 0.044), A(0.42, 0.045, 0.048), A(0.56, 0.05, 0.054)], D = disc(R[3][0], X1, Y1, 0.05, 0.054), cloth = () => { const a = rings(fine(R, 3)), P = U(a, 2); ink(P, M.shirt); ink(D, M.shirt); c.fillStyle = M.shirt.b; c.fill(D); paint(P, a, M.shirt, 2, 0.84); c.save(); c.clip(P); const E = lerp(sh, el, 0.525); for (const [col, w] of [[M.sleeve.a, 0.009]]) { c.strokeStyle = col; c.lineWidth = w * S0; c.beginPath(); let on = 0; for (let i = 0; i <= 20; i++) { const t = i / 20 * TAU, n = add(X1.map((v) => v * Math.cos(t)), Y1, Math.sin(t)), p = pr(add(add(E, X1, Math.cos(t) * 0.0495), Y1, Math.sin(t) * 0.0535)); if (near(n) > -0.05) { on ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); on = 1; } else on = 0; } c.stroke(); } c.globalAlpha = 0.8; seam([add(sh, X1, 0.02), add(lerp(sh, el, 0.35), X1, -0.01)], M.shirt.b, 0.006); c.restore();
        // 肩のつぎ目の線を消す
if (near(J.cl.map((v) => v * k)) < 0.8) { const a = rings([[add(add(J.che, J.cl, 0.112 * k), J.cu, -0.026), J.cu, J.cf, 0.03, 0.034], [add(sh, J.cl, -0.012 * k), J.cu, J.cf, 0.0345, 0.036], [add(sh, ad, 0.045), J.cu, J.cf, 0.031, 0.034]]); c.fillStyle = M.shirt.a; c.fill(U(a, 0, 1, 0.05, 0.12)); } };
      const zE = zc(el), zW = zc(wr), z0 = zc(sh); put(Math.min(zE, zW) * 0.6 + z0 * 0.4 - 0.03, () => { const op = near(ad) > 0.1, hf = zW > zE; if (hf) hand(s, k); if (op) { cloth(); c.fillStyle = M.shirt.l; c.fill(D); const cut = fine(arm, 3).slice(5), a = rings(cut), P = U(a, 3); ink(P, M.sleeve); paint(P, a, M.sleeve); tape(); } else { inner(); cloth(); } if (!hf) hand(s, k); });
    }
    function hand(s, k) { // 軽くにぎった手。o.open でひらく
      const w = J['wr' + s], d = J['fd' + s], pm = norm(sub(J.cl.map((v) => -v * k), d.map((v) => v * dot(J.cl, d) * -k))), th = norm(cross(d, pm).map((v) => v * k)), tU = dot(th, J.cu) * dot(d, J.cf) + dot(th, J.cf) * 0.3 < -0.2 ? th.map((v) => -v) : th, op = o.open || 0, G = (a, p, t, r) => { const q = pr(add(add(add(w, d, a), pm, p), tU, t)); return { x: q.x, y: q.y, r: r * q.s, z: q.z }; };
      const palm = [G(0.002, 0, 0, 0.0165), G(0.03, 0.002, 0.002, 0.0215), G(0.055, 0.003, 0, 0.0225)], F = [], n = 4; for (let i = 0; i < n; i++) { const t = 0.021 - i * 0.0135, a = 0.066 - i * 0.003; F.push(op > 0.5 ? [G(a, 0.002, t * 1.1, 0.0092), G(a + 0.028, 0.006, t * 1.35, 0.0086), G(a + (i === 0 || i === 3 ? 0.05 : 0.058), 0.012, t * 1.5, 0.0066)] : [G(a, 0.002, t, 0.0105), G(a + 0.012, 0.018, t, 0.01), G(a - 0.008, 0.031, t, 0.0092)]); }
      const T = op > 0.5 ? [G(0.018, 0.008, 0.02, 0.011), G(0.04, 0.012, 0.042, 0.0088), G(0.058, 0.014, 0.05, 0.0068)] : [G(0.02, 0.01, 0.018, 0.0115), G(0.046, 0.022, 0.026, 0.0095), G(0.062, 0.032, 0.014, 0.008)], ps = [palm, ...F, T], Ps = ps.map((a) => U(a, 0)); Ps.forEach((p) => ink(p, M.skin, 0.62)); const nearP = near(pm) > 0;
      paint(Ps[0], palm, M.skin); const ord = [1, 2, 3, 4]; if (near(tU) > 0) ord.reverse(); for (const i of ord) { ink(Ps[i], { l: '#cf8070' }, 0.34); paint(Ps[i], ps[i], { a: M.skin.a, b: M.skin.b, l: M.skin.l }); } if (!nearP && op < 0.5) { c.save(); paint(Ps[0], palm, M.skin); c.restore(); } if (nearP || near(tU) > -0.2) { ink(Ps[5], { l: '#c06a5e' }, 0.5); paint(Ps[5], T, { a: M.skin.a, b: M.skin.b, l: M.skin.l }); }
    }

    // ---- 頭
    const hp = pr(J.hea), rgt = o.right, yaw = Math.atan2(dot(J.hf, rgt), dot(J.hf, o.toCam)), cp = Math.asin(clamp(o.toCam[1], -1, 1)), pit = Math.asin(clamp(dot(J.hf, [0, 1, 0]), -1, 1)) * Math.cos(yaw) - cp, ht = pr(add(J.hea, J.hu, 0.1)), roll = Math.atan2(ht.x - hp.x, -(ht.y - hp.y)), H = { c, x: hp.x, y: hp.y, r: L.head * hp.s, yaw, pit, roll, e: o.face || {}, o, rimC, ph: o.ph || 0, run: o.run || 0 }, facing = Math.cos(yaw) > -0.1;
    if (S && S.ch.hair) put(facing ? body + 0.02 : hp.z - 0.12, () => { // えりあしで結んだ小さな束と、赤いひも
      const t = S.ch.hair.map((q) => pr(q.p)), a = t.slice(0, 5).map((q, i) => ({ x: q.x, y: q.y, r: [0.018, 0.026, 0.022, 0.013, 0.002][i] * q.s })), P = U(a, 0); ink(P, M.hair, 0.8); paint(P, a, M.hair); c.strokeStyle = '#ff5a3c'; c.lineCap = 'round'; for (const [u, v] of [[0.02, 0.5], [-0.018, 0.9]]) { c.lineWidth = 0.011 * hp.s; c.beginPath(); c.moveTo(t[0].x, t[0].y); c.quadraticCurveTo(t[1].x + u * hp.s * 1.6, t[1].y, t[3].x + u * hp.s, t[3].y + v * 0.02 * hp.s); c.stroke(); } c.fillStyle = '#ff5a3c'; c.beginPath(); c.arc(t[0].x, t[0].y, 0.018 * hp.s, 0, TAU); c.fill(); });
    put(facing ? Math.max(hp.z + 0.05, body + 0.03) : hp.z + 0.05, () => head(H, 0)); put(hp.z - 0.05, () => head(H, 1));
    parts.sort((a, b) => b.z - a.z).forEach((q) => { c.globalAlpha = 1; q.f(); }); c.globalAlpha = 1;
  }

  // ==== 頭：単位は、頭の半径＝1。x 右、y 下、z 手前
  // 顔の輪郭：正面・ななめ45度・横顔。間は混ぜる（右を向いた時の形。左は裏返す）
  const FACE = [
    [[-0.76, -0.5], [-0.81, -0.05], [-0.785, 0.28], [-0.63, 0.63], [-0.33, 0.9], [0, 1.03], [0.33, 0.9], [0.5, 0.765], [0.63, 0.63], [0.72, 0.47], [0.785, 0.28], [0.81, 0.06], [0.81, -0.14], [0.76, -0.5], [0, -0.9]],
    [[-0.5, -0.5], [-0.56, -0.05], [-0.5, 0.36], [-0.3, 0.7], [0.04, 0.93], [0.36, 1.035], [0.52, 0.95], [0.61, 0.82], [0.665, 0.69], [0.72, 0.54], [0.745, 0.38], [0.69, 0.1], [0.765, -0.12], [0.75, -0.5], [0.1, -0.92]],
    [[-0.2, -0.5], [-0.2, 0], [-0.16, 0.4], [0.04, 0.7], [0.34, 0.9], [0.6, 1.0], [0.73, 0.93], [0.725, 0.8], [0.785, 0.69], [0.79, 0.56], [0.93, 0.42], [0.775, 0.1], [0.845, -0.12], [0.8, -0.5], [0.1, -0.92]]
  ];
  // 髪のふさ：[向き(度), 根もとの高さ, 先の向き(度), 先の高さ, 幅(度), はね]。向き 0＝顔の正面、180＝後ろ
  const LOCK = [];
  for (const [a, b, y, w, f] of [[180, 180, 0.98, 30, 0], [152, 155, 0.95, 28, 0.03], [208, 205, 0.95, 28, 0.03], [126, 130, 0.93, 28, 0.05], [234, 230, 0.93, 28, 0.05], [102, 106, 0.9, 26, 0.09], [258, 254, 0.9, 26, 0.09], [82, 86, 0.8, 20, 0.07], [278, 274, 0.8, 20, 0.07]]) LOCK.push({ a, y0: -1.0, b, y1: y, w, f, back: 1 });
  for (const [a, b, y, w, f] of [[60, 70, 0.62, 13, 0.02], [300, 290, 0.66, 13, 0.02], [46, 60, 0.12, 14, 0], [316, 303, 0.08, 14, 0], [24, 41, -0.1, 14, 0], [334, 322, -0.12, 13, 0], [8, 22, -0.04, 13, 0], [-12, -23, -0.16, 12, 0], [-6, 4, -0.09, 12.5, 0]]) LOCK.push({ a, y0: -1.04, b, y1: y, w, f, back: 0 });
  const hr = (y) => y < 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(y / 1.16, 2))) * 1.06 : 1.06 - 0.05 * y; // 頭のまわりの半径

  function head(H, layer) {
    const { c, x, y, r, yaw, pit, roll, e, rimC } = H, k = Math.cos(yaw), s = Math.sin(yaw), big = r > 26, t = e.t || 0; c.save(); c.translate(x, y); c.rotate(roll); c.scale(r, r); c.lineCap = 'round'; c.lineJoin = 'round';
    const lw = clamp(1.5 / r, 0.018, 0.05), pj = (lon, yy, rad) => { const a = yaw + lon * D2R, z = Math.cos(a) * rad; return [Math.sin(a) * rad, yy * Math.cos(pit) - z * Math.sin(pit) * 0.85, z]; };
    const wob = (i) => H.run * (Math.sin(H.ph * 2 * TAU + i * 0.9) * 0.05 + 0.02), lockPath = (q, i, t0, t1, wk) => { const A = [], B = [], n = 9; const dl = ((q.b - q.a + 540) % 360) - 180; for (let j = 0; j <= n; j++) { const u = mix(t0, t1, j / n), yy = mix(q.y0, q.y1, u) - (q.back ? H.run * 0.07 * u * u + wob(i) * u * u : wob(i) * 0.5 * u * u), dir = Math.sin(q.a * D2R) >= 0 ? 1 : -1, wind = H.run * (q.back ? 5 : 7) * u * u * dir, w = q.w * wk * Math.pow(Math.sin(Math.PI * (0.2 + 0.8 * u)), 0.72) * (u > 0.985 ? 0 : 1), lon = q.a + dl * u + wind, rad = hr(yy) * (1 + (q.back ? 0.02 : 0.035)) + q.f * u * u * u; A.push(pj(lon - w, yy, rad)); B.push(pj(lon + w, yy, rad)); } const P = new Path2D(); A.forEach((p, j) => { if (!j) P.moveTo(p[0], p[1]); else { const o2 = A[j - 1]; P.quadraticCurveTo(o2[0], o2[1], (o2[0] + p[0]) / 2, (o2[1] + p[1]) / 2); } }); const tip = A[n]; P.lineTo(tip[0], tip[1]); for (let j = n - 1; j >= 0; j--) { const p = B[j], o2 = B[j + 1]; P.quadraticCurveTo(o2[0], o2[1], (o2[0] + p[0]) / 2, (o2[1] + p[1]) / 2); } P.lineTo(B[0][0], B[0][1]); P.closePath(); return { P, z: (A[6][2] + B[6][2]) / 2, m: A[5] }; };
    const lock = (q, i) => { const g = lockPath(q, i, 0, 1, 1), lt = clamp(0.55 - g.m[0] * 0.45, 0, 1); c.strokeStyle = M.hair.l; c.lineWidth = lw * 1.5; c.stroke(g.P); const G = c.createLinearGradient(0, -1.1, 0, q.y1); G.addColorStop(0, M.hair.b); G.addColorStop(0.35, lt > 0.4 ? M.hair.a : M.hair.b); G.addColorStop(1, M.hair.b); c.fillStyle = G; c.fill(g.P); c.save(); c.clip(g.P); if (big) { c.strokeStyle = M.hair.l; c.globalAlpha = 0.45; c.lineWidth = lw * 0.8; const h = lockPath(q, i, 0.12, 0.9, 0.32); c.stroke(h.P); c.globalAlpha = 1; } c.restore(); };
    const shine = (q, i) => { const span = q.y1 - q.y0, u0 = clamp((-0.66 - q.y0) / span, 0, 1), u1 = clamp((-0.4 - q.y0) / span, 0, 1); if (u1 - u0 < 0.05) return; const g = lockPath(Object.assign({}, q), i, u0 + 0.02 * (i % 2), u1 - 0.03 * (i % 3), 0.62); if (g.z < 0.12) return; c.globalAlpha = 0.5 * clamp(g.z * 1.6, 0, 1) * clamp(0.8 - g.m[0] * 0.5, 0.25, 1); c.fillStyle = M.hair.hi; c.fill(g.P); c.globalAlpha = 1; };
    const cap = () => { const P = new Path2D(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, X = Math.sin(a) * 1.05, Y = -Math.cos(a) * 1.16; i ? P.lineTo(X, Math.min(Y, 0.45)) : P.moveTo(X, Y); } P.closePath(); return P; };
    const zl = LOCK.map((q, i) => ({ q, i, z: Math.cos(yaw + ((q.a + q.b) / 2) * D2R) })).sort((a, b) => a.z - b.z);
    if (!layer) { // 後ろの髪
      const P = cap(); c.strokeStyle = M.hair.l; c.lineWidth = lw * 2; c.stroke(P); c.fillStyle = M.hair.l; c.fill(P); for (const q of zl) if (q.q.back && q.z <= 0.12) lock(q.q, q.i); c.restore(); return;
    }
    const ay = Math.abs(yaw), dir = yaw >= 0 ? 1 : -1, see = ay < 1.95;
    if (see) {
      const g = clamp(ay / (Math.PI / 4), 0, 2), A = FACE[g < 1 ? 0 : 1], B = FACE[g < 1 ? 1 : 2], u = g < 1 ? g : g - 1, over = Math.max(0, ay - Math.PI / 2), pts = A.map((p, i) => { const X = mix(p[0], B[i][0], u) * Math.cos(over) - over * 0.35, Y = mix(p[1], B[i][1], u); return [X * dir, Y - pit * 0.16 * (Y > 0.3 ? 1 : 0.4)]; }), F = new Path2D(), n = pts.length, at = (i) => pts[(i + n) % n];
      for (let i = 0; i < n; i++) { const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2); if (!i) F.moveTo(p1[0], p1[1]); F.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } F.closePath();
      c.strokeStyle = M.skin.l; c.lineWidth = lw * 1.9; c.stroke(F); c.fillStyle = M.skin.a; c.fill(F); c.save(); c.clip(F);
      // かげ：光と反対のほほ、前髪の下、あごの下
      const R0 = c.createLinearGradient(0.25, 0, 0.95, 0.25); R0.addColorStop(0, 'rgba(238,166,150,0)'); R0.addColorStop(0.45, 'rgba(238,166,150,.12)'); R0.addColorStop(1, 'rgba(232,140,136,.62)'); c.fillStyle = R0; c.fillRect(-1.2, -1.2, 2.6, 2.6);
      c.save(); c.translate(0.035, 0.1); c.fillStyle = 'rgba(224,134,126,.55)'; for (const q of zl) if (!q.q.back && q.z > 0) c.fill(lockPath(q.q, q.i, 0, 1, 1.02).P); c.restore();
      const P3 = (lon, yy, rad) => { const q = pj(lon, yy, rad || 0.88); return { x: q[0] * mix(1, 0.74, clamp((g - 0.3) / 1.6, 0, 1)) + dir * 0.04 * clamp(g - 1, 0, 1), y: q[1], k: q[2] / (rad || 0.88) }; };
      if (e.blush) for (const m of [-1, 1]) { const b = P3(m * 34, 0.45); if (b.k < 0.15) continue; const G = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, 0.24); G.addColorStop(0, `rgba(255,112,100,${0.42 * e.blush})`); G.addColorStop(1, 'rgba(255,112,100,0)'); c.fillStyle = G; c.save(); c.translate(b.x, b.y); c.scale(Math.max(0.35, b.k), 0.62); c.translate(-b.x, -b.y); c.fillRect(b.x - 0.3, b.y - 0.3, 0.6, 0.6); c.restore(); }
      c.restore();
      // 鼻と口
      if (g < 1.55) { const q = P3(0, 0.44, 0.94), sx = 0.02 + s * 0.05; c.fillStyle = 'rgba(214,112,100,.8)'; c.beginPath(); c.moveTo(q.x + sx, q.y - 0.05); c.quadraticCurveTo(q.x + sx + 0.055 * (dir > 0 || g < 0.15 ? 1 : -1), q.y + 0.012, q.x + sx - 0.008, q.y + 0.022); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(q.x - 0.012 + s * 0.03, q.y - 0.055, 0.014, 0, TAU); c.fill(); }
      const q = P3(0, 0.68, 0.9), mw = 0.15 * Math.max(0.42, q.k), sm = e.smile || 0, mo = e.mouth || 0; q.x -= s * 0.02; c.strokeStyle = '#8c2e38'; c.lineWidth = lw * 1.3;
      if (mo > 0.1) { const w = mw * (sm < -0.2 ? 0.72 : 1), h = (sm < -0.2 ? 0.17 : 0.2) * mo + 0.02, cu = sm < -0.2 ? 0.02 : -0.035 * sm, P = new Path2D(); P.moveTo(q.x - w, q.y + cu); P.quadraticCurveTo(q.x - w * 0.4, q.y - 0.018, q.x, q.y - 0.004); P.quadraticCurveTo(q.x + w * 0.4, q.y - 0.018, q.x + w, q.y + cu); P.quadraticCurveTo(q.x + w * 0.72, q.y + h, q.x, q.y + h * 1.06); P.quadraticCurveTo(q.x - w * 0.72, q.y + h, q.x - w, q.y + cu); c.fillStyle = '#8a2234'; c.fill(P); c.save(); c.clip(P); c.fillStyle = '#ef7a78'; c.beginPath(); c.ellipse(q.x, q.y + h * 1.15, w * 0.72, h * 0.5, 0, 0, TAU); c.fill(); c.fillStyle = '#fffaf6'; c.fillRect(q.x - w, q.y - 0.03, w * 2, 0.03 + h * 0.2); c.restore(); c.stroke(P); }
      else { c.beginPath(); c.moveTo(q.x - mw * 0.8, q.y - sm * 0.05); c.quadraticCurveTo(q.x, q.y + sm * 0.085, q.x + mw * 0.8, q.y - sm * 0.05); c.stroke(); }
      if (big && g < 1.5) { c.strokeStyle = 'rgba(214,112,100,.55)'; c.lineWidth = lw; c.beginPath(); c.moveTo(q.x - 0.045, q.y + 0.2 * mo + 0.075); c.lineTo(q.x + 0.045, q.y + 0.2 * mo + 0.075); c.stroke(); }
      c.save(); if (g > 0.7) c.clip(F); for (const m of [-1, 1]) eye(m); c.restore();
      function eye(m) { // m=-1 画面の左
        const E = P3(m * 25.5, 0.17, 0.9), kk = E.k; if (kk < 0.24) return; const wd = 0.215 * Math.pow(kk, 0.8), op = e.eye == null ? 1 : e.eye, h = 0.218 * (0.35 + 0.65 * op), out = m, X = (u) => E.x + u * wd * out, Y = (v) => E.y + v * h; // u=1 が目じり
        const bR = P3(m * 25, -0.2 - (e.brow || 0) * 0.015, 0.94), bw = 0.22 * Math.pow(kk, 0.8), br = e.brow || 0; c.fillStyle = '#33202e'; c.beginPath(); c.moveTo(bR.x - bw * 0.92 * out, bR.y + 0.03 - br * 0.075); c.quadraticCurveTo(bR.x, bR.y - 0.075, bR.x + bw * 1.08 * out, bR.y + 0.03 + br * 0.035); c.quadraticCurveTo(bR.x + bw * 0.1 * out, bR.y - 0.012, bR.x - bw * 0.9 * out, bR.y + 0.078 - br * 0.07); c.closePath(); c.fill();
        if (op < 0.25) { const d = e.smile > 0.6 ? -0.1 : 0.09; c.fillStyle = '#2a1420'; c.beginPath(); c.moveTo(X(-0.95), E.y + 0.06); c.quadraticCurveTo(X(0), E.y + 0.06 + d * 1.7, X(1.1), E.y + 0.03); c.quadraticCurveTo(X(0), E.y + 0.06 + d * 1.7 + 0.075, X(-0.95), E.y + 0.06); c.fill(); if (big) for (const u of [0.6, 0.85, 1.05]) { c.strokeStyle = '#2a1420'; c.lineWidth = lw; c.beginPath(); c.moveTo(X(u), E.y + 0.05 + d * (1 - u * u) * 0.8); c.lineTo(X(u + 0.17), E.y + 0.1 + d * (1 - u * u) * 0.8 * (d > 0 ? 1 : 0.4) - (d < 0 ? 0.08 : 0)); c.stroke(); } return; }
        const W = new Path2D(); W.moveTo(X(-0.92), Y(0.12)); W.bezierCurveTo(X(-0.78), Y(-0.82), X(0.3), Y(-1.16), X(0.98), Y(-0.2)); W.bezierCurveTo(X(0.92), Y(0.55), X(0.62), Y(0.98), X(0.1), Y(1.0)); W.bezierCurveTo(X(-0.45), Y(1.0), X(-0.8), Y(0.7), X(-0.92), Y(0.12)); W.closePath();
        c.fillStyle = '#fffdfb'; c.fill(W); c.save(); c.clip(W); const ix = E.x + (e.gx || 0) * 0.05 + s * 0.02 - out * 0.008, iy = E.y - 0.004, iw = wd * 0.7, ih = 0.232, G = c.createLinearGradient(0, iy - ih, 0, iy + ih); G.addColorStop(0.05, EYE[0]); G.addColorStop(0.5, EYE[1]); G.addColorStop(0.95, EYE[2]);
        c.fillStyle = '#4a0f1c'; c.beginPath(); c.ellipse(ix, iy, iw * 1.06, ih * 1.04, 0, 0, TAU); c.fill(); c.fillStyle = G; c.beginPath(); c.ellipse(ix, iy, iw * 0.93, ih * 0.94, 0, 0, TAU); c.fill(); c.fillStyle = '#25060f'; c.beginPath(); c.ellipse(ix, iy - 0.005, iw * 0.4, ih * 0.45, 0, 0, TAU); c.fill();
        if (big) { c.strokeStyle = 'rgba(255,190,130,.5)'; c.lineWidth = lw * 0.7; for (let i = 0; i < 9; i++) { const a = 0.35 + i / 8 * 2.45; c.beginPath(); c.moveTo(ix + Math.cos(a) * iw * 0.52, iy + Math.sin(a) * ih * 0.56); c.lineTo(ix + Math.cos(a) * iw * 0.82, iy + Math.sin(a) * ih * 0.83); c.stroke(); } }
        c.fillStyle = 'rgba(255,214,150,.75)'; c.beginPath(); c.ellipse(ix, iy + ih * 0.66, iw * 0.5, ih * 0.17, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(70,24,60,.34)'; c.beginPath(); c.ellipse(E.x, E.y - h * 0.95, wd * 1.15, h * 0.52, 0, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix - iw * 0.34, iy - ih * 0.36, iw * 0.3, ih * 0.25, -0.3, 0, TAU); c.fill(); c.beginPath(); c.ellipse(ix + iw * 0.38, iy + ih * 0.38, iw * 0.14, ih * 0.11, 0, 0, TAU); c.fill(); if (e.tear) { c.fillStyle = `rgba(214,238,255,${0.8 * e.tear})`; c.beginPath(); c.ellipse(E.x, E.y + h * 0.88, wd * 0.9, 0.06, 0, 0, TAU); c.fill(); } c.restore();
        // 上のまつげ：目じりへ太くなる
        c.fillStyle = '#26101c'; c.beginPath(); c.moveTo(X(-1.0), Y(0.2)); c.bezierCurveTo(X(-0.84), Y(-0.98), X(0.3), Y(-1.38), X(1.06), Y(-0.34)); c.lineTo(X(1.26), Y(-0.42)); c.quadraticCurveTo(X(1.16), Y(-0.16), X(0.98), Y(0.04)); c.bezierCurveTo(X(0.34), Y(-0.98), X(-0.66), Y(-0.74), X(-1.0), Y(0.2)); c.closePath(); c.fill(); if (big) { c.beginPath(); c.moveTo(X(0.78), Y(-0.72)); c.lineTo(X(1.2), Y(-0.8)); c.lineTo(X(0.94), Y(-0.46)); c.closePath(); c.fill(); }
        c.strokeStyle = 'rgba(150,62,66,.75)'; c.lineWidth = lw * 0.9; c.beginPath(); c.moveTo(X(-0.6), Y(-1.16)); c.quadraticCurveTo(X(0.2), Y(-1.62), X(0.95), Y(-0.98)); c.stroke(); c.strokeStyle = 'rgba(120,44,54,.8)'; c.beginPath(); c.moveTo(X(0.92), Y(0.3)); c.quadraticCurveTo(X(0.72), Y(0.98), X(0.12), Y(1.04)); c.stroke();
        if (e.tear > 0.6 && m > 0) { c.fillStyle = 'rgba(226,243,255,.92)'; c.beginPath(); c.ellipse(X(0.5), E.y + 0.3 + (t * 0.35 % 0.4), 0.028, 0.05, 0, 0, TAU); c.fill(); }
      }
      if (e.sweat && g < 1.4) for (const [lo, la, z] of [[40, 0.1, 0], [-38, 0.5, 0.4], [30, 0.72, 0.7]]) { const w = P3(lo, la + ((t * 0.25 + z) % 1) * 0.2, 0.88); if (w.k > 0.25) { c.fillStyle = `rgba(228,243,255,${0.85 * e.sweat})`; c.beginPath(); c.ellipse(w.x, w.y, 0.024, 0.042, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(150,120,170,.5)'; c.lineWidth = lw * 0.5; c.stroke(); } }
    }
    // 前の髪：頭の上 → 横 → 前髪
    const top = new Path2D(), hl = see ? -0.5 : 0.5; for (let i = 0; i <= 30; i++) { const a = -Math.PI / 2 - 0.0 + i / 30 * Math.PI, X = Math.sin(a) * 1.055, Y = -Math.cos(a) * 1.165; i ? top.lineTo(X, Y) : top.moveTo(X, Y); } if (see) { const w = (l) => pj(l, hl, 0.98); top.lineTo(1.05, 0.06); const X = s * 0.35; top.quadraticCurveTo(0.75 + X * 0.2, -0.45, X, -0.52); top.quadraticCurveTo(-0.75 + X * 0.2, -0.45, -1.05, 0.06); } else { top.lineTo(1.05, 0.5); top.lineTo(-1.05, 0.5); } top.closePath();
    const fr = zl.filter((q) => q.z > (q.q.back ? 0.12 : -0.05)); for (const q of fr) if (q.q.back) lock(q.q, q.i);
    c.save(); c.strokeStyle = M.hair.l; c.lineWidth = lw * 1.8; c.stroke(top); const G = c.createLinearGradient(-0.7, -1.1, 0.7, 0.2); G.addColorStop(0, M.hair.a); G.addColorStop(0.6, M.hair.b); G.addColorStop(1, M.hair.l); c.fillStyle = G; c.fill(top); c.restore();
    for (const q of fr) if (!q.q.back) lock(q.q, q.i); for (const q of fr) shine(q.q, q.i);
    c.save(); c.clip(top); c.strokeStyle = rimC; c.globalAlpha = 0.7; c.lineWidth = 0.05; c.beginPath(); for (let i = 0; i <= 14; i++) { const a = 0.5 + i / 14 * 0.95; const X = Math.sin(a) * 1.04, Y = -Math.cos(a) * 1.15; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); c.restore(); // 右上のふちの光
    const pin = pj(44, -0.34, hr(-0.34) * 1.05), p2 = pj(62, -0.42, hr(-0.42) * 1.05); if (pin[2] > 0.1) { for (const [col, w] of [['#6b1630', 0.12], ['#ff6a48', 0.08]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(pin[0], pin[1]); c.lineTo(p2[0], p2[1]); c.stroke(); } }
    c.restore();
  }
  root.LightFig2 = { L, joints, gait, runLow, draw, sway: F1.sway };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightFig2;
})(typeof window !== 'undefined' ? window : globalThis);
