// 光の駅伝（8人・1500m・個人戦）のつり合いを確かめる。本番の計算（light/run/pack.js・course.js）をそのまま使う。node play/tools/run-pack-sim.js [回数=800]
// 応援する子は8人が順番に。同じレースを、作戦の選び方だけ変えて走らせて、その子が1着になる割合・3着までに入る割合を見る
'use strict';
const os = require('os'), { fork } = require('child_process'), C = require('../light/run/course.js'), K = require('../light/run/pack.js');
if (process.env.SET) eval(process.env.SET); // つり合いをさがす時だけ
const N = +process.argv[2] || 800, WAY = { 'でたらめ': (k, c, r) => K.PK[Math.floor(r() * 3)], 'いつも 逃げる': () => 'lead', 'いつも 待つ': () => 'follow', 'いつも 追いこむ': () => 'late', '自分で決めさせる': null, '適性だけ見る': (k) => K.suit(k), '道だけ見る（見える半分）': (k, c) => K.suit(k, c, { fit: false }), '適性と道を見る（見える半分）': (k, c) => K.suit(k, c), '両方＋ステータス+10': (k, c) => K.suit(k, c), '道が全部見えたら': (k, c) => K.suit(k, c, { all: 1 }) };
const SEC = [252, 300]; // 1着の下、最後の上（秒）。大学女子1500mの決勝は1着 256〜262秒（関東インカレ 2022・2023・2025）
const zero = () => ({ win: {}, top: {}, who: {}, plan: {}, sec: 0, last: 0, n: 0, over: 0, gap: 0, late: 0, one: 0 });
function part(from, step) {
  const q = zero(), add = (o, k, v) => { o[k] = (o[k] || 0) + v; };
  for (let i = from; i < N; i += step) {
    const c = C.make(i * 7 + 3), run = K.field(i * 13 + 5), me = i % K.N;
    for (const k in WAY) {
      const r = K.rng(i + 77), x = run.slice(), s = Object.assign({}, run[me].s); if (k.includes('+10')) for (const j in s) s[j] += 10; if (WAY[k]) x[me] = { s, plan: WAY[k](me, c, r) };
      const o = K.play(i + 9, x, c), a = o.A[me], w = o.order[0]; add(q.win, k, a.place === 1 ? 1 : 0); add(q.top, k, a.place <= 3 ? 1 : 0);
      if (!WAY[k]) { add(q.who, w.id, 1); add(q.plan, w.plan, 1); q.n++; q.sec += w.fin; q.last += o.order[K.N - 1].fin; q.gap += o.order[2].fin - w.fin; q.one += o.order[1].fin - w.fin; q.over += o.ev.filter((e) => e.k === 'over').length; if (o.marks[8]) q.late += o.marks[8].indexOf(1) !== w.k; } } }
  return q; }
function body() { let vm = 0, hit = 0, near = 0; const o = K.create(5, K.field(3), C.make(9)); while (!o.end && o.t < 600) { o.step(1 / 60); for (const a of o.A) { vm = Math.max(vm, a.v); for (const b of o.A) if (a.k < b.k && !a.fin && !b.fin) { near++; if (Math.abs(a.x - b.x) < 0.45 && Math.abs(a.lat - b.lat) < 0.4) hit++; } } } return [vm, hit / near * 100]; }
function show(all) {
  const q = zero(); for (const p of all) for (const k in q) if (typeof q[k] === 'number') q[k] += p[k]; else for (const j in p[k]) q[k][j] = (q[k][j] || 0) + p[k][j];
  const pc = (x, d) => Math.round((x || 0) / d * 1000) / 10, out = {}, n = q.n, [vm, hit] = body();
  for (const k in WAY) { out[k] = pc(q.win[k], N); console.log(k.padEnd(14, '　') + '1着 ' + out[k] + '%　3着まで ' + pc(q.top[k], N) + '%'); }
  console.log(`1着 ${(q.sec / n).toFixed(1)}秒・最後 ${(q.last / n).toFixed(1)}秒　1着と2着の差 ${(q.one / n).toFixed(2)}秒・3着との差 ${(q.gap / n).toFixed(2)}秒　抜く回数 ${(q.over / n).toFixed(0)}　残り375mの先頭とちがう子が勝つ ${pc(q.late, n)}%　最高 ${vm.toFixed(2)}m/秒　体が重なる ${hit.toFixed(2)}%`);
  console.log('全員が自分で決めた時の1着', K.WHO.map((w) => w[0] + ' ' + pc(q.who[w[0]], n) + '%').join('・'), '　作戦', K.PK.map((k) => K.PLAN[k] + ' ' + pc(q.plan[k], n) + '%').join('・'));
  let ok = true; const need = (c, t) => { if (!c) { ok = false; console.log('  × ' + t); } }, both = out['適性と道を見る（見える半分）'], fixed = Math.max(out['いつも 逃げる'], out['いつも 待つ'], out['いつも 追いこむ']), sh = K.WHO.map((w) => pc(q.who[w[0]], n));
  need(both - fixed >= 4, 'いつも同じ作戦でも勝ててしまう'); need(both >= out['適性だけ見る'] + 1.5, '適性に合わせるだけで足りてしまう'); need(both >= out['道だけ見る（見える半分）'] + 1.5, '道を見るだけで足りてしまう'); need(both >= 14 && both <= 22, '考えた時の勝ちやすさが目安から外れた'); need(out['両方＋ステータス+10'] >= both + 15, '力をつけても、勝ちやすくならない'); need(out['道が全部見えたら'] >= both - 1, '見えない所に意味がない'); need(out['でたらめ'] >= 6, 'でたらめだと、ほとんど勝てない');
  need(Math.min(...sh) >= 8 && Math.max(...sh) <= 17, '勝つ子がかたよっている'); need(q.sec / n > SEC[0] && q.last / n < SEC[1], '時間が目安から外れた');
  console.log(ok ? 'OK' : 'だめな所あり'); process.exitCode = ok ? 0 : 1; }
if (process.env.PART) { const [a, b] = process.env.PART.split('/').map(Number); process.send(part(a, b)); process.disconnect(); }
else { const J = Math.max(1, Math.min(4, os.cpus().length)), all = []; for (let j = 0; j < J; j++) fork(__filename, [N], { env: Object.assign({}, process.env, { PART: j + '/' + J }) }).on('message', (m) => { all.push(m); if (all.length === J) show(all); }); }
