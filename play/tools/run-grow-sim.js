// 光の駅伝「選んだ子を育てる」のつり合いを確かめる。本番の計算（light/grow/grow.js・light/run/pack.js・course.js）をそのまま使う。node play/tools/run-grow-sim.js [回数=48]（4つに分けて約1分半）
// 育て方だけ変えて、同じ章（坂の町）を7回目のレースまで走らせ、何回目までに1着になれるかを見る。だめなら終了コード1
'use strict';
const { fork } = require('child_process'), C = require('../light/run/course.js'), K = require('../light/run/pack.js'), W = require('../light/grow/grow.js');
if (process.env.SET) eval(process.env.SET); // つり合いをさがす時だけ
const N = +process.argv[2] || 48, ME = 3, DT = 1 / 5, RM = 7, A = W.ACTS, any = (r) => [...A, 'sleep'][Math.floor(r() * 5)], cyc = (l) => ({ pick: (g, i) => l[i % l.length] });
const fix = (rest) => ({ why: 1, pick: (g, i, r, m) => rest && g.tired > 42 ? 'sleep' : A.includes(m.k) ? m.k : A[Math.floor(r() * 4)] });
const POL = { 'でたらめ': { pick: (g, i, r) => any(r) }, '速さだけ': cyc(['speed']), '坂だけ': cyc(['hill']), '速さ・坂・眠る': cyc(['speed', 'hill', 'sleep']), '順番に・休まない': cyc(A), '順番に・眠る': cyc(['speed', 'long', 'sleep', 'hill', 'group', 'sleep']), '理由を直す・休まない': fix(0), '理由を直す・眠る': fix(1) };
const c = C.make(W.CH.road, W.CH.town), field = K.field(W.CH.rivals);
function season(p, i) { const r = K.rng(i * 97 + 1), g = W.make('rina'), m = { plan: 'late' }, pl = [], rs = []; let n = 0;
  for (let q = 0; q < RM; q++) { for (let d = 0; d < W.G.days; d++) W.act(g, p.pick(g, n++, r, m), r); const x = field.slice(); x[ME] = W.entry(g, m.plan); const sd = W.CH.seed(q, i), o = K.play(sd, x, c, DT), a = o.A[ME]; pl.push(a.place); if (a.place === 1) break; if (p.why) { const t = W.why(g, m.plan, sd, x, c, ME, DT, o)[0]; m.k = t.k; if (t.p) m.plan = t.p; rs.push(t.k); } W.raced(g, r, m.k); }
  return { pl, rs }; }
if (process.env.J) { const [k, a, b] = JSON.parse(process.env.J), O = []; for (let i = a; i < b; i++) O.push(season(POL[k], i)); process.send([k, O]); process.disconnect(); }
else { const Q = [], R = {}; for (const k in POL) for (let j = 0, w = POL[k].why ? 4 : 1; j < w; j++) Q.push([k, Math.floor(N * j / w), Math.floor(N * (j + 1) / w)]); let on = 0, done = 0; const next = () => { const q = Q.shift(); if (!q) { if (!on && !done++) show(); return; } on++; fork(__filename, [N], { env: Object.assign({}, process.env, { J: JSON.stringify(q) }) }).on('message', ([k, O]) => { R[k] = (R[k] || []).concat(O); on--; next(); }); }; for (let j = 0; j < 4; j++) next();
  function show() { const by = {}; for (const k in POL) { const O = R[k], av = []; by[k] = []; for (let t = 1; t <= RM; t++) { by[k][t] = Math.round(100 * O.filter((o) => o.pl.length <= t && o.pl[o.pl.length - 1] === 1).length / O.length); av.push((O.reduce((s, o) => s + (o.pl[t - 1] || 1), 0) / O.length).toFixed(1)); } const rs = {}; O.forEach((o) => o.rs.forEach((x) => { rs[x] = (rs[x] || 0) + 1; })); console.log(k.padEnd(11, '　') + '1着まで（3〜7回目）' + by[k].slice(3).join('% ') + '%　平均の着順 ' + av.join(' ') + (O[0].rs.length ? '　理由 ' + JSON.stringify(rs) : '')); }
    let ok = true; const need = (q, t) => { if (!q) { ok = false; console.log('  × ' + t); } }, S = by['理由を直す・眠る'], blind = Object.keys(POL).filter((k) => !POL[k].why && !k.includes('順番に・眠る'));
    need(S[5] >= 60 && S[7] >= 85, '理由を見て直しても、なかなか勝てない'); need(S[3] <= 35, 'すぐ勝ててしまう'); need(Math.max(...blind.map((k) => by[k][5])) <= 25, '見ないで決めた練習でも勝ててしまう'); need(S[5] - by['順番に・眠る'][5] >= 20, '理由を見ても、順番に回すのと変わらない'); need(by['理由を直す・休まない'][5] <= S[5] / 2, '無理をさせても、得をしてしまう');
    console.log(ok ? 'OK' : 'だめな所あり'); process.exitCode = ok ? 0 : 1; } }
