// ユニバース25：記録との照合と「もしも」の表づくり
//   node play/tools/universe25-sim.js check        記録と合うか（合わなければ終了コード1）
//   node play/tools/universe25-sim.js table [回数]  もしもの表 → play/universe25/v1/table.js（4つに分けて同時に動かす）
const U = require('../universe25/v1/sim.js'), fs = require('fs'), path = require('path'), { fork } = require('child_process');
const STARTS = [315, 560, 736, 1588], ACTS = ['young', 'space', 'exit', 'clean'], CAUSES = ['social', 'germ'], AFTER = 3000;
const med = a => { a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; }, q = (a, p) => { a = a.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * p))]; };
function opts(k) { const o = {}; ACTS.forEach((a, i) => { if (k >> i & 1) o[a] = 1; }); return o; }
function past(seed, cause, start, p) { const s = new U.Sim(seed, cause, p).run(start); return start === 1588 ? s.fitEnd() : s; }
function one(base, seed, k) {
  const s = base.clone(seed).act(opts(k)), start = s.day;
  const end = start + AFTER; let peak = 0, low = 1e9; while (s.day < end && s.mice.length) { s.step(); if (s.N > peak) peak = s.N; }
  if (!s.mice.length) return { dead: s.day, peak };
  const t = s.stats(); // 生きのこった＝おわりの日に、子を産めるメスと、ここ60日に育った子がいる
  return t.fertile > 0 && s.lastGood > s.day - 60 ? { alive: t.n, peak } : { doomed: 1, dead: null, peak };
}
if (process.argv[2] === 'work') {
  const [, , , cause, start, n, pj] = process.argv, p = pj ? JSON.parse(pj) : undefined, res = {}, base = [];
  for (let i = 0; i < +n; i++) base.push(past(1000 + i, cause, +start, p));
  for (let k = 0; k < 16; k++) { if (cause === 'social' && k & 8) { res[k] = res[k - 8]; continue; } // 育ち説では掃除は効かない（計算の決まり）
    const r = base.map((b, i) => one(b, 9000 + i * 17 + k, k));
    const al = r.filter(x => x.alive), de = r.filter(x => x.dead);
    res[k] = [Math.round(100 * al.length / r.length), de.length ? med(de.map(x => x.dead)) : 0, de.length ? q(de.map(x => x.dead), .05) : 0, de.length ? q(de.map(x => x.dead), .95) : 0, al.length ? med(al.map(x => x.alive)) : 0, med(r.map(x => x.peak))]; }
  process.send({ key: cause + start, res });
} else if (process.argv[2] === 'table') {
  const n = process.argv[3] || '100', out = process.argv[4], pj = process.argv[5], jobs = []; CAUSES.forEach(c => STARTS.forEach(s => jobs.push([c, s]))); const T = {}; let run = 0;
  const next = () => { const j = jobs.pop(); if (!j) { if (!run) { const js = '/* 作ったもの: node play/tools/universe25-sim.js table ' + n + '（手で直さない）。[生きのこった%, 絶滅した日の中央値, 5%, 95%, 生きのこりの匹数, いちばん多い時] */\nvar U25_TABLE = ' + JSON.stringify({ n: +n, after: AFTER, acts: ACTS, t: T }) + ';\n'; fs.writeFileSync(out || path.join(__dirname, '../universe25/v1/table.js'), js); for (const k in T) console.log(k, JSON.stringify(T[k])); } return; }
    run++; const c = fork(__filename, ['work', j[0], j[1], n].concat(pj ? [JSON.stringify(JSON.parse(pj)[j[0]])] : [])); c.on('message', m => { T[m.key] = m.res; }); c.on('exit', () => { run--; next(); }); };
  for (let i = 0; i < 4; i++) next();
} else if (process.argv[2] === 'robust') { // 記録に同じくらい合う別の数でも、同じ結論になるか
  const a = { surv: .97, mature: 45, h: 20, sk: .6 }, A = [
    ['social', {}], ['social', { ...a, conc: .0592, litter: 5, roleA: 1.2, c0: 2200, c1: 1331, wear: .01477, am: 7.58e-6, bm: .0094, af: 2.93e-6, bf: .00884 }],
    ['social', { ...a, conc: .0484, litter: 5, roleA: .977, c0: 1966, c1: 1286, wear: .01807, am: 8.64e-6, bm: .01023, af: 2.27e-6, bf: .00834 }],
    ['social', { ...a, conc: .0592, litter: 5, roleA: 1.2, c0: 1855, c1: 1008, wear: .01615, am: 6.45e-6, bm: .00984, af: 1.98e-6, bf: .00837 }],
    ['germ', {}], ['germ', { c0: 1438, tau: 145.6, am: 1.145e-5, bm: .00893, af: 1.59e-6, bf: .0093 }], ['germ', { conc: .0361, litter: 5, surv: .97, mature: 50, c0: 1418, tau: 122.4, am: 3.45e-6, bm: .01034, af: 8.77e-7, bf: .00968 }]];
  const n = +(process.argv[3] || 6), only = process.argv[4];
  A.forEach(([c, d], i) => { if (only !== undefined && +only !== i) return; const p = { ...U.P[c], ...d }, o = [];
    for (const [s, ks] of [[560, [4, 2]], [736, c === 'germ' ? [4, 8] : [4, 2]], [1588, [0, 1, 5]]]) { const B = []; for (let j = 0; j < n; j++) B.push(past(3000 + j, c, s, p));
      for (const k of ks) { const r = B.map((b, j) => one(b, 50 + j, k)), al = r.filter(x => x.alive).length, de = r.filter(x => x.dead).map(x => x.dead); o.push(s + ' ' + (Object.keys(opts(k)).join('+') || 'none') + ' ' + al + '/' + n + (de.length ? ' d' + med(de) : '')); } }
    console.log(c, i, o.join(' | ')); });
} else {
  let bad = 0;
  for (const c of CAUSES) { const S = []; for (let i = 0; i < 30; i++) S.push(new U.Sim(500 + i, c)); console.log('\n' + c);
    for (const [d, n, src] of U.RECORD) { S.forEach(s => s.run(d)); const a = S.map(s => s.N), m = med(a), ok = d === 1588 || Math.abs(Math.log((m + 1) / (n + 1))) < .45; if (!ok) bad++; console.log('Day', d, '記録', n, src, ' 計算', m, '(' + q(a, .05) + '〜' + q(a, .95) + ')', ok ? '' : '×');
      if (d === 736 && c === 'social') console.log('  ひきこもりの割合 記録「あとに生まれた半分の大半」 計算', Math.round(100 * med(S.map(s => { const t = s.stats(); return t.alone / s.mice.length; }))) + '%');
      if (d === 1331) console.log('  平均年齢 記録776 計算', Math.round(med(S.map(s => s.stats().avg)))); if (d === 1444) console.log('  メスの割合 記録82% 計算', Math.round(100 * med(S.map(s => { const t = s.stats(); return t.f / (t.f + t.m); }))) + '%'); }
    console.log('最後に育った子 記録 約600 計算', med(S.map(s => s.lastGood)), ' 最後の妊娠 記録 約920 計算', med(S.map(s => s.lastConc)));
    // 使っていない記録で確かめる：Marsden 1972 が後半に小さな群れを新しい部屋へ移しても、もどらなかった
    let back = 0; for (let i = 0; i < 40; i++) { const s = new U.Sim(700 + i, c).run(900); s.mice = s.mice.sort((a, b) => a.id - b.id).filter((x, j) => j % Math.floor(s.mice.length / 16) === 0).slice(0, 16); s.N = s.mice.length; s.germ = 0; s.noRemove = true; const b = s.births; s.run(1500); if (s.births - b > 40) back++; }
    console.log('Day 900 に16匹を新しい部屋へ → 群れがもどった', back + '/40（記録：もどらなかった）'); }
  process.exit(bad ? 1 : 0);
}
