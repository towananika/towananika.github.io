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
//   ③ 研究暗記 … 「〇〇の研究でわかったことは？」「その調査で何％？」のように、研究・出典の中身や数字を覚えているかだけを聞く問い
//               （問いの文に場面・材料・引用がなく、なぜ・どう使うも聞かないもの。低いほどよい。2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
//               （問いの文が2文以上で、前の文に材料があるものも数えない）--rote をつけると、その問いを出す
//   ③ 順番     … 「4つの手順の2つめは？」「〇〇の順番は？」のように、手順・決まりの番号や順番を覚えているかだけを聞く問い（2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」）。
//               場面を出して「次にすること」を考えさせる問いは数えない。低いほどよい。--order をつけると、その問いを出す
//   ③ 中身なし … 日本語の問いのうち、問いの文だけでは何の話か分からないもの（「彼は何を見つけた？」「2つ目の見方は？」「大きな教えは？」「この研究で何人？」）。低いほどよい。
//               2026-12-27 本人「問いが、外から見てもわかるようなものにしなきゃ」。講の外（前の講を思い出す・今日の復習・期末）でも出るため。--bare をつけると、その問いを出す
//   ③ 見破り   … 中身を知らなくても選択肢だけで答えが分かる問い（tools/choice-check.js と同じ見方：正解だけ長い・短い、まちがいにだけ「必ず・だけ・always・only」など）。低いほどよい
//   ④ なぜ     … 講の問いに「なぜ」（答えの理由）がある割合
//   ④ 今       … 「今につなぐ」（LA_FMT.now / nowj）がある講の割合
//   ⑤ 場面     … 講の問いのうち、人・場面・例を出して使わせる問い（quality.js の APP と同じ見方）の割合
//   ⑤ 初見     … 読む講1つあたりの、期末だけの初見の問いの数
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), NOW = process.argv.includes('--now'), LIST = process.argv.includes('--list'), ROTE = process.argv.includes('--rote'), ORDER = process.argv.includes('--order'), BARE = process.argv.includes('--bare');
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
// ③ 研究暗記（2026-12-21）：研究・出典をさして、その中身・数字・呼び名だけを聞く問い。場面・材料（引用や「〜と書いた」）・なぜ／どう使うがあれば数えない
const SRC = '(stud(y|ies)|experiments?|research|researchers|surveys?|analys[ie]s|trials?|review|report|paper|polls?|census|book|chapter|article|essay|letter|speech|guide|guidance|page)';
const R_EN = [
  new RegExp('\\bwhat did (the |this |that |their |his |her |these |those |[A-Z][\\w’\'.-]+(’s|\'s)? )?(\\d{4} )?([\\w-]+ ){0,3}' + SRC + '\\b', 'i'),
  /\bwhat did [A-Z][\w’'-]+( and [A-Z][\w’'-]+)?( [A-Z][\w’'-]+)? (find|show|discover|call|name|argue|say|claim|conclude|propose|suggest|notice|observe|report|write|mean|predict|measure|test|ask|count|see|learn|record|compare)\b/,
  new RegExp('\\b(in|from|during) (the|this|that|a|an|their|[A-Z][\\w’\'-]+(’s|\'s)) ([\\w’\'–-]+ ){0,5}' + SRC + '\\b[^?]*\\b(what|which|how many|how much|how long|who|how often|how did)\\b', 'i'),
  /\baccording to (?!the (lecture|text|reading|lesson)\b)(?!this (lecture|text|reading|lesson|course)\b)[^?]*\b(what|which|how many|how much|how long|how often|who)\b/i,
  /\bwhat (term|name|word|label)\b[^?]*\b(did|does) [A-Z]/, /\bwhat did [A-Z][\w’'-]+ call\b/,
  new RegExp('\\bhow (many|much|long)\\b[^?]*\\b' + SRC + '\\b', 'i'), new RegExp('\\b' + SRC + '\\b[^?]*\\bhow (many|much|long)\\b', 'i'),
];
const R_JA = [
  /(研究|実験|調査|分析|報告|論文|研究者|チーム|(?<!日)本|章|記事|ガイド|ページ)(で|が|は|では|によると)[^？?]*(分かった|わかった|見つけた|見つかった|示した|明らかに|発見|起きた|どうなった|どうした|何|どれ|いくつ|何人|何％|何%|どれだけ|どのくらい|どの)/,
  /何と呼ん|を何と|何という名/, /(?<!講)(によると|によれば)[^？?]*(何|どれ|いくつ|どれだけ|どのくらい|どの|だれ)/, /\d{4}年の(研究|実験|調査|分析|報告|論文)/,
];
const S_EN = /^(A|An|Your|Suppose|Imagine|If|You|Someone|Two|Three|Many|Some|In a (class|debate|meeting))\b|\byou\b|\byour\b|^[A-Z][a-z]+(,| is| has| wants| says| thinks| reads| works| keeps| plans| sees| feels| needs)/;
const G_EN = /\b(finds?|found|shows?|showed|writes?|wrote|says?|said|argues?|argued|reports?|reported|notes?|noted|claims?|explains?|describes?|defines?|warns?|lists?|calls?|states?) that\b|[“"]/;
const Y_EN = /\bwhy\b|\bexplains?\b|\bconclusion\b|\bpredict\b|might help|\bwhat does [^?]{0,30} show\?|what does this (suggest|show|mean|tell|imply)|what (would|should)|which (conclusion|lesson|principle|explanation|reading|rule|idea|of)|what lesson|best (explains|describes|fits)/i;
const S_JA = /あなた|友だち|友人|同僚|上司|親|さん|くん|ミナ|ケン|ジュン|ユナ|クラスメート|夫婦|家族|人々が|多くの人|ある(人|学生|会社|店|町|市|国|チーム|家族|先生)|(学生|会社|店|市|町|チーム|病院|学校|政府)が/;
const G_JA = /[「『]|と(書い|述べ|言っ|示し|報告し|説明し|定義し)|ことを(示|見つけ)|(分かった|わかった|見つけた|効いた|示した|だった)。/;
const Y_JA = /説明|結論|役立|注意|予想|助け|なぜ|どうして|何を示|何が言え|どう考え|どうすべき|どうする|べき|教え|どれに(合|あた)|どの(考え|教え|原則|決まり|説明)|いちばん合う/;
const MAT_EN = /[.!][”"’)]? [A-Z][^.]*\?$/, MAT_JA = /。.+[？?。]$/;
const rote = (q, ja) => { q = String(q); if (ja ? MAT_JA.test(q) : MAT_EN.test(q)) return false; return ja ? R_JA.some(r => r.test(q)) && !S_JA.test(q) && !G_JA.test(q) && !Y_JA.test(q) : R_EN.some(r => r.test(q)) && !S_EN.test(q) && !G_EN.test(q) && !Y_EN.test(q); };
// ③ 順番（2026-12-21）：1文だけの問いで、番号・順番を手がかりに中身を聞くもの
const ORD = '(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|last|1st|2nd|3rd|4th|5th)', OSTEP = '(step|stage|phase|part|rule|principle|pillar|move|habit|element|layer|component|defen[cs]e|tool|view)';
const ORD_EN = new RegExp('\\b' + ORD + ' ' + OSTEP + 's?\\b|\\b' + OSTEP + ' (one|two|three|four|five|six|[1-9])\\b|^(what|which)( is| was)?( a| the)?( common)? order\\b|^in what order\\b', 'i');
const ORD_JA = /([1-9０-９一二三四五六七八九]つ[め目]|[1-9０-９]番目|何番目|(柱|ルール|ステップ)[1-9０-９]|最初の(手順|段階|ステップ|決まり|動き)|最後の(手順|段階|ステップ))|順番は[？?]$|どの順/;
const order = (q, ja) => { q = String(q).trim(); return ja ? q.length <= 45 && !/。./.test(q.replace(/[？?]$/, '')) && !/なぜ|どうして|あなた|さん|ある(人|学生)|一つ目の巨人/.test(q) && ORD_JA.test(q)
  : !/[.!?]["”’)]?\s+\S/.test(q.replace(/\?\s*$/, '')) && !/^(why|how)\b|\b(someone|following this)\b|\bbest first step\b/i.test(q) && ORD_EN.test(q); };
// ③ 中身なし（2026-12-27）：1文だけの短い問いで、何の話かを指すことばだけで示すもの（人・研究・見方の名前が問いの中にない）
const BARE_JA = /^(彼|彼女|彼ら|その|それ|これ|ここで)|[、がはで](彼|彼女|彼ら)[はがのをに]|[2-9２-９]つ[目め]の(見方|側|グループ|教え)|^この(研究|実験|調査|話|結果|人|町|会社|国|本|手紙)[はがでのを]|^(結果|問題|原因|実験|研究|調査|チーム|参加者|研究者)(たち)?[はがでの]、?(何|どう|どれ|どの|いくつ|なぜ|だれ|いつ|どこ|どちら)|^(いちばんの|いちばん大きな|大きな|おもな)?(教え|教訓|結論|結果|原因|問題)は[？?]$|^[12][0-9]{3}年(の(夏|冬|研究|実験|調査|分析))?[はでに]?、?(何|どう|使われた|わかった|分かった|起き)/;
const bare = (q, ja) => { q = String(q).trim(); return !!ja && q.length <= 34 && !/。./.test(q) && !/[「『]/.test(q) && BARE_JA.test(q); };
// ③ 見破り（2026-12-21）：選択肢だけで答えが分かる（tools/choice-check.js と同じ。英語の言い切りも見る）
const ABS_JA = /必ず|だけ|全く|まったく|一切|絶対|すべて|決して|常に|いつも/, ABS_EN = /\b(always|never|only|all|every|completely|entirely|no one|nothing)\b/i, HINT = /この講|適切|ともに|場合による|こともある|\bthis lecture\b|\bit depends\b/i;
const giveaway = (a, bad, ja) => { const b = (Array.isArray(bad) ? bad : [bad]).map(String); if (b.length < 2) return false; const A = String(a), L = b.map(x => x.length), R = ja ? ABS_JA : ABS_EN;
  if (A.length > Math.max(...L) * 1.3 || A.length > L.reduce((x, y) => x + y, 0) / L.length * 1.6 || A.length < Math.min(...L) * 0.6) return true;
  if (!R.test(A) && b.filter(x => R.test(x)).length >= 2) return true; return HINT.test(A) && !b.some(x => HINT.test(x)); };
const longest = (a, bad) => { const b = Array.isArray(bad) ? bad : [bad]; if (!b.length) return null; const L = [a, ...b].map(s => String(s).length); return L[0] > Math.max(...L.slice(1)); };

const T = { q: 0, rc: 0, ro: 0, od: 0, br: 0, bq: 0, gv: 0, ln: 0, lq: 0, qs: 0, why: 0, app: 0, u: 0, now: 0, fx: 0 }, rows = [];
for (const sj of all) {
  if (ARGS.length && !ARGS.includes(sj.id)) continue;
  const us = sj.units.filter(u => u.kind === 'read' && (u.qs || []).length); if (!us.length) continue;
  const c = { q: 0, rc: 0, ro: 0, od: 0, br: 0, bq: 0, gv: 0, ln: 0, lq: 0, qs: 0, why: 0, app: 0, u: us.length, now: 0, fx: 0 };
  const one = (q, a, bad, where, ja) => { c.q++; if (recall(q, a, bad)) { c.rc++; if (LIST) console.log(`${sj.id}\t${where}\t${q} || ${a}`); } if (rote(q, ja)) { c.ro++; if (ROTE) console.log(`${sj.id}\t${where}\t${q} || ${a}`); } if (order(q, ja)) { c.od++; if (ORDER) console.log(`${sj.id}\t${where}\t${q} || ${a}`); } if (ja) c.bq++; if (bare(q, ja)) { c.br++; if (BARE) console.log(`${sj.id}\t${where}\t${q} || ${a}`); } if (giveaway(a, bad, ja)) c.gv++; const r = longest(a, bad); if (r !== null) { c.lq++; if (r) c.ln++; } };
  for (const u of us) {
    const j = J[u.id] || {}, f = F[u.id] || {};
    (u.qs || []).forEach((x, i) => { one(x.q, x.a, x.bad, u.id + ' q' + i); c.qs++; if (x.why) c.why++; if (APP.test(x.q)) c.app++; });
    (u.fx || []).forEach((x, i) => { one(x.q, x.a, x.bad, u.id + ' x' + i); c.fx++; });
    (j.q || []).forEach((x, i) => x && one(x[0], x[1], x[2], u.id + ' q' + i + ' ja', 1));
    (j.fx || []).forEach((x, i) => x && one(x[0], x[1], x[2], u.id + ' x' + i + ' ja', 1));
    if (f.now || f.nowj) c.now++;
  }
  Object.keys(T).forEach(k => T[k] += c[k]); rows.push([sj.id, c]);
}
const P = (a, b) => b ? Math.round(1000 * a / b) / 10 : 0;
const line = c => [P(c.rc, c.q) + '%', P(c.ro, c.q) + '%', P(c.ln, c.lq) + '%', P(c.od, c.q) + '%', P(c.gv, c.lq) + '%', P(c.why, c.qs) + '%', P(c.now, c.u) + '%', P(c.app, c.qs) + '%', Math.round(10 * c.fx / c.u) / 10];
if (!LIST && !ROTE && !ORDER && !BARE) {
  console.log(['科目', '③人物年代↓', '③研究暗記↓', '③最長↓', '③順番↓', '③見破り↓', '④なぜ', '④今', '⑤場面', '⑤初見/講'].join('\t'));
  rows.forEach(([id, c]) => console.log([id, ...line(c)].join('\t')));
}
console.log(`\n全${rows.length}科目（${NOW ? 'いまの版' : '次の版まで'}、問い ${T.q}・講 ${T.u}）`);
const L = line(T);
console.log(`③ 人物・年代を問う ${L[0]}（${T.rc}問）  ③ 研究・出典の暗記 ${L[1]}（${T.ro}問）  ③ 正解がいちばん長い ${L[2]}（でたらめで25%）`);
console.log(`③ 順番の暗記 ${L[3]}（${T.od}問）  ③ 問いだけで分からない ${P(T.br, T.bq)}%（日本語 ${T.br}問）  ③ 選択肢で見破れる ${L[4]}（${T.gv}問）`);
console.log(`④ なぜ ${L[5]}  ④ 今につなぐ ${L[6]}  ⑤ 場面の問い ${L[7]}  ⑤ 期末の初見 ${L[8]}問/講`);
