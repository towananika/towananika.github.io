#!/usr/bin/env node
/* 選択肢の見破り検査（2026-12-13 ひびき「選択肢って明らかに違うものは排除されるから、内容が分からなくても答えが分かるっていうのがある」）。
   中身を知らなくても答えが選べてしまう問いを見つける：
   ① 長さ：正解だけ長い／短い（ほかの最長の1.3倍超・平均の1.6倍超・最短の0.6倍未満）
   ② 言い切り：まちがいだけが「必ず・だけ・全く・一切・絶対・すべて・決して」（正解には無い）
   ③ ヒント語：正解にだけ「この講」「適切」などの言い方
   使い方：node tools/choice-check.js review/eco310/index.html   （const D = {...pool:[{q,o,c}]} の形）
           node tools/choice-check.js <問いの JSON 配列 [{q,o,c}]>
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
if (require.main === module) {
  const f = process.argv[2], s = fs.readFileSync(f, 'utf8');
  const m = s.match(/const D = (\{.*\});\n/);
  const P = m ? JSON.parse(m[1]).pool : JSON.parse(s);
  const r = check(P);
  r.forEach(x => console.log(x.i + '\t' + x.why.join('・') + '\t' + x.q));
  console.log(`${r.length} / ${P.filter(p => !p.ox).length} 問が見破られやすい`);
  process.exitCode = Math.min(r.length, 1);
}
module.exports = { check };
