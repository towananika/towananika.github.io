#!/usr/bin/env node
/* まちがいの選択肢の種類（2026-12-22 ひびき「回答で、正解不正解を分析して、パターンと傾向がわかるかもしれない。完全に間違った選択肢もあれば、ちょっと微妙なものもあるから」）。
   種類は1文字：g 逆（向き・大小を反対に）・k 混ざり（近くのほかの知識や問いの答えと取りちがえ）・e 言いすぎ（いつも・だけ・まったく）・
   h 半分（一部は合う。数・範囲・条件がちがう）・o 思いこみ（ありそうだが、講の中身とちがう）・x 離れた（中身を少し知っていれば外せる）。x のほかは「惜しい」。
   読んで付ける（文字の近さで機械が分けるのは、2026-12-22 に試して当たらなかった）。
   置き場所 data/mk.js：TW_MK[講id] = '4字のハッシュ＋種類' をつないだ文字列。選択肢の文から引くので、版や順番が変わっても使える。英語は同じ番号の日本語と同じ種類。
   使い方：node tools/miss-kinds.js <科目id> [版]              まだ種類のない問いを番号つきで出す（版を書かないと、すべての版）
           node tools/miss-kinds.js <科目id> [版] --add=<ファイル>   出した順に、1問1語（例 gkx）で書いたファイルを足す
           node tools/miss-kinds.js --stat                     科目ごとの、種類のついた割合 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'data/mk.js');
const ARG = process.argv.slice(2), add = (ARG.find(a => a.startsWith('--add=')) || '').slice(6), [id, ed] = ARG.filter(a => !a.startsWith('--'));
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;
[...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1])
  .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
ctx.document = undefined; vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/miss.js'), 'utf8'), ctx);
if (fs.existsSync(OUT)) vm.runInContext(fs.readFileSync(OUT, 'utf8'), ctx);
const MK = ctx.TW_MK = ctx.TW_MK || {}, { hash, kindOf } = ctx.TW_MS;
const subs = []; Object.values(ctx.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => { if (s && s.units && !subs.some(x => x.id === s.id)) subs.push(s); })));
function qsOf(s) {
  const vs = [{ units: s.units, ja: ctx.LA_JA || {}, ed: s.ed || '2026-12' }], out = [], seen = new Set();
  Object.entries((ctx.TW_ED || {})[s.id] || {}).forEach(([e, v]) => { if (v.units) vs.push({ units: v.units, ja: v.ja || {}, ed: e }); });
  vs.forEach(v => { if (ed && v.ed !== ed) return; v.units.forEach(u => [['qs', 'q'], ['fx', 'fx']].forEach(([a, b]) => (u[a] || []).forEach((q, i) => {
    const j = ((v.ja[u.id] || {})[b] || [])[i], bad = j && Array.isArray(j[2]) ? j[2] : q.bad; if (!Array.isArray(bad) || !bad.length) return;
    const k = u.id + '|' + (j ? j[0] : q.q) + '|' + bad.join('|'); if (seen.has(k)) return; seen.add(k);
    out.push({ u: u.id, q: j ? j[0] : q.q, a: j ? j[1] : q.a, bad, en: j && Array.isArray(q.bad) && q.bad.length === bad.length ? q.bad : null }); }))); });
  return out;
}
if (ARG.includes('--stat')) {
  subs.forEach(s => { const b = qsOf(s).flatMap(q => q.bad.map(x => kindOf(q.u, x))), n = b.filter(Boolean).length; if (n) console.log(`${s.id}\t${n} / ${b.length}\t${Math.round(n / b.length * 100)}%`); });
} else {
  const s = subs.find(x => x.id === id); if (!s) { console.error('科目がない：' + id); process.exit(1); }
  const todo = qsOf(s).filter(q => q.bad.some(b => !kindOf(q.u, b)));
  if (!add) todo.forEach((q, i) => console.log(`${i} ${q.q} ○${q.a} ${q.bad.map((b, k) => '①②③④⑤'[k] + b).join('')}`));
  else {
    const w = fs.readFileSync(add, 'utf8').trim().split(/\s+/); if (w.length !== todo.length) { console.error(`数が合わない：問い ${todo.length}・種類 ${w.length}`); process.exit(1); }
    let n = 0; const put = (u, t, c) => { if (kindOf(u, t)) return; MK[u] = (MK[u] || '') + hash(t) + c; n++; };
    todo.forEach((q, i) => { if (w[i].length !== q.bad.length || /[^gkehox]/.test(w[i])) { console.error('種類がおかしい', i, w[i], q.bad.length); process.exit(1); } });
    todo.forEach((q, i) => q.bad.forEach((b, k) => { put(q.u, b, w[i][k]); if (q.en) put(q.u, q.en[k], w[i][k]); }));
    fs.writeFileSync(OUT, `/* まちがいの選択肢の種類（tools/miss-kinds.js が書く。手で直さない）。js/miss.js が自己分析を開いた時だけ読む */\nwindow.TW_MK = ${JSON.stringify(MK).replace(/","/g, '",\n"')};\n`);
    console.log(`${n} 個の選択肢を足した`);
  }
}
