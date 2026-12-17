// 学びの6つの決まりを、全科目の問いと講で測る（2026-12-17）。
//   ひびき「とわかで 人物とか年代はそんな大事ではないことがある。内容が」「学習体験とテスト、期末テストなどすべての体験において良い影響を与えるようにしたい。その構成が必要。」
//   6つの決まり：①思い出す ②間をあける ③中身で問う ④なぜでつなぐ ⑤初めての場面で使う ⑥休む・眠る（METHOD.md「学びの6つの決まり」）。
//   ②⑥と①の講の終わりの問いは app.js のしくみ（復習の間隔・眠りの知らせ）なので、ここでは問いと講の中身で測れる③④⑤を数える。
// 使い方：univ フォルダで  node tools/learn.js            … 全科目の合計と、科目ごとの表（次の版まで入れて：これから始める学生が見るもの）
//                          node tools/learn.js --now      … いまの版だけ（data/ed/ を読まない）
//                          node tools/learn.js las190     … その科目（id）だけ
//                          --list をつけると、③で人物・年代を問うと数えた問いを出す
// 数えるもの（講の問い＝u.qs と LA_JA.q、期末だけの初見の問い＝u.fx と LA_JA.fx。英語と日本語）：
//   ③ 人物年代 … 答えが人の名前か年で、問いが「だれ・いつ」を聞くもの、または選択肢の3つ以上が年のもの（低いほどよい。年そのものの計算・物語の登場人物も数えるので 0 にはならない）
//   ③ 最長     … 正解が選択肢でいちばん長い問い（低いほどよい。でたらめなら25%）
//   ④ なぜ     … 講の問いに「なぜ」（答えの理由）がある割合
//   ④ 今       … 「今につなぐ」（LA_FMT.now / nowj）がある講の割合
//   ⑤ 場面     … 講の問いのうち、人・場面・例を出して使わせる問い（quality.js の APP と同じ見方）の割合
//   ⑤ 初見     … 読む講1つあたりの、期末だけの初見の問いの数
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), NOW = process.argv.includes('--now'), LIST = process.argv.includes('--list');
const ARGS = process.argv.slice(2).filter(a => !a.startsWith('--'));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;
[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]).filter(s => !NOW || !s.includes('/ed/'))
  .forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
const W = ctx.window, J = W.LA_JA || {}, F = W.LA_FMT || {};
const all = []; Object.values(W.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => { if (s && s.units && !all.some(x => x.id === s.id)) all.push(s); })));

const YEAR = /(^|[^\d,.])(1[0-9]{3}|20[0-9]{2})(s|年)?($|[^\d,%])|\b\d{1,2}(st|nd|rd|th) century|\bBCE?\b|世紀|紀元前|年代/;
const PERS = /\b(?!The\b|A\b|An\b|In\b)[A-Z][a-zà-ÿ'’\-]+(\s(de|da|van|von|ibn|al-)?\s?[A-Z][a-zà-ÿ'’\-]+)+|[ァ-ヶー]+・[ァ-ヶー]+|^[A-Z][a-z]+$/;
const QWHO = /^(who|whom|whose)\b|\bwho (wrote|said|invented|discovered|founded|proposed|coined|first|was|is credited|introduced|argued|named|built|created|developed|published|described|mediated|gave|showed|found|asked|suggested|called)|\bwhich (philosopher|scientist|author|writer|thinker|economist|person|president|poet|ruler|mathematician|astronomer|king|queen|emperor|psychologist|researcher|historian|leader|composer|artist)\b|誰|だれ|どの人物|人物は|何という人|の名前は|学者は|者は？/i;
const QWHEN = /\b(in )?what year\b|\bwhich year\b|\bwhen (did|was|were|is|has|had)\b|^when\b|\bsince when\b|\b(what|which|in which) (century|decade)\b|\baround when\b|何年|いつ|何世紀|どの世紀|どの年|何年代|どの時代/i;
const APP = /^(A|An|Your|Mina|Suppose|Imagine|If|You|Someone|Two|In a (class|debate|meeting))\b|\b(which (map|example|case|choice|plan|option|sentence|claim|reading)|should (it|she|he|they|you|the)|best (explains|describes|choice|reading)|what should|which is the best)|[.!][”"’]? [A-Z][^?]*\?|^(?!(What|Who|Why|How|Which|When|Where)\b)[A-Z][a-z]+(’s|'s)? (says|asks|claims|worries|thinks|moves|plans|sleeps|company)\b/;
const recall = (q, a, bad) => {
  const opts = [a].concat(bad || []).map(String), A = String(a);
  if (QWHEN.test(q) && YEAR.test(A)) return true;
  if (opts.filter(o => YEAR.test(o)).length >= 3 && YEAR.test(A)) return true;
  return QWHO.test(q) && PERS.test(A);
};
const longest = (a, bad) => { const b = Array.isArray(bad) ? bad : [bad]; if (!b.length) return null; const L = [a, ...b].map(s => String(s).length); return L[0] > Math.max(...L.slice(1)); };

const T = { q: 0, rc: 0, ln: 0, lq: 0, qs: 0, why: 0, app: 0, u: 0, now: 0, fx: 0 }, rows = [];
for (const sj of all) {
  if (ARGS.length && !ARGS.includes(sj.id)) continue;
  const us = sj.units.filter(u => u.kind === 'read' && (u.qs || []).length); if (!us.length) continue;
  const c = { q: 0, rc: 0, ln: 0, lq: 0, qs: 0, why: 0, app: 0, u: us.length, now: 0, fx: 0 };
  const one = (q, a, bad, where) => { c.q++; if (recall(q, a, bad)) { c.rc++; if (LIST) console.log(`${sj.id}\t${where}\t${q} || ${a}`); } const r = longest(a, bad); if (r !== null) { c.lq++; if (r) c.ln++; } };
  for (const u of us) {
    const j = J[u.id] || {}, f = F[u.id] || {};
    (u.qs || []).forEach((x, i) => { one(x.q, x.a, x.bad, u.id + ' q' + i); c.qs++; if (x.why) c.why++; if (APP.test(x.q)) c.app++; });
    (u.fx || []).forEach((x, i) => { one(x.q, x.a, x.bad, u.id + ' x' + i); c.fx++; });
    (j.q || []).forEach((x, i) => x && one(x[0], x[1], x[2], u.id + ' q' + i + ' ja'));
    (j.fx || []).forEach((x, i) => x && one(x[0], x[1], x[2], u.id + ' x' + i + ' ja'));
    if (f.now || f.nowj) c.now++;
  }
  Object.keys(T).forEach(k => T[k] += c[k]); rows.push([sj.id, c]);
}
const P = (a, b) => b ? Math.round(1000 * a / b) / 10 : 0;
const line = c => [P(c.rc, c.q) + '%', P(c.ln, c.lq) + '%', P(c.why, c.qs) + '%', P(c.now, c.u) + '%', P(c.app, c.qs) + '%', Math.round(10 * c.fx / c.u) / 10];
if (!LIST) {
  console.log(['科目', '③人物年代↓', '③最長↓', '④なぜ', '④今', '⑤場面', '⑤初見/講'].join('\t'));
  rows.forEach(([id, c]) => console.log([id, ...line(c)].join('\t')));
}
console.log(`\n全${rows.length}科目（${NOW ? 'いまの版' : '次の版まで'}、問い ${T.q}・講 ${T.u}）`);
const L = line(T);
console.log(`③ 人物・年代を問う ${L[0]}（${T.rc}問）  ③ 正解がいちばん長い ${L[1]}（でたらめで25%）`);
console.log(`④ なぜ ${L[2]}  ④ 今につなぐ ${L[3]}  ⑤ 場面の問い ${L[4]}  ⑤ 期末の初見 ${L[5]}問/講`);
