// 1講の学習量が基準に合うかを見る（2026-12-10 ひびき「どこ科目でも同じ１章では、勉強する量を同じくする」→ カード「約10分：本文600字前後・問い5問」）
// 基準は METHOD.md「1講の学習量の基準」。読む講（kind 'read'）だけを数える。
// 使い方：univ フォルダで  node tools/lecture-size.js            … すべての科目の平均
//                          node tools/lecture-size.js las255     … その科目の講ごと（科目の id か番号 'LAS 255'）
//                          --next をつけると、次の版（data/ed/）まで入れて測る（2026-12-19）
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const STD = { ja: [550, 650], jaX: 400, en: [200, 240], enA: [120, 160], enX: 150, q: 5, k: [2, 3] };   // enA：英語学科の A1・A2（読むのがおそいので語を減らし、時間を同じに）
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const NEXT = process.argv.includes('--next');
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;   // data/ed/ は TW_EDQ などをそのまま呼ぶので、window ＝ いちばん外
[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]).filter(s => NEXT || !s.includes('/ed/'))
  .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
const W = ctx.window, F = W.LA_FMT || {}, J = W.LA_JA || {};
const txt = v => [v].flat(3).filter(x => typeof x === 'string').join(' ');
const jaN = v => txt(v).replace(/\s/g, '').length, enN = v => txt(v).split(/\s+/).filter(Boolean).length;
function size(u) {
  const f = F[u.id] || {}, j = J[u.id];
  return { en: enN(u.text), enX: enN([f.b, f.s, f.pre, f.tr, f.now]), ja: j ? jaN(j.x) : null, jaX: j ? jaN([f.bj, f.sj, f.prej, f.trj, f.nowj]) : null, q: (u.qs || []).length, k: (f.k || []).length };
}
function check(s, easy) {   // 合わないところ
  const bad = [], en = easy ? STD.enA : STD.en;
  if (s.ja != null && (s.ja < STD.ja[0] || s.ja > STD.ja[1])) bad.push('本文 ' + s.ja + '字');
  if (s.ja != null && s.jaX > STD.jaX) bad.push('本文の外 ' + s.jaX + '字');
  if (s.en && (s.en < en[0] || s.en > en[1])) bad.push('英語 ' + s.en + '語');
  if (s.enX > STD.enX) bad.push('英語の本文の外 ' + s.enX + '語');
  if (s.q !== STD.q) bad.push('問い ' + s.q);
  if (s.k && (s.k < STD.k[0] || s.k > STD.k[1])) bad.push('大事な語 ' + s.k);
  return bad;
}
const want = process.argv.slice(2).find(a => !a.startsWith('--')), seen = new Set(), rows = [];
Object.values(W.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(sj => {
  if (seen.has(sj.id) || sj.xl) return; seen.add(sj.id);
  const us = (sj.units || []).filter(u => u.kind === 'read' && u.text); if (!us.length) return;
  if (want && want !== sj.id && want !== sj.code) return;
  const easy = /^A[12]/.test(sj.cefr || l.cefr || '');
  if (want) { us.forEach((u, i) => { const s = size(u), b = check(s, easy); console.log(`第${i + 1}講 本文 ${s.ja ?? '-'}字/${s.en}語 外 ${s.jaX ?? '-'}字/${s.enX}語 問い${s.q} 語${s.k}  ${b.length ? '✗ ' + b.join('・') : '✓'}`); }); return; }
  const ss = us.map(size), avg = k => { const v = ss.map(s => s[k]).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : '-'; };
  const ok = ss.filter(s => !check(s, easy).length).length;
  rows.push(`${(sj.code || sj.id).padEnd(9)} ${String(us.length).padStart(2)}講  本文 ${avg('ja')}字/${avg('en')}語  外 ${avg('jaX')}字  問い ${avg('q')}  基準どおり ${ok}/${us.length}`);
})));
if (!want) { console.log(`基準：本文 ${STD.ja.join('〜')}字（英語 ${STD.en.join('〜')}語）・本文の外 ${STD.jaX}字まで・問い ${STD.q}・大事な語 ${STD.k.join('〜')}`); console.log(rows.join('\n')); }
else if (!seen.has(want) && ![...seen].length) console.log('科目が見つからない：', want);
