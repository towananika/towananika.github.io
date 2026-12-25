// 光の駅伝：選んだ子を育てる。計算だけ（画面なし・node でも動く）。試し：node play/tools/run-grow-sim.js
// 1周＝3日（練習か、よく眠る）→ 同じ道のレース → 負けた理由が1つ → 直す。9人のだれでも、6つの町のどこでも（本人 2026-12-25、カード「この形で9人へ広げる」）。
// 相手8人の強さは、町にはじめて来た日に1回だけ決めて、勝つまで変えない（level）。その子が直して眠れば、4〜5回目に届く所。だから、だれを・どの町から・どの順に育てても、つり合う。町を移っても、ついた力はなくならない。
// レースの計算は ../run/pack.js のまま。渡すのは { s:力, plan:作戦, place:場所の得意 } だけ
// 本人 2026-12-23「育成をよそ見すれば負ける。でも、間違いを治して改善しつづければ、きっとできることを」、2026-12-25「選んだ子を育てる」（カード）。中身と数字は Claude の案
(function (root) {
  'use strict';
  const K = root.LightPack || require('../run/pack.js'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = {
    act: { road: { road: 22, gu: 6 }, speed: { sp: 8 }, long: { st: 9 }, group: { he: 11, gu: 7 } }, // 練習1回で伸びる力。road＝その町の道への慣れ（1000がふつう）、ほかは pack.js の力
    cost: { road: 26, speed: 24, long: 22, group: 16 }, sleep: 48, night: 10, race: 22, // たまる疲れ・ぬける疲れ（0〜100）
    days: 3, note: 2.3, // note＝前のレースで分かった所を直す練習は、2.3倍身につく
    eff: [40, 85, 0.12], // 疲れがここから、ここまでで、練習の身につき方が 1 → 0.12 に落ちる
    keep: [0.35, 0.1], deep: 65, // 練習で得たものは、眠って力になる：ふつうの夜 35%、疲れすぎた夜 10%、よく眠る日は全部
    heavy: [22, 0.24], bad: [0.2, 16], no: 74, // レースの日に残った疲れは全部の力を下げる／眠りが浅い夜の割合と疲れ／これより疲れていると、本人が練習をことわって眠る
    full: 94, room: 36, cap: 1020, // 力が上がるほど、伸びは小さくなる
    lead: 3, // 新しい町で、はじめから前に出ている分
    fit: [956, 20, -14, 0.4], // はじめての町の道への慣れ：ふつうの子・得意な子・苦手な子、似た道の町から持ちこせる割合
    aim: [2.7, 0, 8], // 相手の強さの決め方：全部の練習をこの回数ぶん身につけた時に、1着との差が平均この秒になる所。何レースぶんで見るか
    // はじめの力。悩みと暮らしから（トキとニコは、はじめから少し疲れている）
    start: { rina: [52, 48, 44, 48, 36, 18], coco: [46, 48, 46, 44, 46, 18], sora: [54, 50, 38, 42, 44, 14], yuna: [50, 48, 48, 56, 28, 26], toki: [52, 40, 50, 46, 44, 34], mata: [44, 50, 52, 54, 36, 18], kagami: [55, 47, 38, 48, 34, 20], biri: [44, 54, 52, 44, 40, 32], sumi: [48, 49, 45, 46, 34, 16] } };
  // 町：kinds＝その町らしい場所（道の練習で慣れる所）、road・rivals＝いつも同じ道と相手、up＝決めた強さに足す分（川の島は道がやさしく、順番に回すだけでも勝ててしまうので）
  const TOWN = { ridge: { kinds: ['hill'], road: 59, rivals: 109 }, harbor: { kinds: ['hill'], road: 57, rivals: 117 }, rails: { kinds: ['hill'], road: 59, rivals: 131 }, isle: { kinds: ['river'], road: 59, rivals: 113, up: 4 }, valley: { kinds: ['river', 'bridge'], road: 57, rivals: 127 }, station: { kinds: ['curve', 'uturn'], road: 59, rivals: 103 } }, C = root.LightCourse || require('../run/course.js');
  const ACTS = Object.keys(G.act), KEYS = ['sp', 'st', 'gu', 'he', 'road'], who = (id) => K.WHO.find((x) => x[0] === id), idx = (id) => K.WHO.findIndex((x) => x[0] === id), roads = {}, roadOf = (t) => roads[t] || (roads[t] = C.make(TOWN[t].road, t)), share = (t) => { const c = roadOf(t); return 4 / Math.max(1, c.parts.filter((p) => TOWN[t].kinds.includes(p)).length); };
  const make = (id) => { const b = G.start[id]; return { v: 2, id, s: { sp: b[0], st: b[1], gu: b[2], wi: b[3], he: b[4] }, pend: {}, tired: b[5], day: 0, slept: 1, note: null, log: [], plan: who(id)[1], town: null, ch: {} }; };
  // 町へ行く。はじめてなら、その町の章を作る。sh＝その町の水準：後から行く町ほど相手も速いので、目もりとレースの中では、力からこの分を引く（力そのものは減らない。前の町へもどれば、強くなったまま走れる）（相手の強さ lv は、あとで level が決める）。眠っていない練習は、移る前に力にする
  function enter(g, t) { if (g.town && g.town !== t) soak(g, 1); g.town = t; if (!g.ch[t]) { const w = who(g.id), k = TOWN[t].kinds, f = G.fit, b = f[0] + (k.includes(w[3]) ? f[1] : k.includes(w[4]) ? f[2] : 0), like = Object.keys(g.ch).filter((x) => TOWN[x].kinds[0] === k[0]).map((x) => g.ch[x].fit); const Z = G.start[g.id], z = { sp: Z[0], st: Z[1], gu: Z[2], he: Z[4] }, S4 = Object.keys(z), up = S4.reduce((a, q) => a + g.s[q] - z[q], 0) / 4, sh = {}; for (const q of S4) sh[q] = Object.keys(g.ch).length ? Math.max(0, up - G.lead + (g.s[q] - z[q] - up) / 2) : 0; /* 力のかたよりは、半分だけ残る */ g.ch[t] = { sh, fit: Math.max(b, b + f[3] * (Math.max(b, ...like) - b)), lv: null, n: 0, won: 0, hist: [], why: null, prev: null }; } return g; }
  const val = (g, k) => k === 'road' ? g.ch[g.town].fit : k === 'wi' ? g.s.wi : g.s[k] - g.ch[g.town].sh[k], top = (k) => k === 'road' ? G.cap : G.full, room = (g, k) => clamp((top(k) - val(g, k) - (g.pend[k] || 0)) / (k === 'road' ? 60 : G.room), 0, 1);
  const eff = (g) => { const [a, b, lo] = G.eff; return 1 - (1 - lo) * clamp((g.tired - a) / (b - a), 0, 1); };
  const gain = (g, a, m) => { const o = {}; for (const k in G.act[a]) o[k] = G.act[a][k] * room(g, k) * (m == null ? 1 : m); return o; };
  const soak = (g, k) => { for (const j of KEYS) { const x = (g.pend[j] || 0) * k; if (!x) continue; if (j === 'road') g.ch[g.town].fit += x; else g.s[j] += x; g.pend[j] -= x; } };
  function night(g, r, deep) { soak(g, g.tired > G.deep ? G.keep[1] : G.keep[0]); g.tired = Math.max(0, g.tired - G.night); g.slept = 1; if (!deep && r() < G.bad[0]) { g.tired = Math.min(100, g.tired + G.bad[1]); g.slept = 0; } }
  // 1日。疲れすぎている時は、本人が練習をことわって眠る（no）。r＝乱数
  function act(g, a, r) {
    const no = a !== 'sleep' && g.tired > G.no; if (no) a = 'sleep'; const out = { a, no, eff: eff(g), hit: g.note === a, tired: g.tired };
    if (a === 'sleep') { g.tired = Math.max(0, g.tired - G.sleep); soak(g, 1); } else { out.got = gain(g, a, out.eff * (out.hit ? G.note : 1)); for (const k in out.got) g.pend[k] = (g.pend[k] || 0) + out.got[k]; g.tired = Math.min(100, g.tired + G.cost[a]); }
    night(g, r, a === 'sleep'); g.day++; g.log.push(a); return out; }
  // レースに渡す形。o.fresh＝疲れがなかったら、o.add＝その力があったら
  const entry = (g, plan, o) => { o = o || {}; const q = o.add || {}, t = o.fresh ? 0 : Math.max(0, g.tired - G.heavy[0]) * G.heavy[1], s = {}, w = who(g.id), T = TOWN[g.town], hi = (k, a) => a[+(k === 'town')], place = { [w[3]]: hi(w[3], K.P.placeHi), [w[4]]: hi(w[4], K.P.placeLo) }, f = 1 + (Math.min(G.cap, val(g, 'road') + (q.road || 0)) / 1000 - 1) * share(g.town); for (const k in g.s) s[k] = clamp(val(g, k) + (q[k] || 0) - t, 1, 100); for (const k of T.kinds) place[k] = f; return { s, plan, place }; };
  // その町の相手8人。lv だけ、みんなを同じだけ強く・弱くする
  const field = (t, lv) => K.field(TOWN[t].rivals).map((q) => { const s = {}; for (const k in q.s) s[k] = clamp(q.s[k] + (lv || 0), 5, 100); return { s, plan: q.plan }; });
  const seed = (g, x) => 257 + g.ch[g.town].n * 7 + (x || 0) * 131;
  // 相手の強さを決める。少しずつ進む形（画面が止まらないように、呼ぶ側が next() をくり返す）
  function* level(g, dt) { const me = idx(g.id), c = roadOf(g.town), h = JSON.parse(JSON.stringify(g)), [k, sec, n] = G.aim; soak(h, 1); h.tired = 0; const add = {}; for (const a of ACTS) { const q = gain(h, a, k); for (const j in q) add[j] = (add[j] || 0) + q[j]; } let plan = g.plan;
    const gap = function* (lv, p) { let s = 0; for (let i = 0; i < n; i++) { const x = field(g.town, lv); x[me] = entry(h, p, { add }); const o = K.play(9001 + i * 53, x, c, dt || 1 / 5), a = o.A[me]; s += clamp(a.fin - Math.min(...o.A.filter((y) => y !== a).map((y) => y.fin)), -6, 6); yield; } return s / n - sec; };
    let m = 0; for (const [w, k2] of [[36, 4], [9, 3]]) { let best = 1e9; for (const p of K.PK) { const v = yield* gap(m, p); if (v < best) { best = v; plan = p; } } let lo = best > 0 ? m - w : m, hi = best > 0 ? m : m + w; for (let i = 0; i < k2; i++) { m = (lo + hi) / 2; if ((yield* gap(m, plan)) > 0) hi = m; else lo = m; } m = (lo + hi) / 2; } return g.ch[g.town].lv = Math.round((m + (TOWN[g.town].up || 0)) * 10) / 10; }
  // 負けた理由：同じレースを、1つだけ直して走らせてみる。いちばん速くなる物が、本当の理由。[{ k, d:速くなる秒, o:直した時のレース }]
  function why(g, plan, seed, run, course, me, dt, base) {
    const go = (q) => { const x = run.slice(); x[me] = q; return K.play(seed, x, course, dt); }, t0 = (base || go(entry(g, plan))).A[me].fin, L = [], add = (k, q, w, p) => { const o = go(q); L.push({ k, p, d: t0 - o.A[me].fin, w: (t0 - o.A[me].fin) * (w || 1), o }); };
    for (const k of ACTS) add(k, entry(g, plan, { add: gain(g, k) })); if (g.tired > G.heavy[0] + 8) add('sleep', entry(g, plan, { fresh: 1 })); for (const p of K.PK) if (p !== plan) add('plan', entry(g, p), 0.8, p);
    L.sort((x, y) => y.w - x.w);
    // 作戦は、その日の運で良く見えることがある。ほかの3回の運でも速い時だけ、理由にする
    while (L[0].k === 'plan' && L.length > 1) { let d = 0; for (const j of [1, 2, 3]) { const f = (p) => { const x = run.slice(); x[me] = entry(g, p); return K.play(seed + j * 1009, x, course, dt).A[me].fin; }; d += f(plan) - f(L[0].p); } if (d / 3 > 0.4) break; L.shift(); }
    return L; }
  const raced = (g, r, note) => { g.note = ACTS.includes(note) ? note : null; g.ch[g.town].n++; g.day = 0; g.tired = Math.min(100, g.tired + G.race); night(g, r); };
  // 画面の目もり 0〜1：[力になった分, まだ眠っていない分]
  const bar = (g, a) => { const k = a === 'road' ? 'road' : a === 'speed' ? 'sp' : a === 'long' ? 'st' : 'he', f = (x) => clamp(k === 'road' ? (x - 925) / 95 : (x - 25) / 65, 0, 1), v = val(g, k); return [f(v), f(v + (g.pend[k] || 0)) - f(v)]; };
  root.LightGrow = { G, TOWN, ACTS, make, enter, roadOf, field, seed, level, idx, act, entry, why, raced, eff, gain, bar };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightGrow;
})(typeof window !== 'undefined' ? window : globalThis);
