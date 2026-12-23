// 光のリレー（試作）2026-12-23 ひびき「ショットトラックとか」「ためしてみ」。
// 確かめたいこと：交代のとき、背中を押して光を渡す操作が気持ちいいか。押すことだけを残した（1ボタン）。
// 画面なし・node でも動く。試し：node play/tools/relay-sim.js 400
//   近づく（near）→ ふれる（touch：押しつづけると光が満ちる）→ はなす（push：次の子が飛び出す）
//   うまい交代が3回つづくと白。失敗するまで白のまま（最後の3回がつながれば、最後の1周は白）。
(function (root) {
  'use strict';
  const TEAM = [{ id: 'rina', name: 'リナ', c: 0 }, { id: 'coco', name: 'ココ', c: 1 }, { id: 'sora', name: 'ソラ', c: 2 }];
  const P = {
    laps: 13,            // 13周・交代12回。最後の1周は、順番でリナに回る
    lapT: 5.7,           // ふつうの1周（秒）
    contact: 0.90,       // 1周のどこで手がふれるか（1＝線）
    near: 0.74,          // ここから次の子がコースに入り、押しておける
    fill0: 0.98, fill1: 0.66, fillFirst: 1.25, // 光が満ちるまで（秒）。だんだん短く
    perfect: [-0.06, 0.08], good: [-0.16, 0.18], // 満ちた瞬間からのずれ（秒）。画面と指の遅れのぶん、遅いほうを少し広く
    over: 0.34, wait: 1.5, waitFirst: 8, // これ以上おすと、おしすぎ／押さないままだと、軽くふれるだけの交代
    slow: 0.45, slowFirst: 0.32,
    boost: { perfect: 0.17, good: 0.10, early: 0.0, late: -0.13, none: -0.07 },
    tau: 2.1, white: 0.033, lastWhite: 0.055, touchV: 0.94, // white＝白の間の速さ、lastWhite＝最後の1周が白のときの上のせ
    me: 0.987,           // 自分たちのもとの速さ（相手より少しおそい）
    foes: [1.022, 1.006, 0.99], foePush: [0.09, 0.05], foeMiss: 0.10,
    band: [0.28, 0.07]   // 離れすぎたとき、相手の速さを合わせる（最大7%）
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  function create(seed) {
    let s = (seed || 1) * 48271 % 2147483647 || 1;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    const gauss = () => rnd() + rnd() + rnd() - 1.5;
    const b = {
      t: 0, rt: 0, phase: 'run', slow: 1, held: false, fresh: false,
      leg: 0, streak: 0, white: false, fillT: 0, wait: 0, T: P.fillFirst,
      me: { d: 0, boost: 0, v: 0, stumble: 0 },
      foes: P.foes.map((v, i) => ({ i, d: 0.012 * (3 - i), base: v, boost: 0, v: 0, leg: 0, stumble: 0, end: 0 })),
      got: { perfect: 0, good: 0, early: 0, late: 0, none: 0 }, best: 0, lit: 0, ev: [], pushes: [], place: 0, end: 0
    };
    const ev = (k, o) => b.ev.push(Object.assign({ k, t: b.t }, o));
    const rank = () => 1 + b.foes.filter((f) => f.d > b.me.d).length;
    b.rank = rank; b.lastRank = rank();
    const fillOf = (k) => k === 0 ? P.fillFirst : P.fill0 + (P.fill1 - P.fill0) * (k - 1) / (P.laps - 3);

    function push(q, err) {
      const from = b.leg % 3;
      b.leg++; b.phase = 'run'; b.got[q]++;
      const ok = q === 'perfect' || q === 'good', was = b.white;
      b.streak = ok ? b.streak + 1 : 0; b.best = Math.max(b.best, b.streak); b.white = b.streak >= 3;
      b.lit += { perfect: 1, good: 0.8, early: 0.25, late: 0.15, none: 0.1 }[q];
      b.me.boost = P.boost[q]; b.me.stumble = q === 'late' ? 0.6 : 0;
      b.fresh = false; // つぎは、もう一度おしなおす
      b.pushes.push({ q, err });
      ev('push', { q, err, from, to: b.leg % 3, white: b.white, whiteOn: b.white && !was, whiteOff: was && !b.white });
    }
    b.press = () => { if (b.end) return; b.held = true; b.fresh = true; };
    b.release = () => {
      b.held = false;
      if (b.phase !== 'touch' || !b.fresh || b.fillT <= 0) return;
      const e = b.fillT - b.T, inn = (w) => e >= w[0] && e <= w[1];
      push(inn(P.perfect) ? 'perfect' : inn(P.good) ? 'good' : e < 0 ? 'early' : 'late', e);
    };

    function tick(dr) {
      if (b.end) return;
      b.rt += dr;
      const m = b.me, frac = m.d - Math.floor(m.d), last = b.leg === P.laps - 1;
      // 最後の線の手前で、せっているときだけ、ゆっくり見せる
      const close = b.foes.some((f) => Math.abs(f.d - m.d) < 0.06);
      const want = b.phase === 'touch' ? (b.leg === 0 ? (b.held && b.fresh ? P.slowFirst : 0.03) : P.slow) // 最初の交代だけ、押すまで待つ
        : last && frac > 0.95 && close ? 0.4 : 1;
      b.slow += (want - b.slow) * Math.min(1, dr * (want < b.slow ? 14 : 9));
      const dt = dr * b.slow; b.t += dt;

      m.boost *= Math.exp(-dt / P.tau); m.stumble = Math.max(0, m.stumble - dt);
      m.v = P.me * (1 + m.boost + (b.white ? P.white + (last ? P.lastWhite : 0) : 0)) / P.lapT * (b.phase === 'touch' ? P.touchV : 1);
      if (b.t < 1.2) m.v *= 0.35 + 0.65 * b.t / 1.2;
      m.d += m.v * dt;
      for (const f of b.foes) {
        if (f.end) { f.d += f.v * dt * 0.7; continue; }
        f.boost *= Math.exp(-dt / P.tau); f.stumble = Math.max(0, f.stumble - dt);
        const gap = f.d - m.d;
        f.v = f.base * (1 + f.boost - clamp(gap * P.band[0], -P.band[1], P.band[1])) / P.lapT;
        if (b.t < 1.2) f.v *= 0.35 + 0.65 * b.t / 1.2;
        f.d += f.v * dt;
        if (f.leg < P.laps - 1 && f.d >= f.leg + P.contact + 0.05) { // 相手の交代。ときどき失敗してよろける
          f.leg++; const miss = rnd() < P.foeMiss;
          f.boost = miss ? -0.12 : P.foePush[0] + gauss() * P.foePush[1]; f.stumble = miss ? 0.7 : 0;
          ev('foePush', { i: f.i, miss });
        }
        if (f.d >= P.laps) { f.end = b.t; }
      }

      if (!last) {
        if (b.phase === 'run' && m.d >= b.leg + P.near) { b.phase = 'near'; b.T = fillOf(b.leg); b.fillT = 0; b.wait = 0; ev('near', { leg: b.leg }); }
        if (b.phase === 'near' && m.d >= b.leg + P.contact) { b.phase = 'touch'; ev('touch', { leg: b.leg }); }
        else if (b.phase === 'touch') {
          if (b.held && b.fresh) { b.fillT += dr; if (b.fillT > b.T + P.over) push('late', P.over); }
          else { b.wait += dr; if (b.wait > (b.leg === 0 ? P.waitFirst : P.wait)) push('none', null); }
        }
      }
      const r = rank();
      if (r !== b.lastRank) { ev('rank', { from: b.lastRank, to: r }); b.lastRank = r; }
      if (m.d >= P.laps) { b.end = b.t; b.place = 1 + b.foes.filter((f) => f.end && f.d > m.d).length; b.phase = 'done'; ev('goal', { place: b.place }); }
    }
    // 細かい刻みで進める（コマ落ちしても押した瞬間がずれない）
    b.step = (dr) => { while (dr > 1e-6 && !b.end) { const h = Math.min(dr, 1 / 120); tick(h); dr -= h; } };
    b.lap = () => Math.min(P.laps, Math.floor(b.me.d) + 1);
    return b;
  }
  root.LightRelay = { P, TEAM, create };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightRelay;
})(typeof window !== 'undefined' ? window : globalThis);
