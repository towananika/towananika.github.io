// 光の駅伝「選んだ子を育てる」のつり合いを確かめる。本番の計算（light/grow/grow.js・light/run/pack.js・course.js）をそのまま使う。だめなら終了コード1
// node play/tools/run-grow-sim.js [回数=6] [all] … 9人×2つの町の18通り（6つの町を3回ずつ。約1分）。all＝9人×6つの町の54通り（約3分）
// node play/tools/run-grow-sim.js chain … 9人が6つの町を続けて回る（約1分）
// 育て方だけ変えて、同じ町を7回目のレースまで走らせ、何回目までに1着になれるかを見る
'use strict';
const { fork } = require('child_process'), K = require('../light/run/pack.js'), W = require('../light/grow/grow.js'), OUT = process.argv.slice(2);
if (process.env.SET) eval(process.env.SET); // つり合いをさがす時だけ
const N = +OUT.find((x) => +x) || 6, DT = 1 / 5, A = W.ACTS, T = Object.keys(W.TOWN), I = K.WHO.map((w) => w[0]), any = (r, l) => l[Math.floor(r() * l.length)], cyc = (l) => ({ pick: (g, i) => l[i % l.length] });
const fix = (rest) => ({ why: 1, pick: (g, i, r, m) => rest && g.tired > 42 ? 'sleep' : A.includes(m) ? m : any(r, A) });
const POL = { '理由を直す・眠る': fix(1), '理由を直す・休まない': fix(0), '順番に・眠る': cyc(['speed', 'long', 'sleep', 'road', 'group', 'sleep']), 'でたらめ': { pick: (g, i, r) => any(r, [...A, 'sleep']) }, '道だけ': cyc(['road']) };
// g を今の町で RM 回まで走らせる。着順のならびを返す
function season(g, p, i, RM) { const r = K.rng(i * 97 + 1 + W.idx(g.id) * 7), me = W.idx(g.id), c = W.roadOf(g.town), f = W.field(g.town, g.ch[g.town].lv), pl = []; let n = 0, m; g.day = 0;
  for (let q = 0; q < RM; q++) { for (let d = 0; d < W.G.days; d++) W.act(g, p.pick(g, n++, r, m), r); const x = f.slice(); x[me] = W.entry(g, g.plan); const sd = W.seed(g, i), o = K.play(sd, x, c, DT), a = o.A[me]; pl.push(a.place); if (a.place === 1) break; if (p.why) { const t = W.why(g, g.plan, sd, x, c, me, DT, o)[0]; m = t.k; if (t.p) g.plan = t.p; } W.raced(g, r, m); }
  return pl; }
const level = (g) => { const it = W.level(g); while (!it.next().done); return g.ch[g.town].lv; };
function job([id, t]) {
  if (t === 'chain') { const g = W.make(id), k = W.idx(id), O = []; for (let q = 0; q < 6; q++) { const town = T[(q * (k % 2 ? 1 : 5) + k) % 6]; W.enter(g, town); const lv = level(g), pl = season(g, POL['理由を直す・眠る'], k + 1, 10); O.push({ town, lv, pl }); W.raced(g, K.rng(5), null); } return O; }
  const g0 = W.enter(W.make(id), t); level(g0); const s0 = JSON.stringify(g0), R = { lv: g0.ch[t].lv }; for (const p in POL) R[p] = Array.from({ length: N }, (_, i) => season(JSON.parse(s0), POL[p], i, 7)); return R; }
if (process.env.J) { process.send(job(JSON.parse(process.env.J))); process.disconnect(); }
else { const chain = OUT.includes('chain'), Q = chain ? I.map((id) => [id, 'chain']) : I.flatMap((id, k) => T.filter((t, j) => OUT.includes('all') || j % 3 === k % 3).map((t) => [id, t])), all = []; let on = 0;
  const next = () => { const q = Q.shift(); if (!q) { if (!on) (chain ? showChain : show)(); return; } on++; fork(__filename, OUT, { env: Object.assign({}, process.env, { J: JSON.stringify(q) }) }).on('message', (R) => { all.push([q, R]); on--; next(); }); }; for (let j = 0; j < Math.min(4, require('os').cpus().length); j++) next();
  const by = (L, n) => Math.round(100 * L.filter((p) => p.length <= n && p[p.length - 1] === 1).length / L.length); let ok = true; const need = (q, t) => { if (!q) { ok = false; console.log('  × ' + t); } }, end = () => { console.log(ok ? 'OK' : 'だめな所あり'); process.exitCode = ok ? 0 : 1; };
  function show() { all.sort((x, y) => I.indexOf(x[0][0]) - I.indexOf(y[0][0])); for (const [[id, t], R] of all) console.log(id.padEnd(7), t.padEnd(8), '相手', String(R.lv).padStart(5), ' 5回目までに1着', Object.keys(POL).map((p) => p + ' ' + by(R[p], 5) + '%').join('　'));
    const M = {}; for (const p in POL) { const L = all.flatMap((x) => x[1][p]); M[p] = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => by(L, n)); console.log('全体', p.padEnd(10, '　'), '1着まで（3〜7回目）' + M[p].slice(3).join('% ') + '%'); }
    const S = M['理由を直す・眠る']; need(S[5] >= 60 && S[7] >= 90, '理由を見て直しても、なかなか勝てない'); need(S[3] <= 35, 'すぐ勝ててしまう'); need(Math.max(M['でたらめ'][5], M['道だけ'][5]) <= 25, '見ないで決めた練習でも勝ててしまう'); need(S[5] - M['順番に・眠る'][5] >= 20, '理由を見ても、順番に回すのと変わらない'); need(M['理由を直す・休まない'][5] <= S[5] / 2, '無理をさせても、得をしてしまう'); for (const [[id, t], R] of all) need(by(R['理由を直す・眠る'], 7) >= 60, `${id}・${t} は、直しても勝てない`); end(); }
  function showChain() { all.sort((x, y) => I.indexOf(x[0][0]) - I.indexOf(y[0][0])); for (const [[id], O] of all) console.log(id.padEnd(7), O.map((o) => `${o.town} ${o.pl.join('')}`).join('　')); const L = all.flatMap((x) => x[1].map((o) => o.pl)), late = all.flatMap((x) => x[1].slice(1).map((o) => o.pl)), avg = (l) => l.reduce((a, p) => a + p.length, 0) / l.length; console.log(`1つの町に平均${avg(L).toFixed(1)}回（2つ目の町から${avg(late).toFixed(1)}回）`); need(by(L, 10) >= 90, '勝てない町がある'); need(avg(late) >= 3 && avg(late) <= 6.5, '2つ目の町から、かんたんすぎるか、むずかしすぎる'); end(); } }
