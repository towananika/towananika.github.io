// 光の駅伝の実況（light/run/call.js）を、本番の計算で走らせて確かめる：node play/tools/call-sim.js [レース数=300]
// 見ること：言ったことが本当か、話しすぎないか、話が重ならないか、1着を言うまでの速さ、一度も鳴らないせりふ、つづけて遊んだ時の同じ話
'use strict';
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light/run/'), C = require(dir + 'course.js'), K = require(dir + 'pack.js'), X = require(dir + 'call.js'), N = +process.argv[2] || 300, SHOW = process.argv[3] === 'show';
const tab = JSON.parse(fs.readFileSync(dir + 'call-a.json')), len = (k) => tab[k] ? tab[k][1] : 0, all = Object.keys(tab), cnt = {}, bad = [];
let lines = 0, talk = 0, time = 0, rep = 0, body = 0, quiet = 0, most = 0, goalLate = 0, noWord = 0, before = new Set();
const need = (c, t) => { if (!c && bad.length < 12) bad.push(t); else if (!c) bad.push(''); };
for (let i = 0; i < N; i++) {
  const c = C.make(i * 7 + 3), r = K.rng(i + 77), run = K.WHO.slice(0, 4).map((w) => ({ s: K.roll(r), plan: r() < 0.5 ? w[1] : K.PK[Math.floor(r() * 3)] })).concat(K.rivals(i * 13 + 5)), o = K.create(i + 9, run, c), B = X.brain(len);
  let now = 0, goal = 0, end = 0, gap0 = 0, got = 0, slowT = 0; const log = [];
  while (!(o.end && now > goal + 8) && now < 200) { // ゴールの瞬間0.55秒は、絵がゆっくりになる（音の時計はそのまま）
    const slow = goal && now - goal < 0.55 ? 0.35 : 1; o.step(slow / 60); now += 1 / 60; if (o.n && !goal) goal = now;
    const q = B.step(o, c, now); if (!q) continue; const [h, id] = q.k.split('-'), a = o.A.find((x) => x.id === id), top = o.order[0];
    need(tab[q.k], q.k + ' の音がない'); need(q.cut || now >= end, q.k + ' が前の話に重なる'); if (!q.cut && log.length) gap0 = Math.max(gap0, now - end);
    if (h === 'lead' || h === 'front' || h === 'top') need(top === a, q.k + ' なのに先頭ではない');
    if (h === 'goal') { need(o.n >= 1 && top === a && a.fin, q.k + ' なのに1着ではない'); goalLate = Math.max(goalLate, now - goal); got = 1; }
    if (h === 'win' || h === 'lose') { need((top.team === 0) === (h === 'win'), q.k + ' の勝ち負けがちがう'); need(o.A.slice(0, 4).every((x) => x.fin), q.k + ' を4人が着く前に言った'); }
    if (h === 'chase' || h === 'hold') need(a.team === 0 && a !== top && !a.fin, q.k + ' がおかしい'); if (h === 'at') need(c.kindAt(top.x) === id, q.k + ' の場所がちがう');
    if (h === 'up') need(a.rk <= 6 && a.rk > 1, q.k + ' なのに上がっていない'); if (!goal && now + len(q.k) - end > 0) { /* 直線の話が、1着で切られないか */ }
    if (before.has(q.k) && !/^(goal|top|chase|hold|close)/.test(q.k)) rep++; if (!/^(goal|win|lose)/.test(q.k)) { body++; talk += len(q.k); } cnt[q.k] = (cnt[q.k] || 0) + 1; lines++; end = now + len(q.k); log.push([now.toFixed(1), q.k, 'x=' + top.x.toFixed(0)]);
  }
  if (!got) noWord++; time += goal; quiet = Math.max(quiet, gap0); most = Math.max(most, log.length); before = new Set(log.map((x) => x[1]));
  if (SHOW && i < 4) { console.log('--', c.parts.join(' ')); log.forEach((x) => console.log('  ' + x.join('  '))); }
}
const never = all.filter((k) => !cnt[k]), pc = talk / time * 100;
console.log(`1レース ${(lines / N).toFixed(1)}本（走る間 ${(body / N).toFixed(1)}本、最大 ${most}本）　話している時間 ${pc.toFixed(0)}%　だまっている間は最長 ${quiet.toFixed(1)}秒　1着を言うまで最大 ${goalLate.toFixed(2)}秒　前のレースと同じ話 ${(rep / N).toFixed(2)}本`);
const by = {}; for (const k in cnt) { const h = k.split('-')[0]; by[h] = (by[h] || 0) + cnt[k]; } console.log(Object.entries(by).map(([k, v]) => `${k} ${(v / N).toFixed(2)}`).join('　')); if (never.length) console.log('一度も鳴らない：' + never.join(' '));
if (pc > 40) bad.push('話しすぎ（走る間の40%まで）'); if (goalLate > 0.1) bad.push('1着を言うのがおそい'); if (noWord) bad.push('1着を言わないレースがある'); if (N >= 300 && never.length) bad.push('鳴らないせりふがある');
bad.filter(Boolean).forEach((b) => console.log('  × ' + b)); console.log(bad.length ? 'だめな所あり' : 'OK'); if (bad.length) process.exitCode = 1;
