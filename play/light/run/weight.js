// 体の重さ：地面を押す力（stride.js の r.load。1＝体重ぶん、空中は0）から、おくれて動く所と、筋肉の張りを出す。画面なし・node でも動く
// 2026-12-24 本人「物理法則による体重と筋肉、肉などを表現する」「特に重力による影響とか」
//  1. 上半身：着地で胸とうでが少し沈み、頭がおくれてうなずく
//  2. 髪と布：1本のひも（点2つ）として、重力と向かい風で動かす。空中では重さが消えて浮き、着地で下へ引かれる
//  3. 筋肉：前もも＝受け止める時、裏もも＝足を引きもどす時、ふくらはぎ＝ける時に張る。着地の後、短くふるえてすぐ止まる
//  4. 服の風：風下がわの布がふくらんで波うつ。空気の力は風の速さの2乗で、重い布ほど小さく、ゆっくり。前の子のすぐ後ろでは風が弱く、しずかになる（見た目だけ。速さとタイムは変えない）
// 胸や尻は動かさない。見せるのは、走る体の働きだけ
// 使い方：w = create() → 毎フレーム body(w, r, q, dt)（joints の前に q を直す）→ soft(w, r, J, yaw, dt) → 軽い体の set に o.weight = w
(function (root) {
  'use strict';
  const G = 9.8, TAU = Math.PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, SIDE = ['L', 'R'];
  const P = {
    f: 4.2, z: 0.42, chest: 85, nod: 60, arm: 5, sh: 14, // 上半身のばね（1秒に4.2回、早めに止まる）と、沈み1mあたりの角度など
    hair: { l: 0.17, drag: 0.36, c: 3.6, k: 14 }, cloth: { l: 0.14, drag: 0.26, c: 4.6, k: 40 }, // ひも1本の長さ（m。髪は create(長さの倍) で、長い髪の子だけ長くする）・風・空気の重さ・もとの形へもどる力
    bulge: [0.009, 0.007, 0.010], shake: [13, 0.2, 0.5]  // 張った時のふくらみ（m：前もも・裏もも・ふくらはぎ）。着地のふるえ：1秒の回数・止まりやすさ・はじめの速さ（m/秒）
  };
  const rope = (o) => ({ o, x: [[0, -o.l, 0], [0, -2 * o.l, 0]], v: [[0, 0, 0], [0, 0, 0]], a: null, out: [[0, 0, 0], [0, 0, 0]] });
  // wear＝{ topW, legW }：上着とズボンの布の重さ（厚いスウェット＝1）。people.js の表から
  const create = (long, wear) => ({ wear: wear || { topW: 1, legW: 1 }, flow: [0, 1, 0, 0], flap: [0, 0, 0], s: 0, sv: 0, h: 0, hair: rope(Object.assign({}, P.hair, { l: P.hair.l * (long || 1) })), cloth: rope(P.cloth), act: { L: [0.1, 0.1, 0.1], R: [0.1, 0.1, 0.1] }, sh: { L: [0, 0, 0, 0], R: [0, 0, 0, 0] }, was: { L: true, R: true }, mu: Array.from({ length: 8 }, () => [0, 0, 0, 0]) });
  const turn = (a, d) => { const c = Math.cos(d), s = Math.sin(d), y = a[1] * c - a[2] * s; a[2] = a[1] * s + a[2] * c; a[1] = y; }; // 前へ d だけ曲げる

  // 上半身の沈み。q（stride.js の pose）を直す
  function body(w, r, q, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.006)), e = dt / n, W = TAU * P.f, F = r.on && r.v > 0.8 ? clamp(r.load, 0, 4) - 1 : 0, T = r.tired || 0;
    for (let i = 0; i < n; i++) { w.sv += (F * G - W * W * w.s - 2 * P.z * (1 - T * 0.3) * W * w.sv) * e; w.s += w.sv * e; w.h += (w.s - w.h) * (1 - Math.exp(-e / 0.045)); }
    const D = Math.PI / 180, s = clamp(w.s, -0.035, 0.045), h = clamp(w.h, -0.035, 0.045), k = 1 + T * 0.4; turn(q.ch, s * P.chest * k * D); turn(q.hd, h * P.nod * k * D); for (const o of SIDE) q['f' + o][1] -= s * P.arm; w.br = -s * P.sh; return q;
  }

  // ひも：root（付け根）につながる点2つ。長さは変わらない
  function pull(p, at, wind, acc, dt) {
    const o = p.o, l = o.l; if (!p.a) p.a = at.slice(); const n = Math.max(1, Math.ceil(dt / 0.008)), e = dt / n, from = p.a; let far = 0; for (let i = 0; i < 3; i++) far = Math.max(far, Math.abs(at[i] - from[i])); if (far > 0.5) { p.a = at.slice(); return; }
    if (!p.w) { p.w = p.x.map((x) => x.map((c, i) => c + from[i])); }
    for (let j = 1; j <= n; j++) { const A = at.map((c, i) => from[i] + (c - from[i]) * j / n); let up = A;
      for (let b = 0; b < 2; b++) { const X = p.w[b], v = p.v[b], old = X.slice(); for (let i = 0; i < 3; i++) { const home = A[i] - (i === 1 ? l * (b + 1) : 0), f = (i === 1 ? -G : 0) + wind[i] * o.drag * (1 + b * 0.35) - acc[i] - o.c * v[i] - o.k * (X[i] - home); v[i] += f * e; X[i] += v[i] * e; }
        let d = Math.hypot(X[0] - up[0], X[1] - up[1], X[2] - up[2]) || 1; if (d > l) for (let i = 0; i < 3; i++) X[i] = up[i] + (X[i] - up[i]) * l / d; for (let i = 0; i < 3; i++) v[i] = clamp((X[i] - old[i]) / e, -9, 9); up = X; } }
    p.a = at.slice(); for (let b = 0; b < 2; b++) for (let i = 0; i < 3; i++) p.out[b][i] = p.w[b][i] - at[i] + (i === 1 ? l * (b + 1) : 0);
  }
  // 髪は、顔の前へは少しだけ。横と上へも、流れている分だけ（よろこんではねた時に、髪が目をかくさないように）
  const lim = (x, m) => x > 0 ? m * Math.tanh(x / m) : x;
  function comb(p, hx, hz) { p.out.forEach((o, b) => { const k = p.o.l / 0.17 * (b + 1), f = o[0] * hx + o[2] * hz, s = o[0] * hz - o[2] * hx, g = lim(f, 0.022 * k), q = Math.sign(s) * lim(Math.abs(s), 0.055 * k); o[0] = g * hx + q * hz; o[2] = g * hz - q * hx; o[1] = lim(o[1], 0.03 * k + 0.6 * Math.max(0, -g)); }); }

  // 服の風。flow＝[風の向き x, z, 波の進み, 0]、flap＝[上着のふくらみ m, ズボンのふくらみ m, すその上下 m]
  const F = { max: 0.075, half: 45, idle: 1.1, wave: [3, 3.2] };
  function drift(w, wind, au, dt) {
    const a = Math.max(au, F.idle), l = Math.hypot(wind[0], wind[2]), k = Math.min(1, dt * 6), f = w.flow; if (l > 0.05) { f[0] += (wind[0] / l - f[0]) * k; f[1] += (wind[2] / l - f[1]) * k; const e = Math.hypot(f[0], f[1]) || 1; f[0] /= e; f[1] /= e; }
    f[2] = (f[2] + dt * (F.wave[0] + F.wave[1] * a) / Math.sqrt(w.wear.topW)) % (TAU * 100); const amp = (m) => F.max * a * a / (a * a + F.half * m); w.flap[0] += (amp(w.wear.topW) - w.flap[0]) * k; w.flap[1] += (amp(w.wear.legW) * 0.8 - w.flap[1]) * k; w.flap[2] = clamp(w.cloth.out[1][1] * 0.4, -0.02, 0.025) / w.wear.topW;
  }

  // 髪・布・筋肉。J＝joints の答え、yaw＝向き。near 0〜1＝近さ（遠い子は0にすると、筋肉の計算をとばす）
  function soft(w, r, J, yaw, dt, near) {
    if (!dt) return w; const v = r.v * (r.size || 1), hx = Math.sin(yaw), hz = Math.cos(yaw), u = r.wf == null ? v : r.wf, q = r.ws || 0, au = Math.hypot(u, q), W = au * u, Q = au * q, wind = [-hx * W + hz * Q, 0.10 * W, -hz * W - hx * Q], a = (r.acc || 0) * 5.4, al = r.al || 0, acc = [hx * a + hz * al, 0, hz * a - hx * al], tm = w.tm = (w.tm || Math.random() * 9) + dt, ft = au * au * 0.055 * (Math.sin(tm * 31) + 0.6 * Math.sin(tm * 47 + 1)); wind[1] += ft; wind[0] += hz * ft * 0.6; wind[2] -= hx * ft * 0.6; /* 速いほど、髪と服のはしが風でばたつく */ // al＝曲がる時の、内がわへの加速。髪と服は外へ流れる
    pull(w.hair, J.hea, wind, acc, dt); comb(w.hair, hx, hz); pull(w.cloth, J.pel, wind, acc, dt); drift(w, wind, au, dt); if (near === 0) return w;
    const T = r.tired || 0, sl = r.slope || 0, F = clamp(r.load || 0, 0, 4) / 3.4, go = r.on && v > 0.5 ? 1 : 0;
    SIDE.forEach((o, i) => { const f = r.f[o], g = f.g && go, c = f.s || 0, u = f.u || 0, A = w.act[o], S = w.sh[o], drop = (a, b, x) => ss((x - a) / (b - a)), hard = 1 + 0.3 * Math.max(0, r.acc);
      const want = go ? g ? [F * (1.05 - drop(0.4, 0.95, c)) * hard + Math.max(0, -sl) * 2.5, 0.6 * (1 - drop(0.1, 0.6, c)), F * (0.35 + 0.75 * drop(0.15, 0.55, c)) * hard + Math.max(0, sl) * 2.5] : [0.3 * drop(0.6, 0.85, u) + 0.2 * (1 - drop(0.1, 0.4, u)), 0.85 * drop(0.6, 0.85, u), 0.35 * drop(0.8, 1, u)] : [r.set * 0.6, r.set * 0.3, r.set * 0.6];
      for (let k = 0; k < 3; k++) { const q = clamp(want[k], 0, 1.15); A[k] += (q - A[k]) * (1 - Math.exp(-dt / (q > A[k] ? 0.022 : 0.05))); }
      if (g && !w.was[o]) { const k = P.shake[2] * clamp(v / 6.5, 0, 1.2) * (1 + T * 0.25 - sl * 2); S[1] -= k; S[3] -= k * 0.8; } w.was[o] = g; const n = Math.max(1, Math.ceil(dt / 0.004)), e = dt / n; for (let j = 0; j < n; j++) for (const k of [0, 2]) { const t = k ? A[2] : Math.max(A[0], A[1]), Q = TAU * (P.shake[0] + 4 * t); S[k + 1] += (-Q * Q * S[k] - 2 * (P.shake[1] + 0.2 * t) * Q * S[k + 1]) * e; S[k] += S[k + 1] * e; }
      const nr = near == null ? 1 : near; for (let k = 0; k < 3; k++) { const m = w.mu[i * 4 + k], y = S[k === 2 ? 2 : 0] * nr; m[0] = P.bulge[k] * A[k] * nr; m[1] = hx * y * -0.35; m[2] = y; m[3] = hz * y * -0.35; } });
    return w;
  }
  root.LightWeight = { create, body, soft, P, F };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightWeight;
})(typeof window !== 'undefined' ? window : globalThis);
