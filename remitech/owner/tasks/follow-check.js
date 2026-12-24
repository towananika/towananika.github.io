// フォロー管理の点検（2026-12-17 remitech）
// 「フォローに関する作業をフォロー管理と名前を変更」
// 「私がフォローした人は30日以内に最近投稿したかを確認する。投稿があるまたは変動（削除して投稿が少なくなる）があれば、180日延長。180日後また同じ作業」（＝フォローバックした相手のこと）
// 「相手がフォローしなくて私がフォローした場合、7日後フォローしたかを確認する。フォローがあればそのまま、フォロー管理へ。フォローしてなければ解除する」
// 「フォローバックは１日１０個のみ」
//
// 流れ：
//   フォローバックした相手 ─────────────┐
//   こちらから先にフォロー → 7日後に確認 ─ 返した → フォロー管理（入った日から IG 60日・X 30日で点検）
//                                   └ 返さない → 解除する。返し率の答えは14日後に確定（解除したあとの相手も見る）
//     （2026-12-23 本人「折衷案にする」「フォローした日から７日後ね」。同じ日の「フォローした14日後に確認する」は返し率の方に残す）
//   BOTかもしれない相手（同じ日の本人「フォローはしておくが、メモとって。７日後フォロー無けれど優先削除対象」）：bot の印とメモ（ana）→ フォローから7日後に相手のフォローがあるか見る → なければ解除の順番のいちばん先
//   点検：最近30日に投稿がある、または投稿数が前回と変わった → 180日後にまた点検。どちらもない → 非アクティブなので解除する（ユーザー「非アクティブアカウントはフォロー解除する」）
//   IG でフォローバックした相手（2026-12-24〜）：7日後に採点（scoreOf）→ 40点未満は解除候補 → 7日後にもう一度採点して、まだ40点未満なら解除する
//   フォローバックの1日10人はアカウントごと（ユーザー「アカウントごとに」）
//   最初の点検は入ってから IG 60日・X 30日（2026-12-17 remitech「フォローバックしたフォローたちは60日後確認して…」「IGは60日に確定」）
//
// 以前からのフォロー（2026-12-17 remitech「それもやろう」「BTC関連アカウントが多いと思うので、解除作業のとき、それらを優先すれば良いかも」）：
//   フォロー一覧を読んでまとめて入れる（from 'old'）。Remitech の運営アカウント同士は keep（解除しない）。BTC・暗号資産系は tag 'btc'、
//   相手がフォローしていない（X の「フォローされています」が無い）は mutual:false。「解除の順番」＝非アクティブ・返さない → BTC → フォローされていない。
// 置き場所：ハブの /posts（KV）、プロジェクトごとに1つの文書 fcheck-0000-00（名前は Worker の決まり「英字-数字4-数字2」に合わせた固定名。投稿管理の一覧には出ない）。
//   { sns:'fcheck', month:'0000-00', title, days:[], people:{ X:{ <key>:entry }, IG:{…} } }
//   entry = { acct, from:'fb'|'follow'|'old', keep?, tag?:'btc', mutual?, since, next, state:'watch'|'cand'|'gone', posts?, lastPost?, last?, res?:'active'|'dormant', goneAt?, note?, bot?, fy?:{date,ok,by}（BOTかもの7日後の確認）, hist:[{date,posts,lastPost,res,by}], by, at }
import { tr } from '/remitech/owner/owner-nav.js?v=15';
import { PROJ, UNF_DAYS, FOLLOW_DAYS, kstDay, esc, md, chName, profUrl, folResults } from './like-log.js?v=28';
import { folStage, botStage, topStage, plusDays, SCORE_FROM, SCORE_DAYS, GRACE_DAYS, SCORE_OK, scoreOf, scoreNext } from './odds-core.js?v=13';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
// フォローバックの上限（2026-12-24 本人「フォローバックの制限を１００に拡張」「このフォローバックは既存フォロー作業の追加枠にいれない」）：X・IG とも1日100人。前は30人
// フォローバックの上限（2026-12-18 本人「通知、お知らせできてるフォローバックは上限30人にしよ」「フォローバックはフォローとは別のカウントを刷ること」「タスクでは別に表示しない」）：X・IG とも1日30人、フォロー追加10人とは別に数える
// 最初の点検：IG は60日（2026-12-17 remitech「IGは60日に確定」）、X は30日のまま。フォローバックの上限：X は1日10人、IG はなし（remitech「IGでフォローバックの制限はなし」「フォロー追加カウンターには入らず」）
export const FIRST = { X: 30, IG: 60 }, FB_LIMIT = { X: 100, IG: 100 }, RECENT_DAYS = 30, NEXT_DAYS = 180;
export const FIRST_DAYS = FIRST.X, FB_PER_DAY = FB_LIMIT.X;
// 点検・解除などの作業をするのは HIYOKO と NACHA だけ（2026-12-17 本人「フォロー管理はHIYOKOとNACHAのみ」）。
// ほかのプロジェクト（REEL・YUYU など）も登録は残す（本人「フォロー管理にはいれておいて。フォロー管理の作業をしないだけ」）→ 画面では「作業対象外」。
export const WORK = ['hiyoko', 'nacha'];
export const isWork = (p) => WORK.includes(p);
// 反応の基準（2026-12-17 remitech「フォローしなくてもいいねをやってくれるアカウントがあるかもしれない。そこではフォローは維持する」「いいねなど見てくれたり反応してくれることの基準は必要かも」）。
// 案（本人の返事待ち。数はここだけ変えればよい）：その期間（先にフォロー→7日、点検→前の点検から）に、こちらの投稿へのいいね・返信・リポストが REACT_MIN 回以上あれば、フォローを返さなくても維持する
export const REACT_MIN = 1;
const FROMS = ['fb', 'follow', 'react', 'old'];
const DOC = 'fcheck-0000-00';
// Remitech で運営するアカウント同士は解除しない（2026-12-17 remitech「ちなみにRemitechで運営する同士のアカウントは解除しないで」）。
// 名前は posts.json の channels[].links（X・Instagram などの handle と url）。7日確認・解除・非アクティブの候補に出さず、unfollow も止める
let OWN = new Set();
export const isOwn = (a) => OWN.has(String(a || '').trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\//, '').replace(/[/?#].*$/, '').toLowerCase());
export async function loadOwn() {
  try {
    const j = await fetch('/remitech/posts.json', { cache: 'no-cache' }).then((r) => r.json());
    const set = new Set();
    for (const c of j.channels || []) for (const l of c.links || []) {
      const h = String(l.handle || '').trim();
      if (h.startsWith('@')) set.add(h.slice(1).toLowerCase());
      const m = /^https?:\/\/(?:www\.)?(?:x|twitter|instagram|tiktok)\.com\/@?([A-Za-z0-9_.]+)/.exec(l.url || '');
      if (m) set.add(m[1].toLowerCase());
    }
    if (set.size) OWN = set;
  } catch { /* 読めなければ前のまま */ }
  return OWN;
}
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\//, '').replace(/\/.*$/, '').toLowerCase();
const atOf = (a) => { const k = String(a || '').trim(); return /^https?:/.test(k) ? '@' + keyOf(k) : k.startsWith('@') ? k : '@' + k; };
export const addDays = plusDays;
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d || '');
const chOf = (c) => (c === 'IG' ? 'IG' : 'X');
const numOrNull = (v) => (v === undefined || v === null || v === '' || Number.isNaN(+v) ? null : Math.max(0, Math.round(+v)));

// ---- 読み書き ----
export async function getDoc(p) {
  if (!PROJ[p]) throw new Error('project: ' + p);
  const j = await C.get(p, DOC);
  if (j.status === 404) return { sns: 'fcheck', month: '0000-00', title: `${PROJ[p]} フォロー管理`, days: [], people: { X: {}, IG: {} } };
  if (j.status === 401 || j.status === 403) throw Object.assign(new Error('login'), { login: true });
  if (j.status !== 200) throw new Error('read ' + j.status + ' ' + (j.error || ''));
  delete j.status; j.days = []; j.people = j.people || {}; j.people.X = j.people.X || {}; j.people.IG = j.people.IG || {};
  Object.values(j.people.IG).forEach(ruleOf);
  return j;
}
// IG でフォローバックした相手は点数で見る（SCORE_FROM より前からの相手は前の決まりのまま）。最初の採点は SCORE_DAYS 日後
function ruleOf(e) {
  if (e.rule || e.from !== 'fb' || !(e.since >= SCORE_FROM)) return e;
  e.rule = 'score';
  if (!e.last && e.state === 'watch') e.next = addDays(e.since, SCORE_DAYS);
  return e;
}
export { SCORE_DAYS, GRACE_DAYS, SCORE_OK };
export const scored = (e) => !!e && e.rule === 'score';
// 解除候補（点数が足りず、改善を待っている間）
export const lowWait = (e) => scored(e) && !!e.lowAt && e.state === 'watch' && !e.keep;
// 点数で見る相手は、解除と決まるまで（最初の採点の前・解除候補の7日・40点以上）は、雰囲気や活動の印だけでは解除の順番に入れない
export const scoreHold = (e) => scored(e) && e.state === 'watch';
async function putDoc(p, doc) {
  const r = await C.put(p, doc);
  if (r.status !== 200) throw new Error('save ' + r.status + ' ' + (r.error || ''));
  document.dispatchEvent(new CustomEvent('fcheck-changed'));
  return r;
}
function newEntry(ch, acct, from, since, v, by) {
  const e = { acct: atOf(acct), from: FROMS.includes(from) ? from : 'fb', since, next: addDays(since, FIRST[chOf(ch)]), state: 'watch', hist: [], by: by || 'ai', at: new Date().toISOString() };
  const posts = numOrNull(v.posts); if (posts !== null) e.posts = posts;
  if (isDate(v.lastPost)) e.lastPost = v.lastPost;
  if (v.note) e.note = String(v.note).slice(0, 200);
  marks(e, v);
  return chOf(ch) === 'IG' ? ruleOf(e) : e;
}
// 解除の考え方（2026-12-17 本人「BTCかかわらず、そのアカウントに関連するかしないかにまず分類する。最近（60日）いいねや反応などがあれば、テーマ関係なく、それがうちにいい影響を与えているので、フォローを維持する」）
// ① 最近 REACT_DAYS 日にこちらへの反応（いいね・返信・リポスト等）がある → テーマに関係なく維持（解除の順番に入れない）
// ② 運営するアカウントの雰囲気に近い（rel。画面は「雰囲気が近い」）→ 解除の順番に入れない。関連しない（無関係。BTC関連もここ）→ 解除の順番に入れる
export const REACT_DAYS = 60;
export const lastReactOf = (e) => {
  if (!e) return null;
  const ds = [typeof e.reacted === 'string' ? e.reacted : null, e.from === 'react' ? e.since : null, ...(e.hist || []).filter((h) => (h.react || 0) >= REACT_MIN).map((h) => h.date)].filter(Boolean).sort();
  return ds.length ? ds[ds.length - 1] : null;
};
export const reactedOf = (e, today) => { const d = lastReactOf(e); return !!e && (e.reacted === true || (!!d && d >= addDays(today || kstDay(), -REACT_DAYS))); };
// ③ 最近の活動が少ない（いちばん新しい投稿が RECENT_DAYS 日より前、または「活動少」の印）→ 関連していても解除の順番に入れる（本人「最近活動が少ないのは解除候補にいれる」）
// 最近 RECENT_DAYS 日にこちらへ反応した（通知に出た＝いいね・返信・メンション）→ 投稿がなくても活動あり（2026-12-17 本人「その基準案を採用する」。X は外から見えない活動もあると公式に書いているので、見るだけの人を外さない）
export const react30Of = (e, today) => { const d = lastReactOf(e); return !!d && d >= addDays(today || kstDay(), -RECENT_DAYS); };
export const lowOf = (e, today) => !!e && (e.low === true || (!!e.lastPost && e.lastPost < addDays(today || kstDay(), -RECENT_DAYS) && !react30Of(e, today)));
// 交換目的（#followback・#F4F・フォロートレイン・like for like）→ 雰囲気が合わない側（同じ日に採用。フォローバック枠でも避ける）
export const exOf = (e) => !!e && e.ex === true;
// BOTらしい（フォロー＞フォロワー・連投・エアドロや宣伝ばかり）。反応があれば残す、なければ優先して解除（本人「BOTでもいい影響に慣れればそのままにおく」）
export const botOf = (e) => !!e && e.bot === true;
// BOTでも、7日後の確認がまだの相手（wait・due）と、フォローがあった相手（kept）は、BOTという理由では解除の順番に入れない（botStage は odds-core.js）
export const botWait = (e, today) => ['wait', 'due'].includes(botStage(e, today));
export const botCut = (e, today) => botOf(e) && !['wait', 'due', 'kept'].includes(botStage(e, today));
// 最優先解除（2026-12-23 本人）：長くフォローしているのに返さない相手。解除の順番のいちばん先に出し、予定の日（top）が来たら「解除する」に入る。
// 最近60日にこちらへの反応がある相手・運営アカウントは対象にしない
export const topOf = (e, today) => { const s = topStage(e, today || kstDay()); return s && !reactedOf(e, today) && !isOwn(e.acct) ? s : null; };
// 次に見る日：最優先解除は予定の日、BOTかもの相手はフォローした日から7日後、ほかは次の点検の日
export const nextOf = (e, today) => (e && topOf(e, today) ? e.top : e && botWait(e, today) ? addDays(e.since, UNF_DAYS) : e?.next || null);
// 解除は1アカウント1日10人まで（2026-12-18 本人がカードで「追加10・解除10・間隔ばらつき」を選択。前は「解除は１日５人制限」）
export const UNF_LIMIT = 10;
// NACHA X だけ1日20人（2026-12-21 本人がカードで「1日20人に増やす」を選択。改善後2週で NACHA X だけ増え方が週+3.5→+15.5人に）
export const UNF_LIMITS = { 'nacha|X': 20 };
export const unfLimit = (p, ch) => UNF_LIMITS[`${p}|${ch}`] || UNF_LIMIT;
// アカウントごとの「雰囲気が合う」基準（本人「最初の表示する１行では短く、クリックして詳細がみれるように」）
export const VIBE = {
  hiyoko: {
    short: () => tr('かわいいキャラ・ゆるいイラスト・動物', '귀여운 캐릭터·느슨한 일러스트·동물'),
    items: () => [
      tr('かわいい・ゆるいキャラクターのイラストや漫画（ちびキャラ・kawaii・ゆるキャラ）', '귀엽고 느슨한 캐릭터 일러스트·만화(치비·kawaii·유루캐릭터)'),
      tr('動物・ひよこ・小鳥などのほのぼのした絵や写真', '동물·병아리·작은 새 등 훈훈한 그림이나 사진'),
      tr('日常の小さな話・4コマ・ほっこりする投稿', '일상의 작은 이야기·4컷·마음이 따뜻해지는 게시물'),
      tr('キャラクターグッズ・ぬいぐるみ・スタンプの作家', '캐릭터 굿즈·인형·스티커 작가'),
      tr('英語・日本語・韓国語のどれでもよい（絵の雰囲気が近ければ）', '영어·일본어·한국어 어느 것이든 좋음(그림 분위기가 비슷하면)'),
    ],
  },
  nacha: {
    short: () => tr('ちびキャラ・イラスト・東洋の神様や寺院', '치비 캐릭터·일러스트·동양의 신과 사원'),
    items: () => [
      tr('ちびキャラ・漫画・イラストの作家（4コマ・ミーム漫画も）', '치비 캐릭터·만화·일러스트 작가(4컷·밈 만화도)'),
      tr('東洋の神様・寺院・お祭り（ヒンドゥー・仏教・道教など）', '동양의 신·사원·축제(힌두·불교·도교 등)'),
      tr('祈り・願いごと・お守り・占いなど、ゆるいスピリチュアル', '기도·소원·부적·운세 등 가벼운 스피리추얼'),
      tr('アジアの文化・伝統の衣装や食べもの', '아시아의 문화·전통 의상과 음식'),
      tr('英語の投稿が中心でよい（雰囲気が近ければ言語は問わない）', '영어 게시물 중심이 좋음(분위기가 비슷하면 언어는 상관없음)'),
    ],
  },
};
// 解除の理由（フォロー管理の記録に残す。あとで基準を見直すため。本人「フォロー管理の記録におけばいいかも」）
export function whyOf(r) {
  const e = r.e, w = [];
  if (r.kind === 'unf') w.push(tr(`先にフォローしたが${UNF_DAYS}日で返さない`, `먼저 팔로우했지만 ${UNF_DAYS}일 안에 맞팔 안 함`));
  if (topOf(e)) w.push(tr('最優先解除：長くフォローしているが返さない', '최우선 언팔로우: 오래 팔로우했지만 맞팔 안 함'));
  if (r.kind === 'cand' && e?.fy && !e.fy.ok) w.push(tr(`フォローから${UNF_DAYS}日後に、相手のフォローがない`, `팔로우 ${UNF_DAYS}일 후 상대의 팔로우가 없음`));
  else if (r.kind === 'cand' && scored(e) && e.sc) w.push(tr(`スコア${e.sc.pt}点（${SCORE_OK}点未満）・${GRACE_DAYS}日たっても改善なし`, `점수 ${e.sc.pt}점(${SCORE_OK}점 미만)·${GRACE_DAYS}일이 지나도 개선 없음`));
  else if (r.kind === 'cand' && e.state === 'cand') w.push(tr('非アクティブ（点検で投稿も変動もない）', '비활성(점검에서 게시물도 변동도 없음)'));
  if ((e && botOf(e)) || r.it?.bot) w.push(tr('BOTらしい', 'BOT 같음'));
  if (e && relOf(e) === 'unrel') w.push(exOf(e) ? tr('雰囲気が合わない（交換目的：#followback・F4F など）', '분위기 안 맞음(교환 목적: #followback·F4F 등)') : e.tag === 'btc' ? tr('雰囲気が合わない（BTC関連）', '분위기 안 맞음(BTC 관련)') : tr('雰囲気が合わない', '분위기 안 맞음'));
  if (e && lowOf(e)) w.push(tr('活動が低い', '활동 적음'));
  if (e && e.mutual === false) w.push(tr('フォローされていない', '맞팔 아님'));
  if (e && !reactedOf(e)) w.push(tr(`${REACT_DAYS}日の反応なし`, `${REACT_DAYS}일 반응 없음`));
  return w;
}
// 関連する→'rel'、しない→'unrel'（印がなくても BTC関連は 'unrel'）、まだ分けていない→null
export const relOf = (e) => (!e ? null : e.ex === true ? 'unrel' : e.rel === true ? 'rel' : e.rel === false || e.tag === 'btc' ? 'unrel' : null);
function marks(e, v) {
  if (v.keep !== undefined) { if (v.keep) e.keep = true; else delete e.keep; }
  if (v.tag !== undefined) { if (v.tag) e.tag = String(v.tag).replace(/^#/, '').slice(0, 20); else delete e.tag; }
  if (v.mutual !== undefined && v.mutual !== null) e.mutual = !!v.mutual;
  if (v.reacted !== undefined) { if (v.reacted) e.reacted = typeof v.reacted === 'string' ? v.reacted.slice(0, 10) : kstDay(); else delete e.reacted; }
  // 分析の記録（2026-12-17 本人「解除対象など、分析されたアカウントについては、各記録に追加して」）：{ date, res:'unf'|'keep'|'check', why }
  if (v.ana !== undefined) { if (v.ana && v.ana.why) e.ana = { date: isDate(v.ana.date) ? v.ana.date : kstDay(), res: ['unf', 'keep', 'check'].includes(v.ana.res) ? v.ana.res : 'check', why: String(v.ana.why).slice(0, 200) }; else delete e.ana; }
  if (v.bot !== undefined) { if (v.bot) e.bot = true; else delete e.bot; }
  if (v.top !== undefined) { if (v.top) e.top = isDate(v.top) ? v.top : kstDay(); else delete e.top; }
  if (v.ex !== undefined) { if (v.ex) e.ex = true; else delete e.ex; }
  if (v.low !== undefined) { if (v.low) e.low = true; else delete e.low; }
  if (v.rel !== undefined) { if (v.rel === null || v.rel === '') delete e.rel; else e.rel = !!v.rel; }
  if (e.keep && e.state === 'cand') { e.state = 'watch'; e.next = addDays(kstDay(), NEXT_DAYS); }
}

// フォロー管理に入れる（フォローバックした相手・先にフォローして返してくれた相手）。すでにいる人は変えない（解除済みなら入れ直す）
export async function add(p, o) {
  const ch = chOf(o.ch), date = isDate(o.date) ? o.date : kstDay(), from = FROMS.includes(o.from) ? o.from : 'fb';
  const items = (o.items || []).map((x) => (typeof x === 'string' ? { acct: x } : x)).filter((x) => keyOf(x.acct));
  if (!items.length) throw new Error('items: empty');
  const doc = await getDoc(p), box = doc.people[ch];
  let added = 0, kept = 0, gone = 0;
  for (const it of items) {
    const k = keyOf(it.acct), cur = box[k];
    if (cur && cur.state !== 'gone') { marks(cur, it); kept++; continue; }
    // followed＝フォローした日。そのあとで解除した相手は入れ直さない（もうフォローしていない）
    if (cur && it.followed && goneAfter(cur, it.followed)) { gone++; continue; }
    box[k] = newEntry(ch, it.acct, it.from || from, isDate(it.date) ? it.date : date, it, o.by);
    added++;
  }
  if (added || kept) await putDoc(p, doc);
  return { ok: true, added, kept, ...(gone ? { gone } : {}), todayFb: Object.values(box).filter((e) => e.from === 'fb' && e.since === kstDay() && e.state !== 'gone').length, perDay: FB_LIMIT[ch] };
}

// フォローした日（date）よりあとに解除したか
const goneAfter = (e, date) => !!e && e.state === 'gone' && (!e.goneAt || e.goneAt >= date);

// BOTかもの相手の7日後の確認：map = { '@a': true（相手のフォローがある）|false（ない） }。ない相手は優先して解除（最近こちらへの反応があれば続ける）
export async function botCheck(p, ch, map, by, o = {}) {
  ch = chOf(ch);
  const doc = await getDoc(p), date = isDate(o.date) ? o.date : kstDay(), out = { ok: true, stay: 0, cut: 0, react: 0, miss: [] };
  for (const [acct, ok] of Object.entries(map || {})) {
    const e = doc.people[ch][keyOf(acct)]; if (!e || e.state === 'gone') { out.miss.push(acct); continue; }
    e.fy = { date, ok: !!ok, by: by || 'ai' }; e.mutual = !!ok;
    if ((o.reacted || []).some((x) => keyOf(x) === keyOf(acct))) e.reacted = date;
    if (ok || e.keep) out.stay++;
    else if (reactedOf(e, date)) out.react++;
    else { e.state = 'cand'; e.next = null; out.cut++; }
  }
  if (out.stay + out.cut + out.react) await putDoc(p, doc);
  return out;
}
// 7日たって確認がまだの BOTかもの相手
export async function botDue(p, ch) {
  const doc = await getDoc(p), today = kstDay();
  return Object.values(doc.people[chOf(ch)]).filter((e) => !isOwn(e.acct) && botStage(e, today) === 'due').map((e) => ({ acct: e.acct, date: e.since }));
}

// 点検の結果を入れる：lastPost＝その人のいちばん新しい投稿の日、posts＝今の投稿数
export async function check(p, ch, acct, v, by, shared) {
  ch = chOf(ch); v = v || {};
  const date = isDate(v.date) ? v.date : kstDay();
  const doc = shared || await getDoc(p), k = keyOf(acct);
  const e = doc.people[ch][k] || (doc.people[ch][k] = newEntry(ch, acct, v.from || 'fb', date, {}, by));
  const posts = numOrNull(v.posts), lastPost = isDate(v.lastPost) ? v.lastPost : null;
  const recent = !!lastPost && lastPost >= addDays(date, -RECENT_DAYS);
  const changed = posts !== null && typeof e.posts === 'number' && posts !== e.posts;
  // react＝前の点検（なければ入った日）からの、こちらの投稿へのいいね・返信・リポストの数
  const react = numOrNull(v.react), reacted = react !== null && react >= REACT_MIN;
  const r30 = react30Of(e, date);
  const res = recent || changed || reacted || r30 ? 'active' : 'dormant';
  if (scored(e)) marks(e, Object.fromEntries(['rel', 'bot', 'ex', 'mutual', 'reacted', 'ana'].filter((n) => v[n] !== undefined).map((n) => [n, v[n]])));
  const sc = scored(e) ? scoreOf({ date, lastPost, posts, changed, priv: !!v.priv, reacted: reacted || reactedOf(e, date), rel: relOf(e) === 'unrel' ? false : e.rel === true ? true : null, bot: botOf(e), ex: exOf(e), mutual: e.mutual }) : null;
  e.hist = (e.hist || []).concat([{ date, posts, lastPost, res, ...(sc ? { pt: sc.pt } : {}), ...(changed ? { from: e.posts } : {}), ...(react !== null ? { react } : {}), by: by || 'ai' }]).slice(-20);
  if (posts !== null) e.posts = posts;
  if (lastPost) e.lastPost = lastPost;
  e.last = date; e.res = res;
  let step = '';
  if (sc) {
    e.sc = { date, pt: sc.pt, ...sc.parts };
    step = e.keep ? 'keep' : scoreNext(sc.pt, e.lowAt, date);
    if (step === 'cut') { e.state = 'cand'; e.next = null; }
    else {
      e.state = 'watch';
      if (step === 'keep') { delete e.lowAt; e.next = addDays(date, NEXT_DAYS); }
      else { if (step === 'low') e.lowAt = date; e.next = addDays(e.lowAt, GRACE_DAYS); }
    }
  } else if (res === 'active' || e.keep) { e.state = 'watch'; e.next = addDays(date, NEXT_DAYS); } else { e.state = 'cand'; e.next = null; }
  if (v.note) e.note = String(v.note).slice(0, 200);
  if (!shared) await putDoc(p, doc);
  return { ok: true, acct: e.acct, res, recent, changed, reacted: reacted || r30, next: e.next, ...(sc ? { pt: sc.pt, step, parts: sc.parts } : {}) };
}
export async function checks(p, ch, map, by) {
  // 1回だけ読み、1回だけ保存する（100人を続けて点検しても、保存の回数が増えない）
  const out = [], doc = await getDoc(p);
  for (const [a, v] of Object.entries(map || {})) out.push(await check(p, ch, a, v, by, doc));
  if (out.length) await putDoc(p, doc);
  return out;
}

// 解除した（点検で解除候補になった人、7日後に返さなかった人）
export async function unfollow(p, ch, acct, o) {
  ch = chOf(ch); o = o || {};
  if (!OWN.size) await loadOwn();
  if (isOwn(acct)) throw new Error('own account: Remitech で運営するアカウントは解除しない');
  const date = isDate(o.date) ? o.date : kstDay();
  const doc = await getDoc(p), k = keyOf(acct);
  const e = doc.people[ch][k] || (doc.people[ch][k] = newEntry(ch, acct, o.from || 'follow', date, {}, o.by));
  const before = Object.values(doc.people[ch]).filter((x) => x.state === 'gone' && x.goneAt === date && keyOf(x.acct) !== k).length;
  e.state = 'gone'; e.goneAt = date; e.next = null;
  if (o.note) e.note = String(o.note).slice(0, 200);
  if (o.why) e.goneWhy = String(o.why).slice(0, 200);
  await putDoc(p, doc);
  const lim = unfLimit(p, ch);
  return { ok: true, acct: e.acct, today: before + 1, limit: lim, over: before + 1 > lim };
}
// 印を付け直す：{ keep:true|false, tag:'btc'|'', mutual:true|false }
export async function mark(p, ch, acct, v) {
  ch = chOf(ch);
  const doc = await getDoc(p), e = doc.people[ch][keyOf(acct)];
  if (!e) throw new Error('not found: ' + acct);
  marks(e, v || {});
  await putDoc(p, doc);
  return { ok: true, acct: e.acct, keep: !!e.keep, tag: e.tag || '', mutual: e.mutual, reacted: reactedOf(e), lastReact: lastReactOf(e), rel: relOf(e), low: lowOf(e), bot: botOf(e), ex: exOf(e), top: e.top || '' };
}
// まとめて印を付ける（1回の保存）：map = { '@a': {rel:false, ana:{…}}, … }。見つからない相手は飛ばす
export async function markMany(p, ch, map) {
  ch = chOf(ch);
  const doc = await getDoc(p); let n = 0; const miss = [];
  for (const [acct, v] of Object.entries(map || {})) { const e = doc.people[ch][keyOf(acct)]; if (!e) { miss.push(acct); continue; } marks(e, v || {}); n++; }
  if (n) await putDoc(p, doc);
  return { ok: true, n, miss };
}
export async function remove(p, ch, acct) {
  ch = chOf(ch);
  const doc = await getDoc(p), k = keyOf(acct);
  if (!doc.people[ch][k]) throw new Error('not found: ' + acct);
  delete doc.people[ch][k];
  await putDoc(p, doc);
  return { ok: true };
}
export async function list(p, ch) {
  const doc = await getDoc(p);
  return ch ? Object.values(doc.people[chOf(ch)]) : doc.people;
}

// 先にフォローした相手の確認：返した → フォロー管理へ、返さない → 解除する（記録は likes-YYYY-MM。7日目は w7、14日目は res）
// back: true＝フォローを返した、'react'＝返さないが いいね等で反応した（フォロー維持）、false＝どちらもない（解除する）
export async function followResult(p, ch, date, acct, back, by) {
  await folResults(p, date, { [acct]: back }, by || 'ai');
  if (back) return add(p, { ch, date: kstDay(), from: back === 'react' ? 'react' : 'follow', items: [{ acct, followed: date }], by });
  return { ok: true, back: false };
}

window.followCheck = { add, check, checks, unfollow, mark, markMany, remove, list, followResult, botCheck, botDue, isOwn, UNF_DAYS, FOLLOW_DAYS, FIRST, FB_LIMIT, RECENT_DAYS, NEXT_DAYS, REACT_MIN, REACT_DAYS, WORK, UNF_LIMIT, UNF_LIMITS, unfLimit, SCORE_DAYS, GRACE_DAYS, SCORE_OK, scoreOf };

// ---- 画面用のまとめ ----
export async function loadRegs() {
  const regs = {};
  await loadOwn();
  await Promise.all(Object.keys(PROJ).map(async (p) => {
    try { regs[p] = await getDoc(p); } catch (e) { if (e.login) throw e; regs[p] = null; }
  }));
  return regs;
}
// 先にフォローした相手（act follow/both）の記録
function followItems(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || [])
    if (it.act === 'follow' || it.act === 'both') out.push({ ...it, p, date: d.date, ch: chOf(r.ch) });
  return out;
}
const stateOf = (e, today) => (e.state === 'gone' ? 'gone' : isOwn(e.acct) ? 'watch' : e.state === 'cand' || topOf(e, today) === 'now' ? 'cand' : (nextOf(e, today) || '9') <= today ? 'due' : lowWait(e) ? 'low' : 'watch');
// 先にフォローした相手がいま要る作業：wait7＝7日の確認、unf＝解除する、wait14＝14日の答え合わせ、null＝なし。g はフォロー管理の記録
const itKind = (it, g, today) => { const s = folStage(it, today); return s === 'day7' ? 'wait7' : s === 'final' ? 'wait14' : s === 'unf' && !goneAfter(g, it.date) ? 'unf' : null; };
// 画面の状態：作業しないプロジェクトは、解除済みのほかは「作業対象外」
const kindOf = (p, k) => (k === 'gone' || isWork(p) ? k : 'off');

// 返してくれたのにまだフォロー管理にいない人を入れる（画面を開いたとき。書けない人は何もしない）
export async function syncBack(docs, regs) {
  const want = {};
  for (const it of followItems(docs)) {
    const s = folStage(it);
    if (!['back', 'react', 'held'].includes(s) || !regs[it.p]) continue;
    const k = keyOf(it.acct), at = (it.res || it.w7).at;
    if (regs[it.p].people[it.ch][k]) continue;
    const since = at ? kstDay(Date.parse(at)) : addDays(it.date, FOLLOW_DAYS);
    (want[it.p] = want[it.p] || []).push({ ch: it.ch, acct: it.acct, since, from: s === 'back' ? 'follow' : 'react' });
  }
  for (const [p, arr] of Object.entries(want)) {
    const doc = regs[p];
    for (const x of arr) doc.people[x.ch][keyOf(x.acct)] = newEntry(x.ch, x.acct, x.from, x.since, {}, 'auto');
    try { await C.put(p, doc); } catch { /* 読み取りだけの人 */ }
  }
  return Object.values(want).reduce((a, b) => a + b.length, 0);
}

export function summarize(docs, regs, p, ch) {
  const today = kstDay();
  const s = { due: 0, cand: 0, low: 0, watch: 0, gone: 0, wait7: 0, wait14: 0, unf: 0, fbToday: 0, next: null };
  const box = regs?.[p]?.people?.[ch] || {};
  for (const e of Object.values(box)) {
    const st = stateOf(e, today); s[st]++;
    if (e.from === 'fb' && e.since === today && e.state !== 'gone') s.fbToday++;
    const nx = nextOf(e, today);
    if ((st === 'watch' || st === 'low') && nx && (!s.next || nx < s.next)) s.next = nx;
  }
  for (const it of followItems(docs)) {
    if (it.p !== p || it.ch !== ch) continue;
    if (isOwn(it.acct)) continue;
    const k = itKind(it, box[keyOf(it.acct)], today); if (k) s[k]++;
  }
  return s;
}

// ---- 点検の画面 ----
let FILTER = 'todo', PFILTER = 'all', OPEN = null;
export const setFilter = (k) => { FILTER = k; };
const LB = () => ({
  todo: tr('やること', '할 일'), order: tr('解除の順番', '언팔로우 순서'), cls: tr('雰囲気の分類まだ', '분위기 분류 전'), wait7: tr(`${UNF_DAYS}日確認`, `${UNF_DAYS}일 확인`), wait14: tr(`${FOLLOW_DAYS}日の答え`, `${FOLLOW_DAYS}일 결과`), unf: tr('解除する', '언팔로우할 것'), due: tr('点検の日', '점검일'),
  low: tr(`解除候補（${GRACE_DAYS}日待つ）`, `언팔로우 후보(${GRACE_DAYS}일 대기)`), cand: tr('非アクティブ（解除する）', '비활성(언팔로우)'), watch: tr('見守り中', '지켜보는 중'), gone: tr('解除済み', '언팔로우함'),
  off: tr('作業対象外', '작업 대상 아님'), all: tr('すべて', '전체'),
});
const FROM = () => ({ fb: tr('フォローバック', '맞팔로우'), follow: tr('先にフォロー→返してくれた', '먼저 팔로우→맞팔해 줌'), react: tr('先にフォロー→返さないが反応あり（いいね等）', '먼저 팔로우→맞팔은 없지만 반응 있음(좋아요 등)'), old: tr('以前からフォロー', '이전부터 팔로우') });

const botRow = (r) => botOf(r.e) || !!r.it?.bot;
function rows(docs, regs) {
  const today = kstDay(), out = [];
  for (const p of Object.keys(PROJ)) {
    const reg = regs[p]; if (!reg) continue;
    for (const ch of ['X', 'IG']) for (const [k, e] of Object.entries(reg.people[ch] || {})) out.push({ kind: kindOf(p, stateOf(e, today)), p, ch, k, e });
  }
  for (const it of followItems(docs)) {
    const g = regs[it.p]?.people?.[it.ch]?.[keyOf(it.acct)];
    if (isOwn(it.acct)) continue;
    const k = itKind(it, g, today);
    if (k) out.push({ kind: kindOf(it.p, k), p: it.p, ch: it.ch, k: keyOf(it.acct), it, gone: goneAfter(g, it.date) });
  }
  const ORDER = { wait7: 0, unf: 1, cand: 2, due: 3, wait14: 4, low: 5, watch: 6, gone: 7, off: 8 };
  const bot = (r) => (r.kind === 'cand' && topOf(r.e, today) ? -1 : ['unf', 'cand'].includes(r.kind) && botRow(r) ? 0 : 1);   // 同じ状態の中では BOTかもを先に
  return out.sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || bot(a) - bot(b) || String(a.e?.next || a.it?.date || '').localeCompare(String(b.e?.next || b.it?.date || '')) || a.k.localeCompare(b.k));
}

// スコアの内訳（活動・反応・雰囲気・減点）
export const scoreTip = (e) => tr(`活動 ${e.sc.act}／反応 ${e.sc.react}／雰囲気 ${e.sc.vibe}${e.sc.bad ? `／減点 ${e.sc.bad}` : ''}。${SCORE_OK}点以上で続ける`, `활동 ${e.sc.act} / 반응 ${e.sc.react} / 분위기 ${e.sc.vibe}${e.sc.bad ? ` / 감점 ${e.sc.bad}` : ''}. ${SCORE_OK}점 이상이면 유지`);
function rowHtml(r) {
  const today = kstDay(), L = LB();
  const a = r.e ? r.e.acct : r.it.acct;
  const base = `data-p="${esc(r.p)}" data-ch="${esc(r.ch)}" data-a="${esc(a)}"`;
  const head = `<a class="ac" href="${esc(profUrl(r.ch, a))}" target="_blank" rel="noopener">${esc(a)}</a><span class="act">${esc(chName(r.p, r.ch))}</span><span class="fcs fcs-${r.kind}">${esc(r.kind === 'cand' && topOf(r.e) ? tr('最優先解除', '최우선 언팔로우') : r.kind === 'cand' && r.e.fy && !r.e.fy.ok ? tr('フォローなし（先に解除）', '팔로우 없음(먼저 언팔로우)') : r.kind === 'cand' && scored(r.e) ? tr('改善なし（解除する）', '개선 없음(언팔로우)') : L[r.kind])}</span>` +
    (r.e?.sc ? `<span class="fcs fcs-${r.e.sc.pt >= SCORE_OK ? 'watch' : 'cand'}" title="${esc(scoreTip(r.e))}">${tr(`スコア ${r.e.sc.pt}`, `점수 ${r.e.sc.pt}`)}</span>` : '') +
    (topOf(r.e) === 'wait' ? `<span class="fcs fcs-cand" title="${tr('長くフォローしているのに返さない相手。予定の日に、いちばん先に解除する', '오래 팔로우했는데 맞팔하지 않는 상대. 예정일에 가장 먼저 언팔로우')}">${tr(`最優先解除 ${md(r.e.top)}`, `최우선 언팔로우 ${md(r.e.top)}`)}</span>` : '') +
    (r.e?.keep ? `<span class="fcs fcs-keep">${tr('解除しない', '언팔로우 안 함')}</span>` : isOwn(a) ? `<span class="fcs fcs-keep" title="${tr('Remitech で運営するアカウント同士は解除しない', 'Remitech 운영 계정끼리는 언팔로우하지 않음')}">${tr('運営アカウント（解除しない）', '운영 계정(언팔로우 안 함)')}</span>` : '') + (r.e?.tag === 'btc' ? `<span class="fcs fcs-btc">${tr('BTC関連', 'BTC 관련')}</span>` : '') + (reactedOf(r.e) ? `<span class="fcs fcs-watch" title="${tr(`最近${REACT_DAYS}日にこちらへの反応（いいね・返信など）がある。テーマに関係なく維持`, `최근 ${REACT_DAYS}일 안에 우리에게 반응(좋아요·답글 등)이 있음. 테마와 관계없이 유지`)}">${tr('反応あり', '반응 있음')}${lastReactOf(r.e) ? ' ' + md(lastReactOf(r.e)) : ''}</span>` : '') + (relOf(r.e) === 'rel' ? `<span class="fcs fcs-watch">${tr('雰囲気が近い', '분위기 비슷')}</span>` : r.e?.rel === false ? `<span class="fcs fcs-btc">${tr('雰囲気が合わない', '분위기 안 맞음')}</span>` : '') + (botRow(r) ? `<span class="fcs fcs-btc" title="${tr(`フォローした日から${UNF_DAYS}日後に相手のフォローがなければ、優先して解除`, `팔로우한 날부터 ${UNF_DAYS}일 후 상대의 팔로우가 없으면 우선 언팔로우`)}">${tr('BOTかも', 'BOT일 수도')}</span>` : '') + (exOf(r.e) ? `<span class="fcs fcs-btc" title="${tr('#followback・F4F・フォロートレイン・like for like など交換目的', '#followback·F4F·팔로우 트레인·like for like 등 교환 목적')}">${tr('交換目的', '교환 목적')}</span>` : '') + (lowOf(r.e) ? `<span class="fcs fcs-btc" title="${tr(`最近${RECENT_DAYS}日の投稿がない・少ない`, `최근 ${RECENT_DAYS}일 게시물이 없거나 적음`)}">${tr('活動少', '활동 적음')}</span>` : '') + (r.e?.mutual === false ? `<span class="fcs">${tr('フォローされていない', '맞팔 아님')}</span>` : '');
  if (r.kind === 'off') {
    const e = r.e, F = FROM();
    const info = e ? `${esc(F[e.from] || '')} ${md(e.since)}` : tr(`${md(r.it.date)} にフォロー`, `${md(r.it.date)}에 팔로우`);
    return `<li>${head}<span class="why">${info}・${tr('登録だけ残す（点検・解除の作業はしない）', '등록만 남김(점검·언팔로우 작업은 안 함)')}</span></li>`;
  }
  if (r.it) {
    const d = md(r.it.date), wait = r.kind !== 'unf';
    const info = (r.kind === 'wait7'
      ? tr(`${d} にフォロー。${UNF_DAYS}日たったので、フォローを返したか・いいね等の反応（${REACT_MIN}回以上）があったかを見る`, `${d}에 팔로우. ${UNF_DAYS}일이 지났으니 맞팔했는지·좋아요 등 반응(${REACT_MIN}회 이상)이 있었는지 확인`)
      : r.kind === 'wait14'
      ? tr(`${d} にフォロー。${FOLLOW_DAYS}日たったので、返し率の答えを確定する${r.gone ? '（解除ずみ。そのあと返してくれたかだけ見る）' : ''}`, `${d}에 팔로우. ${FOLLOW_DAYS}일이 지났으니 맞팔률 결과를 확정${r.gone ? '(언팔로우함. 그 후 팔로우해 줬는지만 확인)' : ''}`)
      : tr(`${d} にフォロー。${UNF_DAYS}日たっても返さず、反応もなかったので解除する`, `${d}에 팔로우. ${UNF_DAYS}일이 지나도 맞팔도 반응도 없어 언팔로우`)) + (r.it.why ? `・${esc(r.it.why)}` : '');
    const btn = (k, t, title) => `<button type="button" class="logbtn sm" data-fc="${k}" data-d="${esc(r.it.date)}" ${base}${title ? ` title="${title}"` : ''}>${t}</button>`;
    const btns = wait
      ? btn('back', r.gone ? tr('フォローしてくれた', '팔로우해 줌') : tr('返した → 管理へ', '맞팔함 → 관리로')) +
        (r.gone ? '' : btn('react', tr('反応あり → 管理へ', '반응 있음 → 관리로'), tr('フォローは返さないが、こちらの投稿にいいね・返信・リポストをくれた。フォローを続ける', '맞팔은 없지만 우리 게시물에 좋아요·답글·리포스트를 줬다. 팔로우 유지'))) +
        (r.it.w7?.react ? '' : btn('noback', tr('どちらもない', '둘 다 없음')))
      : `<button type="button" class="logbtn sm" data-fc="gone" data-from="follow" data-why="${esc(whyOf(r).join('・'))}" ${base}>${tr('解除した', '언팔로우함')}</button>`;
    return `<li${r.over ? ' class="fcover"' : ''}>${head}<span class="its-acts">${btns}</span><span class="why">${info}</span></li>`;
  }
  const e = r.e, F = FROM();
  const parts = [`${esc(F[e.from] || '')} ${md(e.since)}`];
  if (e.last) parts.push(tr(`前回の点検 ${md(e.last)}（${e.res === 'active' ? '投稿・変動・反応のどれかあり' : 'どれもなし'}）`, `지난 점검 ${md(e.last)}(${e.res === 'active' ? '게시물·변동·반응 중 하나 있음' : '모두 없음'})`));
  if (e.lastPost) parts.push(tr(`最後の投稿 ${e.lastPost.slice(0, 4) === today.slice(0, 4) ? md(e.lastPost) : e.lastPost}`, `마지막 게시물 ${e.lastPost.slice(0, 4) === today.slice(0, 4) ? md(e.lastPost) : e.lastPost}`));
  if (typeof e.posts === 'number') parts.push(tr(`投稿数 ${e.posts.toLocaleString('ja-JP')}`, `게시물 수 ${e.posts.toLocaleString('ja-JP')}`));
  if (e.state === 'gone') parts.push(tr(`解除 ${md(e.goneAt || today)}`, `언팔로우 ${md(e.goneAt || today)}`) + (e.goneWhy ? `（${esc(e.goneWhy)}）` : ''));
  else if (topOf(e, today)) parts.push(`<b>${tr(`最優先解除：${md(e.top)} に解除する`, `최우선 언팔로우: ${md(e.top)}에 언팔로우`)}</b>`);
  else if (botWait(e, today)) parts.push(`<b>${tr(`BOTかも：${md(nextOf(e, today))} に相手のフォローがあるか見る（なければ優先して解除）`, `BOT일 수도: ${md(nextOf(e, today))}에 상대의 팔로우가 있는지 확인(없으면 우선 언팔로우)`)}</b>`);
  else if (lowWait(e)) parts.push(`<b>${tr(`解除候補：${md(e.next)} にもう一度見て、改善がなければ解除`, `언팔로우 후보: ${md(e.next)}에 다시 보고 개선이 없으면 언팔로우`)}</b>`);
  else if (e.next) parts.push(`<b>${tr(`次の点検 ${md(e.next)}`, `다음 점검 ${md(e.next)}`)}</b>`);
  if (e.fy) parts.push(tr(`${md(e.fy.date)} の確認：相手のフォロー${e.fy.ok ? 'あり' : 'なし'}`, `${md(e.fy.date)} 확인: 상대의 팔로우 ${e.fy.ok ? '있음' : '없음'}`));
  if (e.ana) parts.push(tr(`分析 ${md(e.ana.date)}：${esc(e.ana.why)}`, `분석 ${md(e.ana.date)}: ${esc(e.ana.why)}`));
  if (e.note) parts.push(esc(e.note));
  const btns = e.state === 'gone'
    ? `<button type="button" class="logbtn sm dng" data-fc="del" ${base} title="${tr('記録から消す', '기록에서 지우기')}">×</button>`
    : (r.kind === 'due' && botStage(e, today) === 'due' ? `<button type="button" class="logbtn sm" data-fc="fy" data-v="1" ${base}>${tr('フォローがある → 残す', '팔로우 있음 → 남김')}</button><button type="button" class="logbtn sm" data-fc="fy" data-v="" ${base}>${tr('ない → 優先して解除', '없음 → 우선 언팔로우')}</button>` : '') +
      `<button type="button" class="logbtn sm" data-fc="open" ${base}>${tr('点検', '점검')}</button><button type="button" class="logbtn sm" data-fc="keep" data-v="${e.keep ? '' : '1'}" ${base} title="${tr('Remitech の運営アカウント同士など、解除しない相手', 'Remitech 운영 계정끼리 등 언팔로우하지 않는 상대')}">${e.keep ? tr('解除しないを外す', '언팔로우 안 함 해제') : tr('解除しない', '언팔로우 안 함')}</button><button type="button" class="logbtn sm" data-fc="reacted" data-v="${e.reacted ? '' : '1'}" ${base} title="${tr(`今日、こちらの投稿にいいね・返信・リポストなどをくれたのを見た（${REACT_DAYS}日のあいだ、テーマに関係なく維持）`, `오늘 우리 게시물에 좋아요·답글·리포스트 등을 준 것을 봄(${REACT_DAYS}일 동안 테마와 관계없이 유지)`)}">${e.reacted ? tr('反応ありを外す', '반응 있음 해제') : tr('反応あり', '반응 있음')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="rel" data-v="${e.rel === true ? '' : '1'}" aria-pressed="${e.rel === true}" ${base} title="${tr('運営するアカウントの雰囲気に近い相手（活動していれば残す）', '운영 계정 분위기와 비슷한 상대(활동하면 남김)')}">${tr('雰囲気が近い', '분위기 비슷')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="rel" data-v="${e.rel === false ? '' : '0'}" aria-pressed="${e.rel === false}" ${base} title="${tr('運営するアカウントと雰囲気が合わない相手（こちらへの反応がなければ解除の順番に入る）', '운영 계정과 분위기가 안 맞는 상대(우리에게 반응이 없으면 언팔로우 순서에 들어감)')}">${tr('雰囲気が合わない', '분위기 안 맞음')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="low" data-v="${e.low ? '' : '1'}" aria-pressed="${!!e.low}" ${base} title="${tr('最近の投稿・活動が少ない（反応がなければ解除の順番に入る）', '최근 게시물·활동이 적음(반응이 없으면 언팔로우 순서에 들어감)')}">${tr('活動少', '활동 적음')}</button><button type="button" class="logbtn sm" data-fc="bot" data-v="${e.bot ? '' : '1'}" aria-pressed="${!!e.bot}" ${base} title="${tr(`BOTかもしれない相手（機械的な名前・投稿なし・連投や宣伝ばかりなど）。フォローは続けて、フォローした日から${UNF_DAYS}日後に相手のフォローがなければ優先して解除`, `BOT일지도 모르는 상대(기계적인 이름·게시물 없음·연속 게시나 광고뿐 등). 팔로우는 유지하고, 팔로우한 날부터 ${UNF_DAYS}일 후 상대의 팔로우가 없으면 우선 언팔로우`)}">${tr('BOTかも', 'BOT일 수도')}</button><button type="button" class="logbtn sm" data-fc="top" data-v="${e.top ? '' : '1'}" aria-pressed="${!!e.top}" ${base} title="${tr('長くフォローしているのに返さない相手。解除の順番のいちばん先に出す', '오래 팔로우했는데 맞팔하지 않는 상대. 언팔로우 순서의 맨 앞에 표시')}">${tr('最優先解除', '최우선 언팔로우')}</button><button type="button" class="logbtn sm" data-fc="ex" data-v="${e.ex ? '' : '1'}" aria-pressed="${!!e.ex}" ${base} title="${tr('#followback・#F4F・フォロートレイン・like for like など交換目的（雰囲気が合わない側。フォローバックもしない）', '#followback·#F4F·팔로우 트레인·like for like 등 교환 목적(분위기 안 맞음 쪽. 맞팔로우도 하지 않음)')}">${tr('交換目的', '교환 목적')}</button>${r.kind === 'cand' ? `<button type="button" class="logbtn sm pri" data-fc="gone" data-why="${esc(whyOf(r).join('・'))}" ${base}>${tr('解除した', '언팔로우함')}</button>` : `<button type="button" class="logbtn sm" data-fc="gone" data-why="${esc(whyOf(r).join('・'))}" ${base} title="${tr('点検の前に解除したとき', '점검 전에 언팔로우했을 때')}">${tr('解除', '언팔로우')}</button>`}<button type="button" class="logbtn sm dng" data-fc="del" ${base} title="${tr('記録から消す', '기록에서 지우기')}">×</button>`;
  const open = OPEN === `${r.p}|${r.ch}|${keyOf(a)}`;
  const form = open ? `<form class="logf item-edit" data-fc-form ${base}><div class="row">` +
    `<label>${tr('いちばん新しい投稿の日', '가장 최근 게시물 날짜')}<input type="date" name="lastPost" value="${esc(e.lastPost || '')}"></label>` +
    `<label>${tr('今の投稿数', '현재 게시물 수')}<input type="number" name="posts" min="0" value="${typeof e.posts === 'number' ? e.posts : ''}"></label>` +
    `<label title="${tr(`前の点検（なければ入った日）から今日まで。${REACT_MIN}回以上なら投稿がなくても維持`, `지난 점검(없으면 들어온 날)부터 오늘까지. ${REACT_MIN}회 이상이면 게시물이 없어도 유지`)}">${tr('こちらへの反応（いいね・返信・リポストの数）', '우리에게 준 반응(좋아요·답글·리포스트 수)')}<input type="number" name="react" min="0" placeholder="0"></label>` +
    `<label>${tr('点検した日', '점검한 날')}<input type="date" name="date" value="${today}"></label></div>` +
    (scored(e) ? `<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" name="priv" style="width:18px;height:18px;min-height:0;margin:0;flex:none">${tr('非公開で投稿が見えない', '비공개라 게시물이 안 보임')}</label>` : '') +
    `<p class="foot" style="margin:0">${scored(e) ? scoreRule() : tr(`最近${RECENT_DAYS}日に投稿がある、または投稿数が前回と違う → ${NEXT_DAYS}日後にまた点検。どちらもない → 非アクティブなので解除する。`, `최근 ${RECENT_DAYS}일 안에 게시물이 있거나 게시물 수가 지난번과 다름 → ${NEXT_DAYS}일 후 다시 점검. 둘 다 없음 → 비활성이므로 언팔로우.`)}</p>` +
    `<div class="acts"><button type="submit" class="logbtn pri">${tr('点検を記録', '점검 기록')}</button><button type="button" class="logbtn" data-fc="close">${tr('閉じる', '닫기')}</button><span class="logmsg" data-msg></span></div></form>` : '';
  if (r.over) parts.unshift(`<b>${tr(`今日の解除は${unfLimit(r.p, r.ch)}人に達した → 明日以降`, `오늘 언팔로우 ${unfLimit(r.p, r.ch)}명 도달 → 내일 이후`)}</b>`);
  return `<li${r.over ? ' class="fcover"' : ''}>${head}<span class="its-acts">${btns}</span><span class="why">${parts.join('・')}</span>${form}</li>`;
}

// スコアの付け方（点検の欄・運用のきまりに出す）
export const scoreRule = () => tr(`スコア＝活動（最後の投稿が7日以内40・30日以内30・60日以内15。投稿数が変わった、または非公開で投稿がある場合は30）＋こちらへの反応（最近${REACT_DAYS}日にあれば40）＋雰囲気（近い20・まだ分けていない10・合わない0）−減点（BOTかも30・交換目的30・こちらのフォローを外した20）。${SCORE_OK}点以上 → ${NEXT_DAYS}日後にまた見る。未満 → 解除候補に入れ、${GRACE_DAYS}日後にもう一度見て、まだ未満なら解除する。`, `점수 = 활동(마지막 게시물이 7일 이내 40·30일 이내 30·60일 이내 15. 게시물 수가 바뀌었거나 비공개인데 게시물이 있으면 30) + 우리에게 준 반응(최근 ${REACT_DAYS}일 안에 있으면 40) + 분위기(비슷 20·아직 분류 전 10·안 맞음 0) − 감점(BOT일 수도 30·교환 목적 30·우리 팔로우를 끊음 20). ${SCORE_OK}점 이상 → ${NEXT_DAYS}일 후 다시 확인. 미만 → 언팔로우 후보에 넣고, ${GRACE_DAYS}일 후 다시 보고 여전히 미만이면 언팔로우.`);
export function renderCheck(el, docs, regs) {
  const all = rows(docs, regs).filter((r) => PFILTER === 'all' || r.p === PFILTER), L = LB();
  const cnt = {}; for (const r of all) cnt[r.kind] = (cnt[r.kind] || 0) + 1;
  cnt.todo = (cnt.wait7 || 0) + (cnt.unf || 0) + (cnt.cand || 0) + (cnt.due || 0) + (cnt.wait14 || 0); cnt.all = all.length;
  // 解除の順番（2026-12-17 本人「フォロー解除となるのは、活動が低い（最近投稿がない）、運営するアカウントと雰囲気があわないなど」）：
  // 非アクティブ・返さない → 雰囲気が合わない（活動も少ない→フォローされていない→ほか）→ 雰囲気は近いが活動が少ない。
  // 最近60日にこちらへ反応がある人は入れない（「活動が活発で自分のアカウントにいい影響をもらえるなら、フォローはつづく」）。まだ分けていない人は「雰囲気の分類まだ」で分ける
  // 2026-12-17 本人「１ばん、そうする」：反応なし・活動が低い・雰囲気が合わない → 反応なし・雰囲気が合わない → 反応なし・雰囲気は合う・活動が低い。BOTらしい人（反応なし）はいちばん先
  // 2026-12-23 本人「７日後フォロー無けれど優先削除対象」：BOTかもで7日後にフォローがない相手を、返さない・非アクティブよりも先に
  // 2026-12-23 本人「長期的にフォローしていたが、フォローバックなかったものを最優先解除と指定する」：最優先解除をいちばん先に
  const pri = (r) => (topOf(r.e) ? -2 : ['unf', 'cand'].includes(r.kind) ? (botRow(r) ? -1 : 0) : botCut(r.e) ? 1 : relOf(r.e) === 'unrel' ? (lowOf(r.e) ? 2 : r.e.mutual === false ? 3 : 4) : 5);
  const base = (r) => !['gone', 'wait7', 'wait14', 'off'].includes(r.kind) && ((!botWait(r.e) && !scoreHold(r.e)) || topOf(r.e)) && !r.e?.keep && !isOwn(r.e?.acct || r.it?.acct);
  const inOrder = (r) => base(r) && (['unf', 'cand'].includes(r.kind) || (!reactedOf(r.e) && (topOf(r.e) || botCut(r.e) || lowOf(r.e) || relOf(r.e) === 'unrel')));
  const toCls = (r) => base(r) && !!r.e && r.kind !== 'cand' && relOf(r.e) === null && !reactedOf(r.e);
  cnt.cls = all.filter(toCls).length;
  cnt.order = all.filter(inOrder).length;
  const pick = FILTER === 'all' ? all : FILTER === 'todo' ? all.filter((r) => ['wait7', 'unf', 'cand', 'due', 'wait14'].includes(r.kind))
    : FILTER === 'cls' ? all.filter(toCls).sort((a, b) => (a.e.mutual === false ? 0 : 1) - (b.e.mutual === false ? 0 : 1) || a.k.localeCompare(b.k))
    : FILTER === 'order' ? all.filter(inOrder).sort((a, b) => pri(a) - pri(b) || (a.e?.since || '').localeCompare(b.e?.since || ''))
    : all.filter((r) => r.kind === FILTER);
  const ps = Object.keys(PROJ).filter((p) => regs[p] && (Object.keys(regs[p].people.X).length || Object.keys(regs[p].people.IG).length || all.some((r) => r.p === p)));
  const pf = ps.length > 1 ? `<div class="anaf" role="group" aria-label="${tr('プロジェクト', '프로젝트')}">${[['all', tr('すべて', '전체')], ...ps.map((p) => [p, PROJ[p]])].map(([k, l]) => `<button type="button" data-fcp="${esc(k)}" aria-pressed="${PFILTER === k}">${esc(l)}</button>`).join('')}</div>` : '';
  const sf = `<div class="anaf" role="group" aria-label="${tr('状態', '상태')}">${['todo', 'order', 'cls', 'wait7', 'unf', 'cand', 'due', 'wait14', 'low', 'watch', 'gone', 'off', 'all'].filter((k) => k !== 'off' || cnt.off).map((k) => `<button type="button" data-fcf="${k}" aria-pressed="${FILTER === k}">${esc(L[k])}${cnt[k] ? ' ' + cnt[k] : ''}</button>`).join('')}</div>`;

  const addBox = `<div class="logbar"><button type="button" class="logbtn pri" data-fc="toggle-add">+ ${tr('フォロー管理に追加', '팔로우 관리에 추가')}</button></div>` +
    `<div class="card" id="fc-addBox" hidden><form class="logf" data-fc-add><div class="row">` +
    `<label>${tr('プロジェクト', '프로젝트')}<select name="p">${Object.keys(PROJ).map((p) => `<option value="${p}"${p === (PFILTER === 'all' ? 'hiyoko' : PFILTER) ? ' selected' : ''}>${esc(PROJ[p])}</option>`).join('')}</select></label>` +
    `<label>SNS<select name="ch"><option value="X">X</option><option value="IG">Instagram</option></select></label>` +
    `<label>${tr('入った理由', '들어온 이유')}<select name="from"><option value="fb">${esc(FROM().fb)}</option><option value="follow">${esc(FROM().follow)}</option><option value="react">${esc(FROM().react)}</option></select></label>` +
    `<label>${tr('日付', '날짜')}<input type="date" name="date" value="${kstDay()}" required></label></div>` +
    `<label>${tr('アカウント（改行・スペース区切りで複数人可）', '계정(줄바꿈·공백으로 여러 명 가능)')} *<textarea name="acct" rows="2" placeholder="@user1&#10;@user2" required></textarea></label>` +
    `<div class="acts"><button type="submit" class="logbtn pri">${tr('保存する', '저장하기')}</button><button type="button" class="logbtn" data-fc="close-add">${tr('閉じる', '닫기')}</button><span class="logmsg" data-msg></span></div></form></div>`;

  // 雰囲気の基準（1行・押すと詳細）
  const vps = WORK.filter((p) => PFILTER === 'all' || PFILTER === p);
  const vibe = ['order', 'cls'].includes(FILTER) && vps.length ? `<div class="card fcvibe">${vps.map((p) => `<details><summary><b>${esc(PROJ[p])}</b> ${tr('雰囲気が合う', '분위기 맞음')}：${esc(VIBE[p].short())}</summary><ul>${VIBE[p].items().map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`).join('')}</div>` : '';
  // 解除は1アカウント1日10人：今日の数と、今日やる分（残り）だけを先頭に
  const today = kstDay(), done = {};
  for (const p of WORK) for (const ch of ['X', 'IG']) done[`${p}|${ch}`] = Object.values(regs[p]?.people?.[ch] || {}).filter((x) => x.state === 'gone' && x.goneAt === today).length;
  let lim = '';
  if (FILTER === 'order') {
    const left = {}; for (const k of Object.keys(done)) left[k] = Math.max(0, unfLimit(...k.split('|')) - done[k]);
    for (const r of pick) { const k = `${r.p}|${r.ch}`; if (k in left) { r.over = left[k] <= 0; if (!r.over) left[k]--; } }
    pick.sort((a, b) => (a.over ? 1 : 0) - (b.over ? 1 : 0));
    lim = `<p class="foot fclim">${tr(`解除は1アカウント1日${UNF_LIMIT}人まで（NACHA X は20人）。今日：`, `언팔로우는 계정당 하루 ${UNF_LIMIT}명까지(NACHA X는 20명). 오늘: `)}${Object.entries(done).filter(([k]) => vps.includes(k.split('|')[0])).map(([k, n]) => { const [p, ch] = k.split('|'), L = unfLimit(p, ch); return `${esc(chName(p, ch))} ${n >= L ? `<b class="warn">${n}/${L}</b>` : `${n}/${L}`}`; }).join('・')}</p>`;
  }
  const MAX = 200;
  const lst = pick.length
    ? `${lim}<div class="card"><ul class="its fcl">${pick.slice(0, MAX).map(rowHtml).join('')}</ul>${pick.length > MAX ? `<p class="foot">${tr(`ほか ${pick.length - MAX}人`, `그 외 ${pick.length - MAX}명`)}</p>` : ''}</div>`
    : `<div class="card"><p class="none">${FILTER === 'todo' ? tr('いまやることはありません。', '지금 할 일은 없습니다.') : tr('この状態の人はいません。', '이 상태인 사람은 없습니다.')}</p></div>`;
  el.innerHTML = pf + sf + addBox + vibe + lst;
}

export function bindCheck(el, redraw) {
  if (el.dataset.fcBound) return;
  el.dataset.fcBound = '1';
  el.addEventListener('click', async (ev) => {
    const f = ev.target.closest('button[data-fcf]'); if (f) { FILTER = f.dataset.fcf; return redraw(false); }
    const pb = ev.target.closest('button[data-fcp]'); if (pb) { PFILTER = pb.dataset.fcp; return redraw(false); }
    const b = ev.target.closest('button[data-fc]'); if (!b) return;
    const act = b.dataset.fc, { p, ch, a } = b.dataset;
    if (act === 'toggle-add') { const box = el.querySelector('#fc-addBox'); box.hidden = !box.hidden; return; }
    if (act === 'close-add') { el.querySelector('#fc-addBox').hidden = true; return; }
    if (act === 'open') { OPEN = `${p}|${ch}|${keyOf(a)}`; return redraw(false); }
    if (act === 'close') { OPEN = null; return redraw(false); }
    if (act === 'del' && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = tr('消す？', '지울까요?'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = '×'; } }, 4000); return; }
    b.disabled = true;
    try {
      if (act === 'back') await followResult(p, ch, b.dataset.d, a, true, 'owner');
      else if (act === 'react') await followResult(p, ch, b.dataset.d, a, 'react', 'owner');
      else if (act === 'noback') await followResult(p, ch, b.dataset.d, a, false, 'owner');
      else if (act === 'fy') await botCheck(p, ch, { [a]: !!b.dataset.v }, 'owner');
      else if (act === 'gone') await unfollow(p, ch, a, { from: b.dataset.from || 'fb', why: b.dataset.why || '', by: 'owner' });
      else if (act === 'del') await remove(p, ch, a);
      else if (act === 'keep') await mark(p, ch, a, { keep: !!b.dataset.v });
      else if (act === 'reacted') await mark(p, ch, a, { reacted: !!b.dataset.v });
      else if (act === 'bot') await mark(p, ch, a, { bot: !!b.dataset.v });
      else if (act === 'top') await mark(p, ch, a, { top: !!b.dataset.v });
      else if (act === 'ex') await mark(p, ch, a, { ex: !!b.dataset.v });
      else if (act === 'low') await mark(p, ch, a, { low: !!b.dataset.v });
      else if (act === 'rel') await mark(p, ch, a, { rel: b.dataset.v === '' ? null : b.dataset.v === '1' });
      await redraw(true);
    } catch (err) { b.disabled = false; b.title = err.message || tr('保存できませんでした', '저장하지 못했습니다'); b.classList.add('dng'); }
  });
  el.addEventListener('submit', async (ev) => {
    const form = ev.target.closest('form[data-fc-form], form[data-fc-add]'); if (!form) return;
    ev.preventDefault();
    const msg = form.querySelector('[data-msg]'), sub = form.querySelector('button[type="submit"]');
    sub.disabled = true; msg.className = 'logmsg'; msg.textContent = tr('保存中…', '저장 중…');
    try {
      if (form.hasAttribute('data-fc-add')) {
        const accts = form.acct.value.split(/[\s,、]+/).map((x) => x.trim()).filter(Boolean);
        await add(form.p.value, { ch: form.ch.value, date: form.date.value, from: form.from.value, items: accts.map((acct) => ({ acct })), by: 'owner' });
      } else {
        const { p, ch, a } = form.dataset;
        await check(p, ch, a, { lastPost: form.lastPost.value, posts: form.posts.value, react: form.react.value, date: form.date.value, priv: !!form.priv?.checked }, 'owner');
        OPEN = null;
      }
      await redraw(true);
    } catch (err) { msg.className = 'logmsg err'; msg.textContent = err.message || tr('保存できませんでした', '저장하지 못했습니다'); sub.disabled = false; }
  });
}
