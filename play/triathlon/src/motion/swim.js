// 泳ぐ形：クロール（水面）・もぐって泳ぐ・その場で浮く。stride.js と同じ使い方。画面なし・node でも動く
//   r = create(くせ, 体の大きさ) → 毎フレーム step(r, { v, push, under }, dt) → q = pose(r, { sight }) → O = body(r, q, { at, yaw, pitch, bank })
//   v＝進む速さ（m/秒）、push＝もぐっている時に水をかく強さ 0〜1（はぶくと v から決める）、under＝0 水面のクロール〜1 もぐって泳ぐ
//   at＝水面の場所（under＝1 の時は、腰の場所）、pitch＝進む向きの上下（上が＋、ラジアン）、sight＝顔を前へ上げて目印を見る 0〜1
//   pull(r)＝もぐっている時の「ひとかき」を1回
// q は「立った形」のまま（頭が +y、顔が +z）。body() が、うつぶせに寝かせてから置く
// 数字のもと（くわしくは README.md）
//   1かきの4つの時間（入水とのび43%・引く14%・押す20%・もどす22%）、1秒0.61回、1かき2.1m：400mのクロール、Alberty ほか 2009（全国レベルの12人）
//   ひじの角度（つかむ所で約150度、肩の下で約105度）・手の深さ・肩と腰の回り：McCabe ほか 2015
//   足のももとひざの動く大きさ：バタ足だけの実測（もも25度・ひざ59度）より小さくした。1周に3回（6ビート）
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = node ? require('./core.js') : root.TriCore, { D, TAU, L, clamp, mix, ss, cyc, ease, soft, add, norm, loop, arm, blend } = C;
  const STYLE = { roll: 1, kick: 1, rate: 1, glide: 0, elbow: 1, breath: 2, side: 1, head: 0 }; // breath＝何かきに1回息をするか（2＝いつも同じ側、3＝左右かわりばんこ、0＝しない）、side＝1 左・−1 右
  const DEEP = 0.13; // 水面で泳ぐ時の、腰の深さ（m）
  const rate = (v) => (v < 1.3 ? mix(0.40, 0.61, clamp((v - 0.7) / 0.6, 0, 1)) : 0.61 + (v - 1.3) * 0.596); // 1秒に何周かくか。1.3m/秒で0.61（400m）、1.82m/秒で0.92（短い全力）
  const create = (style, size) => ({ ph: 0, kp: 0, up: 0, fp: 0, v: 0, sp: 0, un: 0, push: 0, one: 0, n: 0, br: 0, hit: '', size: size || 1, st: Object.assign({}, STYLE, style) });
  const pull = (r) => { if (!r.one) r.one = 1; };

  function step(r, m, dt) {
    const v = Math.max(0, m.v || 0) / r.size, p0 = r.ph; soft(r, 'v', v, 0.6, dt); soft(r, 'un', clamp(m.under || 0, 0, 1), 0.6, dt); soft(r, 'sp', r.v > 0.25 || m.push > 0.05 || r.one ? 1 : 0, 0.75, dt); r.hit = '';
    soft(r, 'push', m.push == null ? clamp(r.v / 1.3, 0, 1) : clamp(m.push, 0, 1), 0.45, dt);
    r.ph += rate(r.v) * r.st.rate * dt; r.fp += dt * 0.55;
    // 手が水に入った時（音や水しぶきに使う）
    if (Math.floor(r.ph) !== Math.floor(p0)) { r.hit = 'left'; r.n++; } if (Math.floor(r.ph + 0.5) !== Math.floor(p0 + 0.5)) { r.hit = 'right'; r.n++; }
    // もぐっている時のひとかき：押していなければ、のびた形で止まってすべる
    const want = r.push > 0.08 || r.one, u0 = r.up; if (want || cyc(r.up) > 0.22) r.up += dt * mix(0.42, 0.72, r.push); if (Math.floor(r.up) !== Math.floor(u0)) { r.one = 0; if (!want) r.up = Math.floor(r.up); }
    // バタ足は、クロールの1周にちょうど3回。もぐっている時は、自分の速さで
    r.kp += r.un < 0.5 ? (r.ph - p0) * 3 : dt * mix(1.1, 2.1, r.push); if (r.un < 0.5) { const d = r.ph * 3 - r.kp; r.kp += (d - Math.round(d)) * ease(dt, 0.4); }
  }

  const REACH = (L.ua + L.fa) / 0.475; // 下の表は、腕の長さが0.475の時の数。体の腕に合わせてちぢめる
  // 手首の通り道（肩からの場所）：[時, 外へ, 頭のほうへ, 深いほうへ, ひじの向き（外・頭・深）]。時は 1.3m/秒の時のもの
  const CRAWL = [
    [0.00, -0.03, 0.375, 0.02, 0.75, 0.1, -0.75], // 指先から水に入る
    [0.13, -0.03, 0.448, 0.07, 0.8, 0.1, -0.6], // 前へのびる
    [0.40, 0.00, 0.462, 0.11, 0.85, 0.1, -0.5],
    [0.455, 0.03, 0.39, 0.205, 0.9, 0.2, -0.45], // つかむ。ひじを高く残して、手だけ下へ
    [0.51, 0.03, 0.225, 0.35, 0.92, 0.3, -0.3],
    [0.57, -0.02, 0.01, 0.40, 0.95, 0.15, -0.2], // 肩の下。ここから押す
    [0.67, 0.00, -0.255, 0.305, 0.85, 0, -0.5],
    [0.733, 0.05, -0.425, 0.085, 0.6, 0, -0.8],
    [0.768, 0.075, -0.42, -0.02, 0.5, 0, -0.9], // 水から出る
    [0.835, 0.185, -0.245, -0.11, 0.35, 0, -1], // ひじを高く、力をぬいて前へ
    [0.90, 0.205, 0.035, -0.115, 0.35, 0, -1],
    [0.955, 0.10, 0.27, -0.07, 0.5, 0, -0.9]];
  const UNDER = [
    [0.00, -0.115, 0.455, 0.01, 1, 0, 0.1], [0.22, -0.115, 0.455, 0.01, 1, 0, 0.1], // 両手をそろえてのびる
    [0.33, 0.16, 0.41, 0.06, 1, 0.2, -0.3], [0.45, 0.20, 0.06, 0.24, 1, 0.3, -0.35], [0.57, 0.01, -0.33, 0.18, 1, 0, -0.5], // 外へ開いて、体の横まで一気にかく
    [0.65, -0.005, -0.445, 0.03, 1, 0, -0.4], [0.76, -0.03, -0.32, 0.12, 1, -0.2, 0.1], [0.87, -0.08, 0.08, 0.19, 0.9, -0.5, 0.4], [0.95, -0.11, 0.36, 0.10, 1, -0.2, 0.3]]; // 体の近くを通して、前へもどす
  const REC = [0.785, 1], mid = 0.875; // もどす腕のまん中の時。この時、その側の肩がいちばん上がる
  // 速いほど、のびている時間が短く、かいている時間が長い
  const warp = (p, a) => (p < a ? p / a * 0.43 : 0.43 + (p - a) / (1 - a) * 0.57), unwarp = (w, a) => (w < 0.43 ? w / 0.43 * a : a + (w - 0.43) / 0.57 * (1 - a));
  const glide = (r) => clamp(0.43 - clamp((r.v - 1.3) / 0.52, 0, 1) * 0.13 + r.st.glide, 0.25, 0.55);

  // 足：ももが th、ひざが kn（度）。けり下げる時は、ひざが先に曲がって、むちのようにのびる
  function legs(q, ph, amp, knee, roll, base) {
    for (const [s, k, o] of [['L', 1, 0], ['R', -1, 0.5]]) {
      const f = TAU * (ph + o), th = (base || 0) + amp * Math.sin(f), w = Math.pow(0.5 + 0.5 * Math.cos(f + 0.35), 1.4), kn = 4 + knee * w, sh = th - kn, ank = 24 + 11 * Math.cos(f), ro = roll * 0.6, dir = (x, a) => [k * x + Math.sin(ro) * Math.sin(a * D), -Math.cos(a * D), Math.cos(ro) * Math.sin(a * D)];
      q['t' + s] = norm(dir(-0.045, th)); q['s' + s] = norm(dir(-0.03, sh)); q['d' + s] = norm(dir(-0.10, sh + ank)); q['e' + s] = norm(dir(-0.10, sh + ank - 6)); q['p' + s] = 0; q['y' + s] = 0;
    }
  }
  const blank = () => ({ w: -1, lo: 0, hy: 0, pt: 0, tw: 0, pdrop: 0, amp: 1, roll: 0, br: 0 });

  function crawl(r, m) {
    const st = r.st, q = blank(), A = glide(r), top = unwarp(mid, A), fast = clamp((r.v - 0.7) / 1.1, 0, 1), ph = cyc(r.ph);
    // 息：左がわ（side＝1）は、左手をもどす時に、顔を横へ
    let face = 0, cn = Math.floor(r.ph); if (st.breath) for (const [k, o] of [[1, 0], [-1, 0.5]]) { const p = r.ph + o, c = Math.floor(p - top + 0.5), i = c * 2 + (k < 0 ? -1 : 0), on = st.breath === 2 ? k === st.side : ((i % st.breath) + st.breath) % st.breath === 0, d = p - c - top + 0.085; if (on) face += k * (1 - ss((Math.abs(d) - 0.055) / 0.135)); }
    r.br = Math.abs(face); const R = (52 + 9 * Math.abs(face)) * st.roll, ro = Math.cos(TAU * (ph - top));
    q.tw = R * D * ro; q.pt = 25 * D * st.roll * Math.cos(TAU * (ph - top - 0.03)); q.hy = face * 88 * D; q.br = r.br * 0.6;
    const si = m.sight || 0, hd = -12 - st.head - 48 * si, bow = -4 - 10 * si; q.sp = [0, 1, 0]; q.ch = [0, Math.cos(bow * D), Math.sin(bow * D)]; q.hd = norm([face * 0.03, Math.cos(hd * D * (1 - 0.6 * r.br)), Math.sin(hd * D * (1 - 0.6 * r.br))]);
    for (const [s, k, o] of [['L', 1, 0], ['R', -1, 0.5]]) {
      const w = warp(cyc(ph + o), A), [x, y, z, a, b, c] = loop(CRAWL, w), sh = C.shoulder(q, k, [0, mix(-0.9, 0.7, ss((y + 0.45) / 0.9)), 0]), hi = w > 0.4 && w < 0.7 ? 1 - Math.abs(w - 0.55) / 0.15 : 0;
      q['g' + s] = 0; [q['a' + s], q['f' + s]] = arm(q, k, add(sh, [k * x, y, z].map((n) => n * REACH)), [k * a * mix(1, st.elbow, hi), b, c]);
    }
    legs(q, r.kp + 0.12, mix(6, 10, fast) * st.kick, mix(17, 30, fast) * st.kick, q.pt, 11); return q;
  }
  function under(r) {
    const q = blank(), p = cyc(r.up), wave = Math.sin(TAU * (p - 0.42)) * mix(2, 5, r.push), hd = -6 - 16 * ss((p - 0.45) / 0.2) * (1 - ss((p - 0.8) / 0.18)); q.sp = [0, Math.cos(wave * 0.6 * D), Math.sin(wave * 0.6 * D)]; q.ch = [0, Math.cos(-wave * D), Math.sin(-wave * D)]; q.hd = [0, Math.cos(hd * D), Math.sin(hd * D)]; q.pt = 0.05 * Math.sin(TAU * r.kp);
    for (const [s, k] of [['L', 1], ['R', -1]]) { const [x, y, z, a, b, c] = loop(UNDER, p), sh = C.shoulder(q, k, [0, mix(-0.9, 0.9, ss((y + 0.45) / 0.9)), 0]); q['g' + s] = 0; [q['a' + s], q['f' + s]] = arm(q, k, add(sh, [k * x, y, z].map((n) => n * REACH)), [k * a, b, c]); }
    legs(q, r.kp, mix(7, 14, r.push) * r.st.kick, mix(22, 46, r.push) * r.st.kick, 0, 1); return q;
  }
  // その場で浮く：体を起こし、手のひらで水を左右になで、足はゆっくりこぐ
  function float(r) {
    const q = blank(), t = r.fp, b = Math.sin(TAU * t * 0.4); q.sp = [0, Math.cos(5 * D), Math.sin(5 * D)]; q.ch = [0.02 * b, Math.cos(3 * D), Math.sin(3 * D)]; q.hd = [0, 1, -0.03]; q.br = 0.3 * b; q.tw = 0.05 * b;
    for (const [s, k, o] of [['L', 1, 0], ['R', -1, 0.08]]) { const f = TAU * (t + o), sh = C.shoulder(q, k, [0, -0.5, 0]); q['g' + s] = 0; [q['a' + s], q['f' + s]] = arm(q, k, add(sh, [k * (0.19 + 0.11 * Math.sin(f)), -0.2 + 0.035 * Math.cos(f), 0.27 - 0.06 * Math.sin(f)]), [k * 0.8, -0.6, -0.4]); }
    for (const [s, k, o] of [['L', 1, 0], ['R', -1, 0.5]]) { const f = TAU * (t * 0.9 + o), th = 34 + 17 * Math.sin(f), kn = 50 + 24 * Math.cos(f - 0.3), dir = (x, a) => norm([k * x, -Math.cos(a * D), Math.sin(a * D)]); q['t' + s] = dir(0.14, th); q['s' + s] = dir(0.02, th - kn); q['d' + s] = dir(0.05, th - kn + 42 + 10 * Math.sin(f)); q['e' + s] = q['d' + s]; q['p' + s] = 0; q['y' + s] = 0; }
    return q;
  }
  function pose(r, m) {
    m = m || {}; const go = ss(r.sp), un = ss(r.un); let q = null; if (go > 0 && un < 1) q = crawl(r, m); if (go > 0 && un > 0) { const u = under(r); q = q ? blend(q, u, un) : u; }
    if (go < 1) { const f = float(r); q = q ? blend(f, q, go) : f; } q.lay = go; return q;
  }
  // うつぶせに寝かせて、置く。体は水平より少し頭が高い（クロールの実測は3〜10度）
  function body(r, q, o) {
    const go = q.lay == null ? 1 : q.lay, un = ss(r.un), e = mix(82 * D, mix(6.5 * D, 0, un) + (o.pitch || 0), go), at = o.at || [0, 0, 0], z = o.unit ? 1 : r.size, bob = 0.008 * Math.sin(TAU * 2 * r.ph) * go * (1 - un), dy = (mix(-0.62, -DEEP, go) + bob) * z * (1 - un) + 0.015 * Math.sin(TAU * r.fp * 0.4) * (1 - go);
    return C.place(q, C.frame({ size: z, tip: Math.PI / 2 - e, yaw: o.yaw, bank: o.bank, at: [at[0], at[1] + dy, at[2]] }));
  }
  root.TriSwim = { create, step, pose, body, pull, rate, glide, crawl, STYLE, DEEP, REC, warp, unwarp };
  if (node) module.exports = root.TriSwim;
})(typeof window !== 'undefined' ? window : globalThis);
