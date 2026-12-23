// 科目の学習時間を数える（2026-12-23 ひびき「単位３は３ｘ１５時間の学習量を目標とする」「今はまだ、どの科目も単位付与にできない」）
// 決まりは METHOD.md「3単位＝45時間」。目標は 単位数 × 15 時間。数えるのは「必ず通る」時間だけ。しなくてもよい課題は、別の欄に出す（目標には入れない）。
// 使い方：univ フォルダで  node tools/hours.js            … 全科目（--next で次の版まで入れる）
//                          node tools/hours.js las160 --next … 講ごと
//                          node tools/hours.js --json --next … 数字だけ
// 時間は文字数からの計算（日本語 300字/分・クイズなどの問い 1問1分・途中の確認 0.5分・3行で書く 4分・期末 1問2分）。人が使って計った時間ではない。
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), ARGS = process.argv.slice(2), NEXT = ARGS.includes('--next'), JSONOUT = ARGS.includes('--json');
const want = ARGS.find(a => !a.startsWith('--')), PER_CR = 15;
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;
[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]).filter(s => NEXT || !s.includes('/ed/'))
  .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
const F = ctx.LA_FMT || {}, J = ctx.LA_JA || {};
const flat = x => (x && typeof x === 'object' ? Object.values(x).flatMap(flat) : [x]).filter(y => typeof y === 'string').join(' ');
const len = (x, ja) => { const s = flat(x); return ja ? s.replace(/\s/g, '').length / 300 : s.split(/\s+/).filter(Boolean).length / 150; };   // 分

function unit(u) {
  const f = F[u.id] || {}, j = J[u.id], ja = !!j, p = k => f[ja ? k + 'j' : k], ck = Object.values(p('ck') || {}), us = p('us'), sc = p('sc');
  const read = len([ja ? j.x : u.text, p('b'), p('s'), p('pre'), p('tr'), p('now')], ja) + (sc ? len([sc, p('fin'), ck], ja) + ck.length * 0.5 : 0);
  const quiz = (u.qs || []).length, use = us ? len([us.ex, us.pr, (us.w || [])[0]], ja) + (us.pr || []).length + 4 : 0;
  const hw = p('hw') || f.hw || {}, rd = hw.rd || [];
  // 週の形（wkj、2026-12-23 js/week.js）：章・練習・週のクイズ。試作で、まだ合格の条件ではないので別に出す
  const wk = f.wkj ? f.wkj.it.reduce((a, it) => a + it.st.reduce((n, [k, ...r]) => n + len(r, true) + (k === 'q' ? 1 : k === 'o' ? 2 : k === 'w' ? 4 : k === 'quiz' ? r[0].length : 0), 0), 0) : 0;
  return { core: read + quiz + use, wk, read, quiz, use, px: (hw.px || []).length * (hw.pm || 6), rd: rd.reduce((a, r) => a + (+r[2] || 0), 0) };
}
const seen = new Set(), rows = [];
Object.values(ctx.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(sj => {
  if (seen.has(sj.id) || sj.xl || sj.soon) return;
  const us = (sj.units || []).filter(u => u.kind === 'read' && u.text); if (us.length < 10) return;   // 語学の聞く・話す講は、文字数で数えられないので出さない
  seen.add(sj.id);
  const v = us.map(unit), sum = k => v.reduce((a, x) => a + x[k], 0), fin = (sj.finN || 12) * 2, goal = (sj.credits || 3) * PER_CR;
  rows.push({ id: sj.id, code: sj.code || sj.id, n: us.length, credits: sj.credits || 3, goal, core: (sum('core') + fin) / 60, px: sum('px') / 60, rd: sum('rd') / 60, v, us });
})));
if (want) {
  const r = rows.find(x => x.id === want || x.code === want); if (!r) { console.log('科目が見つからない：', want); process.exit(1); }
  r.v.forEach((x, i) => console.log(`第${i + 1}講 必ず通る ${x.core.toFixed(0)}分（読む ${x.read.toFixed(0)}・クイズ ${x.quiz}・使う ${x.use.toFixed(0)}）${x.wk ? ` ＋ 週の章・練習・クイズ ${x.wk.toFixed(0)}分（試作・まだ必須ではない）` : ''} ／ 自由：練習 ${x.px}分・外の読み物 ${x.rd}分`));
  console.log(`${r.code}（${r.credits}単位）必ず通る ${r.core.toFixed(1)}時間 / 目標 ${r.goal}時間 ＝ ${Math.round(r.core / r.goal * 100)}%  ／ 自由：練習 ${r.px.toFixed(1)}時間・外の読み物 ${r.rd.toFixed(1)}時間`);
} else if (JSONOUT) console.log(JSON.stringify(rows.map(({ v, us, ...r }) => r)));
else {
  rows.sort((a, b) => b.core / b.goal - a.core / a.goal);
  rows.forEach(r => console.log(`${r.code.padEnd(9)} ${r.n}講  必ず通る ${r.core.toFixed(1).padStart(4)}時間 / ${r.goal} ＝ ${String(Math.round(r.core / r.goal * 100)).padStart(3)}%   自由：練習 ${r.px.toFixed(1).padStart(4)}・外の読み物 ${r.rd.toFixed(1).padStart(4)}`));
  const avg = k => (rows.reduce((a, r) => a + r[k], 0) / rows.length).toFixed(1);
  console.log(`\n${rows.length}科目：必ず通る 平均 ${avg('core')}時間、目標に届いた科目 ${rows.filter(r => r.core >= r.goal).length}。自由の課題まで全部すると 平均 ${(+avg('core') + +avg('px') + +avg('rd')).toFixed(1)}時間`);
}
