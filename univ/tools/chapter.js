#!/usr/bin/env node
/* 1章＝約25分の形（js/chapter.js）がそろっているかを数える（2026-12-23）。使い方：node tools/chapter.js data/ed/las160-ch-2027-03.js
   見るもの：全部の講に 場面・予想・途中の確認2つ・場面の答え・お手本・問い3つ・書く課題 が日本語と英語である／場面は日本語320字まで／
   正解がいちばん長い問い・いちばん短い問いの割合（3択なので、でたらめなら33%。40%を超えたら ✗）／予想の正解の番号が半分より多く同じ所にない（予想の選択肢は書いた順に出る）。中身が正しいかは数えられないので、人か別の目で解いて確かめる */
const path = require('path'), f = process.argv[2]; if (!f) { console.error('ファイルを指定してください'); process.exit(2); }
const M = {}; global.TW_EDP = () => {}; global.TW_EDF = (id, ed, m) => { for (const k in m) M[k] = Object.assign({}, M[k], m[k]); }; require(path.resolve(f));
let ng = 0; const bad = m => { ng++; console.log('✗ ' + m); };
for (const [L, s] of [['日本語', 'j'], ['英語', '']]) {
  let n = 0, lo = 0, sh = 0, sc = 0; const pos = {};
  for (const [u, d] of Object.entries(M)) {
    const g = k => d[k + s], ck = Object.values(g('ck') || {}), us = g('us') || {}, qs = ck.concat(us.pr || []);
    if (!(g('sc') || []).length || !(g('fin') || []).length || !g('pre') || ck.length !== 2 || !us.ex || (us.pr || []).length !== 3 || (us.w || []).length !== 4) bad(`${u} ${L}：足りないものがある`);
    const len = (g('sc') || []).reduce((a, x) => a + x[1].length, 0); sc += len; if (s && len > 320) bad(`${u} 場面 ${len}字`);
    if (Object.keys(d.ck || {}).join() !== Object.keys(d.ckj || {}).join()) bad(`${u} 確認の場所が日本語と英語でちがう`);
    const at = g('pre') && (/\d/.exec(g('pre')[2]) || [])[0]; pos[at] = (pos[at] || 0) + 1;
    qs.forEach(([, a, b]) => { n++; const l = b.map(x => x.length); if (a.length > Math.max(...l)) lo++; if (a.length < Math.min(...l)) sh++; });
  }
  const p = x => Math.round(x / n * 100); console.log(`${L}：${Object.keys(M).length}講・問い${n}・場面 平均${Math.round(sc / Object.keys(M).length)}字・正解が最長 ${p(lo)}%・最短 ${p(sh)}%`);
  if (Math.max(...Object.values(pos)) > Object.keys(M).length / 2) bad(`${L}：予想の正解の番号がかたよっている ${JSON.stringify(pos)}`);
  if (p(lo) > 40 || p(sh) > 40) bad(L + '：長さで正解がわかる');
}
console.log(ng ? `✗ ${ng}` : '✓ そろっている'); process.exit(ng ? 1 : 0);
