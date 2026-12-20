// ひかりのこ（play/light/light.js）の試し。node play/tools/light-sim.js [人数]
// 作戦（かたよりを埋める／1色だけ）× 応援の上手さで、1季節（10日）を何度も遊ばせ、手ごたえを数字で見る。
// 合格の目安（終了コード0）：
//   上手（埋める・応援70%）：ふつうの日の勝ち 85%以上、眠り灯を最初の挑戦でしずめる 55〜90%
//   1色だけ（応援70%）：眠り灯を最初の挑戦でしずめる 35%以下（色をまぜる意味がある）
//   応援なし（埋める・0%）：眠り灯を最初の挑戦でしずめる 30%以下（見て押す意味がある）
const L = require('../light/light.js');
const N = +process.argv[2] || 400;

function pickActs(g, plan) {
  const off = L.offers(g).slice();
  const out = [];
  for (let n = 0; n < 3; n++) {
    let best = 0, bs = -1e9;
    off.forEach((a, i) => {
      const c = g.rgb.map((v, k) => v + a.d[k]);
      const s = plan === 'mono' ? a.d[0] * 10 + L.total(a.d) : -Math.max(...c) + Math.min(...c) * 2 + L.total(a.d);
      if (s > bs) { bs = s; best = i; }
    });
    out.push(off[best].id); for (let k = 0; k < 3; k++) g.rgb[k] += off[best].d[k]; off.splice(best, 1);
  }
  for (const id of out) { const a = L.ACTS.find((x) => x.id === id); for (let k = 0; k < 3; k++) g.rgb[k] -= a.d[k]; }
  return out;
}
function pickFriends(g, plan) {
  if (plan === 'mono') return ['akari', 'shion'];
  const sum = g.rgb.slice(), ids = [];
  for (let n = 0; n < 2; n++) {
    const low = sum.indexOf(Math.min(...sum));
    const f = L.FRIENDS.find((x) => x.c === low && !ids.includes(x.id));
    ids.push(f.id); const fr = L.friendRgb(f, g.day, g.season); for (let k = 0; k < 3; k++) sum[k] += fr[k];
  }
  return ids;
}
function season(plan, cheer, r) {
  const g = L.newGame('test', Math.floor(r() * 1e9) + 1);
  let normalW = 0, normalN = 0, bossTries = 0, firstBoss = null, turns = [];
  for (let guard = 0; guard < 40 && g.season === 1; guard++) {
    L.grow(g, pickActs(g, plan));
    const fr = pickFriends(g, plan), b = L.battleStart(g, fr);
    while (!b.over) L.step(b, r() < cheer);
    turns.push(b.turn);
    if (b.boss) { bossTries++; if (firstBoss === null) firstBoss = b.won; } else { normalN++; if (b.won) normalW++; }
    L.finish(g, b, fr);
  }
  return { normal: normalW / Math.max(1, normalN), firstBoss: !!firstBoss, calmed: g.season > 1, bossTries, turns };
}
function run(plan, cheer) {
  const r = L.rng(12345 + Math.round(cheer * 100) + plan.length);
  let nw = 0, fb = 0, cal = 0, tries = 0, t = [];
  for (let i = 0; i < N; i++) { const s = season(plan, cheer, r); nw += s.normal; fb += s.firstBoss; cal += s.calmed; tries += s.bossTries; t.push(...s.turns); }
  t.sort((a, b) => a - b);
  return { normal: nw / N, firstBoss: fb / N, calmed: cal / N, tries: tries / N, turnsMed: t[t.length >> 1] };
}
const pct = (x) => Math.round(x * 100) + '%';
const rows = [['埋める・応援70%', 'fill', 0.7], ['埋める・応援40%', 'fill', 0.4], ['埋める・応援0%', 'fill', 0], ['1色だけ・応援70%', 'mono', 0.7]];
const res = {};
for (const [name, plan, ch] of rows) {
  const x = run(plan, ch); res[name] = x;
  console.log(`${name}\tふつうの日の勝ち ${pct(x.normal)}\t眠り灯 初回 ${pct(x.firstBoss)}\tしずめた ${pct(x.calmed)}\t眠り灯の挑戦 平均${x.tries.toFixed(1)}回\t1戦の手数 中央${x.turnsMed}`);
}
const ok = res['埋める・応援70%'].normal >= 0.85 && res['埋める・応援70%'].firstBoss >= 0.55 && res['埋める・応援70%'].firstBoss <= 0.9
  && res['1色だけ・応援70%'].firstBoss <= 0.35 && res['埋める・応援0%'].firstBoss <= 0.3;
console.log(ok ? '合格' : '不合格（light.js の P や数を直す）');
process.exit(ok ? 0 : 1);
