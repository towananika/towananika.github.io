// 光の駅伝（試作）2026-12-23 ひびき「とてもシンプルなのはやはりランニングかな」「全体がみれるより、没入できるように」「試合中はプレイヤーは応援だけできる」。
// ここは画面なし（node でも動く）：3人と相手の速さ・応援・走る姿勢。試し：node play/tools/run-sim.js 400
(function (root) {
  'use strict';
  const BEAT = 0.6, D2R = Math.PI / 180, TAU = Math.PI * 2;
  const P = {
    leg: 100, n: 3,
    me: [5.16, 5.24, 5],        // ココ・ソラ・リナ（リナがいちばん遅い）m/秒
    foe: [5.44, 5.2, 5.48], foeVar: 0.02,
    cheer: 0.085,                 // 声がとどくと、最大これだけ速い
    fade: 0.1, fadeAt: [0.42, 0.74], hold: 0.8, // 苦しい所で落ちる速さと、声で支えられる割合
    last: 35, spurt: 0.2,         // 最後の35mで、声がとどいているほど伸びる
    on: 0.17, onGain: 0.17, offGain: 0.035, gap: 0.24, tau: 2.6, // 拍に合うとよくとどく
    band: [0.0045, 0.03]          // 離れすぎたとき、相手の速さを合わせる（最大3%）
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };

  // ---- 走る姿勢。ph 0〜1 ＝ 2歩（1拍）。tired 0〜1。角度は、着地 → 支える → ける → 引きつける → ひざを前へ
  const HIP = [[0, 33], [0.1, 14], [0.25, -21], [0.36, -20], [0.5, 12], [0.66, 52], [0.8, 56], [0.92, 42], [1, 33]], KNEE = [[0, 14], [0.1, 34], [0.25, 13], [0.36, 66], [0.5, 112], [0.66, 98], [0.8, 58], [0.92, 20], [1, 14]], TOE = [[0, 0], [0.12, 0], [0.25, 0.75], [0.4, 0.9], [0.6, 0.55], [0.85, 0.1], [1, 0]];
  const curve = (k, t) => { t = ((t % 1) + 1) % 1; let i = 0; while (i < k.length - 2 && k[i + 1][0] <= t) i++; const p = (j) => { const n = k.length - 1; return j < 0 ? [k[n - 1][0] - 1, k[n - 1][1]] : j > n ? [k[1][0] + 1, k[1][1]] : k[j]; }, a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2), h = c[0] - b[0], u = (t - b[0]) / h, m0 = (c[1] - a[1]) / (c[0] - a[0]) * h, m1 = (d[1] - b[1]) / (d[0] - b[0]) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * b[1] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[1] + (u3 - u2) * m1; };
  function gait(ph, tired, amp) {
    amp = amp == null ? 1 : amp; const q = { w: -1, yL: 0.05, yR: -0.05, hy: 0 }, dir = (x, a) => [x, -Math.cos(a * D2R), Math.sin(a * D2R)];
    for (const [s, k, p] of [['R', -1, ph], ['L', 1, ph + 0.5]]) {
      const h = curve(HIP, p) * amp * (1 - tired * 0.16), n = curve(KNEE, p) * (0.35 + 0.65 * amp) * (1 - tired * 0.14); q['t' + s] = dir(-k * 0.045, h); q['s' + s] = dir(-k * 0.02, h - n); q['p' + s] = clamp(curve(TOE, p), 0, 1) * amp;
      const a = -9 - 36 * amp * Math.cos(TAU * (p - 0.93)) * (1 - tired * 0.2), e = 92 + 16 * Math.sin(a * D2R * 2) - tired * 6; // 腕は同じ側の足と逆
      q['a' + s] = [k * (0.3 + tired * 0.1), -Math.cos(a * D2R), Math.sin(a * D2R)]; const f = (a + e) * D2R; q['f' + s] = [-k * 0.36 * clamp(0.4 + a / 40, 0, 1), -Math.cos(f), Math.sin(f)];
    }
    const tw = Math.cos(TAU * (ph - 0.93)) * amp; q.tw = -tw * 0.2; q.pt = tw * 0.12; const ln = 0.1 + 0.05 * amp + tired * 0.05;
    q.sp = [0, 1, ln]; q.ch = [0, 1, ln * 0.8 + tired * 0.05]; q.hd = [Math.sin(TAU * ph) * 0.03 * (1 + tired * 2), 1, 0.05 + tired * 0.1 + Math.sin(TAU * 2 * ph) * 0.012]; q.roll = Math.sin(TAU * (ph - 0.12)) * 0.03; q.ph = ph; q.amp = amp;
    return q;
  }
  const POSE = {
    ready: { sp: [0, 1, 0.34], ch: [0, 1, 0.3], hd: [0, 1, 0.12], tL: [0.03, -0.86, 0.6], sL: [0, -1, -0.28], tR: [-0.03, -1, -0.28], sR: [0, -0.85, -0.6], pL: 0, pR: 0.55, aL: [0.3, -0.85, -0.65], fL: [0, -0.5, 0.8], aR: [-0.25, -0.8, 0.45], fR: [0.3, 0.35, 0.9] },
    wait: { sp: [0, 1, 0.12], ch: [0, 1, 0.1], hd: [0, 1, 0.04], tL: [0.22, -1, 0.3], sL: [0.06, -1, -0.32], tR: [-0.22, -1, 0.1], sR: [-0.06, -1, -0.2], pL: 0, pR: 0, aL: [0.35, -0.9, 0.2], fL: [0.05, -0.3, 0.9], aR: [-0.4, -0.45, 0.9], fR: [-0.12, 0.05, 1] },
    knees: { sp: [0, 0.78, 0.68], ch: [0, 0.8, 0.62], hd: [0, 1, 0.12], tL: [0.22, -1, 0.42], sL: [0.03, -1, -0.32], tR: [-0.22, -1, 0.42], sR: [-0.03, -1, -0.32], pL: 0, pR: 0, aL: [0.32, -1, 0.12], fL: [-0.12, -1, -0.22], aR: [-0.32, -1, 0.12], fR: [0.12, -1, -0.22] },
    joy: { sp: [0, 1, -0.06], ch: [0, 1, -0.14], hd: [0, 1, -0.2], tL: [0.12, -1, 0.12], sL: [0.03, -1, -0.12], tR: [-0.12, -1, 0.1], sR: [-0.03, -1, -0.1], pL: 0, pR: 0, aL: [0.72, 0.8, 0.1], fL: [0.3, 1, 0.15], aR: [-0.72, 0.8, 0.1], fR: [-0.3, 1, 0.15] },
    call: { sp: [0, 1, 0.16], ch: [0, 1, 0.14], hd: [0, 1, 0], tL: [0.16, -1, 0.2], sL: [0.03, -1, -0.24], tR: [-0.16, -1, 0], sR: [-0.03, -1, -0.12], pL: 0, pR: 0, aL: [0.3, -0.75, 0.6], fL: [-0.5, 0.9, 0.4], aR: [-0.5, 0.3, 0.8], fR: [-0.1, 0.9, 0.6] }
  };
  for (const k in POSE) Object.assign(POSE[k], { w: 0.5, yL: 0.1, yR: -0.1, hy: 0, tw: 0, pt: 0, roll: 0 });
  const blend = (a, b, k) => { const o = {}; for (const n in a) { const x = a[n], y = b[n] == null ? x : b[n]; o[n] = typeof x === 'number' ? mix(x, y, k) : x.map((v, i) => mix(v, y[i], k)); } return o; };

  function create(seed) {
    let s = (seed * 48271) % 2147483647 || 1; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; rnd();
    const b = { t: 0, me: 0, foe: 0, v: 0, fv: 0, heart: 0, energy: 0, last: -9, taps: 0, onb: 0, end: 0, win: null, endT: 0, meT: 0, foeT: 0, ev: [], lead: 0, foeAt: P.foe.map((v) => v * (1 + (rnd() * 2 - 1) * P.foeVar)), slow: 1 };
    b.leg = (x) => clamp(Math.floor(x / P.leg), 0, P.n - 1); b.total = P.leg * P.n;
    b.u = () => clamp(b.me / P.leg - b.leg(b.me), 0, 1);
    b.fade = (x) => { const u = x / P.leg - b.leg(x), [a, c] = P.fadeAt; return ss((u - a) / 0.08) * (1 - ss((u - c) / 0.08)); };
    b.tap = (beat) => { // 応援
      if (b.end || b.t - b.last < P.gap) return null; b.last = b.t; b.taps++; const on = Math.abs(beat - Math.round(beat)) <= P.on; if (on) b.onb++;
      b.heart = clamp(b.heart + (on ? P.onGain : P.offGain), 0, 1); b.energy = clamp(b.energy + (on ? 0.2 : 0.09), 0, 1); return on ? 'on' : 'off';
    };
    b.step = (dr) => {
      const near = !b.end && b.total - b.me < 3.2 && Math.abs(b.me - b.foe) < 5; b.slow += ((near ? 0.42 : 1) - b.slow) * Math.min(1, dr * 9); const dt = dr * b.slow; b.t += dt;
      b.heart *= Math.exp(-dt / P.tau); b.energy *= Math.exp(-dt / 1.8);
      const go = ss(b.t / 1.4), leg0 = b.leg(b.me), lg = leg0, fd = b.fade(b.me) * P.fade * (1 - P.hold * b.heart), sp = b.total - b.me < P.last ? P.spurt * b.heart : 0;
      const want = b.meT ? Math.max(0, 3.4 - (b.t - b.meT) * 1.1) : P.me[lg] * go * (1 + P.cheer * b.heart - fd + sp); b.v += (want - b.v) * Math.min(1, dt * 4); b.me += b.v * dt;
      const gap = b.foe - b.me, fw = b.foeT ? Math.max(0, 3.4 - (b.t - b.foeT) * 1.1) : b.foeAt[b.leg(b.foe)] * go * (1 - b.fade(b.foe) * P.fade * 0.35 - clamp(gap * P.band[0], -P.band[1], P.band[1])); b.fv += (fw - b.fv) * Math.min(1, dt * 4); b.foe += b.fv * dt;
      if (b.leg(b.me) !== leg0) b.ev.push({ k: 'pass', leg: b.leg(b.me) });
      const ld = b.me > b.foe + 0.25 ? 1 : b.foe > b.me + 0.25 ? -1 : b.lead; if (ld !== b.lead) { if (b.lead && !b.end) b.ev.push({ k: ld > 0 ? 'over' : 'under' }); b.lead = ld; }
      if (!b.meT && b.me >= b.total) b.meT = b.t; if (!b.foeT && b.foe >= b.total) b.foeT = b.t;
      if (!b.end && b.meT) { b.end = b.t; b.win = !b.foeT || b.foeT > b.meT || (b.foeT === b.meT && b.me >= b.foe); b.ev.push({ k: 'goal', win: b.win }); }
    };
    return b;
  }
  root.LightRun = { P, BEAT, gait, POSE, blend, create, clamp, mix, ss };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightRun;
})(typeof window !== 'undefined' ? window : globalThis);
