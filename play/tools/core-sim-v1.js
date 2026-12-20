// 白の試作（play/light/core/core.js）の試し。node play/tools/core-sim-v1.js [回数]
// 3つの遊び方 × 4つの相手で何度も戦わせ、手ごたえを数字で見る（企画書「数字は3つだけ」のねらう勝ち方）。
// 合格の目安（終了コード0）：
//   見ているだけ（押さない）：勝ち 30%以下（どの相手でも）
//   ふつう（予告の75%に答える・ぴったり35%・白はすぐ使う）：勝ち 65〜92%、1戦の平均 90〜180秒
//   上手（全部に答える・ぴったり70%・白はためるのためにとっておく）：勝ち 95%以上
//   ため撃ち（上手と同じで、白をすぐ使う）より上手のほうが勝ちやすい or 速い（白の使いどきに意味がある）
const C = require('../light/core/v1/core.js');
const N = +process.argv[2] || 300;

function teamFor(foe) {
  // 白には赤・緑・青が1人ずつ要る。各色から、相手の得意な予告に答えられる子をえらぶ
  const f = C.FOES.find((x) => x.id === foe);
  return [0, 1, 2].map((c) => {
    const cs = C.ALLIES.filter((a) => a.c === c);
    return (cs.find((a) => f.fav.includes(a.best)) || cs[0]).id;
  });
}
function play(foe, style, seed) {
  const b = C.newBattle(foe, teamFor(foe), seed);
  const r = C.rng(seed * 13 + 7);
  const plan = new Map();
  const S = { watch: { ans: 0, per: 0, hold: false }, normal: { ans: 0.75, per: 0.35, hold: false }, rush: { ans: 1, per: 0.7, hold: false }, expert: { ans: 1, per: 0.7, hold: true } }[style];
  while (!b.over) {
    C.step(b);
    const tg = C.target(b);
    if (tg && tg.r.kind !== 'gather') {
      if (!plan.has(tg.r)) plan.set(tg.r, { go: r() < S.ans, at: r() < S.per ? (r() * 0.2 - 0.1) : (0.2 + r() * 0.5) });
      const p = plan.get(tg.r);
      if (p.go && tg.left <= p.at) {
        let i = b.team.findIndex((a) => a.hp > 0 && a.rest <= 0 && a.best === tg.r.kind);
        if (i < 0) i = b.team.findIndex((a) => a.hp > 0 && a.rest <= 0);
        if (i >= 0) C.press(b, i); else p.go = false;
      }
    }
    if (S.ans > 0 && C.canWhite(b)) {
      const g = b.rings.some((x) => x.kind === 'gather');
      const ratio = b.foe.hp / b.foe.max;
      if (!S.hold || g || ratio > 0.55) C.white(b);
    }
  }
  return C.result(b);
}

function evaluate(n) {
let ok = true;
const rows = [];
for (const f of C.FOES) {
  const row = { foe: f.name };
  for (const style of ['watch', 'normal', 'rush', 'expert']) {
    let w = 0, t = 0, rd = 0, it = 0, br = 0;
    const N = n;
    for (let i = 0; i < N; i++) { const res = play(f.id, style, i + 1); if (res.win) w++; t += res.time; rd += res.read; it += res.intents; br += res.broke; }
    row[style] = { win: w / N, time: t / N, read: rd / Math.max(1, it), broke: br / N };
  }
  rows.push(row);
  const fail = [];
  if (row.watch.win > 0.3) fail.push('見ているだけで勝ちすぎ');
  if (row.normal.win < 0.65 || row.normal.win > 0.92) fail.push('ふつうの勝ちが帯の外');
  if (row.normal.time < 90 || row.normal.time > 180) fail.push('ふつうの1戦の長さが帯の外');
  if (row.expert.win < 0.95) fail.push('上手でも負ける');
  if (!(row.expert.win > row.rush.win + 0.01 || row.expert.time < row.rush.time - 3)) fail.push('白をとっておく意味が出ていない');
  if (fail.length) { ok = false; row.fail = fail; }
}
return { ok, rows };
}
function show({ ok, rows }) {
for (const r of rows) {
  const f = (x) => `${Math.round(x.win * 100)}% ${Math.round(x.time)}秒`;
  console.log(`${r.foe}\t見るだけ ${f(r.watch)}\tふつう ${f(r.normal)}\tすぐ白 ${f(r.rush)}\t上手 ${f(r.expert)}（くずし ${r.expert.broke.toFixed(1)}回）${r.fail ? '\t× ' + r.fail.join('・') : ''}`);
}
console.log(ok ? '合格' : '不合格');
return ok;
}
if (require.main === module) process.exit(show(evaluate(N)) ? 0 : 1);
module.exports = { play, teamFor, evaluate, show };
