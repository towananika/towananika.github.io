// 走る子の体：関節は3Dの点、絵は2Dの塗り（だから、近いカメラで回りこんでも、同じ子に見える）。素材なし。
// 見せ方の決まり：高校生なので、美しさは姿勢・動き・表情・服・光で見せる。長そで・ゆったりした短パン・足首までのタイツ、カメラは腰より低くしない、体の一部に寄らない（寄るのは顔だけ）。
(function (root) {
  'use strict';
  const L = { shin: 0.4, thigh: 0.385, foot: 0.09, lo: 0.17, up: 0.2, neck: 0.06, head: 0.112, hip: 0.07, sh: 0.142, ua: 0.245, fa: 0.225, hand: 0.085, skirt: 0.47 }, N = 26, TAU = Math.PI * 2;
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const len = (a) => Math.hypot(a[0], a[1], a[2]) || 1e-6, norm = (a) => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const mix = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

  // 骨組み：姿勢の向き → 関節の場所（世界の座標、足が氷につく高さに合わせる）
  function joints(fr, pos) {
    const q = fr.q, up = norm(q.sp), side = (u, a) => { const x = [Math.cos(a), 0, -Math.sin(a)], d = dot(u, x); return norm(sub(x, [u[0] * d, u[1] * d, u[2] * d])); }, left = side(up, q.pt || 0), J = {};
    J.pel = [0, 0, 0]; J.wai = add(J.pel, up, L.lo); const cu = norm(q.ch); J.che = add(J.wai, cu, L.up);
    const cl = side(cu, q.tw || 0); J.nec = add(J.che, norm(lerp(cu, norm(q.hd), 0.5)), L.neck); const hu = norm(q.hd); J.hea = add(J.nec, hu, L.head * 0.92);
    for (const [s, k] of [['L', 1], ['R', -1]]) {
      J['sh' + s] = add(add(J.che, cl, L.sh * k), cu, -0.022); J['el' + s] = add(J['sh' + s], norm(q['a' + s]), L.ua); J['wr' + s] = add(J['el' + s], norm(q['f' + s]), L.fa); J['ha' + s] = add(J['wr' + s], norm(lerp(q['f' + s], [k * 0.2, 0, 0.2], 0.25)), L.hand);
      J['hi' + s] = add(add(J.pel, left, L.hip * k), up, -0.03); J['kn' + s] = add(J['hi' + s], norm(q['t' + s]), L.thigh); const sd = norm(q['s' + s]); J['an' + s] = add(J['kn' + s], sd, L.shin);
      const p = q['p' + s], y = q['y' + s], fwd = [Math.sin(y), 0, Math.cos(y)], flat = norm(sub(fwd, [sd[0] * dot(fwd, sd) * 0.3, sd[1] * dot(fwd, sd) * 0.3, sd[2] * dot(fwd, sd) * 0.3]));
      const dir = norm(lerp(flat, norm(add(sd, flat, 0.45)), p)), sole = norm(lerp([0, -1, 0], norm(sub(sd, [dir[0] * dot(sd, dir), dir[1] * dot(sd, dir), dir[2] * dot(sd, dir)])), p));
      J['he' + s] = add(add(J['an' + s], dir, -0.05), sole, L.foot * 0.62); J['to' + s] = add(add(J['an' + s], dir, 0.135), sole, L.foot * 0.62); J['b0' + s] = add(J['he' + s], sole, 0.034); J['b1' + s] = add(add(J['to' + s], sole, 0.034), dir, 0.012); J['sd' + s] = sole;
    }
    // 走る時は腰を原点に。立つ時は足のあいだを原点に。いちばん低い足を地面へ
    let lo = 9; for (const n of ['b0L', 'b1L', 'b0R', 'b1R']) lo = Math.min(lo, J[n][1]); if (fr.lo != null) lo = fr.lo;
    const sx = 0, sz = q.w >= 0 ? mix(J.anL[2], J.anR[2], q.w) : 0;
    const cy = Math.cos(fr.yaw), sy = Math.sin(fr.yaw), cb = Math.cos(fr.bank || 0), sb = Math.sin(fr.bank || 0), h0 = fr.h || 0;
    const psi = fr.psi == null ? fr.yaw : fr.psi, lx = Math.cos(psi), lz = -Math.sin(psi); // 傾きは進む向きに対して
    const W = (v) => { const x = v[0] - sx, y = v[1] - lo, z = v[2] - sz; let X = x * cy + z * sy, Z = -x * sy + z * cy; const s = X * lx + Z * lz, s2 = s * cb - y * sb, y2 = s * sb + y * cb; X += (s2 - s) * lx; Z += (s2 - s) * lz; return [X + pos[0], y2 + h0, Z + pos[2]]; };
    const D = (v) => sub(W(v), W([0, 0, 0])), O = {}; for (const n in J) O[n] = n[0] === 's' && n[1] === 'd' ? D(J[n]) : W(J[n]);
    O.low = lo; O.up = D(up); O.left = D(left); O.cu = D(cu); O.cl = D(cl); O.hu = D(hu); const hy = q.hy; O.hf = D(norm(sub([Math.sin(hy), 0, Math.cos(hy)], [hu[0] * (hu[2] * Math.cos(hy)), hu[1] * (hu[2] * Math.cos(hy)), hu[2] * (hu[2] * Math.cos(hy))]))); O.ground = [pos[0], 0, pos[2]];
    return O;
  }

  // 走る1周ぶんの、腰の高さ。足がつく間は足から、空中は放物線（はずみ）
  const table = new Map();
  function runLow(gait, ph, tired, amp) {
    const key = Math.round(tired * 4) + '|' + Math.round(amp * 8); if (!table.has(key)) { const T = [], g = (p) => joints({ q: gait(p, Math.round(tired * 4) / 4, Math.round(amp * 8) / 8), yaw: 0 }, [0, 0, 0]).low; const a = g(0.24), b = g(0.5); for (let i = 0; i < 32; i++) { const p = i / 64; T.push(p <= 0.24 ? g(p) : (() => { const k = (p - 0.24) / 0.26; return mix(a, b, k) - 0.05 * amp * 4 * k * (1 - k); })()); } table.set(key, T); }
    const T = table.get(key), x = (((ph * 2) % 1) + 1) % 1 * 32, i = Math.floor(x); return mix(T[i % 32], T[(i + 1) % 32], x - i);
  }
  // ゆれるもの：髪の束と、たすきの尾
  function sway() {
    const S = { ch: {} };
    const chain = (n, root0, dir, cnt, sl, dt, g) => { let a = S.ch[n]; if (!a || len(sub(a[0].p, root0)) > 1.2) a = S.ch[n] = Array.from({ length: cnt }, (_, i) => ({ p: add(root0, dir, i * sl), o: add(root0, dir, i * sl) })); const k = Math.pow(0.9, dt * 60); a.forEach((o, i) => { if (!i) { o.p = root0; return; } const v = sub(o.p, o.o); o.o = o.p; o.p = add(add(o.p, v, k), dir, g * dt * dt); }); for (let it = 0; it < 4; it++) for (let i = 1; i < cnt; i++) { const q = a[i - 1].p, d = sub(a[i].p, q), l = len(d); a[i].p = add(q, d, sl / l); } };
    S.step = (J, vel, dt, who) => { // 座標は、走る子といっしょに動く（風は後ろ向きに足す）
      dt = clamp(dt, 0.001, 1 / 30); const wind = norm([-J.hf[0] * 0.3 - vel[0] * 0.25, -1, -J.hf[2] * 0.3 - vel[2] * 0.25]), h = who.tail || 0.13;
      chain('hair', add(add(J.hea, J.hf, -0.09), J.hu, who.tail ? 0.02 : -0.075), wind, 7, h / 6 * (who.tail ? 1 : 1.6), dt, 14);
      const hipL = add(add(J.pel, J.left, 0.086), J.up, 0.05); chain('t1', hipL, wind, 6, 0.05, dt, 12); chain('t2', add(hipL, J.left, 0.006), norm(add(wind, [0, -0.35, 0], 1)), 6, 0.043, dt, 12);
    };
    return S;
  }

  const BASE = { skin: ['#ffdfcc', '#e8a892'], tight: ['#352f4a', '#1a1630'], short: ['#29304f', '#141a33'], sleeve: ['#fbf4f1', '#b9a9bd'], shoe: ['#ffffff', '#a9b0d0'], trim: '#fff1e4', line: '#2a1424' };
  const WHO = {
    rina: { shirt: ['#f25a3e', '#a52a35'], hair: ['#5a4658', '#2b2230', '#130d18'], inner: '#c2382f', eye: ['#4a1420', '#b0382c', '#ff9a62'], style: 'bob', tie: '#ff5a3c', pin: '#ff5a3c', tape: 1, glow: '#ff6a4d' },
    coco: { shirt: ['#45cfa0', '#1c8069'], hair: ['#d9a877', '#a8734a', '#6f4529'], inner: '#8a5a38', eye: ['#1d3a2c', '#3c9a6c', '#b4f0a8'], style: 'buns', h: 0.965, glow: '#4fd6a4' },
    sora: { shirt: ['#5f92f5', '#2f4fa8'], hair: ['#5a6fb0', '#2f3f78', '#1a2450'], inner: '#26346a', eye: ['#16224a', '#3f66b8', '#a4d4ff'], style: 'wave', glasses: 1, pin: '#ffe27a', h: 1.03, glow: '#6a9dff' },
    riv0: { shirt: ['#8d80c4', '#50457f'], sleeve: ['#5a5480', '#38335a'], hair: ['#8a8fa8', '#4c5068', '#2c2f42'], inner: '#3a3d52', eye: ['#2a2444', '#6a5aa0', '#c4b4f0'], style: 'bob', glow: '#a48cff' },
    riv1: { shirt: ['#8d80c4', '#50457f'], sleeve: ['#5a5480', '#38335a'], hair: ['#b08a6a', '#6e4c38', '#40291e'], inner: '#50352a', eye: ['#3a2418', '#8a5a3a', '#e8c090'], style: 'wave', h: 1.02, glow: '#a48cff' },
    riv2: { shirt: ['#8d80c4', '#50457f'], sleeve: ['#5a5480', '#38335a'], hair: ['#6a5a8a', '#35264f', '#1a1230'], inner: '#2a1e42', eye: ['#24123a', '#7a4ab0', '#dcb0ff'], style: 'tail', tail: 0.42, tie: '#e8e0ff', h: 1.05, glow: '#a48cff' }
  };
  for (const k in WHO) WHO[k] = Object.assign({}, BASE, WHO[k]);
  function draw(c, J, S, pr, o) { // pr(点)→{x,y,s,z}（s＝1m が何px）、o.who＝だれ、o.sash＝たすきの色の並び、o.glow 0..1
    const C = o.who, fwd = cross(J.left, J.up), cf = cross(J.cl, J.cu);
    const parts = [], put = (z, f) => parts.push({ z, f }), LX = o.lx || -0.5, LY = -0.62;
    const path = (ps, open) => { // 太さのちがう管
      const nn = ps.length; if (nn < 2) return; const l = [], r = []; for (let i = 0; i < nn; i++) { const a = ps[Math.max(0, i - 1)], b = ps[Math.min(nn - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; l.push([ps[i].x + nx * ps[i].r, ps[i].y + ny * ps[i].r]); r.push([ps[i].x - nx * ps[i].r, ps[i].y - ny * ps[i].r]); }
      if (open) { c.beginPath(); for (const e of [l, r]) { c.moveTo(e[0][0], e[0][1]); for (let i = 1; i < nn; i++) c.quadraticCurveTo(e[i - 1][0], e[i - 1][1], (e[i - 1][0] + e[i][0]) / 2, (e[i - 1][1] + e[i][1]) / 2); c.lineTo(e[nn - 1][0], e[nn - 1][1]); } if (open === 4) { c.moveTo(l[nn - 1][0], l[nn - 1][1]); c.lineTo(r[nn - 1][0], r[nn - 1][1]); } return; }
      c.beginPath(); c.moveTo(l[0][0], l[0][1]); for (let i = 1; i < nn; i++) { const m = [(l[i - 1][0] + l[i][0]) / 2, (l[i - 1][1] + l[i][1]) / 2]; c.quadraticCurveTo(l[i - 1][0], l[i - 1][1], m[0], m[1]); } c.lineTo(l[nn - 1][0], l[nn - 1][1]); c.lineTo(r[nn - 1][0], r[nn - 1][1]);
      for (let i = nn - 2; i >= 0; i--) { const m = [(r[i + 1][0] + r[i][0]) / 2, (r[i + 1][1] + r[i][1]) / 2]; c.quadraticCurveTo(r[i + 1][0], r[i + 1][1], m[0], m[1]); } c.lineTo(r[0][0], r[0][1]); c.closePath();
    };
    const P2 = (p, r) => { const a = pr(p); return { x: a.x, y: a.y, r: r * a.s, z: a.z }; };
    const tube = (pts, col, cap) => { cap = cap == null ? 3 : cap; const a = pts.map((t) => P2(t[0], t[1])), e = [a[0], a[a.length - 1]]; c.strokeStyle = C.line; c.lineWidth = Math.max(0.8, a[0].r * 0.13); c.lineJoin = 'round'; path(a, cap & 4 ? 4 : 1); c.stroke(); for (const i of [0, 1]) if (cap & (1 << i)) { c.beginPath(); c.arc(e[i].x, e[i].y, e[i].r, 0, TAU); c.stroke(); } fillTube(a, col[1], cap); fillTube(a.map((t) => ({ x: t.x + LX * t.r * 0.24, y: t.y + LY * t.r * 0.1, r: t.r * 0.76 })), col[0], cap); };
    const fillTube = (a, col, cap) => { c.fillStyle = col; path(a); c.fill(); if (!(cap & 8)) { c.beginPath(); c.arc(a[0].x, a[0].y, a[0].r, 0, TAU); c.fill(); } if (!(cap & 4)) { const e = a[a.length - 1]; c.beginPath(); c.arc(e.x, e.y, e.r, 0, TAU); c.fill(); } };
    const hem = (a, b, r, col, w) => { const p = pr(a), q = pr(b), k = Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2, R2 = r * q.s, X = Math.cos(k) * R2, Y = Math.sin(k) * R2; c.strokeStyle = col; c.lineCap = 'butt'; c.lineWidth = w * q.s; c.beginPath(); c.moveTo(q.x - X, q.y - Y); c.lineTo(q.x + X, q.y + Y); c.stroke(); };
    const bend = (a, b, d, k, r) => { const o2 = []; for (let i = 0; i <= 8; i++) { const t = i / 8, u = t < 0.5 ? lerp(a, b, t * 2) : lerp(b, d, t * 2 - 1), v = lerp(lerp(a, b, t), lerp(b, d, t), t); o2.push([lerp(u, v, k), r(t)]); } return o2; };
    const zc = (a) => pr(a).z, seg = (rs) => (t) => { const x = t * (rs.length - 1), i = Math.min(rs.length - 2, Math.floor(x)); return mix(rs[i], rs[i + 1], x - i); };

    for (const s of ['L', 'R']) {
      const hi = J['hi' + s], kn = J['kn' + s], an = J['an' + s];
      const leg = bend(hi, kn, an, 0.12, seg([0.054, 0.057, 0.052, 0.044, 0.039, 0.045, 0.041, 0.031, 0.026])), body = zc(lerp(J.wai, J.che, 0.5));
      put(zc(lerp(kn, an, 0.4)) + 0.02, () => { // ひざから下
        tube(leg.slice(4), C.tight, dot(norm(sub(kn, hi)), norm(sub(an, kn))) > 0.86 ? 10 : 2);
        const he = J['he' + s], to = J['to' + s], sd = J['sd' + s], lift = (p, k) => add(p, sd, -k); // くつ
        tube([[lift(he, 0.016), 0.03], [lift(lerp(he, to, 0.45), 0.02), 0.032], [lift(lerp(he, to, 0.8), 0.008), 0.028], [lift(to, 0.002), 0.02]], C.shoe); const a0 = pr(add(he, sd, 0.022)), a1 = pr(add(to, sd, 0.016)); c.strokeStyle = C.shirt[0]; c.lineCap = 'round'; c.lineWidth = Math.max(1, 0.014 * a0.s); c.beginPath(); c.moveTo(a0.x, a0.y); c.lineTo(a1.x, a1.y); c.stroke();
        tube([[lerp(kn, an, 0.92), 0.029], [add(an, sd, 0.012), 0.031]], C.shoe, 0);
      });
      put(Math.max(body + 0.012, zc(lerp(hi, kn, 0.6))), () => { // ももと短パン。上着のすその下から出る
        tube(leg.slice(0, 6), C.tight, 0); const tk = lerp(hi, kn, 0.5); tube([[add(hi, J.up, 0.02), 0.054], [lerp(hi, kn, 0.16), 0.066], [lerp(hi, kn, 0.34), 0.077], [tk, 0.082]], C.short, 4); hem(hi, lerp(hi, kn, 0.485), 0.079, C.shirt[0], 0.011);
      });
      const arm = bend(J['sh' + s], J['el' + s], J['wr' + s], 0.3, seg([0.04, 0.038, 0.034, 0.031, 0.029, 0.028, 0.026, 0.023, 0.02]));
      put(Math.min(zc(J['el' + s]), zc(J['wr' + s])) * 0.6 + zc(J['sh' + s]) * 0.4 - 0.03, () => {
        const w = J['wr' + s], h = o.fist ? lerp(J['wr' + s], J['ha' + s], 0.72) : J['ha' + s]; tube([[lerp(w, h, -0.1), 0.017], [lerp(w, h, 0.4), 0.021], [lerp(w, h, 0.75), 0.015], [h, o.fist ? 0.016 : 0.007]], C.skin);  const sl = arm.slice(0, 4).map((q, i) => [q[0], [0.041, 0.042, 0.043, 0.047][i]]); const near = zc(J['el' + s]) < zc(J['sh' + s]) - 0.09, up = () => { tube(sl, C.shirt, 4); hem(sl[1][0], lerp(sl[2][0], sl[3][0], 0.75), 0.045, C.trim, 0.008); }; if (near) up(); tube(near ? arm.slice(3) : arm, C.sleeve, 4); hem(J['el' + s], lerp(J['el' + s], w, 0.95), 0.021, C.shirt[0], 0.01); if (!near) up(); // 肩は身ごろの色
        if (C.tape) tube([[lerp(J['el' + s], w, 0.86), 0.024], [w, 0.022]], ['#ffffff', '#e0c4c0'], 12); // リナの手首のテープ
      });
    }
    // 胴
    put(zc(lerp(J.wai, J.che, 0.5)), () => {
      const mid = (a, b, k) => lerp(a, b, k), secs = [[add(J.pel, J.up, -0.05), 0.112, 0.098, J.left, J.up], [mid(J.pel, J.wai, 0.6), 0.082, 0.07, J.left, J.up], [mid(J.wai, J.che, 0.1), 0.077, 0.064, J.cl, J.cu], [mid(J.wai, J.che, 0.6), 0.083, 0.068, J.cl, J.cu], [add(J.che, J.cu, -0.03), 0.13, 0.062, J.cl, J.cu], [add(J.che, J.cu, 0.008), 0.098, 0.045, J.cl, J.cu], [add(J.che, J.cu, 0.03), 0.034, 0.032, J.cl, J.cu]];
      const pts = secs.map(([p, a, b, x, u]) => { const q = pr(p), z = cross(x, u), pa = pr(add(p, x, 0.1)), pb = pr(add(p, z, 0.1)), pu = pr(add(p, u, 0.1)), ux = pu.x - q.x, uy = pu.y - q.y, ul = Math.hypot(ux, uy) || 1, nx = -uy / ul, ny = ux / ul, wa = ((pa.x - q.x) * nx + (pa.y - q.y) * ny) * 10 * a, wb = ((pb.x - q.x) * nx + (pb.y - q.y) * ny) * 10 * b; return { x: q.x, y: q.y, r: Math.max(Math.hypot(wa, wb), b * 0.6 * q.s) }; });
      tube([[J.che, 0.034], [J.nec, 0.029], [lerp(J.nec, J.hea, 0.4), 0.03]], C.skin);
      c.strokeStyle = C.line; c.lineWidth = Math.max(0.8, 0.007 * pts[0].r / 0.08); const h0 = pts[0], hA = Math.atan2(pts[1].y - h0.y, pts[1].x - h0.x) + Math.PI / 2, hemO = (r) => { c.beginPath(); c.ellipse(h0.x, h0.y, h0.r * r, h0.r * r * clamp(0.16 + (o.camY || 0) * 0.3, 0.1, 0.4), hA, 0, TAU); }; path(pts); c.stroke(); hemO(1); c.stroke(); c.fillStyle = C.shirt[1]; path(pts); c.fill(); hemO(1); c.fill(); c.fillStyle = C.shirt[0]; path(pts.map((t) => ({ x: t.x + LX * t.r * 0.2, y: t.y + LY * t.r * 0.08, r: t.r * 0.8 }))); c.fill();
      { const f = (a, b, k, w) => { c.beginPath(); c.moveTo(a.x, a.y); c.quadraticCurveTo(mix(a.x, b.x, 0.5) + k, mix(a.y, b.y, 0.5), b.x, b.y); c.lineWidth = w; c.stroke(); }, at = (i, u) => ({ x: pts[i].x + pts[i].r * u, y: pts[i].y }), tw = Math.sin((o.ph || 0) * TAU); c.strokeStyle = C.shirt[1]; c.lineCap = 'round'; const w = 0.009 * h0.r / 0.1; f(at(2, 0.55), at(0, 0.3 + tw * 0.2), h0.r * 0.12, w); f(at(2, -0.5), at(0, -0.35 + tw * 0.2), -h0.r * 0.1, w * 0.8); f(at(4, -0.72), at(3, -0.3 + tw * 0.12), h0.r * 0.05, w * 0.8); } // しわ
      const col = pr(add(J.che, J.cu, 0.03)), cr = 0.036 * col.s; c.strokeStyle = C.trim; c.lineWidth = 0.009 * col.s; c.beginPath(); c.ellipse(col.x, col.y, cr, cr * 0.4, Math.atan2(J.cu[0], 1) * 0, 0, TAU); c.stroke();
      // たすき：右の肩 → 左の腰。渡した子の色が、1本ずつ重なる
      if (o.sash && !o.hand) { const see = dot(cf, o.toCam), g = see > 0 ? 1 : -1, F = (p, x, z) => add(add(p, J.cl, x), cf, z * g); if (Math.abs(see) > 0.06) sash([add(add(J.che, J.cl, -0.075), J.cu, 0.022), F(add(J.che, J.cu, -0.05), -0.05, 0.062), F(mid(J.wai, J.che, 0.42), 0.008, 0.072), F(mid(J.pel, J.wai, 0.7), 0.055, 0.056), F(add(J.pel, J.up, 0.05), 0.084, 0.02)], 0.03); }
    });
    const sash = (pts, w) => { const cs = o.sash, n = cs.length, a = pts.map(pr), sm = []; for (let i = 0; i < a.length - 1; i++) for (let k = 0; k < 4; k++) { const u = k / 4; sm.push({ x: mix(a[i].x, a[i + 1].x, u), y: mix(a[i].y, a[i + 1].y, u), s: a[i].s }); } sm.push(a[a.length - 1]); c.lineCap = 'butt'; c.lineJoin = 'round'; const s = a[0].s, tot = w * 1.55 * s; const go = (st, lw, off) => { c.strokeStyle = st; c.lineWidth = lw; c.beginPath(); sm.forEach((q, i) => { const b = sm[Math.min(sm.length - 1, i + 1)], p = sm[Math.max(0, i - 1)], d = Math.hypot(b.x - p.x, b.y - p.y) || 1, x = q.x - (b.y - p.y) / d * off, y = q.y + (b.x - p.x) / d * off; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); };
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.16 + 0.3 * (o.glow || 0); go(n > 3 ? '#fff2dc' : cs[n - 1], tot * 2.6, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; go('#fff6e8', tot * 1.12, 0); for (let i = 0; i < n; i++) go(cs[i], tot / n * 1.04, ((i + 0.5) / n - 0.5) * tot); c.globalAlpha = 0.25 + 0.5 * (o.glow || 0); go('#ffffff', tot * 0.24, 0); c.globalAlpha = 1; };
    if (o.sash && S && S.ch.t1) for (const n of ['t2', 't1']) put(pr(S.ch[n][2].p).z - 0.02, () => sash(S.ch[n].map((q) => q.p), n === 't1' ? 0.024 : 0.018));
    if (o.hand && o.sash) put(pr(o.hand[0]).z - 0.05, () => sash(o.hand, 0.028)); // 手に持って渡すとき
    // 頭
    const hp = pr(J.hea), hd = J.hf, tc = o.toCam, rgt = o.right, yaw = Math.atan2(dot(hd, rgt), dot(hd, tc)), pit = Math.asin(clamp(dot(hd, o.upv), -1, 1)), ht = pr(add(J.hea, J.hu, 0.1)), roll = Math.atan2(ht.x - hp.x, -(ht.y - hp.y)), R = 0.112 * hp.s;
    const tl = S && S.ch.hair && C.tie ? S.ch.hair.map((q) => pr(q.p)) : null, big = C.tail;
    if (tl) put(tl[2].z + (Math.cos(yaw) > 0 ? 0.1 : -0.14), () => {
      const n = big ? 7 : 4, rs = big ? [0.028, 0.042, 0.046, 0.042, 0.034, 0.022, 0.004] : [0.024, 0.032, 0.022, 0.004]; path(tl.slice(0, n).map((q, i) => ({ x: q.x, y: q.y, r: rs[i] * q.s }))); c.fillStyle = C.hair[1]; c.fill();
      if (!big) { c.strokeStyle = C.tie; c.lineCap = 'round'; c.lineWidth = 0.013 * hp.s; c.beginPath(); c.moveTo(tl[0].x, tl[0].y); for (let i = 1; i < 6; i++) c.quadraticCurveTo(tl[i].x, tl[i].y, (tl[i].x + tl[i + 1].x) / 2, (tl[i].y + tl[i + 1].y) / 2); c.stroke(); }
      c.fillStyle = C.tie; c.beginPath(); c.arc(tl[0].x, tl[0].y, 0.022 * hp.s, 0, TAU); c.fill();
    });
    put(Math.cos(yaw) > -0.1 ? Math.max(hp.z + 0.05, zc(lerp(J.wai, J.che, 0.5)) + 0.03) : hp.z + 0.05, () => headBack(c, hp.x, hp.y, R, yaw, roll, C)); put(hp.z - 0.02, () => head(c, hp.x, hp.y, R, yaw, pit, roll, o.face || {}, C));
    parts.sort((a, b) => b.z - a.z).forEach((q) => q.f());
  }

  function headBack(c, x, y, r, yaw, roll, C) {
    const s = Math.sin(yaw), up = C.style === 'buns' || C.style === 'tail'; c.save(); c.translate(x, y); c.rotate(roll); c.scale(r, r);
    if (C.style === 'buns') { c.fillStyle = C.hair[1]; for (const m of [-1, 1]) { const X = Math.sin(yaw + m * 1.0) * 0.86; c.beginPath(); c.arc(X, -0.86, 0.4, 0, TAU); c.fill(); c.strokeStyle = C.hair[2]; c.lineWidth = 0.05; c.beginPath(); c.arc(X, -0.86, 0.24, 0.4, 3.6); c.stroke(); } }
    c.fillStyle = C.inner; c.beginPath(); c.ellipse(-s * 0.1, up ? 0.25 : 0.4, up ? 0.8 : 0.9, C.style === 'wave' ? 0.95 : up ? 0.5 : 0.66, 0, 0, TAU); c.fill();
    c.fillStyle = C.hair[2]; c.beginPath(); c.ellipse(-s * 0.12, C.style === 'wave' ? 0.42 : 0.15, 1.02, C.style === 'wave' ? 1.0 : up ? 0.6 : 0.8, 0, 0, TAU); c.fill(); c.restore();
  }
  // 顔：e = { eye 0..1, mouth 0..1, smile -1..1, blush, tear, brow }
  function head(c, x, y, r, yaw, pit, roll, e, C) {
    const s = Math.sin(yaw), k = Math.cos(yaw), big = r > 34; c.save(); c.translate(x, y); c.rotate(roll); c.scale(r, r); c.lineCap = 'round'; c.lineJoin = 'round';
    const fx = s * 0.2, hw = 0.79 * (0.8 + 0.2 * Math.max(0, k)), at = (lon, lat) => ({ x: Math.sin(yaw + lon) * 0.9 * Math.cos(lat), y: -Math.sin(lat + pit * 0.8) * 0.98, k: Math.cos(yaw + lon) }), see = k > -0.35;
    if (see) {
      const dir = s > 0 ? 1 : -1, pro = clamp((Math.abs(s) - 0.62) / 0.38, 0, 1), chin = { x: fx + s * 0.26, y: 1.0 - pit * 0.12 }, xl = fx - hw, xr = fx + hw;
      const face = () => { c.beginPath(); c.moveTo(xl, -0.3); c.bezierCurveTo(xl - 0.02, 0.2, xl + 0.02, 0.52, mix(xl, chin.x, 0.42), 0.8); c.quadraticCurveTo(chin.x - 0.16, 1.0, chin.x, chin.y); c.quadraticCurveTo(chin.x + 0.16, 1.0, mix(xr, chin.x, 0.42), 0.8); c.bezierCurveTo(xr - 0.02, 0.52, xr + 0.02, 0.2, xr, -0.3); c.lineTo(xr, -0.6); c.lineTo(xl, -0.6); c.closePath(); if (pro > 0) { const X = dir > 0 ? xr : xl; c.moveTo(X - dir * 0.1, 0.02); c.quadraticCurveTo(X + dir * 0.02, 0.2, X + dir * 0.15 * pro, 0.4); c.quadraticCurveTo(X + dir * 0.02, 0.5, X - dir * 0.03, 0.56); c.quadraticCurveTo(X + dir * 0.02 * pro, 0.66, X - dir * 0.12, 0.8); c.closePath(); } };
      face(); c.strokeStyle = C.line; c.lineWidth = 0.05; c.stroke(); c.fillStyle = C.skin[0]; c.fill('nonzero'); c.save(); face(); c.clip(); c.fillStyle = 'rgba(226,142,124,.42)'; c.beginPath(); c.ellipse(fx, -0.42, 1, 0.42, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(226,142,124,.28)'; c.beginPath(); c.ellipse(chin.x + 0.62, 0.55, 0.42, 0.7, 0.3, 0, TAU); c.fill(); c.restore();
      for (const m of [-1, 1]) { // 目
        const q = at(m * 0.43, -0.2); if (q.k < 0.12) continue; const w = 0.2 * Math.pow(q.k, 0.7), op = e.eye == null ? 1 : e.eye, h = 0.27 * op, X = q.x, Y = q.y;
        if (e.blush && q.k > 0.2) { const b = at(m * 0.6, -0.5); c.fillStyle = `rgba(255,120,104,${0.3 * e.blush})`; c.beginPath(); c.ellipse(b.x, b.y, 0.17 * Math.max(0.3, b.k), 0.085, 0, 0, TAU); c.fill(); }
        const br = at(m * 0.45, 0.17); c.strokeStyle = '#3a2430'; c.lineWidth = 0.045; c.beginPath(); c.moveTo(br.x - w * 1.0, br.y + (m < 0 ? 0.02 : -0.02) + (m < 0 ? 1 : -1) * (e.brow || 0) * 0.06); c.quadraticCurveTo(br.x, br.y - 0.06, br.x + w * 1.0, br.y + (m < 0 ? -0.02 : 0.02) + (m < 0 ? -1 : 1) * (e.brow || 0) * 0.06); c.stroke();
        if (op < 0.22) { const dn = e.smile > 0.7 ? -0.09 : 0.08; c.strokeStyle = '#2a1620'; c.lineWidth = 0.06; c.beginPath(); c.moveTo(X - w, Y + 0.05); c.quadraticCurveTo(X, Y + 0.05 + dn, X + w, Y + 0.05); c.stroke(); if (big) { c.lineWidth = 0.028; for (const u of [-0.8, -0.2, 0.4, 0.9]) { c.beginPath(); c.moveTo(X + w * u, Y + 0.05 + dn * (1 - u * u) * 0.6); c.lineTo(X + w * u * 1.15, Y + 0.06 + dn * (1 - u * u) * 0.6 + 0.07); c.stroke(); } } }
        else {
          const shape = () => { c.beginPath(); c.moveTo(X - w, Y - h * 0.1); c.quadraticCurveTo(X - w * 0.5, Y - h * 0.95, X + w * 0.1, Y - h * 0.92); c.quadraticCurveTo(X + w * 0.8, Y - h * 0.8, X + w, Y - h * 0.05); c.quadraticCurveTo(X + w * 0.75, Y + h * 0.85, X, Y + h * 0.88); c.quadraticCurveTo(X - w * 0.75, Y + h * 0.85, X - w, Y - h * 0.1); c.closePath(); };
          shape(); c.fillStyle = '#fffaf8'; c.fill(); c.save(); shape(); c.clip(); const ix = X + s * 0.03 + (e.gx || 0) * 0.05, ih = 0.25, g = c.createLinearGradient(0, Y - ih, 0, Y + ih); g.addColorStop(0, C.eye[0]); g.addColorStop(0.5, C.eye[1]); g.addColorStop(1, C.eye[2]); c.fillStyle = g; c.beginPath(); c.ellipse(ix, Y + 0.01, w * 0.74, ih, 0, 0, TAU); c.fill(); c.fillStyle = '#2a0a14'; c.beginPath(); c.ellipse(ix, Y - 0.01, w * 0.32, 0.12, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(60,20,40,.3)'; c.fillRect(X - w, Y - h, w * 2, h * 0.42); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix - w * 0.28, Y - 0.1, w * 0.24, 0.075, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(ix + w * 0.28, Y + 0.12, w * 0.13, 0.04, 0, 0, TAU); c.fill(); if (e.tear) { c.fillStyle = `rgba(215,238,255,${0.75 * e.tear})`; c.beginPath(); c.ellipse(X, Y + h * 0.8, w * 0.85, 0.07, 0, 0, TAU); c.fill(); } c.restore();
          c.strokeStyle = '#24121c'; c.lineWidth = 0.075; c.beginPath(); c.moveTo(X - w * 1.04, Y - h * 0.08 + (m < 0 ? 0.03 : 0)); c.quadraticCurveTo(X - w * 0.5, Y - h * 1.0, X + w * 0.1, Y - h * 0.96); c.quadraticCurveTo(X + w * 0.8, Y - h * 0.84, X + w * 1.04, Y - h * 0.05 + (m > 0 ? 0.03 : 0)); c.stroke(); if (big) { c.lineWidth = 0.03; const ox = X + m * w * 1.04; for (const u of [0, 0.06]) { c.beginPath(); c.moveTo(ox - m * u, Y - h * 0.12 - u * 1.4); c.lineTo(ox + m * 0.075 - m * u, Y - h * 0.2 - u * 1.8); c.stroke(); } c.strokeStyle = 'rgba(150,70,70,.6)'; c.lineWidth = 0.022; c.beginPath(); c.moveTo(X - w * 0.8, Y - h * 1.02 - 0.03); c.quadraticCurveTo(X, Y - h * 1.24 - 0.03, X + w * 0.8, Y - h * 1.02 - 0.03); c.stroke(); }
        }
        if (e.tear > 0.6 && m > 0) { c.fillStyle = 'rgba(225,242,255,.9)'; c.beginPath(); c.ellipse(X + w * 0.35, Y + 0.34 + ((e.t || 0) * 0.35 % 0.4), 0.028, 0.045, 0, 0, TAU); c.fill(); }
      }
      if (C.glasses) { c.strokeStyle = 'rgba(236,240,255,.95)'; c.lineWidth = 0.04; for (const m of [-1, 1]) { const q = at(m * 0.43, -0.2); if (q.k < 0.1) continue; c.fillStyle = 'rgba(200,225,255,.12)'; c.beginPath(); c.ellipse(q.x, q.y + 0.03, 0.29 * Math.pow(q.k, 0.7), 0.29, 0, 0, TAU); c.fill(); c.stroke(); } const a = at(-0.12, -0.18), b = at(0.12, -0.18); if (k > 0.2) { c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); } }
      if (e.sweat) for (const [lo2, la, z] of [[0.7, 0.05, 0], [-0.62, -0.42, 0.4], [0.5, -0.62, 0.7]]) { const q = at(lo2, la - (((e.t || 0) * 0.25 + z) % 1) * 0.22); if (q.k > 0.2) { c.fillStyle = `rgba(226,242,255,${0.8 * e.sweat})`; c.beginPath(); c.ellipse(q.x, q.y, 0.028, 0.045, 0, 0, TAU); c.fill(); } }
      if (pro < 0.6) { const n = at(0, -0.42); c.strokeStyle = 'rgba(196,104,92,.85)'; c.lineWidth = 0.035; c.beginPath(); c.moveTo(n.x + s * 0.05, n.y - 0.03); c.lineTo(n.x + s * 0.09 + 0.012, n.y + 0.015); c.stroke(); }
      const m = at(0, -0.66), mw = 0.15 * Math.max(0.35, m.k), sm = e.smile || 0, mo = e.mouth || 0; m.x += s * 0.02; c.strokeStyle = '#a03c3c'; c.lineWidth = 0.04;
      if (mo > 0.08 && sm < -0.2) { c.fillStyle = '#9c2f38'; c.beginPath(); c.ellipse(m.x, m.y + 0.03, mw * 0.55, 0.035 + 0.07 * mo, 0, 0, TAU); c.fill(); } // 息をはく口
      else if (mo > 0.08) { c.fillStyle = '#9c2f38'; c.beginPath(); c.moveTo(m.x - mw, m.y - sm * 0.03); c.quadraticCurveTo(m.x, m.y - 0.02 + sm * 0.03, m.x + mw, m.y - sm * 0.03); c.quadraticCurveTo(m.x + mw * 0.6, m.y + 0.2 * mo, m.x, m.y + 0.22 * mo); c.quadraticCurveTo(m.x - mw * 0.6, m.y + 0.2 * mo, m.x - mw, m.y - sm * 0.03); c.closePath(); c.fill(); if (mo > 0.4) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(m.x, m.y + 0.012, mw * 0.62, 0.025, 0, 0, TAU); c.fill(); } }
      else { c.beginPath(); c.moveTo(m.x - mw * 0.8, m.y - sm * 0.045); c.quadraticCurveTo(m.x, m.y + sm * 0.075, m.x + mw * 0.8, m.y - sm * 0.045); c.stroke(); }
    }
    // 髪：外の形から、顔の窓をぬく
    const xl = fx - hw * 0.93, xr = fx + hw * 0.93, g = c.createLinearGradient(-0.5, -1.1, 0.5, 0.8); g.addColorStop(0, C.hair[0]); g.addColorStop(0.4, C.hair[1]); g.addColorStop(1, C.hair[2]);
    c.beginPath(); c.moveTo(-1.02, 0.1); c.bezierCurveTo(-1.12, -0.72, -0.62, -1.2, 0, -1.2); c.bezierCurveTo(0.62, -1.2, 1.12, -0.72, 1.02, 0.1); const lb = C.style === 'wave' ? 1.35 : C.style === 'bob' ? 0.9 : 0.62, fl = C.style === 'bob' ? 0.08 : C.style === 'wave' ? 0.14 : -0.1, wv = (C.style === 'wave' ? 0.09 : 0) + (e.wind || 0) * 0.03; c.bezierCurveTo(1.06, 0.4, 1.02 - wv, lb * 0.73, 1.02 + fl, lb); c.quadraticCurveTo(0.95, lb * 0.98, 0.86, lb * 0.87); c.quadraticCurveTo(0.8, lb * 1.02, 0.66, lb * 1.09); if (!see) c.quadraticCurveTo(0, lb * 1.24, -0.66, lb * 1.09); else { // 顔の窓を、右から左へたどる
      const z = [[0, 0.02], [0.13, -0.3], [0.2, 0.03], [0.34, -0.34], [0.46, 0.1], [0.55, -0.36], [0.7, 0.05], [0.8, -0.32], [0.9, 0.04], [1, -0.18]], X = (i) => mix(xl + 0.02, xr - 0.02, z[i][0]), Y = (i) => z[i][1] - pit * 0.15; c.lineTo(xr - 0.1, lb); c.quadraticCurveTo(xr + 0.02, lb * 0.6, xr - 0.02, 0.1); c.lineTo(X(9), Y(9));
      for (let i = 9; i > 0; i--) c.quadraticCurveTo(mix(X(i - 1), X(i), 0.3), mix(z[i - 1][1], z[i][1], 0.75) - pit * 0.15, X(i - 1), Y(i - 1)); c.quadraticCurveTo(xl - 0.02, lb * 0.6, xl + 0.1, lb); c.lineTo(-0.66, lb * 1.09); }
    c.quadraticCurveTo(-0.8, lb * 1.02, -0.86, lb * 0.87); c.quadraticCurveTo(-0.95, lb * 0.98, -1.02 - fl, lb); c.bezierCurveTo(-1.02 + wv, lb * 0.73, -1.06, 0.4, -1.02, 0.1); c.closePath();
    c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(255,214,190,.34)'; c.lineWidth = 0.07; c.beginPath(); c.arc(-0.06 + s * 0.12, 0.1, 0.94, -2.35, -1.75); c.stroke(); c.lineWidth = 0.04; c.beginPath(); c.arc(0.02 + s * 0.12, 0.1, 0.9, -1.6, -1.25); c.stroke();
    if (big) { c.strokeStyle = 'rgba(12,6,14,.5)'; c.lineWidth = 0.025; for (const u of [-0.7, -0.35, 0.3, 0.68]) { c.beginPath(); c.moveTo(u * 0.35 + s * 0.1, -1.12); c.quadraticCurveTo(u * 0.9 + s * 0.1, -0.85, u * 1.05 + s * 0.12, -0.42); c.stroke(); } }
    const hp = at(0.86, 0.32); if (C.pin && see && hp.k > 0.1) { c.strokeStyle = C.pin; c.lineWidth = 0.085; c.beginPath(); c.moveTo(hp.x - 0.13 * hp.k, hp.y + 0.05); c.lineTo(hp.x + 0.13 * hp.k, hp.y - 0.04); c.stroke(); }
    c.restore();
  }
  root.LightFig = { L, WHO, joints, runLow, sway, draw, vec: { add, sub, dot, len, norm, cross, lerp } };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightFig;
})(typeof window !== 'undefined' ? window : globalThis);
