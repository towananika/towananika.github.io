// 光の駅伝の実況（light/run/call.js）を、本番の計算で走らせて確かめる：node play/tools/call-sim.js [レース数=300] [show か -] [はじめの番号=0。分けて同時に回す時]
// 見ること：言ったことが本当か、話しすぎないか、話が重ならないか、1着を言うまでの速さ、一度も鳴らないせりふ、つづけて遊んだ時の同じ話
'use strict';
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light/run/'), C = require(dir + 'course.js'), K = require(dir + 'pack.js'), X = require(dir + 'call.js'), N = +process.argv[2] || 300, SHOW = process.argv[3] === 'show', FROM = +process.argv[4] || 0;
const J = (f) => JSON.parse(fs.readFileSync(dir + f)), tab = J('call-a.json'), why = J('call-why.json'); for (const k in why) tab['w-' + k] = why[k];
const SOON = ['at-hill', 'w-hill', 'w-town']; // いまの道（駅前の折り返し）では、坂は時間をとばす間、駅前は最後の直線の前だけなので、まだ鳴らない
const len = (k) => tab[k] ? tab[k][1] : 0, all = Object.keys(tab), cnt = {}, bad = [];
let lines = 0, talk = 0, time = 0, rep = 0, body = 0, quiet = 0, most = 0, goalLate = 0, noWord = 0, before = new Set(), whys = 0, pairs = 0, whyTalk = 0, lefts = 0, over = 0;
// 解説が本当か。解説の鍵・話の子・レース・道・（レースのあとだけ）これまでの記録
const plan = (p) => (a) => a.plan === p, med = (o) => { const t = o.A.map((a) => a.tank).sort((a, b) => a - b); return (t[t.length / 2 - 1] + t[t.length / 2]) / 2; }, last = (o) => o.order[o.A.length - 1], OUR = (o) => o.A.slice(0, 4);
const TRUE = { late: plan('late'), follow: plan('follow'), lead: (a, o, c, w) => w === 'lead-2' ? o.order[0] === a : a.plan === 'lead', save: (a, o) => a.tank > med(o), strong: (a, o) => a.tank > med(o) && a.team > 0, tired: (a, o, c, w) => a.tank < med(o), good: (a, o, c) => a.w[3] === c.kindAt(o.order[0].x), left: () => true, climb: (a, o, c, w, i, pre) => pre === 'skip-hill', fall: (a, o, c, w, i, pre) => pre === 'skip-down', open: (a, o) => o.t < 3, wind: (a, o, c, w, i, pre) => /^wind/.test(pre),
  near: (a, o) => o.order[0].x - o.order[o.A.length / 2 - 1].x < 5.01, team: (a, o) => OUR(o).every((x) => x.rk <= o.A.length * 2 / 3), spread: (a, o) => o.order[0].x - last(o).x > 28, keep: (a, o, c, w, i) => { const m = o.A.find((x) => x.id === i); return m.tank > med(o) && m.plan !== 'lead' && m.rk > 1; }, used: (a, o, c, w, i) => { const m = o.A.find((x) => x.id === i); return m.tank < med(o) && OUR(o).every((x) => x.tank >= m.tank); },
  won: (a, o, c, w) => a.team === 0 && (w === 'won-wind' ? OUR(o).some((m) => m !== a && a.behind[m.k] > 20) : a.plan === w.slice(4)), lost: (a, o, c, w) => a.team > 0 && (w !== 'lost-close' || Math.min(...OUR(o).map((x) => x.fin)) - a.fin < 0.7) };
const need = (c, t) => { if (!c && bad.length < 12) bad.push(t); else if (!c) bad.push(''); };
for (let n = 0; n < N; n++) { const i = n + FROM;
  const c = C.make(i * 7 + 3), r = K.rng(i + 77), run = K.WHO.slice(0, 4).map((w) => ({ s: K.roll(r), plan: r() < 0.5 ? w[1] : K.PK[Math.floor(r() * 3)] })).concat(K.rivals(i * 13 + 5)), o = K.create(i + 9, run, c), B = X.brain(len);
  let now = 0, goal = 0, end = 0, gap0 = 0, got = 0, part = 0; const log = [], sub = (x) => c.sub[c.iOf(Math.min(x, c.L - 1))];
  while (!(o.end && now > goal + 8) && now < 400) { // ゴールの瞬間0.55秒は、絵がゆっくりになる（音の時計はそのまま）
    // 本番（index.html の skipTo・skipping）と同じ：画面に出ている区間の終わりで時間をとばす。その間、実況は呼ばれない
    if (c.show[part + 1] && !o.n && o.order[0].x >= c.show[part][1]) { const to = c.show[++part][0], from = o.order[0].x, r = Math.max(20, (to - from) / 6.2 * 30 / 62); for (let k = 0; k < 20; k++) o.step(1 / 60); let m = 0; while (o.order[0].x < to - 7) { o.step(1 / 30); m++; } for (let k = 0; k < 72; k++) o.step(1 / 60); now += 0.33 + m / r / 60 + 0.2; o.skip = { t: o.t, from, to: o.order[0].x }; }
    const slow = goal && now - goal < 0.55 ? 0.35 : 1; o.step(slow / 60); now += 1 / 60; if (o.n && !goal) goal = now;
    const q = B.step(o, c, now); if (!q) continue; const top = o.order[0], solo = q.k.startsWith('w-'), [h, id0] = q.k.split('-'), id = id0.replace(/\d$/, '') || id0, a = id === 'blue' ? (top.team ? top : null) : o.A.find((x) => x.id === id), full = len(q.k) + (q.re ? X.R.back + len(q.re) : 0), w = solo ? q.k : q.re;
    if (w) { whys++; const v = w.slice(2), [g, i] = v.split('-'), m = solo ? null : ['up', 'wind'].includes(h) ? a : top; need(tab[w], w + ' の音がない'); if (C.KIND[g] || g === 'down') need(h === 'at' && id === g, w + ' の場所がちがう'); else need(TRUE[g] && TRUE[g](m, o, c, v, i, q.k), w + ' が本当ではない（' + q.k + '）'); cnt[w] = (cnt[w] || 0) + 1; if (!goal) { whyTalk += len(w); need(c.L - top.x > X.R.final + full * 4, w + ' が最後の直線にかかる'); } if (q.re) pairs++; }
    need(tab[q.k], q.k + ' の音がない'); need(q.cut || now >= end, q.k + ' が前の話に重なる'); if (!q.cut && log.length) gap0 = Math.max(gap0, now - end);
    if (h === 'lead' || h === 'front' || h === 'top' || (h === 'skip' && a)) need(top === a, q.k + ' なのに先頭ではない');
    if (h === 'left') { need(Math.abs(c.L - top.x - 400) < 25, q.k + ' が残り400ではない'); lefts++; } if (q.k === 'skip-hill' || q.k === 'skip-down') need(sub(o.skip.to - 125) === id, q.k + ' なのに坂をこえていない');
    if (!goal) { const E = c.show[part][1]; if (E < c.L) over = Math.max(over, full - (E - top.x) / top.v); }
    if (h === 'goal') { need(o.n >= 1 && top === a && a.fin, q.k + ' なのに1着ではない'); goalLate = Math.max(goalLate, now - goal); got = 1; }
    if (h === 'win' || h === 'lose') { need((top.team === 0) === (h === 'win'), q.k + ' の勝ち負けがちがう'); need(o.A.slice(0, 4).every((x) => x.fin), q.k + ' を4人が着く前に言った'); }
    if (h === 'chase' || h === 'hold') need(a.team === 0 && a !== top && !a.fin, q.k + ' がおかしい'); if (h === 'at') need(sub(top.x) === id, q.k + ' の場所がちがう');
    if (h === 'up') need(a.rk <= o.A.length / 2 && a.rk > 1, q.k + ' なのに上がっていない');
    if (before.has(q.k) && !/^(goal|top|chase|hold|close)/.test(q.k)) rep++; if (!goal) { body += q.re ? 2 : 1; talk += full; } if (!solo) cnt[q.k] = (cnt[q.k] || 0) + 1; lines += q.re ? 2 : 1; end = now + full; log.push([now.toFixed(1), q.k + (q.re ? ' ＋ ' + q.re : ''), 'x=' + top.x.toFixed(0)]);
  }
  if (!got) noWord++; time += goal; quiet = Math.max(quiet, gap0); most = Math.max(most, log.reduce((n, x) => n + (x[1].includes('＋') ? 2 : 1), 0)); before = new Set(log.flatMap((x) => x[1].split(' ＋ ')));
  if (SHOW && n < 4) { console.log('--', c.parts.join(' ')); log.forEach((x) => console.log('  ' + x.join('  '))); }
}
const never = all.filter((k) => !cnt[k] && !SOON.some((x) => k.startsWith(x))), pc = talk / time * 100;
console.log(`1レース ${(lines / N).toFixed(1)}本（走る間 ${(body / N).toFixed(1)}本、最大 ${most}本）　話している時間 ${pc.toFixed(0)}%　だまっている間は最長 ${quiet.toFixed(1)}秒　1着を言うまで最大 ${goalLate.toFixed(2)}秒　前のレースと同じ話 ${(rep / N).toFixed(2)}本　解説 ${(whys / N).toFixed(1)}本（掛け合い ${(pairs / N).toFixed(1)}回、走る間の ${(whyTalk / time * 100).toFixed(0)}%、うち「残り400」${(lefts / N).toFixed(2)}回　とばす間にかかるのは最大 ${over.toFixed(1)}秒）`);
const by = {}; for (const k in cnt) { const h = k.split('-')[0]; by[h] = (by[h] || 0) + cnt[k]; } console.log(Object.entries(by).map(([k, v]) => `${k} ${(v / N).toFixed(2)}`).join('　')); if (never.length) console.log('一度も鳴らない：' + never.join(' '));
if (pc > 55) bad.push('話しすぎ（走る間の55%まで）'); if (quiet > 20) bad.push('だまりすぎ（20秒まで）'); if (goalLate > 0.1) bad.push('1着を言うのがおそい'); if (noWord) bad.push('1着を言わないレースがある'); if (N >= 600 && never.length) bad.push('鳴らないせりふがある');
bad.filter(Boolean).forEach((b) => console.log('  × ' + b)); console.log(bad.length ? 'だめな所あり' : 'OK'); if (bad.length) process.exitCode = 1;
