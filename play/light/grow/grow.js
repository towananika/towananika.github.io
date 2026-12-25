// 光の駅伝：選んだ子を育てる。計算だけ（画面なし・node でも動く）。試し：node play/tools/run-grow-sim.js
// 1周＝3日（練習か、よく眠る）→ 同じ道のレース → 負けた理由が1つ → 直す。レースの計算は ../run/pack.js のまま。渡すのは { s:力, plan:作戦, place:場所の得意 } だけ
// 本人 2026-12-23「育成をよそ見すれば負ける。でも、間違いを治して改善しつづければ、きっとできることを」、2026-12-25「選んだ子を育てる」（カード）。中身と数字は Claude の案
(function (root) {
  'use strict';
  const K = root.LightPack || require('../run/pack.js'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const G = {
    act: { hill: { hill: 22, gu: 6 }, speed: { sp: 8 }, long: { st: 9 }, group: { he: 11, gu: 7 } }, // 練習1回で伸びる力。hill＝坂の得意（1000がふつう）、ほかは pack.js の力
    cost: { hill: 26, speed: 24, long: 22, group: 16 }, sleep: 48, night: 10, race: 22, // たまる疲れ・ぬける疲れ（0〜100）
    days: 3, note: 2.3, // note＝前のレースで分かった所を直す練習は、2.3倍身につく
    eff: [40, 85, 0.12], // 疲れがここから、ここまでで、練習の身につき方が 1 → 0.12 に落ちる
    keep: [0.35, 0.1], deep: 65, // 練習で得たものは、眠って力になる：ふつうの夜 35%、疲れすぎた夜 10%、よく眠る日は全部
    heavy: [22, 0.24], bad: [0.2, 16], no: 74, // レースの日に残った疲れは全部の力を下げる／眠りが浅い夜の割合と疲れ／これより疲れていると、本人が練習をことわって眠る
    full: 94, room: 36, cap: 1020, // 力が上がるほど、伸びは小さくなる
    start: { rina: { s: { sp: 52, st: 48, gu: 44, wi: 48, he: 36 }, hill: 942, tired: 18 } } };
  const ACTS = Object.keys(G.act), KEYS = ['sp', 'st', 'gu', 'he', 'hill'];
  const make = (id) => { const b = G.start[id]; return { v: 1, id, s: Object.assign({}, b.s), hill: b.hill, pend: {}, tired: b.tired, day: 0, race: 0, slept: 1, note: null, log: [] }; };
  const val = (g, k) => k === 'hill' ? g.hill : g.s[k], room = (g, k) => clamp(k === 'hill' ? (G.cap - g.hill) / 60 : (G.full - g.s[k]) / G.room, 0, 1);
  const eff = (g) => { const [a, b, lo] = G.eff; return 1 - (1 - lo) * clamp((g.tired - a) / (b - a), 0, 1); };
  const gain = (g, a, m) => { const o = {}; for (const k in G.act[a]) o[k] = G.act[a][k] * room(g, k) * (m == null ? 1 : m); return o; };
  const soak = (g, k) => { for (const j of KEYS) { const x = (g.pend[j] || 0) * k; if (!x) continue; if (j === 'hill') g.hill += x; else g.s[j] += x; g.pend[j] -= x; } };
  function night(g, r, deep) { soak(g, g.tired > G.deep ? G.keep[1] : G.keep[0]); g.tired = Math.max(0, g.tired - G.night); g.slept = 1; if (!deep && r() < G.bad[0]) { g.tired = Math.min(100, g.tired + G.bad[1]); g.slept = 0; } }
  // 1日。疲れすぎている時は、本人が練習をことわって眠る（no）。r＝乱数
  function act(g, a, r) {
    const no = a !== 'sleep' && g.tired > G.no; if (no) a = 'sleep'; const out = { a, no, eff: eff(g), hit: g.note === a, tired: g.tired };
    if (a === 'sleep') { g.tired = Math.max(0, g.tired - G.sleep); soak(g, 1); } else { out.got = gain(g, a, out.eff * (out.hit ? G.note : 1)); for (const k in out.got) g.pend[k] = (g.pend[k] || 0) + out.got[k]; g.tired = Math.min(100, g.tired + G.cost[a]); }
    night(g, r, a === 'sleep'); g.day++; g.log.push(a); return out; }
  // レースに渡す形。o.fresh＝疲れがなかったら、o.add＝その力があったら
  const entry = (g, plan, o) => { o = o || {}; const q = o.add || {}, t = o.fresh ? 0 : Math.max(0, g.tired - G.heavy[0]) * G.heavy[1], s = {}, w = K.WHO.find((x) => x[0] === g.id); for (const k in g.s) s[k] = clamp(g.s[k] + (q[k] || 0) - t, 1, 100); return { s, plan, place: { [w[3]]: K.P.placeHi[+(w[3] === 'town')], hill: Math.min(G.cap, g.hill + (q.hill || 0)) / 1000 } }; };
  // 負けた理由：同じレースを、1つだけ直して走らせてみる。いちばん速くなる物が、本当の理由。[{ k, d:速くなる秒, o:直した時のレース }]
  function why(g, plan, seed, run, course, me, dt, base) {
    const go = (q) => { const x = run.slice(); x[me] = q; return K.play(seed, x, course, dt); }, t0 = (base || go(entry(g, plan))).A[me].fin, L = [], add = (k, q, w, p) => { const o = go(q); L.push({ k, p, d: t0 - o.A[me].fin, w: (t0 - o.A[me].fin) * (w || 1), o }); };
    for (const k of ACTS) add(k, entry(g, plan, { add: gain(g, k) })); if (g.tired > G.heavy[0] + 8) add('sleep', entry(g, plan, { fresh: 1 })); for (const p of K.PK) if (p !== plan) add('plan', entry(g, p), 0.8, p);
    return L.sort((x, y) => y.w - x.w); }
  const raced = (g, r, note) => { g.note = ACTS.includes(note) ? note : null; g.race++; g.day = 0; g.tired = Math.min(100, g.tired + G.race); night(g, r); };
  // 画面の目もり 0〜1：[力になった分, まだ眠っていない分]
  const bar = (g, a) => { const k = a === 'hill' ? 'hill' : a === 'speed' ? 'sp' : a === 'long' ? 'st' : 'he', f = (x) => clamp(k === 'hill' ? (x - 925) / 95 : (x - 25) / 65, 0, 1), v = val(g, k); return [f(v), f(v + (g.pend[k] || 0)) - f(v)]; };
  // 坂の町の1章：相手8人の力と作戦はいつも同じ、道も同じ。レースの運だけ毎回ちがう
  const CH = { town: 'ridge', road: 59, rivals: 109, seed: (n, x) => 257 + n * 7 + (x || 0) * 131 };
  root.LightGrow = { G, ACTS, CH, make, act, entry, why, raced, eff, gain, bar };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightGrow;
})(typeof window !== 'undefined' ? window : globalThis);
