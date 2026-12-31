// 仮の遊び手で、好みを当てられるかを測る。node mygf/tools/sim.js [人数]
// くらべる相手：くじで選んだ16人の勝ちぬき戦（15回。残りの人は出ない）。遊び手は迷う（答えに揺れがある）。
const T = require('../taste.js'), { PEOPLE } = require('../people.js');
const X = PEOPLE.map(p => p.x), N = +process.argv[2] || 400;
const K = +process.argv[3] || 1.5; // 答えのはっきりさ（小さいほど迷う）
let s = 7; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const g = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
const R = { ours: [0, 0], cup: [0, 0] }; let ax = 0, axN = 0;
for (let k = 0; k < N; k++) {
  const w = X[0].map(() => 1.3 * g()), u = X.map(x => x.reduce((a, v, j) => a + v * w[j], 0) + g());
  const ord = u.map((_, i) => i).sort((a, b) => u[b] - u[a]);
  const pick = (a, b) => +(rnd() < 1 / (1 + Math.exp(-K * (u[a] - u[b]))));
  const log = []; for (let i = 0; i < T.TOTAL; i++) { const [a, b] = T.next(X, log, rnd); log.push([a, b, pick(a, b)]); }
  const r = T.result(X, log), q = ord.indexOf(r.rank[0]); R.ours[0] += q === 0; R.ours[1] += q < 3;
  r.axes.forEach((a, i) => { if (a.level === 2) { axN++; ax += Math.sign(a.w) === Math.sign(w[i]); } });
  let c = X.map((_, i) => [rnd(), i]).sort((a, b) => a[0] - b[0]).map(p => p[1]).slice(0, 16);
  while (c.length > 1) { const d = []; for (let i = 0; i < c.length; i += 2) d.push(pick(c[i], c[i + 1]) ? c[i] : c[i + 1]); c = d; }
  const q2 = ord.indexOf(c[0]); R.cup[0] += q2 === 0; R.cup[1] += q2 < 3;
}
const pc = v => Math.round(100 * v / N) + '%';
console.log(`この遊び  1番を当てた ${pc(R.ours[0])}  本当の上位3人に入った ${pc(R.ours[1])}`);
console.log(`勝ちぬき戦 1番を当てた ${pc(R.cup[0])}  本当の上位3人に入った ${pc(R.cup[1])}`);
console.log(`「はっきり」と出た特徴の向きが正しい ${Math.round(100 * ax / axN)}%（1人あたり ${(axN / N).toFixed(1)}個）`);
process.exit(R.ours[1] / N >= 0.75 && R.ours[1] / N >= R.cup[1] / N - 0.03 && ax / axN >= 0.9 ? 0 : 1);
