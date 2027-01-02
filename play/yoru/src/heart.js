// 心臓と息：1人ずつの、心拍と息の計算（2026-12-25 本人「心臓追加。キャラは息をします。」）。画面なし。どこから来た数字かは、下の「もとにした実測」
// const h = heart('nagi', { seed, body: hero.body }); 毎コマ h.step(dt, { v, mode, slope, hot, sleep, sit, talk, tense, stride }) → h.s を hero.set の s.body に渡す
//   v 速さ（m/秒）、mode 'run'|'bike'|'swim'|'ride'、slope のぼりの坂（0.05＝5%）、hot 暑さ 0〜1（1＝34度くらい）、sleep・sit・talk は真偽、tense いまの緊張 0〜1、stride 走る足の位相（hero.run.ph。はぶくと速さから見つもる）
// 気持ち：h.startle(強さ) おどろく、h.tense(強さ) 緊張する、h.relief() ほっとする、h.deep(回数) 深呼吸。落ち着きたくなると、自分でも深呼吸をする
// 遠い人は far(距離) の間隔でまとめて進める（crowd）
// 決まり：心臓が止まる・苦しむ動きは作らない。値は h.s の範囲からはみ出さない。画面に出す時は、健康の目安に見せない
'use strict';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); }, to = (x, y, dt, tau) => x + (y - x) * (1 - Math.exp(-dt / tau));

// 人ごとの違い。感じやすさ sense、表に出る強さ force、気持ちの速さ speed、もどる速さ settle、動く量 move（0〜1）。fit＝ふだんの運動の量から決めた体力（0.3＝ふつう、0.9＝よくきたえた人）
const T = (sense, force, speed, settle, move, fit) => ({ sense, force, speed, settle, move, fit: fit == null ? 0.2 + 0.55 * move : fit });
export const TEMPER = {
  nagi: T(0.85, 0.3, 0.15, 0.2, 0.35, 0.6), ren: T(0.55, 0.9, 0.9, 0.85, 0.9, 0.7), kaya: T(0.6, 0.15, 0.6, 0.25, 0.75, 0.9),
  chika: T(0.5, 0.6, 0.8, 0.6, 0.95), w20b: T(0.7, 0.35, 0.4, 0.4, 0.4), w20c: T(0.65, 0.75, 0.95, 0.7, 0.6), aki: T(0.5, 0.55, 0.75, 0.9, 0.7), mio: T(0.6, 1, 0.95, 0.9, 0.9), saki: T(0.4, 0.3, 0.4, 0.6, 0.55), tomo: T(0.8, 0.4, 0.5, 0.3, 0.65), shino: T(0.45, 0.4, 0.25, 0.85, 0.35), ritsu: T(0.75, 0.15, 0.5, 0.7, 0.5), maki: T(0.7, 0.85, 0.85, 0.75, 0.8), taku: T(0.65, 0.85, 0.9, 0.5, 0.75), sou: T(0.6, 0.25, 0.2, 0.35, 0.5), kai: T(0.95, 0.95, 0.95, 0.95, 0.45),
  sapano: T(0.55, 0.45, 0.7, 0.6, 0.8), kenaso: T(0.6, 0.35, 0.35, 0.15, 0.3), tebido: T(0.35, 0.6, 0.6, 0.4, 0.6), modaso: T(0.9, 0.3, 0.6, 0.3, 0.4), pinamo: T(0.6, 0.65, 0.7, 0.5, 0.7), bometo: T(0.25, 0.6, 0.8, 0.9, 0.8), nopamo: T(0.7, 0.2, 0.35, 0.4, 0.3), sepido: T(0.85, 0.45, 0.7, 0.15, 0.55)
}, PLAIN = T(0.55, 0.5, 0.55, 0.5, 0.5, 0.45);

// もとにした実測（大人）。直す時は、ここと test/heart.mjs の範囲を見くらべる
//  体が使う酸素（mL/kg/分）：歩く 3.5+0.1v+1.8v×坂、走る 3.5+0.2v+0.9v×坂（v は m/分。ACSM の式）。余力の何割を使うかと、心拍の余力の何割かは、ほぼ同じ（50人、かたむき1.03）
//  心拍が追いつく速さ：時定数 57.6±23.6秒（24人）、よく動く人は 8〜22秒・動かない人は 27±21秒（32人、軽い運動）。全力のあとの1分で 22±8〜25±12 下がる
//  息：動き出すとすぐ増え、止まるとすぐ、増えた分の約6割がへる。深さが先に増え、強くなると数が増える。いちばん多い時の数は 36±9（231人）〜61（きたえた女性）。1回の量は、すわって 0.56±0.20L、いちばん深い時 女性 1.92±0.41L・男性 2.70±0.48L
//  1分6回のゆっくりした息で、心拍は1息のうちに 25〜30 上下する（吸うと速く、吐くとおそい）。走る時の息は、足の 2・2.5・3・4 往復に1回へそろいやすい（14人のうち11人）
//  人前で話す緊張で、平均 70.5 から 96.5 へ。暑さは、1度で約1（35分より長い運動の時）。眠ると 60〜61、息は 14 前後
//  実測を見つけられず、こちらで決めた数：おどろいた時の上がり方、ため息の間、泳ぐ・こぐ時の強さ、性格の数字から反応の大きさへの直し方、肩・口・血色の値
export function demand(v, mode, slope = 0) { // 使う酸素（安静を引いた分）
  const m = Math.max(0, v) * 60, g = slope < 0 ? Math.max(slope, -0.1) * 0.4 : Math.min(slope, 0.4); if (mode === 'ride') return 1.5; if (mode === 'bike') return Math.max(0, 0.16 * v * v + 0.6 * v + (v > 0.5 ? 0.6 * m * Math.max(0, g) : 0)); if (mode === 'swim') return v < 0.1 ? 5 : 8 + 14 * Math.pow(v, 1.6);
  const walk = 0.1 * m + 1.8 * m * g, run = 0.2 * m + 0.9 * m * g; return Math.max(0, mix(walk, run, ss((v - 1.8) / 0.6)));
}
const RATIO = [1.5, 2, 2.5, 3, 4]; // 足が何往復する間に、息を1回するか

export function heart(id, o = {}) {
  const P = TEMPER[id] || PLAIN; let r = Math.abs(((o.seed || 1) * 7919 + [...String(id)].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)) % 2147483646) + 1; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 4; i++) rnd();
  const tall = (o.body && o.body.height) || 1.6, B = { max: 38 + 20 * P.fit, rest: 72 - 16 * P.fit, top: 186, rate: 15.5 - 2.5 * P.fit + (rnd() - 0.5) * 1.5, rateMax: (38 + 16 * P.fit) * (0.88 + 0.3 * rnd()), vt: 0.5 * Math.pow(tall / 1.6, 2), vtMax: 1.95 * Math.pow(tall / 1.6, 3), up: 46 - 28 * P.fit, cad: 0.95 + 0.1 * rnd(), lock: rnd() < 11 / 14 }; B.bend = (B.vtMax / B.vt - 1.8) / (0.8 * B.vtMax / B.vt); // bend＝深く吸うほど、体のふくらみ方がゆるくなる（ふつうの息で1、いちばん深い息で1.8）
 
  const s = { beat: B.rest, mean: B.rest, pulse: rnd(), beats: 0, breath: B.rate, lung: 0, depth: 0, flow: 0, effort: 0, rib: 0, belly: 0, shoulder: 0, mouth: 0, flush: 0, swell: 0, calm: 1, deep: false, step: 0 };
  // q＝体の中の値。hr 心拍の余力の割合（quick は出だしのおくれ）、fast・slow 息の速い分とおそい分、debt きつい運動のあとに残る分、warm 暑さで上がる分、N 緊張、J おどろき、hush 眠り
  const q = { quick: 0, hr: 0, fast: 0, slow: 0, debt: 0, warm: 0, N: 0, J: 0, j: 0, hush: 0, ease: 0, S: 0, mid: 0 };
  const b = { ph: rnd(), T: 60 / B.rate, duty: 0.4, from: 0, to: B.vt, vol: 0, vt: B.vt, hold: 0, deep: 0, ratio: 0, S0: 0, S1: null, gasp: false, sigh: 60 + 200 * rnd(), out: 0 };
  // 次の1息を決める。数・深さ・足とそろえるか
  function next(e, drive) {
    b.ph = 0; b.from = b.vol; b.gasp = false; const x = drive, talk = e.talk && x < 0.4; let rate = B.rate + (B.rateMax - B.rate) * (0.35 * x + 0.65 * x * x) + 5 * q.N * (1 - x) + 1.5 * q.warm, vt = B.vt + (B.vtMax - B.vt) * Math.pow(cl(x / 0.65, 0, 1), 0.85); vt *= 1 - 0.2 * q.N * (1 - x); rate *= mix(1, 0.97, q.hush);
    const wob = 0.1 * (1 - 0.7 * x) * (1 - 0.6 * q.hush); rate *= 1 + wob * (rnd() * 2 - 1); vt *= 1 + wob * (rnd() * 2 - 1); b.duty = mix(0.4, 0.48, x); if (talk) { rate = 11 + 3 * rnd(); vt *= 1.35; b.duty = 0.2; }
    if (!b.deep && q.N > 0.3 && !(e.tense > 0.3) && x < 0.3 && rnd() < 0.12 + 0.3 * P.settle) b.deep = 3; // 落ち着きたくなって、自分で深呼吸をする
    s.deep = false; if (b.deep > 0 && !talk) { b.deep--; s.deep = true; rate = Math.max(6, rate * mix(0.42, 0.75, cl(x * 2, 0, 1))); vt = Math.min(B.vtMax, Math.max(vt * 1.2, 0.62 * B.vtMax)); b.duty = 0.42; } else if (b.sigh < 0 && x < 0.3 && !talk) { b.sigh = 150 + 260 * rnd(); vt = Math.min(B.vtMax, vt * 2); rate *= 0.75; }
    // 走る時は、足の着く時に合わせて吸いはじめ、何歩かで1息にする。合う割合がなければ、そろえない
    const sps = e.sps; b.ratio = 0; if (sps && B.lock && !s.deep) { const want = sps * 60 / rate, off = (k) => Math.abs(Math.log(k / want)), best = b.last && off(b.last) < 0.16 ? b.last : RATIO.reduce((a, k) => (off(k) < off(a) ? k : a)); if (off(best) < 0.22) { b.ratio = b.last = best; b.S0 = b.S1 != null && Math.abs(q.S - b.S1) < 0.2 ? b.S1 : q.S; b.S1 = Math.round((b.S0 + best) * 2) / 2; const real = sps * 60 / (b.S1 - b.S0); vt = Math.min(B.vtMax, vt * cl(rate / real, 0.85, 1.2)); rate = real; } } else b.last = 0;
    b.T = 60 / rate; b.vt = vt; b.to = vt;
  }
  const h = { id, P, B, q, s,
    startle: (k = 1) => { k = cl(k, 0, 1); q.J = Math.max(q.J, k); q.N = Math.max(q.N, 0.35 * k * P.sense); b.from = b.vol; b.ph = 0; b.gasp = true; b.ratio = 0; b.to = Math.max(b.vol, B.vt * (0.9 + 0.9 * k)); b.duty = 0.3; b.T = 1.3; b.hold = 0.35 + 0.5 * k; b.deep = 0; }, // はっと吸って、少し止める
    tense: (k = 1) => { h.push = Math.max(h.push || 0, cl(k, 0, 1)); }, deep: (n = 3) => { b.deep = cl(Math.round(n), 0, 8); },
    relief: () => { h.push = 0; q.N *= 0.45; q.ease = 1; b.deep = 0; b.sigh = -1; }, // ほっとして、ひとつ長く吐く
    step: (dt, e = {}) => { dt = cl(+dt || 0, 0, 60); for (let n = Math.ceil(dt / 0.5), i = 0; i < n; i++) tick(dt / n, e); return s; },
    save: () => ({ q: { ...q }, mean: s.mean }), load: (d) => { if (d && d.q) for (const k in q) if (Number.isFinite(d.q[k])) q[k] = d.q[k]; } };
  function tick(dt, e) {
    const v = Number.isFinite(e.v) ? Math.max(0, e.v) : 0, mode = e.mode || 'run', hot = cl(e.hot || 0, 0, 1), slp = e.sleep ? 1 : 0, need = cl(demand(v, mode, e.slope || 0) / (B.max - 3.5), 0, 1), stand = slp || e.sit || mode !== 'run' ? 0 : 0.03, x = Math.max(need, stand);
    // 心臓。強く長く動くほど debt がたまり、止まったあとの下がり方がおそくなる
    q.debt = to(q.debt, cl((x - 0.5) * 2, 0, 1), dt, x > 0.5 ? 120 : 190); q.warm = to(q.warm, hot * (0.3 + 0.7 * x), dt, x > 0.3 ? 900 : 400); q.hush = to(q.hush, slp, dt, 240);
    const goal = x + 0.35 * q.debt * (1 - x); q.quick = to(q.quick, goal, dt, 5); q.hr = to(q.hr, q.quick, dt, q.quick > q.hr ? B.up : 42 - 12 * P.fit + 130 * q.debt);
    // 気持ち
    const push = h.push || 0; if (push) { h.push = to(push, 0, dt, 25); if (h.push < 0.03) h.push = 0; } const T1 = Math.max(cl(e.tense || 0, 0, 1), push); q.N = to(q.N, T1, dt, T1 > q.N ? mix(22, 3, P.speed) : mix(170, 35, P.settle) * (s.deep ? 0.35 : 1) * (1 - 0.6 * q.ease)); q.J = to(q.J, 0, dt, mix(14, 5, P.settle)); q.j = to(q.j, q.J, dt, q.J > q.j ? 1 : 2.5); q.ease = to(q.ease, 0, dt, 40);
    // 息の強さ：すぐ変わる分と、おくれて変わる分
    q.fast = to(q.fast, x, dt, x > q.fast ? 2.5 : 4); q.slow = to(q.slow, x + 0.3 * q.debt * (1 - x), dt, x > q.slow ? 35 : 32 + 60 * q.debt); const drive = cl(0.55 * q.fast + 0.45 * q.slow, 0, 1); b.sigh -= dt;
    // 走る足の位相
    const running = mode === 'run' && v > 2.2; let dS = 0; e.sps = 0; if (running) { const est = B.cad * (150 + 8 * v) / 120; if (Number.isFinite(e.stride)) { if (b.seen == null) b.ratio = 0; const d = e.stride - (b.seen == null ? e.stride : b.seen); dS = d < 0 || d > 1 + 3 * dt ? est * dt : d; b.seen = e.stride; } else dS = est * dt; q.S += dS; b.sps = to(b.sps || est, dt > 0 ? dS / dt : est, dt, 1); e.sps = b.sps; } else { b.seen = null; b.sps = 0; if (b.ratio) { b.ratio = 0; b.T = Math.max(0.8, b.T); } }
    if (running && Number.isFinite(e.stride)) q.S = Math.floor(q.S) + ((e.stride % 1) + 1) % 1 + (Math.abs(((e.stride % 1) + 1) % 1 - (q.S - Math.floor(q.S))) > 0.5 ? (((e.stride % 1) + 1) % 1 < 0.5 ? 1 : -1) : 0); // はしたを、本物の足の位相に合わせる
    // 1息を進める
    if (b.hold > 0 && b.gasp && b.ph >= b.duty) b.hold -= dt; else b.ph = b.ratio ? Math.max(b.ph, (q.S - b.S0) / (b.S1 - b.S0)) : b.ph + dt / b.T; if (b.ph >= 1) next(e, drive);
    // 静かな時は、吐いたあとに少し休む。動くほど、休みがなくなる
    const rest = mix(0.18, 0.02, cl(drive * 2.5, 0, 1)), was = b.vol, u = b.ph < b.duty ? ss(b.ph / b.duty) : 1 - ss((b.ph - b.duty) / (1 - b.duty - rest)); b.vol = b.ph < b.duty ? mix(b.from, b.to, u) : b.to * u; const fl = dt > 0 ? (b.vol - was) / dt : 0;
    // 息と心拍のつながり：吸うと速く、吐くとおそくなる。ゆっくり深いほど大きく、運動や緊張で小さくなる
    const now = 60 / b.T, sway = 27 * Math.pow(6 / Math.max(6, now), 1.6) * cl(b.vt / (0.5 * B.vtMax), 0.7, 1.1) * Math.pow(1 - q.hr, 3) * (1 - 0.5 * q.N); q.mid = to(q.mid, u - 0.42, dt, 0.7);
    s.mean = B.rest + (B.top - B.rest) * cl(q.hr, 0, 1) + (4 + 24 * q.hr) * q.warm - 4 * q.hush * (1 - q.hr) + (e.talk ? 4 : 0) * (1 - q.hr) + (26 * (0.6 + 0.8 * P.sense) * q.N + (7 + 13 * P.sense) * q.j - 3 * q.ease) * (1 - q.hr); s.mean = Math.min(s.mean, B.top);
    s.beat = cl(s.mean + sway * q.mid, 45, B.top); const p = s.pulse + s.beat / 60 * dt; s.beats += Math.floor(p); s.pulse = p % 1;
    // 体へ渡す値
    const A = (l) => (1 + B.bend) * l / (B.vt + B.bend * l), deep = cl((b.vt - B.vt) / (B.vtMax - B.vt), 0, 1); s.breath = now; s.effort = drive; s.lung = cl(b.vol / B.vtMax, 0, 1); s.depth = to(s.depth, deep, dt, 0.8); s.flow = cl(fl / (B.vtMax * 2.2), -1, 1); q.c = to(q.c == null ? 0.45 : q.c, 0.45 * A(b.vt), dt, 1.5); s.swell = cl(A(b.vol) - q.c, -1, 1.6);
    const lie = slp ? 1 : 0; s.rib = cl(s.lung * mix(1.06, 0.75, lie), 0, 1); s.belly = cl(s.lung * mix(0.94, 1.25, lie), 0, 1); s.shoulder = cl(s.lung * ss((Math.max(s.depth * 0.5, drive) - 0.3) / 0.6) + 0.35 * q.j * P.force, 0, 1); s.mouth = to(s.mouth, cl(Math.max(ss((drive - 0.4) / 0.45) * (0.55 + 0.45 * Math.abs(s.flow)), 0.4 * q.j, s.deep && fl < 0 ? 0.25 : 0), 0, 1), dt, 0.18); s.flush = to(s.flush, cl(0.8 * ss((q.hr - 0.25) / 0.6) + 0.35 * q.warm + 0.2 * q.N * P.force, 0, 1), dt, 50); s.calm = 1 - q.N; s.step = b.ratio;
  }
  h.step(0.01, {}); return h;
}
// ことばで言うと（画面に数字を出さない所で使う）
export const say = (s) => (s.effort > 0.75 ? '息がはずんで、口で息をしている' : s.effort > 0.45 ? '息が上がっている' : s.deep ? '深く息をしている' : s.effort > 0.22 ? '少し息がはずんでいる' : s.calm < 0.65 ? 'どきどきしている' : '静かに息をしている');
// 遠い人は、まとめて進める。毎コマ C.step(dt, id, e, 距離)。30m までは毎コマ、100m までは 0.2 秒ごと、その先は 1 秒ごと
export function crowd() { const all = {}, wait = {}; return { all, get: (id, o) => all[id] || (all[id] = heart(id, o)), step(dt, id, e, far = 0) { const h = this.get(id), w = (wait[id] = (wait[id] == null ? 0 : wait[id]) + dt), gap = far < 30 ? 0 : far < 100 ? 0.2 : 1; if (w >= gap) { wait[id] = 0; h.step(w, e); } return h.s; } }; }
