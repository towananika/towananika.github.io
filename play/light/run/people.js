// 9人のちがいの表。骨組み（22本）と動きは9人で1つ。ちがいは、ここの数値だけ。同じ式を全員にかける（2026-12-25 本人「骨格の基本構造を共有して、キャラ別にかわるのは一律適用する」）
// body：H 身長cm。ほかは、もとの体を1とした倍率。leg 足の長さ, shin すねの長さ, tor 胴の長さ, arm 腕の長さ, sh 肩はば, ch 胸の厚み（ろっ骨）, wa 胴まわり, hi 腰まわり, gT もも, gC ふくらはぎ, gA 上腕, gF 前腕, nk 首の長さ
// wear：top・leg 上着とズボンのゆるさ（大きいほど風でゆれる）, topW・legW 布の重さ（厚いスウェット＝1。軽いほど、大きく速くゆれる）
// move：arm 腕の動きの大きさ, body 体のかたむきの大きさ, head 頭の下がり（度。−は上を向く）, turn 首をふる大きさ, tempo 動きの速さ, smile 笑いの大きさ, late 動き出しのおくれ（秒）
(function (root) {
  'use strict';
  const B0 = { H: 159, leg: 1, shin: 1, tor: 1, arm: 1, sh: 1, ch: 1, wa: 1, hi: 1, gT: 1, gC: 1, gA: 1, gF: 1, nk: 1 }, M0 = { arm: 1, body: 1, head: 0, turn: 1, tempo: 1, smile: 1, late: 0 }, C0 = { top: 1, leg: 0.8, topW: 1, legW: 0.9 };
  const TABLE = {
    rina: { body: { H: 161, leg: 1.01, gT: .98, gC: 1.02 }, move: {}, wear: { leg: .9, legW: .8 } },
    yuna: { body: { H: 173, leg: 1.05, tor: .96, arm: 1.03, sh: 1.08, wa: .94, hi: .96, gT: .96 }, move: { arm: .72, body: .75, head: -3, turn: .8, tempo: .95, smile: .6, late: .15 }, wear: { top: .8, leg: .7, topW: .6, legW: .6 } },
    coco: { body: { H: 149, leg: .945, tor: 1.03, arm: .96, sh: 1.03, ch: 1.06, wa: 1.18, hi: 1.13, gT: 1.25, gC: 1.20, gA: 1.19, gF: 1.12 }, move: { arm: 1.18, body: 1.2, head: -4, turn: 1.1, tempo: 1.12, smile: 1.1 }, wear: { top: 1.1, leg: 1, topW: 1.2 } },
    sora: { body: { H: 167, leg: 1.03, shin: 1.03, arm: 1.06, sh: .91, ch: .92, wa: .89, hi: .93, gT: .87, gC: .88, gA: .85, gF: .90, nk: 1.06 }, move: { arm: .65, body: .9, head: 7, turn: .8, tempo: .84, smile: .6, late: .45 }, wear: { top: 1.1, topW: .5, legW: 1.3 } },
    toki: { body: { H: 163, sh: 1.14, ch: 1.07, wa: 1.04, hi: .99, gT: 1.06, gC: 1.06, gA: 1.26, gF: 1.20 }, move: { arm: .85, body: .9, head: 2, turn: 1.15, tempo: 1.18, smile: .7 }, wear: { top: .9, leg: 1, topW: .8 } },
    mata: { body: { H: 157, leg: .975, tor: 1.02, sh: 1.0, ch: 1.09, wa: 1.24, hi: 1.16, gT: 1.19, gC: 1.09, gA: 1.20, gF: 1.08 }, move: { arm: .58, body: .8, head: 7, turn: .7, tempo: .88, smile: .6, late: .3 }, wear: { topW: 1.1 } },
    kagami: { body: { H: 170, leg: .96, tor: 1.05, arm: 1.03, sh: 1.17, ch: 1.10, wa: 1.10, hi: 1.04, gT: 1.08, gC: 1.04, gA: 1.17, gF: 1.10 }, move: { arm: .78, body: .85, head: 5, turn: 1.15, tempo: .92, smile: .65, late: .2 }, wear: { top: 1.1, leg: 1.1, topW: 1.2, legW: .8 } },
    biri: { body: { H: 153, leg: .98, tor: .985, wa: 1.03, hi: 1.08, gT: 1.25, gC: 1.23, gA: 1.02, gF: 1.05 }, move: { arm: 1.05, body: 1.1, head: 1, tempo: 1.06, late: .1 }, wear: { topW: .7, legW: .8 } },
    sumi: { body: { H: 158, leg: 1.04, shin: 1.05, arm: 1.03, sh: .92, ch: .94, wa: .91, hi: .98, gT: .93, gC: .93, gA: .88, gF: .92, nk: 1.10 }, move: { arm: .48, body: .7, head: 8, turn: .7, tempo: .85, smile: .5, late: .5 }, wear: { leg: .5, topW: .9 } },
  };
  const get = (id, k) => Object.assign({}, k === 'body' ? B0 : k === 'wear' ? C0 : M0, (TABLE[id] || {})[k]);
  // ---- 体：骨ごとの倍率。j は、もとの体の関節の場所（9人で同じ）
  function scales(P, j) {
    const hd = Math.pow(P.H / 159, .35), hip = j.leftUpperLeg[1], an = j.leftFoot[1], kn = j.leftLowerLeg[1], nk = j.neck[1], hj = j.head[1];
    const u = (P.H / 100 - hd * (1.59 - hj) - an * hd) / ((kn - an) * P.leg * P.shin + (hip - kn) * P.leg + (nk - hip) * P.tor + (hj - nk) * P.nk), hs = (hd + u) / 2;
    const S = { hips: [u * P.hi * 1.045, u * P.tor, u * (1 + (P.hi - 1) * .8)], spine: [u * P.wa * 1.03, u * P.tor, u * (1 + (P.wa - 1) * .9)], chest: [u * (P.wa + P.ch) / 2 * 1.05, u * P.tor, u * P.ch * 1.05], upperChest: [u * P.ch * 1.05, u * P.tor, u * P.ch * 1.05], neck: [u * (1 + (P.ch - 1) * .4), u * P.nk, u], head: [hd, hd, hd] };
    for (const s of ['left', 'right']) { S[s + 'Shoulder'] = [u * (1 + (P.sh - P.ch) * 2.2 + (P.ch - 1)), u, u]; S[s + 'UpperArm'] = [u * P.arm, u * P.gA, u * P.gA]; S[s + 'LowerArm'] = [u * P.arm, u * P.gF, u * P.gF]; S[s + 'Hand'] = [hs, hs, hs]; S[s + 'UpperLeg'] = [u * P.gT, u * P.leg, u * P.gT]; S[s + 'LowerLeg'] = [u * P.gC, u * P.leg * P.shin, u * P.gC]; S[s + 'Foot'] = S[s + 'Toes'] = [hd, hd, hd]; }
    return S;
  }
  // 足の長さが、もとの体の何倍か（h を除く）。歩はばの計算（stride.js）に渡すと、着いた足がすべらない
  const legs = (id, j, h) => { const S = scales(get(id, 'body'), j), hip = j.leftUpperLeg[1], kn = j.leftLowerLeg[1], an = j.leftFoot[1]; return ((hip - kn) * S.leftUpperLeg[1] + (kn - an) * S.leftLowerLeg[1] + an * S.leftFoot[1]) / hip / h; };
  // 姿勢の行列 m（骨×12）を、その子の体つきの行列に書きかえる。向きは変えず、長さと太さだけ。
  // 足は、もとの足の場所を「足の長さの比 kL」倍した所へ正しくとどくように、ひざを計算しなおす（全員に同じ式）。だから、着いた足は、もとの体と同じように地面にとまる
  function shaper(id, names, up, j, h) {
    const S = scales(get(id, 'body'), j), kL = legs(id, j, h), n = names.length, ix = {}, par = [], k = []; names.forEach((b, i) => { ix[b] = i; par[i] = up[b] == null ? -1 : ix[up[b]]; k[i] = S[b].map((v) => v / h); });
    const J = names.map((b) => j[b]), X = names.map(() => [0, 0, 0]), LEG = ['left', 'right'].map((s) => ({ u: ix[s + 'UpperLeg'], l: ix[s + 'LowerLeg'], f: ix[s + 'Foot'], t: ix[s + 'Toes'], b: [j[s + 'Toes'][0], 0, j[s + 'Toes'][2]] }));
    const on = (m, i, a) => { const o = i * 12, v = [0, 0, 0]; for (let r = 0; r < 3; r++) v[r] = m[o + r * 4] * a[0] + m[o + r * 4 + 1] * a[1] + m[o + r * 4 + 2] * a[2] + m[o + r * 4 + 3]; return v; };
    const put = (m, i, x) => { const o = i * 12, a = J[i]; for (let r = 0; r < 3; r++) m[o + r * 4 + 3] = x[r] - (m[o + r * 4] * a[0] + m[o + r * 4 + 1] * a[1] + m[o + r * 4 + 2] * a[2]); };
    // 骨 i を、向き a から向き b へ、いちばん短く回す
    const swing = (m, i, a, b) => { const o = i * 12, x = a[1] * b[2] - a[2] * b[1], y = a[2] * b[0] - a[0] * b[2], z = a[0] * b[1] - a[1] * b[0], c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], g = 1 / (1 + c), R = [c + x * x * g, x * y * g - z, x * z * g + y, x * y * g + z, c + y * y * g, y * z * g - x, x * z * g - y, y * z * g + x, c + z * z * g]; for (let q = 0; q < 3; q++) { const p0 = m[o + q], p1 = m[o + 4 + q], p2 = m[o + 8 + q]; for (let r = 0; r < 3; r++) m[o + r * 4 + q] = R[r * 3] * p0 + R[r * 3 + 1] * p1 + R[r * 3 + 2] * p2; } };
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a) => Math.hypot(a[0], a[1], a[2]), unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    return (m) => { const hip0 = LEG.map((g) => on(m, g.u, J[g.u])), ball0 = LEG.map((g) => on(m, g.f, g.b));
      for (let i = 0; i < n; i++) { const o = i * 12, p = par[i], a = J[i], x = X[i]; if (p < 0) { const v = on(m, i, a); x[0] = v[0]; x[1] = v[1]; x[2] = v[2]; } else { const q = p * 12, b = J[p]; for (let r = 0; r < 3; r++) x[r] = X[p][r] + m[q + r * 4] * (a[0] - b[0]) + m[q + r * 4 + 1] * (a[1] - b[1]) + m[q + r * 4 + 2] * (a[2] - b[2]); } // 親の行列は、もう倍率がかかっている
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) m[o + r * 4 + c] *= k[i][c]; put(m, i, x); }
      const d = [0, 1, 2].map((r) => (kL * (hip0[0][r] + hip0[1][r]) - X[LEG[0].u][r] - X[LEG[1].u][r]) / 2); for (let i = 0; i < n; i++) for (let r = 0; r < 3; r++) { X[i][r] += d[r]; m[i * 12 + r * 4 + 3] += d[r]; }
      LEG.forEach((g, e) => { const H = X[g.u], K = X[g.l], A = X[g.f], b = on(m, g.f, g.b), l1 = len(sub(K, H)), l2 = len(sub(A, K)), to = [0, 1, 2].map((r) => kL * ball0[e][r] + A[r] - b[r]), w = sub(to, H), D = Math.min(len(w), (l1 + l2) * 0.9998), u = unit(w), v = sub(K, H), c = v[0] * u[0] + v[1] * u[1] + v[2] * u[2], nn = unit(v.map((q, r) => q - u[r] * c)), q1 = (l1 * l1 + D * D - l2 * l2) / (2 * D), q2 = Math.sqrt(Math.max(0, l1 * l1 - q1 * q1)), K2 = H.map((q, r) => q + u[r] * q1 + nn[r] * q2), A2 = H.map((q, r) => q + u[r] * D);
        swing(m, g.u, unit(sub(K, H)), unit(sub(K2, H))); swing(m, g.l, unit(sub(A, K)), unit(sub(A2, K2))); put(m, g.u, H); put(m, g.l, K2); for (const i of [g.f, g.t]) for (let r = 0; r < 3; r++) m[i * 12 + r * 4 + 3] += A2[r] - A[r]; });
      return m; };
  }
  // ---- 動き：9人で同じ q に、その子のくせをかける
  const norm = (a) => { const n = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }, toward = (o, a, k) => norm(o.map((v, i) => v + (a[i] - v) * k));
  function move(q0, id) { const M = get(id, 'move'), q = Object.assign({}, q0), D = Math.PI / 180; for (const [s, k] of [['L', 1], ['R', -1]]) { q['a' + s] = toward([k * .2, -.97, .05], q0['a' + s], M.arm); q['f' + s] = toward([k * .05, -.96, .27], q0['f' + s], M.arm); } q.sp = toward([0, 1, 0], q0.sp, M.body); q.ch = toward([0, 1, 0], q0.ch, M.body); q.hy = (q0.tw || 0) + ((q0.hy || 0) - (q0.tw || 0)) * M.turn; const a = M.head * D, y = q.hy; q.hd = norm(q0.hd.map((v, i) => v + [Math.sin(y), 0, Math.cos(y)][i] * Math.tan(a))); { const h = Math.hypot(q.hd[0], q.hd[2]), g = Math.atan2(h, q.hd[1]), c = 26 * D, g2 = c * Math.tanh(g / c), f = h > 1e-4 ? Math.sin(g2) / h : 0; q.hd = [q.hd[0] * f, Math.cos(g2), q.hd[2] * f]; } /* 頭は、顔が見えなくなるほどは下げない */ return q; }
  // 2つの q のあいだ（向きは向きのまま、腰・胸・顔の回りは近いほうへ）
  const near = (d) => Math.atan2(Math.sin(d), Math.cos(d)), blend = (a, b, k) => { const o = Object.assign({}, a); for (const n in b) { const v = b[n], u = a[n]; o[n] = Array.isArray(v) ? (Array.isArray(u) ? norm(u.map((x, i) => x + (v[i] - x) * k)) : v) : typeof u === 'number' || u == null ? (u || 0) + (n === 'hy' || n === 'pt' || n === 'tw' ? near(v - (u || 0)) : v - (u || 0)) * k : v; } return o; };
  // 待つ動き：その子の立ち方 p のまま、9人で同じ「待つ」記録（acts.js の wait）の、はじめの形からの動いた分だけを足す。足の置き方は変えない
  const W0 = { sp: 1, ch: 1, hd: 1, aL: .25, aR: .25, fL: .25, fR: .25 }; let w0 = null;
  function sway(p, id, t) { const A = root.LightActs, M = get(id, 'move'), len = A.secs('wait'), gap = 1.6, u = (t * M.tempo + 40 - M.late) % (len + gap), e = Math.min(1, u / 1.2, Math.max(0, len - u) / 1.2); if (e <= 0) return p; const k = e * e * (3 - 2 * e), w = A.at('wait', u), q = Object.assign({}, p); w0 = w0 || A.at('wait', 0); for (const n in W0) { const g = k * W0[n] * (n === 'sp' || n === 'ch' ? M.body : n === 'hd' ? 1 : M.arm); q[n] = norm(p[n].map((v, i) => v + (w[n][i] - w0[n][i]) * g)); } q.hy = (p.hy || 0) + .5 * Math.tanh(near(w.hy - w0.hy) * M.turn / .5) * k; /* 顔がカメラから大きくそれないように */ q.tw = (p.tw || 0) + near(w.tw - w0.tw) * k * M.body * .6; return q; }
  root.LightPeople = { TABLE, get, scales, legs, shaper, move, blend, sway };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightPeople;
})(typeof window !== 'undefined' ? window : globalThis);
