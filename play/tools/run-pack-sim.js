// 光の駅伝（8人・1500m）のつり合いを確かめる。本番の計算（light/run/pack.js・course.js）をそのまま使う。node play/tools/run-pack-sim.js [回数=300]
'use strict';
const C = require('../light/run/course.js'), K = require('../light/run/pack.js'), N = +process.argv[2] || 300;
if (process.env.SET) eval(process.env.SET); // つり合いをさがす時だけ
const WAY = { 'でたらめ': (k, c, r) => K.PK[Math.floor(r() * 3)], '全員 逃げる': () => 'lead', '全員 待つ': () => 'follow', '全員 追いこむ': () => 'late', '適性だけ見る': (k) => K.suit(k), '道だけ見る（見える半分）': (k, c) => K.suit(k, c, { fit: false }), '適性と道を見る（見える半分）': (k, c) => K.suit(k, c), '道が全部見えたら': (k, c) => K.suit(k, c, { all: 1 }) };
const SEC = [252, 300]; // 1着の下、最後の上（秒）。大学女子1500mの決勝は1着 256〜262秒（関東インカレ 2022・2023・2025）
{
const win = {}, cut = {}; for (const k in WAY) win[k] = cut[k] = 0; let sec = 0, last = 0, n = 0, late = 0, who = {}, byp = {}, over = 0, gap = 0, vm = 0, hit = 0, near = 0;
for (let i = 0; i < N; i++) { const c = C.make(i * 7 + 3), r = K.rng(i + 77), me = K.WHO.slice(0, 4).map(() => K.roll(r)), foe = K.rivals(i * 13 + 5);
  for (const k in WAY) { const o = K.play(i + 9, me.map((s, q) => ({ s, plan: WAY[k](q, c, r) })).concat(foe), c), w = o.winner(), t = o.A.map((a) => a.fin).sort((a, b) => a - b); win[k] += w.team === 0; n++; sec += t[0]; last += t[K.N - 1]; who[w.first] = (who[w.first] || 0) + 1; byp[o.A[w.first].plan] = (byp[o.A[w.first].plan] || 0) + 1; gap += t[K.N - 1] - t[0]; over += o.ev.filter((e) => e.k === 'over').length; if (o.marks[8]) { late += o.marks[8].indexOf(1) >> 2 !== w.team; } } }
{ const o = K.create(5, K.WHO.map((w, i) => ({ s: K.roll(K.rng(i + 3)), plan: w[1] })), C.make(9)); while (!o.end && o.t < 600) { o.step(1 / 60); for (const a of o.A) { vm = Math.max(vm, a.v); for (const b of o.A) if (a.k < b.k && !a.fin && !b.fin) { near++; if (Math.abs(a.x - b.x) < 0.45 && Math.abs(a.lat - b.lat) < 0.4) hit++; } } } }
const pc = (x, d) => Math.round(x / d * 100), out = {}; for (const k in WAY) { out[k] = pc(win[k], N); console.log(k.padEnd(14, '　') + out[k] + '%'); }
console.log(`1着 ${(sec / n).toFixed(1)}秒・最後 ${(last / n).toFixed(1)}秒（差 ${(gap / n).toFixed(1)}秒）　抜く回数 ${(over / n).toFixed(0)}　残り375mの先頭とちがう組が勝つ ${pc(late, n)}%　最高 ${vm.toFixed(2)}m/秒　体が重なる ${(hit / near * 100).toFixed(2)}%`);
console.log('1着の子の作戦', K.PK.map((k) => K.PLAN[k] + ' ' + pc(byp[k] || 0, n) + '%').join('・'), '　わが組で1着', K.WHO.slice(0, 4).map((w, i) => w[0] + ' ' + pc(who[i] || 0, n) + '%').join('・'));
let ok = true; const need = (c, t) => { if (!c) { ok = false; console.log('  × ' + t); } }, both = out['適性と道を見る（見える半分）'], fixed = Math.max(out['全員 逃げる'], out['全員 待つ'], out['全員 追いこむ']);
need(both - fixed >= 8, 'いつも同じ作戦でも勝ててしまう'); need(both >= out['適性だけ見る'] + 2, '適性に合わせるだけで足りてしまう'); need(both >= out['道だけ見る（見える半分）'] + 2, '道を見るだけで足りてしまう'); need(both <= 62, '考えれば必ず勝てる'); need(out['道が全部見えたら'] >= both - 1, '見えない所に意味がない'); need(out['でたらめ'] >= 12, 'でたらめだと、ほとんど勝てない'); need(sec / n > SEC[0] && last / n < SEC[1], '時間が目安から外れた');
console.log(ok ? 'OK' : 'だめな所あり'); process.exitCode = ok ? 0 : 1;
}
