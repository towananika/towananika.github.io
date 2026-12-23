// 科目の質を「名門100大学の授業＝100%」の物差しで測る（2026-12-11 ひびき「名門１００大学の授業を１として、そこへのレベルまで達するために改善させたい」
//   「とわなだいがくは、最高の学生にするのではなく、だれでも自分の能力開発がもっとも伸びる場所にしたい」→ カード「この順で進める」）。
// 物差しの説明と重みは METHOD.md「授業の物差し」。資料 https://claude.ai/artifact/XjkY7KrpwVAwJ7r7GQaH37
// 使い方：univ フォルダで  node tools/quality.js           … 全科目の%（低い順）とまとまりごとの平均
//                          node tools/quality.js las170    … その科目の項目ごと（科目の id か番号 'LAS 170'）
//                          node tools/quality.js --json    … 数字だけ
//                          --next をつけると、次の版（data/ed/ の 2027-01 版など）を入れて測る
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), NEXT = process.argv.includes('--next'), ARGS = process.argv.slice(2).filter(a => a !== '--next');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;   // data/ed/ は TW_EDQ をそのまま呼ぶので、window ＝ いちばん外
[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]).filter(s => NEXT || !s.includes('/ed/'))
  .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
const W = ctx.window, F = W.LA_FMT || {}, J = W.LA_JA || {};

// 項目と重み（合計 100）。100% の基準は名門の入門の授業（例：MIT 9.00SC＝講義・12回の討論・論文2本30%・試験60%）
const WT = { goal: 10, amt: 10, deep: 15, src: 5, think: 15, make: 10, exam: 10, fb: 10, grow: 15 };
const NAME = { goal: '学習目標', amt: '学ぶ量', deep: '内容の深さ', src: '出典', think: '考える問い', make: '書く課題', exam: '評価の確かさ', fb: '解説', grow: '一人ひとりの伸び' };
// 初めて見る場面で使う問い（応用）：場面から始まる・「どれを選ぶ／どうすべき」・2文以上の問い。「なぜ」は半分に数える（理解）
const APP = /^(A|An|Your|Mina|Suppose|Imagine|If|You|Someone|Two|In a (class|debate|meeting))\b|\b(which (map|example|case|choice|plan|option|sentence|claim|reading)|should (it|she|he|they|you|the)|best (explains|describes|choice|reading)|what should|which is the best)|[.!][”"’]? [A-Z][^?]*\?|^(?!(What|Who|Why|How|Which|When|Where)\b)[A-Z][a-z]+(’s|'s)? (says|asks|claims|worries|thinks|moves|plans|sleeps|company)\b/;
const HIGOAL = /\b(analy[sz]e|evaluate|compare|use|apply|design|create|write|argue|judge|assess|critique|build|solve|plan|distinguish|interpret|test|choose|decide|check|construct|calculate|estimate|identify)/i;

function measure(sj) {
  const us = (sj.units || []).filter(u => u.kind === 'read' && u.text); if (us.length < 10) return null;
  const qs = us.flatMap(u => (u.qs || []).map((q, i) => ({ q, u, i })));
  const n = us.length, nq = qs.length, qPer = nq / n;
  const app = qs.filter(x => APP.test(x.q.q)).length, why = qs.filter(x => !APP.test(x.q.q) && /\bwhy\b/i.test(x.q.q)).length;
  const expl = qs.filter(x => x.q.why || ((J[x.u.id] || {}).q || [])[x.i] && J[x.u.id].q[x.i][3]).length;   // 問いの「なぜ」の解説（英 q.why・日 LA_JA.q[i][3]）
  const fmt = us.filter(u => F[u.id]).length, tr = us.filter(u => F[u.id] && F[u.id].tr).length, tm = us.filter(u => F[u.id] && F[u.id].tm).length;   // tm＝書く課題の見本
  const avgW = us.reduce((a, u) => a + u.text.split(/\s+/).length, 0) / n;
  const goals = sj.goals || [], gHi = goals.filter(g => HIGOAL.test(g[0])).length;
  const srcOk = us.some(u => /\(\d{4}\)|et al|doi|ISBN|https?:|Checked \d{4}/.test(u.src || '')) || us.some(u => (u.refs || []).length);
  const finN = sj.finN || 12, fx = (sj.fx || []).length + us.reduce((a, u) => a + (u.fx || []).length, 0);   // fx＝期末だけの初見の問い
  // 講の課題（LA_FMT[講].hw、2026-12-12）：読む（原典・教科書）の分＋練習問題 × 1問の分（ふつう6）。読む分は本の長さから見積もる
  const hwOf = u => (F[u.id] || {}).hw, hwMin = h => !h ? 0 : (h.rd || []).reduce((a, r) => a + (+r[2] || 0), 0) + (h.px || []).length * (h.pm || 6);
  const hwAll = us.reduce((a, u) => a + hwMin(hwOf(u)), 0), hwTb = us.every(u => { const h = hwOf(u); return h && (h.rd || []).some(r => r[4] === 'src') && (h.rd || []).some(r => r[4] === 'tb') && (h.px || []).length >= 4; });
  const deepMat = !!(sj.deep || sj.cram) || us.some(u => u.more || hwOf(u));
  // 1 学習目標：3〜6 の目標が講と期末に結びつく（50）＋半分以上が「使う・分析する・作る」（50）
  const goal = goals.length >= 3 && goals.length <= 6 ? 50 + 50 * Math.min(1, gHi / goals.length / 0.5) : 25;
  // 2 学ぶ量：推定時間 ÷ 45 時間（3単位の講義だけの時間）。講＝10分＋問いが3より多い分、期末・練習＝1問1分、復習30分、まとめ・続きの節＝各60分
  const hrs = (n * (10 + Math.max(0, qPer - 3)) + finN * 2 + 30 + (sj.cram ? 60 : 0) + (deepMat ? 60 : 0) + hwAll) / 60;
  const amt = Math.min(100, hrs / 45 * 100);
  // 3 内容の深さ：物語1つ＝25、答え先＋まとめ（LA_FMT）で本文180語以上＝50、さらに続きの節・まとめ・課題＝＋25、教科書並み＝100（すべての講に 原典＋教科書の章＋練習4問以上 の課題）
  let lv = 1; if (fmt >= n && avgW >= 180) lv = 2; else if (us.some(u => (F[u.id] || {}).k)) lv = 1.5; if (deepMat) lv += 1; if (hwTb && fmt >= n) lv = 4;   // すべての講に 原典＋教科書＋練習があれば、講の本文の長さ（180語）にかかわらず教科書並み（2026-12-12。深さは読む教材がになう）
  const deep = lv * 25;
  // 4 出典：名前のある出典・確認日＝50、講ごとの出典リスト（u.refs）＝100
  const src = us.every(u => (u.refs || []).length) ? 100 : srcOk ? 50 : 0;
  // 5 考える問い：（応用＋なぜ×½）が問いの 30% で 100（名門の入門試験でも 93% が低い層：Momsen 2010）。点にならない「まず考えよう」があれば ＋10
  const think = Math.min(100, (app + 0.5 * why) / nq / 0.3 * 90 + (us.some(u => (F[u.id] || {}).pre) ? 10 : 0));
  // 6 書く課題：「ためしてみよう」がある＝20、見本と採点表で自分で確かめられる＝50、採点される（人か AI）＝100
  const make = tm >= n / 2 ? 50 : tr ? 20 : 0;
  // 7 評価の確かさ：期末がある 25 ＋ 30問以上 25 ＋ 問いの集まり（講の問い＋初見の問い）が期末の3倍 15 ＋ 期末だけの初見の問い（期末の数まで）35
  // 問いの集まり＝期末に出うる問い（講の問い＋期末だけの初見の問い fx）。練習問題（hw.px）は期末に出ないので数えない（2026-12-12）
  const exam = 25 + (finN >= 30 ? 25 : 0) + ((nq + fx) / finN >= 3 ? 15 : 0) + 35 * Math.min(1, fx / finN);
  // 8 解説：正誤・ポイント・本文の1文＝40 ＋ 問いの「なぜ」の割合×30 ＋ 書く課題への返し（見本）＝30
  const fb = 40 + 30 * expl / nq + (tm >= n / 2 ? 30 : 0);
  // 9 一人ひとりの伸び：毎講の小テスト・間をあけた復習・目標ごとの準備度・やり直し・事前テストの伸び（app.js にある仕組み。全科目に同じ）＝130
  const grow = 130;
  const parts = { goal, amt, deep, src, think, make, exam, fb, grow };
  const total = Object.entries(WT).reduce((a, [k, w]) => a + Math.min(100, parts[k]) * w, 0) / 100;
  return { code: sj.code || sj.id, id: sj.id, ...Object.fromEntries(Object.entries(parts).map(([k, v]) => [k, Math.round(v)])), total: Math.round(total), hrs: +hrs.toFixed(1), n, nq, app, why, expl, fx };
}

const want = ARGS[0], seen = new Set(), rows = [];
Object.values(W.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(sj => {
  if (seen.has(sj.id) || sj.xl) return; seen.add(sj.id);
  if (!sj.goals || /^(ENG|GEN)\b/.test(sj.code || '') || !sj.code) return;   // 英語学科の科目は別の物差し（今は教養・学科の科目だけ）
  const m = measure(sj); if (m) rows.push(m);
})));
if (want === '--json') console.log(JSON.stringify(rows));
else if (want) {
  const r = rows.find(x => x.id === want || x.code === want); if (!r) { console.log('科目が見つからない：', want); process.exit(1); }
  console.log(`${r.code}  合計 ${r.total}%（${r.n}講・問い${r.nq}・応用${r.app}・なぜ${r.why}・解説${r.expl}・初見${r.fx}・推定${r.hrs}時間＝しなくてもよい課題もふくむ。必ず通る時間は hours.js）`);
  Object.keys(WT).forEach(k => console.log(`  ${NAME[k].padEnd(8, '　')} ${String(r[k]).padStart(3)}%  重み ${WT[k]}  失っている点 ${(WT[k] * (100 - Math.min(100, r[k])) / 100).toFixed(1)}`));
} else {
  const avg = a => Math.round(a.reduce((s, x) => s + x.total, 0) / a.length);
  rows.sort((a, b) => a.total - b.total).forEach(r => console.log(`${r.code.padEnd(8)} ${String(r.total).padStart(3)}%  ` + Object.keys(WT).map(k => `${NAME[k]} ${r[k]}`).join(' · ')));
  const G = { '教養必修7': ['LA 105', 'LA 101', 'STA 110', 'SCI 101', 'PSY 101', 'HIS 101', 'PHI 101'] };
  console.log(`\n全 ${rows.length} 科目 平均 ${avg(rows)}%（${Math.min(...rows.map(r => r.total))}〜${Math.max(...rows.map(r => r.total))}）`);
  const g7 = rows.filter(r => G['教養必修7'].includes(r.code)); if (g7.length) console.log(`教養必修7 ${avg(g7)}% · LAS ${avg(rows.filter(r => /^LAS/.test(r.code)))}% · 韓日中 ${avg(rows.filter(r => /^(KOR|JPN|CHN)/.test(r.code)))}%`);
  console.log(`認定の線の案：70%以上 ${rows.filter(r => r.total >= 70).length} · 50〜69% ${rows.filter(r => r.total >= 50 && r.total < 70).length} · 50%未満 ${rows.filter(r => r.total < 50).length}`);
}
