// ユニバース25：1匹ずつ生きるネズミの計算をためす
//   node play/tools/universe25-life.js cage          ふつうの飼育かごの事実と合うか（合わなければ終了コード1）。数を決めてよいのは、ここだけ
//   node play/tools/universe25-life.js room [回] [日]  大きな部屋を何回も動かし、論文の記録とならべる（合わせるためには使わない）
//   node play/tools/universe25-life.js sweep [組] [日] [出す先.json]  仮に決めた数をいっぺんに変え、かごの事実に合う組だけを大きな部屋で動かす（滅びる組・続く組の割合を見る。約1時間）
//   node play/tools/universe25-life.js snap ／ pack sweep.json room.json   ページに置く snap/ と runs.js を作る（life.js を変えたら作り直す）
const L = require('../universe25/life.js'), { fork } = require('child_process'), os = require('os');
if (process.env.U25P) Object.assign(L.P, JSON.parse(process.env.U25P));
const med = a => { a = a.slice().sort((x, y) => x - y); return a.length ? a[a.length >> 1] : NaN; }, mean = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), D = L.TPD;
const CAGE = { side: 0.3, walls: 1, cellsPer: 1, colsPer: 2, levels: 1, grid: 2, cap: 300, clean: 7, boxCap: 15 };
function cageOf(seed, m, f, age, o) { const w = new L.World({ ...CAGE, seed, ...o }); for (let i = 0; i < m + f; i++) { const j = w.add({ born: -age * D, fem: i < f ? 1 : 0, pl: 0, w: i < f ? 18 : 21, soc: 0.85, care: 0.6 }); w.bio[j] = age; } w.count(); return w; }
function away(w, keep, age) { for (let k = 0; k < w.n; k++) { const i = w.list[k]; if (w.alive[i] && !keep.has(w.id[i]) && w.act[i] !== L.ACT.pup && w.age(i) >= age) w.kill(i, 'moved'); } }
function breed(n, females, days) { // かごで子をとる（育った子は出す）
  const r = { size: [], first: [], gap: [], born: 0, wean: 0 };
  for (let s = 0; s < n; s++) { const w = cageOf(100 + s, 1, females, 48), keep = new Set(Array.from({ length: 1 + females }, (_, i) => i + 1)); const last = {}; w.ev = []; let b = 0;
    w.onDay = x => { r.born += x.last.births; r.wean += x.last.weaned; for (const e of x.ev) if (e[0] === 'birth') { const i = e[1]; if (last[i] === undefined) r.first.push(48 + x.t / D - 20); else r.gap.push(x.t / D - last[i]); last[i] = x.t / D; r.size.push(x.born0[i]); } x.ev = []; away(x, keep, 21); }; w.run(days); }
  return r;
}
function cagePart(part) {
  let bad = 0; const say = (name, v, lo, hi, src, dig = 1) => { const ok = v >= lo && v <= hi; if (!ok) bad++; console.log((ok ? '○ ' : '× ') + name + '：' + v.toFixed(dig) + '（' + lo + '〜' + hi + '、' + src + '）'); };
  if (part === 0) { const A = breed(90, 1, 160);
  say('1回に生まれる子（生きて）', mean(A.size), 4.6, 5.9, 'BALB/cJ 平均5.2：Silver'); say('はじめて身ごもる日齢（まん中）', med(A.first), 49, 66, '約8週：Silver'); say('つぎの出産までの日', med(A.gap), 21, 40, '産後すぐ身ごもる＋乳で最大7日のびる：Silver'); say('1組のかごで乳ばなれまで育つ％', 100 * A.wean / A.born, 60, 88, 'マウス全体の目安。C57では1匹の母で4日目までに36%を失う：Brajon 2021', 0);
  const B = breed(90, 2, 160); say('年上の子がいるかごで、ふえる子の死（ポイント）', 100 * (A.wean / A.born - B.wean / B.born), 1, 9, '2〜7ポイント：Morello 2020'); }
  if (part === 1) { let sl = 0, n = 0, na = 0, da = 0, eat = 0; for (let s = 0; s < 10; s++) { const w = cageOf(300 + s, 0, 4, 60); w.run(3); for (let t = 0; t < 5 * D; t++) { const f0 = w.food.slice(0, 300); w.tick(); for (let k = 0; k < w.n; k++) { const i = w.list[k], z = w.act[i] === L.ACT.sleep; n++; if (z) sl++; else w.night ? na++ : da++; if (w.food[i] > f0[i]) eat += w.food[i] - f0[i] + 0.017; } } }
    say('1日にねむる・休む時間', 24 * sl / n, 10, 15, 'マウスの目安 12〜13時間'); say('起きている時間のうち夜の％', 100 * na / (na + da), 60, 80, '夜行性', 0); say('1日に食べる g', eat / (n / D), 3, 5, '目安 約4g'); }
  if (part === 2) { let fi = 0, h = 0, top = 0, dom = 0, sub = 0, c = 0; for (let s = 0; s < 6; s++) { const w = new L.World({ seed: 400 + s, side: 2.19, walls: 4, cellsPer: 1, colsPer: 3, levels: 1, grid: 10, cap: 100, clean: 0 }); for (let i = 0; i < 30; i++) { const j = w.add({ born: -70 * D, fem: 0, pl: Math.floor(w.r() * 100), w: 24, soc: 0.85, care: 0.7 }); w.bio[j] = 70; } const win = {}; w.ev = []; let f = 0, hn = 0; for (let t = 0; t < 19 * D; t++) { w.tick(); if (w.night) { hn += 0.1; for (const e of w.ev) if (e[0] === 'fight') { f++; win[e[1]] = (win[e[1]] || 0) + 1; } } w.ev = []; }
      fi += f; h += hn; const v = Object.values(win).sort((a, b) => b - a); top += v[0] / f / 6; const id = Object.keys(win).sort((a, b) => win[b] - win[a]); dom += id.slice(0, 5).reduce((a, i) => a + w.xP[i], 0); sub += id.slice(-10).reduce((a, i) => a + w.xP[i], 0) / 2; }
    say('オス30匹の部屋のけんか（夜の1時間に）', fi / h, 6, 60, '1,230回÷38時間＝32：Williamson 2016。計算では6分のうちの続けざまを1回と数えるので少なめでよい', 0); say('いちばん強いオスの勝ちの割合（%）', 100 * top, 8, 60, '順位ができ、上の数匹に集まる', 0); say('強いオスのにおいつけ ÷ 弱いオス', dom / Math.max(0.1, sub), 2, 1e9, '強いオスは床じゅう、弱いオスは2〜4か所：Desjardins 1973', 1); }
  if (part === 3 || part === 4) { const f = part === 3 ? 1 : 0, a = []; for (let s = 0; s < 25; s++) { const w = cageOf(500 + s, f ? 0 : 4, f ? 4 : 0, 48, { keepDead: 10 }); w.run(1500); w.dead.forEach(d => a.push(d.age)); } say((f ? 'メス' : 'オス') + 'の寿命（まん中、日）', med(a), f ? 700 : 527, f ? 802 : 758, 'BALB/cByJ ' + (f ? 757 : 707) + '：Yuan 2009', 0); }
  if (part === 5) { // 早く母から離された娘は、母としてどうか
    const kid = day => { let born = 0, we = 0, mt = []; for (let s = 0; s < 60; s++) { const w = cageOf(700 + s, 1, 1, 60); let got = 0; w.onDay = x => { for (let k = 0; k < x.n && !got; k++) { const i = x.list[k]; if (x.alive[i] && x.act[i] === L.ACT.pup && x.fem[i] && x.age(i) >= day) { x.wean(i, day < 17); got = x.id[i]; for (let q = 0; q < x.n; q++) { const j = x.list[q]; if (j !== i && x.alive[j]) x.kill(j, 'moved'); } } } }; w.run(120); if (!got || w.n !== 1) continue; const d = w.list[0], w2 = cageOf(900 + s, 1, 1, 60), i2 = 0; const k2 = w2.list[0]; w2.soc[k2] = w.soc[d]; w2.care[k2] = w.care[d]; w2.vS[k2] = w.vS[d]; w2.conf[k2] = w.conf[d]; mt.push(w2.matern(k2)); const keep = new Set([1, 2]); w2.onDay = x => { born += x.last.births; we += x.last.weaned; away(x, keep, 21); }; w2.run(120); } return [mean(mt), we / Math.max(1, born)]; };
    const e = kid(14), n = kid(20); say('14日で離した娘の母らしさ ÷ 20日', e[0] / n[0], 0.5, 0.98, '早く離すと、母としての世話がへる（BALB/c）：Kikusui 2005', 2); console.log('   （その娘の子が育つ％ ' + Math.round(100 * e[1]) + ' と ' + Math.round(100 * n[1]) + '）'); }
  if (part === 6) { // ふつうのかごで3代つづけても、人づきあい（ネズミづきあい）と世話の力が落ちていかない
    let P = Array.from({ length: 40 }, () => null), first = 0; const q = a => mean(a.map(o => o.soc + o.care));
    for (let g = 1; g <= 3; g++) { const N = []; P.forEach((p, s) => { const w = cageOf(1000 * g + s, 1, 1, 60); if (p) for (const k in p) w[k][w.list[0]] = p[k]; if (!p) first += (w.soc[0] + w.care[0]) / 40; w.onDay = x => { for (let k = 0; k < x.n; k++) { const i = x.list[k]; if (x.alive[i] && x.id[i] < 3 && x.t / D > 45) x.kill(i, 'moved'); } }; w.run(100); for (let k = 0; k < w.n; k++) { const i = w.list[k]; if (w.alive[i] && w.fem[i] && w.act[i] !== L.ACT.pup && w.age(i) > 50) { N.push({ soc: w.soc[i], care: w.care[i], vS: w.vS[i] }); break; } } }); P = Array.from({ length: 40 }, (_, i) => N[i % N.length]); }
    say('かごで3代つづけた娘の育ち ÷ はじめのネズミ', q(P) / first, 0.85, 1.15, 'ふつうの飼育では、代をかさねても子育てはこわれない', 2); }
  process.exit(bad);
}
function cage() { let bad = 0, left = 7; for (let i = 0; i < 7; i++) fork(__filename, ['part', i]).on('exit', c => { bad += c; if (!--left) { console.log(bad ? bad + 'つ合わない' : 'かごの事実とは全部合った'); process.exit(bad ? 1 : 0); } }); }
const REC = [[104, 20], [315, 620], [560, 2200], [736, 2056], [956, 1650], [1210, 690], [1444, 122], [1588, 27]];
function room(n, days) {
  const out = []; let next = 0, run = 0; const go = () => { while (run < Math.min(4, os.cpus().length) && next < n) { const c = fork(__filename, ['one', 1 + next++, days]); run++; c.on('message', m => out.push(m)); c.on('exit', () => { run--; go(); }); } if (!run && next >= n) done(); };
  const done = () => { out.sort((a, b) => a.seed - b.seed); require('fs').writeFileSync('/tmp/universe25-room.json', JSON.stringify(out.map(o => ({ seed: o.seed, peak: o.peak, pd: o.pd, end: o.end, last: o.last, lw: o.lw, q: Object.keys(o.h).filter(d => d % 25 === 0).map(d => o.h[d]) })))); console.log('日\t記録\t計算（まん中）\t低い〜高い'); for (const [d, v] of REC) { const a = out.map(o => o.h[d] || 0); if (d <= days) console.log(d + '\t' + v + '\t' + med(a) + '\t' + Math.min(...a) + '〜' + Math.max(...a)); } for (const o of out) console.log('seed', o.seed, 'いちばん多い', o.peak, 'Day', o.pd, ' 最後', o.end, 'Day', o.last, ' 最後に育った子 Day', o.lw, ' 秒', o.sec); }; go();
}
// 仮に決めた数（SRC の A）を、1/2〜2倍（こみ具合にひびく5つは 1/3〜3倍）でいっぺんに変える
function draw(seed) {
  const w = new L.World({ seed: 9000 + seed }), o = {}; for (let i = 0; i < 5; i++) w.r();
  for (const k in L.SRC) { if (L.SRC[k] !== 'A') continue; const wide = ['pass', 'jostle', 'hurt', 'infantM', 'infantF'].includes(k), f = Math.pow(wide ? 3 : 2, 2 * w.r() - 1), v = L.P[k];
    o[k] = k === 'attack' ? v + 2 * w.r() - 1 : k === 'cortDecay' ? Math.pow(v, 1 / f) : k === 'mem' ? 6 + Math.floor(11 * w.r()) : k === 'urineS' ? Math.min(0.95, v * f) : k === 'gomp' ? v * (0.75 + 0.5 * w.r()) : +(v * f).toPrecision(4); }
  return o;
}
function sweep(n, days, file) {
  const out = [], fs = require('fs'); let seed = 0, tried = 0, ok = 0, run = 0;
  const child = (args, P, cb) => { let m = null; const c = fork(__filename, args, { env: { ...process.env, U25P: JSON.stringify(P) }, silent: true }); c.on('message', x => m = x); c.on('exit', code => cb(code, m)); };
  const worker = () => { if (ok >= n) { if (!--run) done(); return; } const id = ++seed, P = draw(id); tried++;
    const next = k => { if (k > 2) { if (ok >= n) return worker(); ok++; return child(['one', id, days], P, (c, m) => { out.push({ P, ...m, h: Object.fromEntries(REC.map(([d]) => [d, m.h[d] || 0])), q: Object.keys(m.h).filter(d => d % 25 === 0).map(d => m.h[d]) }); fs.writeFileSync(file, JSON.stringify({ tried, ok, days, out })); console.log(id, 'いちばん多い', m.peak, 'Day', m.pd, '最後', m.end, 'Day', m.last, '最後の子', m.lw, m.sec + '秒'); worker(); }); } child(['part', [1, 2, 0][k]], P, c => c ? worker() : next(k + 1)); }; next(0); };
  const done = () => { const dead = out.filter(o => o.end < 10).length; console.log(tried + '組のうち、かごの事実に合った' + out.length + '組。Day ' + days + 'までに滅びた：' + dead + '組'); };
  run = Math.min(4, os.cpus().length); for (let i = 0; i < run; i++) worker();
}
// ページに置く途中の部屋（snap/）と、ほかの部屋の匹数（runs.js）。room.json・sweep.json は room と sweep の出したもの
const trim = l => l.length > 75 ? l.slice(0, 9).concat(l.slice(-66)) : l; // 一生の記録は、はじめの3つと新しい22こ
const SNAP = [100, 315, 560, 900, 1300, 1700];
function snap() { const fs = require('fs'), dir = __dirname + '/../universe25/snap/', w = new L.World({ seed: 7 }).enter(4), N = []; fs.mkdirSync(dir, { recursive: true }); for (const d of SNAP) { w.run(d); if (!w.N) break; const o = w.save(); o.log = o.log.map(trim); fs.writeFileSync(dir + d + '.json', JSON.stringify(o)); N.push([d, w.N]); console.log(d, w.N); fs.writeFileSync('/tmp/universe25-snap.json', JSON.stringify(N)); } }
function pack(sw, rm) { const fs = require('fs'), rd = f => JSON.parse(fs.readFileSync(f)), s = rd(sw), r = rd(rm); fs.writeFileSync(__dirname + '/../universe25/runs.js', '/* 作ったもの: node play/tools/universe25-life.js pack（手で直さない）。25日ごとの匹数 */\nwindow.U25RUNS=' + JSON.stringify({ days: s.days, tried: s.tried, snaps: rd('/tmp/universe25-snap.json'), room: r.map(o => o.q), sweep: s.out.map(o => o.q) }) + ';\n'); }
module.exports = { L, cageOf, breed, CAGE, draw };
const [, , mode, a1, a2, a3] = process.argv;
if (require.main === module) {
  if (mode === 'one') { const t0 = Date.now(), w = new L.World({ seed: +a1 }).enter(4), h = {}; let peak = 0, pd = 0, lw = 0; w.onDay = x => { const d = x.t / D; h[d] = x.N; if (x.N > peak) { peak = x.N; pd = d; } if (x.last.weaned) lw = d; }; w.run(+a2); process.send({ seed: +a1, h, peak, pd, lw, end: w.N, last: Math.floor(w.t / D), sec: Math.round((Date.now() - t0) / 1000) }); }
  else if (mode === 'part') cagePart(+a1);
  else if (mode === 'snap') snap(); else if (mode === 'pack') pack(a1, a2); else if (mode === 'sweep') sweep(+(a1 || 24), +(a2 || 1700), a3 || '/tmp/universe25-sweep.json'); else if (mode === 'room') room(+(a1 || 4), +(a2 || 1700)); else cage();
}
