// 光の駅伝（試作）2026-12-23 ひびき「とてもシンプルなのはやはりランニングかな」「全体がみれるより、没入できるように」
// 「ゲーム中にユーザーが操作することはない。ステータスをもとに、キャラが考えて戦略をたち、走る」。
// ここは画面なし（node でも動く）：5つのステータス、自分で作戦を立てる頭、走りの計算、走る姿勢。試し：node play/tools/run-sim.js 400
(function (root) {
  'use strict';
  const BEAT = 0.6, D2R = Math.PI / 180, TAU = Math.PI * 2;
  const P = {
    leg: 100, n: 3,
    v: [5.1, 0.125],              // 速さ 0〜100 → 走る速さ m/秒
    tank: [0.823, 0.158],            // 体力 → 力の量（1 ＝ ふつうの走りで100mぶん）
    use: 3.2,                     // 力の入れ方を上げると、この乗数で力がへる
    dry: 0.626, fade: 0.14, guts: 0.825, // 力がこれより少ないと苦しい。落ちる速さと、ねばりで支えられる割合
    draft: 0.877, press: 0.103, front: 0.949,      // すぐ後ろは楽。せると、心が弱いほど（橋では、かしこさが低いほど）力をむだに使う
    kick: 0.347, will: 0.086,      // 後半は、速い子ほど楽に伸びる。最後の30mは、苦しくても心で伸びる
    miss: 0.32, doubt: 2.05,       // かしこさが低いほど、残りの力と作戦の見こみを読みちがえる
    turn: 1.72, form: 0.0167                   // その日の調子
  };
  // 道：場所ごとに、よく出るステータスがちがう（企画書 plan/run.html#race）
  const PLACE = [{ id: 'town', n: '駅前', to: 100, sp: 1.6 }, { id: 'river', n: '川ぞい', to: 150, use: 1.14 }, { id: 'bridge', n: '橋', to: 200, press: 2.6, use: 0.97, calm: 1 }, { id: 'road', n: '大学への道', to: 236 }, { id: 'hill', n: '坂', to: 999, use: 1.1, will: 1.9, slow: 0.965 }], placeAt = (x) => PLACE.find((q) => x < q.to);
  const STAT = [['sp', '速さ'], ['st', '体力'], ['gu', 'ねばり'], ['wi', 'かしこさ'], ['he', '心']], PLAN = { lead: '先に出る', follow: 'ついていく', late: '最後にかける' };
  const one = (sp, st, gu, wi, he) => ({ sp, st, gu, wi, he }), BASE = { me: [one(58, 70, 46, 38, 60), one(66, 58, 48, 84, 42), one(38, 50, 86, 55, 92)], foe: [one(62, 70, 60, 58, 52), one(66, 62, 58, 74, 58), one(68, 66, 60, 66, 60)] };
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

  // ---- 走りの計算。本番も、走る子の頭の中の「もしこうしたら」も、同じ式を使う。d ＝ 相手が何m前にいるか
  const speed = (s, pl) => (P.v[0] + P.v[1] * (0.5 + (s.sp / 100 - 0.5) * (pl && pl.sp || 1))) * (pl && pl.slow || 1), tankOf = (s) => P.tank[0] + P.tank[1] * s.st / 100;
  function spend(plan, s, u, tank, d) { // 作戦 → 力の入れ方（1＝ふつう）
    const even = () => clamp(Math.pow(Math.max(0.02, tank - 0.06) / Math.max(0.03, 1 - u), 1 / P.use), 0.9, 1.07 + 0.08 * s.sp / 100);
    if (plan === 'lead') return u < 0.42 ? 1.075 : even();
    if (plan === 'late') return u < 0.6 ? 0.95 : even();
    return u < 0.68 && d < 5 && d > -3 ? clamp(1 + (d - 1.3) * 0.035, 0.93, 1.07) : even();
  }
  function run1(r, s, e, u, d, dt, form, x) { const pl = placeAt(x); // r = { v, tank, pain, will }
    const he = s.he / 100, near = d > -0.4 && d < 6; let m = pl.use || 1; if (d > 0.5 && d < 3.6) m *= P.draft; if (near) m *= 1 + P.press * (pl.press || 1) * (1 - (pl.calm ? s.wi / 100 : he)); if (d < -0.5) m *= P.front; if (u > 0.6) m *= 1 - P.kick * s.sp / 100;
    r.tank = Math.max(0, r.tank - Math.pow(e, P.use) * m * r.v * dt / P.leg); r.pain = ss((P.dry - r.tank) / P.dry); r.will = u > 0.7 ? r.pain * he : 0;
    const want = speed(s, pl) * form * e * (1 - r.pain * P.fade * (1 - P.guts * s.gu / 100) + r.will * P.will * (pl.will || 1)); r.v += (want - r.v) * Math.min(1, dt * 4); return r.v * dt;
  }
  function guess(plan, s, r, u, d, ov, leg) { // 頭の中で最後まで走ってみて、この区間の終わりに相手より何m前にいるか
    const q = { v: r.v || 4, tank: r.tank, pain: 0, will: 0 }; let x = u * P.leg, o = x + d; for (let i = 0; i < 160 && x < P.leg; i++) { x += run1(q, s, spend(plan, s, x / P.leg, q.tank, o - x), x / P.leg, o - x, 0.2, 1, x + leg * P.leg); o += ov * (placeAt(o + leg * P.leg).slow || 1) * 0.2; } return x - o;
  }

  function create(seed, stats) {
    let sd = (seed * 48271) % 2147483647 || 1; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, nrm = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(TAU * rnd()); rnd();
    const S = stats || BASE, b = { t: 0, me: 0, foe: 0, v: 0, fv: 0, heart: 0, energy: 0, end: 0, win: null, meT: 0, foeT: 0, ev: [], lead: 0, slow: 1, stats: S, log: [] };
    b.leg = (x) => clamp(Math.floor(x / P.leg), 0, P.n - 1); b.total = P.leg * P.n; b.u = () => clamp(b.me / P.leg - b.leg(b.me), 0, 1);
    const T = [['me', 'v', 'meT'], ['foe', 'fv', 'foeT']].map(([x, v, e], i) => ({ i, x, v, e, st: S[x], leg: -1, r: null })); b.team = T;
    const ev = (a, k, o) => { const e = Object.assign({ k, team: a.i, leg: a.leg, t: b.t, x: b[a.x] }, o); b.ev.push(e); return e; };
    function think(a, first) { // 3つの作戦を頭の中で走ってみて、いちばん良さそうなものにする。かしこさが低いと、見こみがずれる
      const s = a.st[a.leg], o = T[1 - a.i], u = clamp(b[a.x] / P.leg - a.leg, 0, 1), d = b[o.x] - b[a.x], ov = speed(o.st[b.leg(b[o.x])]) * 0.99, dull = 1 - s.wi / 100, real = {}, seen = {};
      for (const k in PLAN) { real[k] = guess(k, s, a.r, u, d, ov, a.leg); seen[k] = guess(k, s, Object.assign({}, a.r, { tank: a.r.tank * a.miss }), u, d, ov, a.leg) + nrm() * P.doubt * dull; }
      const top = (m) => Object.keys(m).reduce((p, q) => m[q] > m[p] ? q : p), k = top(seen), best = top(real), os = o.st[b.leg(b[o.x])];
      if (first) { a.plan = k; const why = k === 'lead' ? (d > 2 ? 'chase' : s.st >= 62 ? 'tank' : os.he < 50 ? 'shake' : 'feel') : k === 'follow' ? (d > 0.4 ? 'draft' : 'watch') : s.st < 50 ? 'save' : s.sp >= 55 ? 'kick' : 'wait'; b.log.push({ team: a.i, leg: a.leg, plan: k, why, best, d0: d, v0: a.r.v || 4, lost: real[best] - real[k] }); ev(a, 'plan', { plan: k, why }); }
      else if (k !== a.plan && !a.turned && seen[k] - seen[a.plan] > P.turn) { a.turned = 1; const from = a.plan; a.plan = k; const g = b.log.find((q) => q.team === a.i && q.leg === a.leg); g.to = k; ev(a, 'change', { plan: k, from, why: k === 'late' ? 'save' : k === 'lead' ? 'go' : 'draft' }); }
    }
    function enter(a, l) { const s = a.st[l], old = a.r; a.leg = l; a.r = { v: old ? old.v : 0, tank: tankOf(s), pain: 0, will: 0 }; a.miss = clamp(1 + nrm() * P.miss * (1 - s.wi / 100), 0.6, 1.5); a.form = 1 + nrm() * P.form; a.turned = 0; a.chk = 0.2; a.said = {}; think(a, true); }
    function move(a, dt, go) {
      const x = b[a.x]; if (b[a.e]) { a.r.v = Math.max(0, 3.4 - (b.t - b[a.e]) * 1.1); b[a.v] = a.r.v; b[a.x] += a.r.v * dt; return; }
      const s = a.st[a.leg], u = x / P.leg - a.leg, d = b[T[1 - a.i].x] - x, r = a.r; if (u > a.chk && u < 0.75) { a.chk += 0.12; if (rnd() < 0.25 + 0.7 * s.wi / 100) think(a, false); }
      const e = spend(a.plan, s, u, r.tank * mix(a.miss, 1, u), d); a.e1 = e; b[a.x] += run1(r, s, e, u, d, dt, a.form * go, x); b[a.v] = r.v;
      const say = (k, c) => { if (c && !a.said[k]) { a.said[k] = 1; ev(a, k, { plan: a.plan }); } }; say('kick', a.plan === 'late' && u > 0.61); say('dry', r.pain > 0.35 && u < 0.86); say('hold', r.pain > 0.75 && s.gu >= 60 && u < 0.92); say('will', r.will > 0.45 && u > 0.78);
      if (b[a.x] >= b.total) { b[a.e] = b.t; const g = b.log.find((q) => q.team === a.i && q.leg === a.leg); g.d1 = b[T[1 - a.i].x] - b[a.x]; } else if (b.leg(b[a.x]) !== a.leg) { const g = b.log.find((q) => q.team === a.i && q.leg === a.leg); g.d1 = b[T[1 - a.i].x] - b[a.x]; ev(a, 'pass', { leg: a.leg + 1 }); enter(a, a.leg + 1); }
    }
    b.tired = (i) => T[i].r ? T[i].r.pain : 0; T.forEach((a) => enter(a, 0));
    b.step = (dr) => {
      const near = !b.end && b.total - Math.max(b.me, b.foe) < 3.2 && Math.abs(b.me - b.foe) < 5; b.slow += ((near ? 0.42 : 1) - b.slow) * Math.min(1, dr * 9); const dt = dr * b.slow; b.t += dt; const go = ss(b.t / 1.4);
      const o = rnd() < 0.5 ? [0, 1] : [1, 0]; for (const i of o) move(T[i], dt, go);
      const r = T[0].r, s = S.me[T[0].leg], want = b.end ? (b.win ? 1 : 0.4) : clamp(0.32 + r.will * 0.9 + (T[0].e1 > 1.03 ? 0.2 : 0) - r.pain * 0.3 * (1 - s.gu / 100), 0, 1); b.heart += (want - b.heart) * Math.min(1, dt * 1.6);
      b.energy += ((b.end ? (b.win ? 1 : 0.3) : clamp(0.75 - Math.abs(b.me - b.foe) * 0.08, 0.2, 0.75) + (b.total - b.me < 30 ? 0.25 : 0)) - b.energy) * Math.min(1, dt * 1.5); // 沿道の声は、せるほど大きい
      const ld = b.me > b.foe + 0.25 ? 1 : b.foe > b.me + 0.25 ? -1 : b.lead; if (ld !== b.lead) { if (b.lead && !b.end) b.ev.push({ k: ld > 0 ? 'over' : 'under', team: 0 }); b.lead = ld; }
      if (!b.end && b.meT) { b.end = b.t; b.win = !b.foeT || b.foeT > b.meT || (b.foeT === b.meT && b.me >= b.foe); b.ev.push({ k: 'goal', team: 0, win: b.win }); }
    };
    return b;
  }
  // なぜこうなったか：その区間のステータスを1つだけ「しっかりある」（75）にして、同じ条件で何回も走り直し、いちばん前に出られるものを理由にする。part を分けて呼べる（画面を止めないため）
  function gap(stats, seed) { const b = create(seed, stats); for (let k = 0; k < 3000 && !b.meT && !b.foeT; k++) b.step(1 / 15); return b.me - b.foe; }
  function fix(stats, leg, n, from, sum) { sum = sum || {}; for (let i = from || 0, e = i + n; i < e; i++) { const sd = i * 7919 + 23, g0 = gap(stats, sd); for (const [k] of STAT) { const q = stats.me[leg]; if (q[k] >= 75) { sum[k] = sum[k] || 0; continue; } sum[k] = (sum[k] || 0) + gap({ me: stats.me.map((s, j) => j === leg ? Object.assign({}, s, { [k]: 75 }) : s), foe: stats.foe }, sd) - g0; } } return sum; }
  const reason = (sum, n) => { const k = Object.keys(sum).reduce((p, q) => sum[q] > sum[p] ? q : p); return { k, m: sum[k] / n }; };
  const roll = (rnd) => { rnd = rnd || Math.random; const n = () => Math.round(20 + 75 * (rnd() + rnd()) / 2); return [0, 1, 2].map(() => one(n(), n(), n(), n(), n())); };
  function chance(stats, n, from) { let w = 0; for (let i = from || 0, e = i + n; i < e; i++) { const b = create(i * 7919 + 11, stats); for (let k = 0; k < 6000 && !b.meT && !b.foeT; k++) b.step(1 / 30); w += b.meT && (!b.foeT || b.me >= b.foe) ? 1 : 0; } return w / n; } // 同じ強さで何回も走らせて数える
  root.LightRun = { P, STAT, PLAN, BASE, PLACE, placeAt, roll, chance, fix, reason, BEAT, gait, POSE, blend, create, clamp, mix, ss };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightRun;
})(typeof window !== 'undefined' ? window : globalThis);
