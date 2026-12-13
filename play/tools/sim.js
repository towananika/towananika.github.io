// LIFE を自動で何百回も遊んで、壊れていないか確かめる。  node play/tools/sim.js [人数]
const L = require('../life/life.js');
const N = +process.argv[2] || 500;
const errs = [], titles = {}, used = {}, ages = [], evCounts = [];
for (let i = 1; i <= N; i++) {
  const s = L.newLife(i * 7919);
  let guard = 0, evs = 0;
  while (!s.dead && guard++ < 400) {
    L.run(s, 5);
    if (s.pending) {
      const ev = L.EV.find((e) => e.id === s.pending.id);
      if (!ev) { errs.push(`#${i} 未知のできごと ${s.pending.id}`); break; }
      used[ev.id] = (used[ev.id] || 0) + 1; evs++;
      const out = L.choose(s, Math.floor(Math.random() * ev.ch.length));
      if (!out) errs.push(`#${i} 結果文なし ${ev.id}`);
    }
    for (const k in s.st) if (!Number.isFinite(s.st[k]) || s.st[k] < 0 || s.st[k] > 100) errs.push(`#${i} 数値の壊れ ${k}=${s.st[k]}`);
  }
  if (!s.dead) errs.push(`#${i} 終わらない（age ${s.age}）`);
  JSON.parse(JSON.stringify(s)); // セーブできる形か
  const r = L.review(s);
  if (!Number.isFinite(r.score)) errs.push(`#${i} 採点の壊れ`);
  titles[r.title] = (titles[r.title] || 0) + 1; ages.push(s.age); evCounts.push(evs);
}
const avg = (a) => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
const never = L.EV.filter((e) => !used[e.id]).map((e) => e.id);
console.log(`人生 ${N} / エラー ${errs.length}`);
errs.slice(0, 10).forEach((e) => console.log('  ' + e));
console.log(`寿命 平均${avg(ages)} 最短${Math.min(...ages)} 最長${Math.max(...ages)} / 選択の数 平均${avg(evCounts)} 最少${Math.min(...evCounts)}`);
console.log('結末:', JSON.stringify(titles));
console.log(`できごと ${L.EV.length}種のうち 一度も出ない: ${never.join(', ') || 'なし'}`);
process.exit(errs.length || Object.keys(titles).length < 4 || never.length ? 1 : 0);
