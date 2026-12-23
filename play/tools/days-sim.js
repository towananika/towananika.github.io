// 「大丈夫」の7日間（play/light/days/days.js）を画面なしで試す。使い方：node play/tools/days-sim.js [回数=4000]
// 確かめること：手がかりを読む人と、読まずに回す人で、はっきり差がつくか。セリフの欠けがないか。楽しいかはわからない。
'use strict';
const D = require('../light/days/days.js'), N = +process.argv[2] || 4000, A = ['run', 'with', 'talk', 'rest'];
let bad = 0; const need = (o, ks, w) => ks.forEach((k) => { if (!o || !o[k] || (Array.isArray(o[k]) && !o[k].length) || (k === 'word' && !(o[k].say && o[k].hit))) { bad++; console.log('欠け', w, k); } });
D.SCENES.fine.forEach((s, i) => need(s, ['y', 's', 'm', 'run', 'clue'], 'fine' + i));
for (const k of ['heart', 'body']) D.SCENES[k].forEach((s, i) => { need(s, A.concat(k === 'heart' ? ['word', 'echo', 'past'] : []), k + i); ['first', 'again'].forEach((v) => need(s[v], ['y', 's', 'm', 'clue'], k + i + v)); });
const know = (g, i) => g.words.find((w) => w.at === i) || 'none'; // 聞いた言葉は、合う所でひとりでにとどく
function play(pick, seed, cheer = know) {
  const g = new D.Game(seed), r = () => g.r(); g.dark = 0;
  while (g.scene) { g.dark = g.scene.dim ? g.dark + 1 : 0; const e = g.choose(pick(g, r)); if (!e.text) { bad++; console.log('文なし', e); } }
  for (let i = 0; i < 3; i++) g.cheer(cheer(g, i, r)); return g;
}
const rate = (pick, n, c) => { let w = 0; for (let i = 0; i < n; i++) w += play(pick, i * 7919 + 13, c).win(); return w / n; };
const pct = (x) => (100 * x).toFixed(0).padStart(3) + '%';
const read = (acc, bright = 'run') => (g, r) => g.scene.kind === 'fine' ? bright : (g.scene.kind === 'heart') === (r() < acc) ? 'talk' : 'rest';
// 見ない順番（6日ぶん 4^6 とおり）と、光だけで回すやり方（くすんで1〜3日目×明るい日）を全部ためす
const top = (list, n) => list.map(([k, p]) => [rate(p, 120), k, p]).sort((a, b) => b[0] - a[0]).slice(0, 30).map(([, k, p]) => [rate(p, n), k]).sort((a, b) => b[0] - a[0])[0];
const blind = [], light = [];
for (let c = 0; c < 4096; c++) { const q = [0, 1, 2, 3, 4, 5].map((i) => A[(c >> (2 * i)) & 3]); blind.push([q.join('→'), (g) => q[g.day - 1]]); }
for (const b of A) for (let c = 0; c < 64; c++) { const q = [0, 1, 2].map((i) => A[(c >> (2 * i)) & 3]); light.push([q.join('→') + '／明るい日 ' + b, (g) => g.scene.dim ? q[(g.dark - 1) % 3] : b]); }
const R = { p100: rate(read(1), N), p100w: rate(read(1, 'with'), N), p85: rate(read(0.85), N), p85w: rate(read(0.85, 'with'), N), dumb: rate(read(0.85), N, () => 'go'), p65: rate(read(0.65), N), rnd: rate((g, r) => A[Math.floor(r() * 4)], N), run: rate(() => 'run', N) };
const [bw, bq] = top(blind, N), [lw, lq] = top(light, N);
console.log('85%気づく人：いっしょに走る派', pct(R.p85w), '｜聞いた言葉がとどかない', pct(R.dumb));
console.log('全部気づく', pct(R.p100), '（いっしょに走る派', pct(R.p100w) + '）｜85%', pct(R.p85), '｜65%', pct(R.p65), '｜でたらめ', pct(R.rnd), '｜走るだけ', pct(R.run));
console.log('見ない最強', pct(bw), bq, '｜光だけ最強', pct(lw), lq);
const ok = [['セリフの欠けなし', bad === 0], ['85%気づく人は65〜90%', R.p85 >= 0.65 && R.p85 <= 0.9], ['見ない最強は50%以下', bw <= 0.5], ['光だけ最強は50%以下', lw <= 0.5], ['85%気づく人は、どの抜け道よりも20ポイント以上強い', R.p85 - Math.max(bw, lw) >= 0.2], ['走るだけでは勝てない', R.run <= 0.1]];
ok.forEach(([n, x]) => console.log(x ? 'OK' : 'NG', n)); process.exitCode = ok.every((x) => x[1]) ? 0 : 1;
