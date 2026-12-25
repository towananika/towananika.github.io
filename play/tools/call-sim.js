// 光の駅伝の実況（light/run/call.js）を、本番の計算で走らせて確かめる：node play/tools/call-sim.js [レース数=300] [show か -] [はじめの番号=0。分けて同時に回す時]
// 見ること：言ったことが本当か、話しすぎないか、話が重ならないか、1着を言うまでの速さ、一度も鳴らないせりふ、つづけて遊んだ時の同じ話
'use strict';
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light/run/'), C = require(dir + 'course.js'), K = require(dir + 'pack.js'), X = require(dir + 'call.js'), N = +process.argv[2] || 300, SHOW = process.argv[3] === 'show', FROM = +process.argv[4] || 0;
const J = (f) => JSON.parse(fs.readFileSync(dir + f)), tab = J('call-a.json'), why = J('call-why.json'); for (const k in why) tab['w-' + k] = why[k];
const SOON = ['at-hill', 'w-hill', 'at-town', 'w-town']; // いまの道（駅前の折り返し）では、坂は時間をとばす間、駅前は最後の200mだけなので、まだ鳴らない
const OUT = new RegExp('-(' + ['sumi'].filter((q) => !K.WHO.some((w) => w[0] === q)).concat(K.N < 9 ? '9' : [], 'x').join('|') + ')$'); // いまの人数では走らない子・ない順位のせりふ
const len = (k) => tab[k] ? tab[k][1] : 0, all = Object.keys(tab), cnt = {}, bad = [];
let lines = 0, talk = 0, time = 0, rep = 0, body = 0, quiet = 0, most = 0, goalLate = 0, noWord = 0, before = new Set(), whys = 0, pairs = 0, whyTalk = 0, lefts = 0, over = 0, asks = 0, hits = 0; const dens = [0, 0, 0], secs = [0, 0, 0], tails = [[], []]; let runs = 0;
// 解説が本当か。解説の鍵・話の子・レース・道・（レースのあとだけ）これまでの記録
const plan = (p) => (a) => a.plan === p, med = (o) => { const t = o.A.map((a) => a.tank).sort((a, b) => a - b); return (t[(t.length - 1) >> 1] + t[t.length >> 1]) / 2; }, last = (o) => o.order[o.A.length - 1];
const TRUE = { late: plan('late'), follow: plan('follow'), lead: (a, o, c, w) => w === 'lead-2' ? o.order[0] === a : a.plan === 'lead', save: (a, o) => a.tank > med(o), strong: (a, o) => a.tank > med(o), tired: (a, o, c, w) => a.tank < med(o), good: (a, o, c) => a.w[3] === c.kindAt(o.order[0].x), left: () => true, climb: (a, o, c, w, i, pre) => pre === 'skip-hill', fall: (a, o, c, w, i, pre) => pre === 'skip-down', open: (a, o) => o.t < 20, wind: (a, o, c, w, i, pre) => /^draft/.test(pre), draft: (a) => a.slip > 0.5, told: (a, o, c, w, i, pre, kept) => a.id === kept && a.rk < o.A.length, yes: (a, o) => o.order[1].tank > o.order[0].tank, no: (a, o) => o.order[1].tank < o.order[0].tank, breath: () => true, after: (a, o) => o.n > 3,
  near: (a, o) => o.order[0].x - o.order[(o.A.length >> 1) - 1].x < 5.01, spread: (a, o) => o.order[0].x - last(o).x > 28, keep: (a, o, c, w, i) => { const m = o.A.find((x) => x.id === i); return m.tank > med(o) && m.plan !== 'lead' && m.rk > 1; }, used: (a, o, c, w, i) => { const m = o.A.find((x) => x.id === i); return m.tank < med(o) - 0.03; },
  hop: () => true,
  won: (a, o, c, w, i, pre, kept) => w === 'won-told' ? a.id === kept : a.plan === w.slice(4), lost: (a, o, c, w) => w === 'lost-close' ? o.order[1].fin - o.order[0].fin < 0.7 : a !== o.order[0] };
const need = (c, t) => { if (!c && bad.length < 12) bad.push(t); else if (!c) bad.push(''); };
for (let n = 0; n < N; n++) { const i = n + FROM;
  const c = C.make(i * 7 + 3, C.TOWNS[i % C.TOWNS.length]), r = K.rng(i + 77), run = K.field ? K.field(i * 13 + 5) : K.WHO.slice(0, 4).map((w) => ({ s: K.roll(r), plan: r() < 0.5 ? w[1] : K.PK[Math.floor(r() * 3)] })).concat(K.rivals(i * 13 + 5)), o = K.create(i + 9, run, c), B = X.brain(len); o.fav = i % 3 ? i % K.N : -1;
  let now = 0, goal = 0, end = 0, gap0 = 0, got = 0, part = 0, kept = null, since = 0, was = null, ask = null, rk = 0, sp = -99, tk = -99, spoke = false; const log = [], sub = (x) => c.sub[c.iOf(Math.min(x, c.L - 1))];
  for (; now < 5.4; now += 1 / 60) { const q = B.step(o, c, now); if (q) { end = now + len(q.k); need(end < 5.4, q.k + ' が号砲にかかる'); cnt[q.k] = (cnt[q.k] || 0) + 1; lines++; log.push([now.toFixed(1), q.k, '']); } } end = now; // ならんでいる間
  while (!(o.end && now > (B.done ? Math.max(goal + 14, end + 1) : goal + 40)) && now < 400) { // ゴールの瞬間0.55秒は、絵がゆっくりになる（音の時計はそのまま）
    // 本番（index.html の skipTo・skipping）と同じ：画面に出ている区間の終わりで時間をとばす。その間、実況は呼ばれない
    if (c.show[part + 1] && !o.n && o.order[0].x >= c.show[part][1]) { const to = c.show[++part][0], from = o.order[0].x, r = Math.max(20, (to - from) / 6.2 * 30 / 62); for (let k = 0; k < 20; k++) o.step(1 / 60); let m = 0; while (o.order[0].x < to - 7) { o.step(1 / 30); m++; } for (let k = 0; k < 72; k++) o.step(1 / 60); now += 0.33 + m / r / 60 + 0.2; o.skip = { t: o.t, from, to: o.order[0].x }; }
    const slow = goal && now - goal < 0.55 ? 0.35 : 1; o.step(slow / 60); now += 1 / 60; if (o.n && !goal) goal = now; if (o.order[0].id !== was) { was = o.order[0].id; since = o.t; }
    { const l = c.L - o.order[0].x, b = goal ? -1 : l > 400 ? 0 : l > 200 ? 1 : 2; if (b >= 0) { secs[b] += 1 / 60; if (now < end) dens[b] += 1 / 60; } }
    // 2回に1回は、応援する子（voice.js）が抜いた・抜かれた時に1.8秒話す（実況が話す間は言わない、7秒は休む）。実況は、それが終わるまで待つ
    if (n % 2 && !goal && o.t > 1) { const a = o.A[n % o.A.length]; if (rk && a.rk !== rk && now >= end && now - sp > 7) { sp = now; tk = now + 1.8; runs++; } rk = a.rk; }
    if (n % 2 && o.fav >= 0 && B.turn && now >= end && !spoke) { spoke = true; tails[o.order[0] === o.A[o.fav] ? 0 : 1].push(now - goal); sp = now; tk = now + 5; }
    const q = B.step(o, c, now, now < tk); if (!q) continue; const top = o.order[0], sec = o.order[1], gap = top.x - sec.x, L0 = c.L - top.x, keys = [q.k, ...q.re], full = keys.reduce((s, k, i) => s + len(k) + (i ? X.pause(k) : 0), 0); let who = top, t = 0;
    need(q.cut || now >= end, q.k + ' が前の話に重なる'); need(now >= tk || /^(pass|p1|goal)-/.test(q.k), q.k + ' が走る子の声に重なる'); if (!q.cut && log.length) gap0 = Math.max(gap0, now - end);
    keys.forEach((k, n) => {
      need(tab[k], k + ' の音がない'); cnt[k] = (cnt[k] || 0) + 1; const no = (c, t) => need(c, k + t + '（' + keys.join('＋') + '）');
      if (k.startsWith('w-')) { whys++; const v = k.slice(2), [g, i] = v.split('-'), h = q.k.split('-')[0]; if (n) pairs++; if (g === 'keep') kept = i; if (!goal) { whyTalk += len(k); no(L0 > X.R.last + full * 3, ' が最後の直線にかかる'); }
        if (C.KIND[g] || g === 'down') no(sub(top.x) === g, ' の場所がちがう'); else no(TRUE[g] && TRUE[g](n ? who : null, o, c, v, i, q.k, kept), ' が本当ではない'); return; }
      const [h, id0] = k.split('-'), id = id0.replace(/\d$/, '') || id0, a = o.A.find((x) => x.id === id); if (a) who = a;
      if (['lead', 'front', 'stay', 'go', 'p1', 'pass', 'run', 'still'].includes(h) || (h === 'skip' && a)) no(top.id === id, ' なのに先頭ではない');
      if (['next', 'sec', 'p2', 'gain'].includes(h)) no(sec.id === id, ' なのに2番手ではない'); if (h === 'next') no(gap < 4, ' なのに、はなれている'); if (h === 'sec') no(gap >= 4, ' なのに近い'); if (h === 'run') no(gap > 8, ' なのに近い');
      if (h === 'gap') no(Math.abs(gap - id0) <= Math.max(1.5, id0 * 0.3), ` なのに ${gap.toFixed(1)}m`); if (h === 'rk') no(who.rk === +id0, ' の順位がちがう'); if (h === 'pass') no(o.t - since < 6, ' なのに、いま抜いたのではない'); if (h === 'close') no(gap < 0.71, ' なのに、ならんでいない'); if (h === 'ask') { asks++; ask = [sec.id, /^w-yes/.test(q.re[0])]; }
      if (h === 'left' || h === 'two') { no(Math.abs(L0 - (h === 'left' ? 400 : 200)) < 25, ' の残りがちがう'); if (h === 'left') lefts++; } if (h === 'm100' || h === 'm50') no(Math.abs(L0 - +h.slice(1)) < 9, ' の残りがちがう'); if (h === 'last') no(L0 <= 125, ' が直線ではない'); if (k === 'skip-hill' || k === 'skip-down') no(sub(o.skip.to - 125) === id, ' なのに坂をこえていない');
      if (h === 'goal') { no(o.n >= 1 && top.id === id && top.fin, ' なのに1着ではない'); goalLate = Math.max(goalLate, now - goal); got = 1; if (ask) hits += (top.id === ask[0]) === ask[1]; }
      if (h === 'won') no(a === top && a.fin, ' なのに1着ではない'); if (h === 'pl') no(who.fin && who.place === +id0, ' の着順がちがう'); if (h === 'end') no(o.A.every((x) => x.fin), ' を全員が着く前に言った'); if (h === 'pre') no(o.t === 0, ' を号砲のあとに言った'); if (h === 'start') no(o.t < 0.6, ' がおそい');
      if (h === 'hop') no(top.leap && c.hops.some((p) => top.x > p.s && top.x < p.s + p.len + 4.5), ' なのに、とんでいない'); if (h === 'draft') no(a.slip > 0.5 && a.rk > 1, ' なのに、うしろについていない'); if (h === 'roll') no(keys.slice(1).every((q, i) => q === 'n-' + o.order[i].id), ' の順番がちがう');
      if (h === 'chase' || h === 'hold') no(a !== top && !a.fin, ' がおかしい'); if (h === 'at') no(sub(top.x) === id, ' の場所がちがう'); if (h === 'up') no(a.rk <= o.A.length / 2 && a.rk > 1, ' なのに上がっていない');
      if (before.has(k) && /^(pre|start|lead|front|at|skip|draft|hop|up|left|won|lose|end|air)-/.test(k)) rep++;
    });
    if (!goal) { const E = c.show[part][1]; if (E < c.L) over = Math.max(over, full - (E - top.x) / top.v); body += keys.length; talk += full; } lines += keys.length; end = now + full; log.push([now.toFixed(1), keys.join(' ＋ '), 'x=' + top.x.toFixed(0)]);
  }
  if (!got) noWord++;  time += goal - 5.4; quiet = Math.max(quiet, gap0); most = Math.max(most, log.reduce((n, x) => n + x[1].split('＋').length, 0)); before = new Set(log.flatMap((x) => x[1].split(' ＋ ')));
  if (SHOW && n < 4) { console.log('--', c.parts.join(' ')); log.forEach((x) => console.log('  ' + x.join('  '))); }
}
const never = all.filter((k) => !cnt[k] && !SOON.some((x) => k.startsWith(x)) && !OUT.test(k)), pc = talk / time * 100;
console.log(`1レース ${(lines / N).toFixed(1)}本（走る間 ${(body / N).toFixed(1)}本、最大 ${most}本）　話している時間 ${pc.toFixed(0)}%　だまっている間は最長 ${quiet.toFixed(1)}秒　1着を言うまで最大 ${goalLate.toFixed(2)}秒　前のレースと同じ話 ${(rep / N).toFixed(2)}本　解説 ${(whys / N).toFixed(1)}本（掛け合い ${(pairs / N).toFixed(1)}回、走る間の ${(whyTalk / time * 100).toFixed(0)}%、うち「残り400」${(lefts / N).toFixed(2)}回　とばす間にかかるのは最大 ${over.toFixed(1)}秒）\n話している割合：残り400まで ${(dens[0] / secs[0] * 100).toFixed(0)}% → 400〜200m ${(dens[1] / secs[1] * 100).toFixed(0)}% → 最後の200m ${(dens[2] / secs[2] * 100).toFixed(0)}%　「とどくかね？」${(asks / N).toFixed(2)}回、返事が当たった ${(hits / asks * 100).toFixed(0)}%`);
tails.forEach((t) => t.sort((a, b) => a - b)); console.log(`走る子の声 ${runs}回　ゴールから、応援した子が話してよい時まで：` + tails.map((t, i) => t.length ? `${i ? '負けた' : '勝った'}時 まん中 ${t[t.length >> 1].toFixed(1)}秒・最長 ${t[t.length - 1].toFixed(1)}秒（${t.length}回）` : '').join('　'));
const by = {}; for (const k in cnt) { const h = k.split('-')[0]; by[h] = (by[h] || 0) + cnt[k]; } console.log(Object.entries(by).map(([k, v]) => `${k} ${(v / N).toFixed(2)}`).join('　')); if (never.length) console.log('一度も鳴らない：' + never.join(' '));
if (pc > 55) bad.push('話しすぎ（走る間の55%まで）'); if (quiet > 20) bad.push('だまりすぎ（20秒まで）'); if (goalLate > 0.1) bad.push('1着を言うのがおそい'); if (noWord) bad.push('1着を言わないレースがある'); if (N >= 600 && never.length > all.length * 0.03) bad.push('鳴らないせりふが多い（3%まで。まれな場面だけのせりふがある）');
bad.filter(Boolean).forEach((b) => console.log('  × ' + b)); console.log(bad.length ? 'だめな所あり' : 'OK'); if (bad.length) process.exitCode = 1;
