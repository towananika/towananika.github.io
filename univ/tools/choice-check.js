#!/usr/bin/env node
/* 選択肢の見破り検査（2026-12-13 ひびき「選択肢って明らかに違うものは排除されるから、内容が分からなくても答えが分かるっていうのがある」）。
   中身を知らなくても答えが選べてしまう問いを見つける：
   ① 長さ：正解だけ長い／短い（ほかの最長の1.3倍超・平均の1.6倍超・最短の0.6倍未満）
   ② 言い切り：まちがいだけが「必ず・だけ・全く・一切・絶対・すべて・決して」（正解には無い）
   ③ ヒント語：正解にだけ「この講」「適切」などの言い方
   使い方：node tools/choice-check.js review/eco310/index.html   （const D = {...pool:[{q,o,c}]} の形）
           node tools/choice-check.js <問いの JSON 配列 [{q,o,c}]>
           node tools/choice-check.js --rank [科目id]            ④ 長さの順位（2026-12-28）：正解が何番目に長いかを、科目と版ごとに数える
             「2番目に長いのを選ぶ」のように、1つの順位を選びつづけるだけで4割をこえて当たる科目に ← を付ける（4択なら、でたらめは25%）
   出力：番号・理由・問い。終了コードは見つかった数（0＝なし） */
const fs = require('fs');
const ABS = /必ず|だけ|全く|まったく|一切|絶対|すべて|決して|常に|いつも/;
const HINT = /この講|適切|ともに|場合による|こともある/;
function check(P) {
  const out = [];
  P.forEach((p, i) => {
    if (!p || !Array.isArray(p.o) || p.o.length < 3 || p.ox) return;
    const L = p.o.map(o => String(o).length), a = L[p.c], oth = L.filter((_, j) => j !== p.c);
    const mx = Math.max(...oth), mn = Math.min(...oth), avg = oth.reduce((x, y) => x + y, 0) / oth.length, why = [];
    if (a > mx * 1.3 || a > avg * 1.6) why.push('正解だけ長い');
    if (a < mn * 0.6) why.push('正解だけ短い');
    const absW = p.o.filter((o, j) => j !== p.c && ABS.test(o)).length;
    if (!ABS.test(p.o[p.c]) && absW >= 2) why.push('まちがいだけ言い切り×' + absW);
    if (HINT.test(p.o[p.c]) && !p.o.some((o, j) => j !== p.c && HINT.test(o))) why.push('正解だけヒント語');
    if (why.length) out.push({ i, why, q: p.q });
  });
  return out;
}
// ④ 正解の長さの順位。qs = [{ a, bad }]。返すのは、いつも k 番目に長いものを選んだ時に当たる割合（同じ長さが並ぶ時は等分）
function ranks(qs) {
  const r = [0, 0, 0, 0]; let n = 0;
  qs.forEach(({ a, bad }) => {
    if (!Array.isArray(bad) || bad.length !== 3) return;
    const L = [a, ...bad].map(x => String(x).length), s = L.slice().sort((x, y) => y - x), same = L.filter(x => x === L[0]).length; n++;
    s.forEach((x, k) => { if (x === L[0]) r[k] += 1 / same; });
  });
  return { n, p: r.map(x => n ? x / n : 0) };
}
function rankAll(id) {
  const path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..'), ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} } });
  ctx.window = ctx.self = ctx;
  [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1])
    .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
  const subs = new Map(); Object.values(ctx.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => { if (s && s.units && !subs.has(s.id)) subs.set(s.id, s); })));
  subs.forEach(s => {
    if (id && s.id !== id) return;
    const vs = Object.entries((ctx.TW_ED || {})[s.id] || {}).filter(([, v]) => v.units).map(([ed, v]) => ({ ed, units: v.units, ja: v.ja || {} })).sort((a, b) => a.ed < b.ed ? -1 : 1);
    vs.push({ ed: s.ed || '2026-12', units: s.units, ja: ctx.LA_JA || {} });
    vs.forEach(v => {
      const en = v.units.flatMap(u => u.qs || []), ja = v.units.flatMap(u => ((v.ja[u.id] || {}).q || []).filter(Boolean).map(x => ({ a: x[1], bad: x[2] })));
      [['日本語', ja], ['英語', en]].forEach(([name, qs]) => { const r = ranks(qs); if (r.n >= 20) console.log([s.id, v.ed, name, r.n + '問', r.p.map((x, k) => `${k + 1}番目 ${Math.round(x * 100)}%`).join(' ')].join('\t') + (Math.max(...r.p) > 0.4 ? '\t←' : '')); });
    });
  });
}
if (require.main === module && process.argv[2] === '--rank') rankAll(process.argv[3]);
else if (require.main === module) {
  const f = process.argv[2], s = fs.readFileSync(f, 'utf8');
  const m = s.match(/const D = (\{.*\});\n/);
  const P = m ? JSON.parse(m[1]).pool : JSON.parse(s);
  const r = check(P);
  r.forEach(x => console.log(x.i + '\t' + x.why.join('・') + '\t' + x.q));
  console.log(`${r.length} / ${P.filter(p => !p.ox).length} 問が見破られやすい`);
  process.exitCode = Math.min(r.length, 1);
}
module.exports = { check, ranks };
