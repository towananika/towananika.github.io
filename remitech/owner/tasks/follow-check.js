// フォロー管理の点検（2026-12-17 remitech）
// 「フォローに関する作業をフォロー管理と名前を変更」
// 「私がフォローした人は30日以内に最近投稿したかを確認する。投稿があるまたは変動（削除して投稿が少なくなる）があれば、180日延長。180日後また同じ作業」（＝フォローバックした相手のこと）
// 「相手がフォローしなくて私がフォローした場合、7日後フォローしたかを確認する。フォローがあればそのまま、フォロー管理へ。フォローしてなければ解除する」
// 「フォローバックは１日１０個のみ」
//
// 流れ（2026-12-24 本人が作り直し。数と採点は odds-core.js の「フォローから解除までの決まり」）：
//   A こちらから先にフォロー → 7日後に見る（返したか・反応があったか） ─ 返した → B へ
//                                   ├ 返さないが反応あり → 7日ごとに見て、最近30日に反応があるかぎり続ける。なくなったら解除
//                                   └ どちらもない → 14日後まで待ち、それでも返さず反応もなければ解除する（2026-12-28 本人「新規フォローなどはデータが不十分なので時間をおいて待つ必要がある」。前は7日で解除）。返し率の答えも14日後に確定
//   B フォローしてくれた相手（全員フォローバック）・返してくれた相手・前からの相手 → 30日ごとに採点 → 40点未満は解除候補 → その7日間に反応・投稿の再開などがなければ解除する。記録が足りない人は unk（まだわからない）で候補に入れない
//   BOT・スパムも B と同じ（同じ日の本人「そうする」）。フォロワー−フォローの余裕が足りないアカウントだけ、解除候補の BOT・スパムを先に外してよい
//
// 以前からのフォロー（2026-12-17 remitech「それもやろう」「BTC関連アカウントが多いと思うので、解除作業のとき、それらを優先すれば良いかも」）：
//   フォロー一覧を読んでまとめて入れる（from 'old'）。Remitech の運営アカウント同士は keep（解除しない）。BTC・暗号資産系は tag 'btc'、
//   相手がフォローしていない（X の「フォローされています」が無い）は mutual:false。「解除の順番」＝非アクティブ・返さない → BTC → フォローされていない。
// 置き場所：ハブの /posts（KV）、プロジェクトごとに1つの文書 fcheck-0000-00（名前は Worker の決まり「英字-数字4-数字2」に合わせた固定名。投稿管理の一覧には出ない）。
//   { sns:'fcheck', month:'0000-00', title, days:[], people:{ X:{ <key>:entry }, IG:{…} } }
//   entry = { acct, from:'fb'|'follow'|'react'|'old', rule:'s30'|'react', keep?, tag?:'btc', mutual?, since, next, state:'watch'|'cand'|'gone', posts?, lastPost?, last?, rx?:{ 日:{like,reply,…} }, sc?:{date,pt,react,fol,act,vibe,bad}, unk?:{date,miss:[…]}（まだわからない。足りない記録）, lowAt?, lowSc?, leftAt?, goneAt?, fbAt?（解除したあとに相手からフォローしてくれたと分かった日）, cuts?:[前に解除した日], note?, copy?, scam?, adult?, bot?, ex?, spam?:[日], harm?（12/24の古い印）, hist:[{date,posts,lastPost,pt,react,bad?,by}], by, at }
import { tr } from '/remitech/owner/owner-nav.js?v=17';
import { reactsLike, followsLike, PROJ, UNF_DAYS, FOLLOW_DAYS, kstDay, esc, md, chName, profUrl, folResults } from './like-log.js?v=43';
import { REFOLLOW_DAYS, FB_WAIT_DAYS, refollowAt, backAt, notFollowing, followedAfterCut, cutTwice, folStage, topStage, plusDays, SCORE_DAYS, GRACE_DAYS, HOLD_DAYS, SCORE_OK, REACT_PT, REACT_MAX, cleanRx, rxCount, rxSum, rxMax, scoreOf, scoreNext, improved, scoreReview, toRule, toFollower, mustCut, scoreGap, scoreStep, NEW_DAYS, RX_READY, BAD_PT, BAD_MAX, SPAM_MAX, badOf, badSum, hurtSince } from './odds-core.js?v=21';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
// フォローバックの上限（2026-12-24 本人「フォロバの上限でアルゴリズム的にいいところにおきたい」→ 案に「いいけど」。前の100人・30人より新しい）：フォロー追加とは別に数える。
// 2026-12-28 本人「フォロバは8時間毎に15人までにする」「おすすめで」→ 平日の FB_TIMES（10時・18時）の2回、X・IG とも1回 FB_ROUND 人まで。返す相手がいなければ休む。警告が出たら24時間止める。超えた分は次の回へ（前は9・13・17時の3回で IG 30人・X 15人）。根拠：IG は公式の数がなく非公式の目安が1時間20〜30・1日150〜200、X は 12/17 に13分で15人フォローして制限が出た
export const FB_ROUND = { X: 15, IG: 15 }, FB_LIMIT = { X: 30, IG: 30 }, FB_TIMES = [10, 18], RECENT_DAYS = 30;
// 点検・解除などの作業をするのは HIYOKO と NACHA だけ（2026-12-17 本人「フォロー管理はHIYOKOとNACHAのみ」）。
// ほかのプロジェクト（REEL・YUYU など）も登録は残す（本人「フォロー管理にはいれておいて。フォロー管理の作業をしないだけ」）→ 画面では「作業対象外」。
export const WORK = ['hiyoko', 'nacha'];
export const isWork = (p) => WORK.includes(p);
// 反応の基準（2026-12-17 remitech「フォローしなくてもいいねをやってくれるアカウントがあるかもしれない。そこではフォローは維持する」「いいねなど見てくれたり反応してくれることの基準は必要かも」）。
// 先にフォローした相手は、7日のあいだにこちらの投稿への反応（いいね・返信・リポスト・引用）が REACT_MIN 回以上あれば、フォローを返さなくても維持する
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
  for (const box of [j.people.X, j.people.IG]) for (const [k, e] of Object.entries(box)) toRule(e, k);
  return j;
}
export { SCORE_DAYS, GRACE_DAYS, HOLD_DAYS, SCORE_OK, REFOLLOW_DAYS, FB_WAIT_DAYS, refollowAt, backAt, followedAfterCut, cutTwice };
export const scored = (e) => !!e && e.rule === 's30';
// 解除候補（点数が足りず、改善を待っている間）
export const lowWait = (e) => scored(e) && !!e.lowAt && e.state === 'watch' && !e.keep;
async function putDoc(p, doc) {
  const r = await C.put(p, doc);
  if (r.status !== 200) throw new Error('save ' + r.status + ' ' + (r.error || ''));
  document.dispatchEvent(new CustomEvent('fcheck-changed'));
  return r;
}
function newEntry(ch, acct, from, since, v, by) {
  const e = { acct: atOf(acct), from: FROMS.includes(from) ? from : 'fb', since, next: null, state: 'watch', hist: [], by: by || 'ai', at: new Date().toISOString() };
  const posts = numOrNull(v.posts); if (posts !== null) e.posts = posts;
  if (isDate(v.lastPost)) e.lastPost = v.lastPost;
  if (v.note) e.note = String(v.note).slice(0, 200);
  marks(e, v);
  return toRule(e, keyOf(acct));
}
// 最近 REACT_DAYS 日にこちらへの反応（いいね・返信・リポスト等）があるか。日ごとの記録 rx・「反応あり」の印・点検で見た数から
export const REACT_DAYS = 30;
export const lastReactOf = (e) => {
  if (!e) return null;
  const ds = [typeof e.reacted === 'string' ? e.reacted : null, e.from === 'react' ? e.since : null, ...Object.keys(e.rx || {}), ...(e.hist || []).filter((h) => (h.react || 0) >= REACT_MIN).map((h) => h.date)].filter(Boolean).sort();
  return ds.length ? ds[ds.length - 1] : null;
};
// 30日のうち反応があった日の数
const rxDays = (e, date) => new Set([...Object.keys(e.rx || {}), typeof e.reacted === 'string' ? e.reacted : ''].filter((d) => d > addDays(date, -REACT_DAYS) && d <= date)).size;
export const reactedOf = (e, today) => { const d = lastReactOf(e); return !!e && (e.reacted === true || (!!d && d >= addDays(today || kstDay(), -REACT_DAYS))); };
// 活動少（画面の札だけ）：いちばん新しい投稿が RECENT_DAYS 日より前で、反応もない
export const lowOf = (e, today) => !!e && (e.low === true || (!!e.lastPost && e.lastPost < addDays(today || kstDay(), -RECENT_DAYS) && !reactedOf(e, today)));
// 交換目的（#followback・#F4F・フォロートレイン・like for like）→ 雰囲気が合わない側・点数で引く。フォローバックはする（2026-12-24 本人「全員をフォローバックする」）
export const exOf = (e) => !!e && e.ex === true;
// うちに悪い影響があるもの（2026-12-24 本人「減点でうちへ悪い影響のものを具体的にする」）。点は odds-core.js の BAD_PT、ここは名前と見分け方。
// 点数で引くだけで、流れはほかの人と同じ（同じ日の本人「そうする」「いい影響があればそれでも残す」）
export const BAD_L = () => ({
  copy: [tr('なりすまし・無断転載', '사칭·무단 전재'), tr('うちの名前・アイコンを使う、うちの絵やキャラを自分のものとして出す', '우리 이름·아이콘을 쓰거나 우리 그림·캐릭터를 자기 것으로 올림')],
  scam: [tr('詐欺', '사기'), tr('「当選した」「必ずもうかる」、ウォレット接続や秘密鍵を求める、偽の公式、DM・Telegram へ誘う投資話。暗号資産の話をしているだけなら付けない', '"당첨됐다"·"반드시 번다", 지갑 연결이나 개인키 요구, 가짜 공식, DM·Telegram으로 유도하는 투자 이야기. 암호화폐 이야기만 하는 경우는 붙이지 않음')],
  adult: [tr('成人向け', '성인물'), tr('名前・自己紹介・最近の投稿9件のどれかに、性的な画像や言葉、有料の成人向けページへのリンクがある', '이름·자기소개·최근 게시물 9개 중 하나에 성적인 이미지나 말, 유료 성인 페이지 링크가 있음')],
  bot: [tr('BOTかも', 'BOT일 수도'), tr('次の2つ以上：名前が文字と長い数字だけ／アイコンか自己紹介がない／フォロー1,000人以上でフォロワーがその10分の1以下／同じ文・画像やリンクだけの連投／投稿0件でフォロー500人以上', '다음 중 2개 이상: 이름이 글자와 긴 숫자뿐 / 아이콘이나 자기소개 없음 / 팔로우 1,000명 이상인데 팔로워가 그 10분의 1 이하 / 같은 글·이미지나 링크만 연속 게시 / 게시물 0개인데 팔로우 500명 이상')],
  ex: [tr('交換目的', '교환 목적'), tr('#followback・#F4F・#L4L、フォロートレイン、「フォローしたら返す」の約束が名前・自己紹介・最近の投稿にある。#artmoots のような友だち募集は付けない', '#followback·#F4F·#L4L, 팔로우 트레인, "팔로우하면 맞팔" 약속이 이름·자기소개·최근 게시물에 있음. #artmoots 같은 친구 모집은 붙이지 않음')],
  spam: [tr('うちへの宣伝', '우리에게 광고'), tr('うちの投稿に宣伝・リンク・「DM us」のコメントを書く、関係ないタグ付けをする', '우리 게시물에 광고·링크·"DM us" 댓글을 쓰거나 상관없는 태그를 닮')],
  harm: [tr('詐欺・成人向け', '사기·성인물'), tr('前の印。詐欺か成人向けに付け直す', '이전 표시. 사기나 성인물로 다시 붙인다')],
});
// 減点の一覧 [[種類, 点]] と合計。札に出す文は badChips
export const badsOf = (e, today) => (e ? badOf(e, today || kstDay()) : []);
export const badPtOf = (e, today) => badSum(badsOf(e, today));
export const badChips = (e) => badsOf(e).map(([k, n]) => { const [t, how] = BAD_L()[k]; return [t, (k === 'copy' ? tr('点数を0点にする', '점수를 0점으로 한다') : tr(`点数から${n}点引く`, `점수에서 ${n}점 감점`) + (k === 'bot' ? tr('（反応があれば引かない）', '(반응이 있으면 감점 안 함)') : '')) + tr('：', ': ') + how]; });
// 最優先解除（2026-12-23 本人）：長くフォローしているのに返さない相手。解除の順番のいちばん先に出し、予定の日（top）が来たら「解除する」に入る。
// 最近30日にこちらへの反応がある相手・運営アカウントは対象にしない
export const topOf = (e, today) => { const s = topStage(e, today || kstDay()); return s && !reactedOf(e, today) && !isOwn(e.acct) ? s : null; };
// 次に見る日：最優先解除は予定の日、ほかは次の点検の日
export const nextOf = (e, today) => (e && topOf(e, today) ? e.top : e?.next || null);
// 解除の1日の上限＝フォロー追加の数＋10人（2026-12-24 本人「前者にしよ」。先にフォローした相手の7日後の解除だけで枠が埋まり、点数で外す分が残らないため。前は10人、NACHA X だけ20人）
// HIYOKO は 10＋10、NACHA は 20＋10
export const UNF_LIMIT = 20;
export const UNF_LIMITS = { 'nacha|X': 30, 'nacha|IG': 30 };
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
  if (r.kind === 'unf') w.push(tr(`先にフォローしたが${FOLLOW_DAYS}日で返さない`, `먼저 팔로우했지만 ${FOLLOW_DAYS}일 안에 맞팔 안 함`));
  if (topOf(e)) w.push(tr('最優先解除：長くフォローしているが返さない', '최우선 언팔로우: 오래 팔로우했지만 맞팔 안 함'));
  const must = r.kind === 'cand' && mustCut(e, kstDay()).length > 0;   // 理由は、下の減点の名前で出る
  if (must) w.push(tr('点数に関係なく解除', '점수와 관계없이 언팔로우'));
  else if (r.kind === 'cand' && scored(e) && e.sc) w.push(tr(`スコア${e.sc.pt}点（${SCORE_OK}点未満）・その後${GRACE_DAYS}日も反応や改善なし`, `점수 ${e.sc.pt}점(${SCORE_OK}점 미만)·그 후 ${GRACE_DAYS}일도 반응이나 개선 없음`));
  else if (r.kind === 'cand' && e.rule === 'react') w.push(tr(`先にフォローした相手・${REACT_DAYS}日のあいだ反応がない`, `먼저 팔로우한 상대·${REACT_DAYS}일 동안 반응이 없음`));
  else if (r.kind === 'cand' && e.state === 'cand') w.push(tr('非アクティブ（前の点検で投稿も変動もない）', '비활성(이전 점검에서 게시물도 변동도 없음)'));
  if (!e && r.it?.bot) w.push(BAD_L().bot[0]);
  for (const [t] of badChips(e)) w.push(t);
  if (e && (e.rel === false || e.tag === 'btc')) w.push(e.tag === 'btc' ? tr('雰囲気が合わない（BTC関連）', '분위기 안 맞음(BTC 관련)') : tr('雰囲気が合わない', '분위기 안 맞음'));
  if (e && lowOf(e)) w.push(tr('活動が低い', '활동 적음'));
  if (e && e.mutual === false) w.push(tr('フォローされていない', '맞팔 아님'));
  if (e && !reactedOf(e)) w.push(tr(`${REACT_DAYS}日の反応なし`, `${REACT_DAYS}일 반응 없음`));
  return w;
}
// 関連する→'rel'、しない→'unrel'（印がなくても BTC関連は 'unrel'）、まだ分けていない→null
export const relOf = (e) => (!e ? null : e.ex === true ? 'unrel' : e.rel === true ? 'rel' : e.rel === false || e.tag === 'btc' ? 'unrel' : null);
// うちをフォローしているか。していた人が外したら、その日（leftAt）を残す（点数の答え合わせに使う）
function setMutual(e, ok) {
  if (e.state === 'gone') { if (!ok) delete e.fbAt; else if (notFollowing(e) && !e.fbAt) e.fbAt = kstDay(); }
  if (ok) delete e.leftAt; else if (e.mutual === true || (e.mutual === undefined && ['fb', 'follow'].includes(e.from))) e.leftAt = kstDay();
  e.mutual = ok;
}
function marks(e, v, date = kstDay()) {
  if (v.keep !== undefined) { if (v.keep) e.keep = true; else delete e.keep; }
  if (v.tag !== undefined) { if (v.tag) e.tag = String(v.tag).replace(/^#/, '').slice(0, 20); else delete e.tag; }
  if (v.mutual !== undefined && v.mutual !== null) { if (v.mutual && e.rule === 'react' && e.state !== 'gone') toFollower(e, kstDay()); else setMutual(e, !!v.mutual); }
  if (v.reacted !== undefined) { if (v.reacted) e.reacted = typeof v.reacted === 'string' ? v.reacted.slice(0, 10) : kstDay(); else delete e.reacted; }
  // 分析の記録（2026-12-17 本人「解除対象など、分析されたアカウントについては、各記録に追加して」）：{ date, res:'unf'|'keep'|'check', why }
  if (v.ana !== undefined) { if (v.ana && v.ana.why) e.ana = { date: isDate(v.ana.date) ? v.ana.date : kstDay(), res: ['unf', 'keep', 'check'].includes(v.ana.res) ? v.ana.res : 'check', why: String(v.ana.why).slice(0, 200) }; else delete e.ana; }
  for (const k of ['copy', 'scam', 'adult', 'bot', 'ex', 'harm']) if (v[k] !== undefined) { if (v[k]) e[k] = true; else delete e[k]; }
  if (v.scam || v.adult) delete e.harm;
  // spam：true＝その日に見た（同じ日は1回）、数＝最近の合計をその数にする、false・0＝消す
  if (v.spam !== undefined) {
    const old = e.spam || [], n = v.spam === true ? old.length + (old.includes(date) ? 0 : 1) : Math.max(0, Math.round(+v.spam) || 0);
    e.spam = (n > old.length ? old.concat(Array(n - old.length).fill(date)) : old.slice(old.length - n)).slice(-10);
    if (!e.spam.length) delete e.spam;
  }
  if (v.top !== undefined) { if (v.top) e.top = isDate(v.top) ? v.top : kstDay(); else delete e.top; }
  if (v.low !== undefined) { if (v.low) e.low = true; else delete e.low; }
  if (v.rel !== undefined) { if (v.rel === null || v.rel === '') delete e.rel; else e.rel = !!v.rel; }
  if (e.keep && e.state === 'cand') { e.state = 'watch'; e.next = addDays(kstDay(), SCORE_DAYS); }
}

// フォロー管理に入れる（フォローバックした相手・先にフォローして返してくれた相手）。すでにいる人は変えない。解除した相手は REFOLLOW_DAYS 日たつまで入れない（hold で返す）。たっていれば入れ直す
// 解除したあとに相手からフォローしてくれた人（followedAfterCut）のフォローバック（from 'fb'）は、解除から FB_WAIT_DAYS 日（2回以上解除した人は90日）たっていれば入れ直す。items の fbAt＝相手がフォローしてくれた日（通知で分かるとき）
const BACK_KEEP = [...Object.keys(BAD_PT), 'rel', 'tag', 'rx', 'keep'];
export async function add(p, o) {
  const ch = chOf(o.ch), date = isDate(o.date) ? o.date : kstDay(), from = FROMS.includes(o.from) ? o.from : 'fb';
  const items = (o.items || []).map((x) => (typeof x === 'string' ? { acct: x } : x)).filter((x) => keyOf(x.acct));
  if (!items.length) throw new Error('items: empty');
  const doc = await getDoc(p), box = doc.people[ch];
  let added = 0, kept = 0, gone = 0; const hold = [];
  for (const it of items) {
    const k = keyOf(it.acct), cur = box[k];
    if (cur && cur.state !== 'gone') { marks(cur, cur.rule === 'react' && (it.from || from) !== 'react' ? { ...it, mutual: true } : it); kept++; continue; }
    // followed＝フォローした日。そのあとで解除した相手は入れ直さない（もうフォローしていない）
    if (cur && it.followed && goneAfter(cur, it.followed)) { gone++; continue; }
    const day = isDate(it.date) ? it.date : date, fbo = { fb: true, at: isDate(it.fbAt) ? it.fbAt : '' }, isFb = (it.from || from) === 'fb';
    const until = !it.followed && (isFb ? backAt(cur, day, fbo) : refollowAt(cur, day));
    const back = !it.followed && isFb && !until && !!refollowAt(cur, day);   // 90日より早く戻す
    if (until) { hold.push({ acct: cur.acct, goneAt: cur.goneAt, until }); continue; }
    box[k] = newEntry(ch, it.acct, it.from || from, isDate(it.date) ? it.date : date, it, o.by);
    // 早く戻す人は、前に付けた印（減点・雰囲気）と反応を残す。消えると次の点数が高く出るため
    if (back) { const e = box[k]; for (const n of BACK_KEEP) if (e[n] === undefined && cur[n] !== undefined) e[n] = cur[n]; e.mutual = true; }
    if (cur?.goneAt) box[k].cuts = (cur.cuts || []).concat(cur.goneAt).slice(-5);   // 前に解除した日は、90日たって入れ直すときも残す（cutTwice）
    added++;
  }
  if (added || kept) await putDoc(p, doc);
  // フォローバックした人の中に、先にいいねした相手がいれば、いいねの記録に「返した」を入れる（入らなくても、フォロー管理の記録は残す）
  const fbs = items.filter((x) => (x.from || from) === 'fb' && box[keyOf(x.acct)]?.since === (isDate(x.date) ? x.date : date)).map((x) => x.acct);
  let liked = 0; if (fbs.length) try { liked = await followsLike(p, ch, fbs, date); } catch (e) { console.warn('followsLike', e); }
  return { ok: true, added, kept, ...(liked ? { liked } : {}), ...(gone ? { gone } : {}), ...(hold.length ? { hold } : {}), todayFb: Object.values(box).filter((e) => e.from === 'fb' && e.since === kstDay() && e.state !== 'gone').length, perDay: FB_LIMIT[ch] };
}

// フォローする前に見る：渡した相手のうち、解除してから REFOLLOW_DAYS 日たっていない人（[{ acct, goneAt, until }]）
// フォローバックのときは o.fb を true にする：解除したあとに相手からフォローしてくれた人は FB_WAIT_DAYS 日で返せる。こちらから新しくフォローするときは付けない
export async function holds(p, ch, accts, date, o = {}) {
  const box = (await getDoc(p)).people[chOf(ch)], out = [];
  for (const a of accts || []) { const e = box[keyOf(a)], day = isDate(date) ? date : kstDay(), until = o.fb ? backAt(e, day, { fb: true }) : refollowAt(e, day); if (until) out.push({ acct: e.acct, goneAt: e.goneAt, until }); }
  return out;
}
export const holdMsg = (hold) => tr('解除してからの期間がたっていないので、フォローしない：', '언팔로우 후 기간이 지나지 않아 팔로우하지 않음: ') + hold.map((x) => tr(`${x.acct}（${md(x.until)}から）`, `${x.acct}(${md(x.until)}부터)`)).join('・');

// フォローした日（date）よりあとに解除したか
const goneAfter = (e, date) => !!e && e.state === 'gone' && (!e.goneAt || e.goneAt >= date);

// 通知・お知らせで見た反応を、その日の数で入れる：map = { '@a': { like:2, reply:1 } }（X は like・repost・reply・quote、IG は like・comment・share。宣伝だけの返信は数えない）
// 同じ日に何度入れても足さない（大きいほうを残す）。解除した相手の分も残す（点数の答え合わせに使う）
export async function reacts(p, ch, map, o = {}) {
  ch = chOf(ch);
  const doc = await getDoc(p), date = isDate(o.date) ? o.date : kstDay(), miss = []; let n = 0;
  for (const [acct, v] of Object.entries(map || {})) {
    const e = doc.people[ch][keyOf(acct)], rx = cleanRx(ch, v);
    if (!e) { miss.push(acct); continue; }
    if (!rxCount(rx)) continue;
    e.rx = Object.fromEntries(Object.entries({ ...e.rx, [date]: rxMax(e.rx?.[date], rx) }).filter(([d]) => d > addDays(date, -RX_KEEP)));
    n++;
  }
  if (n) await putDoc(p, doc);
  // フォロー管理にいない相手（いいねだけの人）の反応も、いいねの記録に残す。だれも反応していなくても {} で呼ぶと「読んだ」が残る。o.from＝どの日の分から読んだか（なければ前に読んだ日から）
  const L = await reactsLike(p, ch, map, { date, from: o.from });
  return { ok: true, n, liked: L.liked, from: L.from, miss };
}
const RX_KEEP = 120;
// フォロワー一覧（全員）と照らして、うちをフォローしているかを全員分入れる。A の相手が返してくれていたら B に移る。解除した相手は、そのあと外されたかが分かる
export async function syncMutual(p, ch, followers) {
  ch = chOf(ch);
  const F = new Set((followers || []).map(keyOf)), doc = await getDoc(p), out = { followers: 0, left: 0, moved: 0, again: [] };   // again＝解除したあとにフォローしてくれた人で、期間がたった人（フォローバックしてよい）
  for (const [k, e] of Object.entries(doc.people[ch])) {
    const ok = F.has(k), left = e.leftAt, rule = e.rule;
    marks(e, { mutual: ok });
    if (ok) out.followers++; else if (e.leftAt && !left) out.left++;
    if (rule === 'react' && e.rule === 's30') out.moved++;
    if (followedAfterCut(e) && !backAt(e) && refollowAt(e)) out.again.push(e.acct);
  }
  await putDoc(p, doc);
  return out;
}

// 点検の結果を入れる：lastPost＝その人のいちばん新しい投稿の日、posts＝今の投稿数
export async function check(p, ch, acct, v, by, shared) {
  ch = chOf(ch); v = v || {};
  const date = isDate(v.date) ? v.date : kstDay();
  const doc = shared || await getDoc(p), k = keyOf(acct);
  const e = doc.people[ch][k] || (doc.people[ch][k] = newEntry(ch, acct, v.from || 'fb', date, {}, by));
  const posts = numOrNull(v.posts), lastPost = isDate(v.lastPost) ? v.lastPost : null;
  const changed = posts !== null && typeof e.posts === 'number' && posts !== e.posts;
  marks(e, Object.fromEntries(['rel', 'copy', 'scam', 'adult', 'bot', 'harm', 'ex', 'spam', 'mutual', 'reacted', 'ana'].filter((n) => v[n] !== undefined).map((n) => [n, v[n]])), date);
  // react＝点検のときに見た反応の合計（B は最近30日、解除候補と A は最近7日。数だけなら いいね）。毎日の記録 rx と大きいほうを使う
  // どちらも、30日以内に反応があれば候補にしない。react を渡さない・空（{}）＝反応を見ていない。見てなかったときは 0 を渡す
  const days = REACT_DAYS;
  const rx = rxMax(rxSum(e.rx, date, days), cleanRx(ch, v.react));
  const seen = v.react !== undefined && v.react !== null && v.react !== '' && !(typeof v.react === 'object' && !Object.keys(v.react).length);
  if (!rxCount(rx) && (e.reacted === true || (e.reacted && e.reacted > addDays(date, -days)))) rx.like = 1;
  const react = rxCount(rx), must = mustCut(e, date).length > 0, isNew = date < addDays(e.since, NEW_DAYS);
  let step, sc = null, gap = null;
  delete e.unk;
  if (e.rule === 'react') {
    const got = react >= REACT_MIN || reactedOf(e, date);
    step = e.keep ? 'keep' : must ? 'cut' : got ? 'keep' : isNew || (!seen && date < RX_READY) ? 'unk' : 'cut';
    if (step === 'unk') e.unk = { date, miss: [...(isNew ? ['new'] : []), ...(seen ? [] : ['react'])] };
    if (step !== 'cut') { e.state = 'watch'; e.next = addDays(date, HOLD_DAYS); }
  } else {
    // うちをフォローしているか：記録がなければ、フォローバックした相手だけ「している」とみなす
    const mutual = e.mutual ?? (e.from === 'fb' ? true : null), fact = { ch, date, rx, days: rxDays(e, date), seen, same: posts !== null && posts === e.posts, lastPost, posts, changed, priv: !!v.priv, mutual, rel: e.rel === true ? true : e.rel === false || e.tag === 'btc' ? false : null, ...Object.fromEntries(Object.keys(BAD_PT).map((k) => [k, e[k]])) };
    sc = scoreOf(fact); gap = scoreGap(fact);
    // 解除候補は、30日の点数ではなく、候補になってからの反応・投稿の再開・フォロー戻しで決める
    const since = e.lowAt ? rxCount(cleanRx(ch, v.react)) + Object.entries(e.rx || {}).filter(([d]) => d > e.lowAt && d <= date).length + (e.reacted > e.lowAt ? 1 : 0) : 0;
    // 害の印で候補になった人は、印が外れて点が足りていれば残す
    const better = !!e.lowAt && (improved({ react: since, before: e.lowSc, now: sc.parts, hurt: hurtSince(e, e.lowAt) }) || (!!e.lowSc?.must && sc.pt >= SCORE_OK));
    const fresh = isNew && gap.min < SCORE_OK;
    step = e.keep ? 'keep' : scoreStep({ pt: sc.pt, lowAt: e.lowAt, date, better, must, react, unk: fresh || gap.unk });
    if (step === 'unk') { delete e.sc; e.unk = { date, miss: [...(fresh ? ['new'] : []), ...(gap.unk ? gap.miss : [])] }; sc = null; }
    else e.sc = { date, pt: sc.pt, ...sc.parts };
    if (step === 'low') e.lowSc = { act: sc.parts.act, fol: sc.parts.fol, ...(must ? { must: true } : {}) };
    if (step === 'keep') { e.state = 'watch'; delete e.lowAt; delete e.lowSc; e.next = addDays(date, SCORE_DAYS); }
    else if (step === 'unk') { e.state = 'watch'; delete e.lowAt; delete e.lowSc; e.next = fresh ? addDays(e.since, NEW_DAYS) : addDays(date, SCORE_DAYS); }
    else if (step !== 'cut') { e.state = 'watch'; if (step === 'low') e.lowAt = date; e.next = addDays(e.lowAt, GRACE_DAYS); }
  }
  if (step === 'cut') { e.state = 'cand'; e.next = null; }
  e.hist = (e.hist || []).concat([{ date, posts, lastPost, react, ...(sc ? { pt: sc.pt, ...(sc.parts.bad ? { bad: badOf(e, date).map(([k]) => k) } : {}) } : {}), ...(changed ? { from: e.posts } : {}), by: by || 'ai' }]).slice(-20);
  if (posts !== null) e.posts = posts;
  if (lastPost) e.lastPost = lastPost;
  e.last = date; delete e.res;
  if (v.note) e.note = String(v.note).slice(0, 200);
  if (!shared) await putDoc(p, doc);
  return { ok: true, acct: e.acct, step, react, next: e.next, ...(e.unk ? { miss: e.unk.miss } : {}), ...(sc ? { pt: sc.pt, parts: sc.parts } : {}) };
}
export async function checks(p, ch, map, by) {
  // 1回だけ読み、1回だけ保存する（100人を続けて点検しても、保存の回数が増えない）
  const out = [], doc = await getDoc(p);
  for (const [a, v] of Object.entries(map || {})) out.push(await check(p, ch, a, v, by, doc));
  if (out.length) await putDoc(p, doc);
  return out;
}

// 解除した（点検で解除候補になった人、14日後に返さなかった人）
export async function unfollow(p, ch, acct, o) {
  ch = chOf(ch); o = o || {};
  if (!OWN.size) await loadOwn();
  if (isOwn(acct)) throw new Error('own account: Remitech で運営するアカウントは解除しない');
  const date = isDate(o.date) ? o.date : kstDay();
  const doc = await getDoc(p), k = keyOf(acct);
  const e = doc.people[ch][k] || (doc.people[ch][k] = newEntry(ch, acct, o.from || 'follow', date, {}, o.by));
  const before = Object.values(doc.people[ch]).filter((x) => x.state === 'gone' && x.goneAt === date && keyOf(x.acct) !== k).length;
  e.state = 'gone'; e.goneAt = date; e.next = null; delete e.fbAt;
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
  return { ok: true, acct: e.acct, keep: !!e.keep, tag: e.tag || '', mutual: e.mutual, reacted: reactedOf(e), lastReact: lastReactOf(e), rel: relOf(e), low: lowOf(e), bad: badsOf(e), top: e.top || '' };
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

window.followCheck = { add, followedAfterCut, holds, holdMsg, REFOLLOW_DAYS, FB_WAIT_DAYS, check, checks, unfollow, mark, markMany, remove, list, followResult, reacts, syncMutual, isOwn, UNF_DAYS, FOLLOW_DAYS, FB_LIMIT, FB_ROUND, FB_TIMES, RECENT_DAYS, REACT_MIN, REACT_DAYS, REACT_PT, WORK, UNF_LIMIT, UNF_LIMITS, unfLimit, SCORE_DAYS, GRACE_DAYS, HOLD_DAYS, NEW_DAYS, SCORE_OK, BAD_PT, BAD_L, scoreOf };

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
// 害がはっきりしているのに、まだ解除候補に入っていない人は、日を待たずに点検に出す
export const mustDue = (e, today) => !e.lowAt && mustCut(e, today).length > 0;
const stateOf = (e, today) => (e.state === 'gone' ? 'gone' : isOwn(e.acct) || e.keep ? 'watch' : e.state === 'cand' || topOf(e, today) === 'now' ? 'cand' : (nextOf(e, today) || '9') <= today || mustDue(e, today) ? 'due' : lowWait(e) ? 'low' : 'watch');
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
// VIEW：'cut'＝解除する人だけ（2026-12-24 本人「解除タブでは解除対象になったものだけみれるかな。UIはシンプルに」、カードで「候補」は出さないを選択）／'work'＝点検・7日確認などの作業（下のリンクか「まとめ」の人数から開く。7日待っている解除候補もこちら）
// 2026-12-29 から3ページ：#follow-check 解除する／#follow-check-work 点検／#follow-check-score 点数の様子（並びは index.html の #fcNav）
const viewOf = () => ({ '#follow-check-work': 'work', '#follow-check-score': 'score' }[location.hash] || 'cut');
let VIEW = 'cut', FILTER = 'todo', PFILTER = 'all', OPEN = null;
let MOREN = 50;
export const setFilter = (k) => { if (!['unf', 'cand', 'order'].includes(k)) FILTER = k; };
const LB = () => ({
  todo: tr('やること', '할 일'), order: tr('解除の順番', '언팔로우 순서'), cls: tr('雰囲気の分類まだ', '분위기 분류 전'), wait7: tr(`${UNF_DAYS}日確認`, `${UNF_DAYS}일 확인`), wait14: tr(`${FOLLOW_DAYS}日の答え`, `${FOLLOW_DAYS}일 결과`), unf: tr('解除する', '언팔로우할 것'), due: tr('点検の日', '점검일'),
  low: tr(`解除候補（${GRACE_DAYS}日待つ）`, `언팔로우 후보(${GRACE_DAYS}일 대기)`), cand: tr('点数・反応なしで解除する', '점수·반응 없음으로 언팔로우'), watch: tr('見守り中', '지켜보는 중'), gone: tr('解除済み', '언팔함'),
  off: tr('作業対象外', '작업 대상 아님'), all: tr('すべて', '전체'),
});
const FROM = () => ({ fb: tr('フォローバック', '맞팔로우'), follow: tr('先にフォロー→返してくれた', '먼저 팔로우→맞팔해 줌'), react: tr('先にフォロー→返さないが反応あり（いいね等）', '먼저 팔로우→맞팔은 없지만 반응 있음(좋아요 등)'), old: tr('以前からフォロー', '이전부터 팔로우') });

const badRow = (r) => Math.max(badPtOf(r.e), r.it?.bot ? BAD_PT.bot : 0);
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
  const bot = (r) => (r.kind === 'cand' && topOf(r.e, today) ? -1 : ['unf', 'cand'].includes(r.kind) && badRow(r) ? 0 : 1);   // 同じ状態の中では 減点のある人を先に
  return out.sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || bot(a) - bot(b) || String(a.e?.next || a.it?.date || '').localeCompare(String(b.e?.next || b.it?.date || '')) || a.k.localeCompare(b.k));
}

// 「まだわからない」の理由（足りない記録）
export const unkTip = (e) => { const T = { new: tr(`フォローして${NEW_DAYS}日たっていない`, `팔로우하고 ${NEW_DAYS}일이 안 됨`), fol: tr('うちをフォローしているか', '우리를 팔로우하는지'), act: tr('最近の投稿', '최근 게시물'), vibe: tr('雰囲気', '분위기'), react: tr('30日分の反応', '30일치 반응') }, m = e.unk.miss.filter((k) => k !== 'new').map((k) => T[k]); return [e.unk.miss.includes('new') ? T.new : '', m.length ? tr(`まだ記録がない：${m.join('・')}`, `아직 기록 없음: ${m.join('·')}`) : ''].filter(Boolean).join('／') + tr('。解除候補には入れない', '. 언팔로우 후보에 넣지 않음'); };
// スコアの内訳（反応・反応した日の数・フォロー・活動・雰囲気・減点）
export const scoreTip = (e) => tr(`反応 ${e.sc.react}${e.sc.freq ? `／何日も反応 ${e.sc.freq}` : ''}／うちをフォロー ${e.sc.fol}／活動 ${e.sc.act}／雰囲気 ${e.sc.vibe}${e.sc.bad ? `／減点 ${e.sc.bad}（${badChips(e).map(([t]) => t).join('・')}）` : ''}。${SCORE_OK}点以上で続ける`, `반응 ${e.sc.react}${e.sc.freq ? ` / 여러 날 반응 ${e.sc.freq}` : ''} / 우리를 팔로우 ${e.sc.fol} / 활동 ${e.sc.act} / 분위기 ${e.sc.vibe}${e.sc.bad ? ` / 감점 ${e.sc.bad}(${badChips(e).map(([t]) => t).join('·')})` : ''}. ${SCORE_OK}점 이상이면 유지`);
const RXL = () => ({ like: tr('いいね', '좋아요'), repost: tr('リポスト', '리포스트'), reply: tr('返信', '답글'), quote: tr('引用', '인용'), comment: tr('コメント', '댓글'), share: tr('シェア・メンション', '공유·멘션') });
const rxText = (e, today) => Object.entries(rxSum(e.rx, today, REACT_DAYS)).map(([k, n]) => `${RXL()[k] || k}${n}`).join('・');
// 点検の欄の「うちに悪い影響」：種類ごとの見分け方と引く点
const badForm = (e) => `<fieldset class="fcbad"><legend>${tr(`うちに悪い影響（当てはまるものだけ。合わせて${BAD_MAX}点まで引く）`, `우리에게 나쁜 영향(해당하는 것만. 합쳐서 ${BAD_MAX}점까지 감점)`)}</legend>${Object.entries(BAD_L()).filter(([k]) => k !== 'harm' || e.harm).map(([k, [t, how]]) => {
  const n = badsOf({ spam: e.spam }).length ? (e.spam || []).length : 0, pt = k === 'copy' ? tr('0点にする', '0점으로') : `−${BAD_PT[k]}` + (k === 'spam' ? tr(`×回数（${SPAM_MAX}回まで）`, `×횟수(${SPAM_MAX}회까지)`) : '');
  const inp = k === 'spam' ? `<input type="number" name="bad-spam" min="0" max="10" value="${n || ''}" placeholder="0" aria-label="${tr('最近30日の回数', '최근 30일 횟수')}">` : `<input type="checkbox" name="bad-${k}"${e[k] ? ' checked' : ''}>`;
  return `<label>${inp}<span><b>${esc(t)}</b> <em>${pt}</em><small>${esc(how)}</small></span></label>`;
}).join('')}</fieldset>`;
const readBad = (form) => (form.querySelector('.fcbad') ? Object.fromEntries([...form.querySelectorAll('[name^="bad-"]')].map((i) => [i.name.slice(4), i.type === 'checkbox' ? i.checked : +i.value || 0])) : {});
function rowHtml(r, cut) {
  const today = kstDay(), L = LB();
  const a = r.e ? r.e.acct : r.it.acct;
  const base = `data-p="${esc(r.p)}" data-ch="${esc(r.ch)}" data-a="${esc(a)}"`;
  const head = `<a class="ac" href="${esc(profUrl(r.ch, a))}" target="_blank" rel="noopener">${esc(a)}</a><span class="act">${esc(chName(r.p, r.ch))}</span><span class="fcs fcs-${r.kind}">${esc(r.kind === 'cand' && topOf(r.e) ? tr('最優先解除', '최우선 언팔로우') : r.kind === 'cand' && mustCut(r.e, today).length ? tr('悪い影響（解除する）', '나쁜 영향(언팔로우)') : r.kind === 'cand' && r.e.rule === 'react' ? tr('反応なし（解除する）', '반응 없음(언팔로우)') : r.kind === 'cand' && r.e.sc ? tr('改善なし（解除する）', '개선 없음(언팔로우)') : r.kind === 'cand' ? tr('非アクティブ（解除する）', '비활성(언팔로우)') : L[r.kind])}</span>` +
    (r.e?.sc ? `<span class="fcs fcs-${r.e.sc.pt >= SCORE_OK ? 'watch' : 'cand'}" title="${esc(scoreTip(r.e))}">${tr(`スコア ${r.e.sc.pt}`, `점수 ${r.e.sc.pt}`)}</span>` : r.e?.unk ? `<span class="fcs" title="${esc(unkTip(r.e))}">${tr('まだわからない', '아직 모름')}</span>` : '') +
    (topOf(r.e) === 'wait' ? `<span class="fcs fcs-cand" title="${tr('長くフォローしているのに返さない相手。予定の日に、いちばん先に解除する', '오래 팔로우했는데 맞팔하지 않는 상대. 예정일에 가장 먼저 언팔로우')}">${tr(`最優先解除 ${md(r.e.top)}`, `최우선 언팔로우 ${md(r.e.top)}`)}</span>` : '') +
    (r.e?.keep ? `<span class="fcs fcs-keep">${tr('解除しない', '언팔로우 안 함')}</span>` : isOwn(a) ? `<span class="fcs fcs-keep" title="${tr('Remitech で運営するアカウント同士は解除しない', 'Remitech 운영 계정끼리는 언팔로우하지 않음')}">${tr('運営アカウント（解除しない）', '운영 계정(언팔로우 안 함)')}</span>` : '') + (r.e?.tag === 'btc' ? `<span class="fcs fcs-btc">${tr('BTC関連', 'BTC 관련')}</span>` : '') + (reactedOf(r.e) ? `<span class="fcs fcs-watch" title="${tr(`最近${REACT_DAYS}日にこちらへの反応（いいね・返信など）がある`, `최근 ${REACT_DAYS}일 안에 우리에게 반응(좋아요·답글 등)이 있음`)}">${tr('反応あり', '반응 있음')}${lastReactOf(r.e) ? ' ' + md(lastReactOf(r.e)) : ''}</span>` : '') + (relOf(r.e) === 'rel' ? `<span class="fcs fcs-watch">${tr('雰囲気が近い', '분위기 비슷')}</span>` : r.e?.rel === false ? `<span class="fcs fcs-btc">${tr('雰囲気が合わない', '분위기 안 맞음')}</span>` : '') + (r.e ? badChips(r.e) : r.it?.bot ? badChips({ bot: true }) : []).map(([t, l]) => `<span class="fcs fcs-cand" title="${esc(l)}">${esc(t)}</span>`).join('') + (lowOf(r.e) ? `<span class="fcs fcs-btc" title="${tr(`最近${RECENT_DAYS}日の投稿がない・少ない`, `최근 ${RECENT_DAYS}일 게시물이 없거나 적음`)}">${tr('活動少', '활동 적음')}</span>` : '') + (r.e?.mutual === false ? `<span class="fcs">${tr('フォローされていない', '맞팔 아님')}</span>` : '');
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
      : tr(`${d} にフォロー。${FOLLOW_DAYS}日たっても返さず、反応もなかったので解除する`, `${d}에 팔로우. ${FOLLOW_DAYS}일이 지나도 맞팔도 반응도 없어 언팔로우`)) + (r.it.why ? `・${esc(r.it.why)}` : '');
    const btn = (k, t, title) => `<button type="button" class="logbtn sm" data-fc="${k}" data-d="${esc(r.it.date)}" ${base}${title ? ` title="${title}"` : ''}>${t}</button>`;
    const btns = wait
      ? btn('back', r.gone ? tr('フォローしてくれた', '팔로우해 줌') : tr('返した → 管理へ', '맞팔함 → 관리로')) +
        (r.gone ? '' : btn('react', tr('反応あり → 管理へ', '반응 있음 → 관리로'), tr('フォローは返さないが、こちらの投稿にいいね・返信・リポストをくれた。フォローを続ける', '맞팔은 없지만 우리 게시물에 좋아요·답글·리포스트를 줬다. 팔로우 유지'))) +
        (r.it.w7?.react ? '' : btn('noback', tr('どちらもない', '둘 다 없음')))
      : `<button type="button" class="logbtn sm" data-fc="gone" data-from="follow" data-why="${esc(whyOf(r).join('・'))}" ${base}>${tr('解除した', '언팔함')}</button>`;
    if (cut) return cutRow(r, a, base, info, '', '');
    return `<li${r.over ? ' class="fcover"' : ''}>${head}<span class="its-acts">${btns}</span><span class="why">${info}</span></li>`;
  }
  const e = r.e, F = FROM();
  const parts = [`${esc(F[e.from] || '')} ${md(e.since)}`];
  if (e.last) parts.push(tr(`前回の点検 ${md(e.last)}`, `지난 점검 ${md(e.last)}`));
  if (e.lastPost) parts.push(tr(`最後の投稿 ${e.lastPost.slice(0, 4) === today.slice(0, 4) ? md(e.lastPost) : e.lastPost}`, `마지막 게시물 ${e.lastPost.slice(0, 4) === today.slice(0, 4) ? md(e.lastPost) : e.lastPost}`));
  if (typeof e.posts === 'number') parts.push(tr(`投稿数 ${e.posts.toLocaleString('ja-JP')}`, `게시물 수 ${e.posts.toLocaleString('ja-JP')}`));
  if (e.state === 'gone') parts.push(tr(`解除 ${md(e.goneAt || today)}`, `언팔로우 ${md(e.goneAt || today)}`) + (e.goneWhy ? `（${esc(e.goneWhy)}）` : '') + (refollowAt(e, today) ? followedAfterCut(e) ? tr(`・そのあとフォローしてくれた（${md(e.fbAt)}）→ `, `·그 후 팔로우해 줌(${md(e.fbAt)}) → `) + (backAt(e, today) ? tr(`${md(backAt(e, today))} からフォローバックしてよい`, `${md(backAt(e, today))}부터 맞팔해도 됨`) : tr('フォローバックしてよい', '맞팔해도 됨')) : tr(`・次にフォローできるのは ${md(refollowAt(e, today))} から`, `·다시 팔로우할 수 있는 날은 ${md(refollowAt(e, today))}부터`) : ''));
  else if (topOf(e, today)) parts.push(`<b>${tr(`最優先解除：${md(e.top)} に解除する`, `최우선 언팔로우: ${md(e.top)}에 언팔로우`)}</b>`);
  else if (lowWait(e)) parts.push(`<b>${tr(`解除候補：${md(e.next)} に、${mustCut(e, today).length ? '悪い影響の印がそのままか見る（そのままなら解除）' : `この${GRACE_DAYS}日の反応・投稿の再開を見る（どれもなければ解除）`}`, `언팔로우 후보: ${md(e.next)}에 ${mustCut(e, today).length ? '나쁜 영향 표시가 그대로인지 확인(그대로면 언팔로우)' : `이 ${GRACE_DAYS}일의 반응·게시 재개를 확인(없으면 언팔로우)`}`)}</b>`);
  else if (e.next && e.rule === 'react') parts.push(`<b>${tr(`${md(e.next)} に反応が続いているか見る（なければ解除）`, `${md(e.next)}에 반응이 이어지는지 확인(없으면 언팔로우)`)}</b>`);
  else if (e.next) parts.push(`<b>${tr(`次の点検 ${md(e.next)}`, `다음 점검 ${md(e.next)}`)}</b>`);
  if (rxCount(rxSum(e.rx, today, REACT_DAYS))) parts.push(tr(`${REACT_DAYS}日の反応 ${rxText(e, today)}`, `${REACT_DAYS}일 반응 ${rxText(e, today)}`));
  if (e.ana) parts.push(tr(`分析 ${md(e.ana.date)}：${esc(e.ana.why)}`, `분석 ${md(e.ana.date)}: ${esc(e.ana.why)}`));
  if (e.note) parts.push(esc(e.note));
  const btns = e.state === 'gone'
    ? `<button type="button" class="logbtn sm dng" data-fc="del" ${base} title="${tr('記録から消す', '기록에서 지우기')}">×</button>`
    : `<button type="button" class="logbtn sm" data-fc="open" ${base}>${tr('点検', '점검')}</button><button type="button" class="logbtn sm" data-fc="keep" data-v="${e.keep ? '' : '1'}" ${base} title="${tr('Remitech の運営アカウント同士など、解除しない相手', 'Remitech 운영 계정끼리 등 언팔로우하지 않는 상대')}">${e.keep ? tr('解除しないを外す', '언팔로우 안 함 해제') : tr('解除しない', '언팔로우 안 함')}</button><button type="button" class="logbtn sm" data-fc="reacted" data-v="${e.reacted ? '' : '1'}" ${base} title="${tr(`今日、こちらの投稿にいいね・返信・リポストなどをくれたのを見た（種類が分かるときは点検の欄に数を入れる）`, `오늘 우리 게시물에 좋아요·답글·리포스트 등을 준 것을 봄(종류를 알면 점검 칸에 수를 입력)`)}">${e.reacted ? tr('反応ありを外す', '반응 있음 해제') : tr('反応あり', '반응 있음')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="rel" data-v="${e.rel === true ? '' : '1'}" aria-pressed="${e.rel === true}" ${base} title="${tr('運営するアカウントの雰囲気に近い相手（10点）', '운영 계정 분위기와 비슷한 상대(10점)')}">${tr('雰囲気が近い', '분위기 비슷')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="rel" data-v="${e.rel === false ? '' : '0'}" aria-pressed="${e.rel === false}" ${base} title="${tr('運営するアカウントと雰囲気が合わない相手（0点）', '운영 계정과 분위기가 안 맞는 상대(0점)')}">${tr('雰囲気が合わない', '분위기 안 맞음')}</button>` +
      `<button type="button" class="logbtn sm" data-fc="top" data-v="${e.top ? '' : '1'}" aria-pressed="${!!e.top}" ${base} title="${tr('長くフォローしているのに返さない相手。解除の順番のいちばん先に出す', '오래 팔로우했는데 맞팔하지 않는 상대. 언팔로우 순서의 맨 앞에 표시')}">${tr('最優先解除', '최우선 언팔로우')}</button>${cut && r.kind === 'cand' ? '' : r.kind === 'cand' ? `<button type="button" class="logbtn sm pri" data-fc="gone" data-why="${esc(whyOf(r).join('・'))}" ${base}>${tr('解除した', '언팔함')}</button>` : `<button type="button" class="logbtn sm" data-fc="gone" data-why="${esc(whyOf(r).join('・'))}" ${base} title="${tr('点検の前に解除したとき', '점검 전에 언팔로우했을 때')}">${tr('解除', '언팔로우')}</button>`}<button type="button" class="logbtn sm dng" data-fc="del" ${base} title="${tr('記録から消す', '기록에서 지우기')}">×</button>`;
  const open = OPEN === `${r.p}|${r.ch}|${keyOf(a)}`;
  const form = open ? `<form class="logf item-edit" data-fc-form ${base}><div class="row">` +
    `<label>${tr('いちばん新しい投稿の日', '가장 최근 게시물 날짜')}<input type="date" name="lastPost" value="${esc(e.lastPost || '')}"></label>` +
    `<label>${tr('今の投稿数', '현재 게시물 수')}<input type="number" name="posts" min="0" value="${typeof e.posts === 'number' ? e.posts : ''}"></label>` +
    Object.keys(REACT_PT[chOf(r.ch)]).map((k) => `<label title="${tr(`最近${lowWait(e) ? HOLD_DAYS : REACT_DAYS}日の合計。空欄＝見ていない、0＝見たがなかった`, `최근 ${lowWait(e) ? HOLD_DAYS : REACT_DAYS}일 합계. 빈칸=안 봄, 0=봤지만 없음`)}">${RXL()[k]}<input type="number" name="rx-${k}" min="0" placeholder="${tr('見ていない', '안 봄')}"></label>`).join('') +
    `<label>${tr('点検した日', '점검한 날')}<input type="date" name="date" value="${today}"></label></div>` +
    (scored(e) ? `<label>${tr('うちをフォローしている', '우리를 팔로우 중')}<select name="mutual">${[['', tr('見ていない', '안 봄')], ['1', tr('している', '팔로우 중')], ['0', tr('していない', '아님')]].map(([k, t]) => `<option value="${k}"${k === (e.mutual === true ? '1' : e.mutual === false ? '0' : '') ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` : '') +
    (scored(e) ? `<label style="display:flex;align-items:center;gap:8px"><input type="checkbox" name="priv" style="width:18px;height:18px;min-height:0;margin:0;flex:none">${tr('非公開で投稿が見えない', '비공개라 게시물이 안 보임')}</label>` : '') +
    (scored(e) ? badForm(e) : '') +
    `<p class="foot" style="margin:0">${scored(e) ? scoreRule() : tr(`先にフォローした相手。最近${REACT_DAYS}日にこちらへの反応があれば続け、${HOLD_DAYS}日後にまた見る。なければ解除する（フォローして${NEW_DAYS}日たっていない・反応をまだ見ていないときは待つ）。`, `먼저 팔로우한 상대. 최근 ${REACT_DAYS}일 안에 우리에게 반응이 있으면 유지하고 ${HOLD_DAYS}일 후 다시 본다. 없으면 언팔로우(팔로우하고 ${NEW_DAYS}일이 안 됐거나 반응을 아직 안 봤으면 기다린다).`)}</p>` +
    `<div class="acts"><button type="submit" class="logbtn pri">${tr('点検を記録', '점검 기록')}</button>${scored(e) ? `<button type="submit" class="logbtn" data-only="1" title="${tr('採点はせず、悪い影響の印だけ保存する', '채점하지 않고 나쁜 영향 표시만 저장')}">${tr('印だけ保存', '표시만 저장')}</button>` : ''}<button type="button" class="logbtn" data-fc="close">${tr('閉じる', '닫기')}</button><span class="logmsg" data-msg></span></div></form>` : '';
  if (cut) return cutRow(r, a, base, (e.sc ? [`${tr(`${e.sc.pt}点`, `${e.sc.pt}점`)}（${esc(scoreTip(e))}）`] : []).concat(parts).join('・'), btns, form);
  if (r.over) parts.unshift(`<b>${tr(`今日の解除は${unfLimit(r.p, r.ch)}人に達した → 明日以降`, `오늘 언팔로우 ${unfLimit(r.p, r.ch)}명 도달 → 내일 이후`)}</b>`);
  return `<li${r.over ? ' class="fcover"' : ''}>${head}<span class="its-acts">${btns}</span><span class="why">${parts.join('・')}</span>${form}</li>`;
}

// 解除する人の1行：相手・理由・点数・「解除した」。細かいことと印のボタンは、行を押すと出る
function cutWhy(r) {
  const e = r.e, sc = e?.sc;
  if (r.kind === 'unf') return [[tr('返さない', '맞팔 없음')], ...(r.it.bot ? badChips({ bot: true }) : [])];
  if (topOf(e)) return [[tr('長く返さない', '오래 맞팔 없음')], ...badChips(e)];
  if (mustCut(e, kstDay()).length) return badChips(e);
  if (e.rule === 'react') return [[tr('反応なし', '반응 없음')], ...badChips(e)];
  if (!sc) return [[tr('投稿がない', '게시물 없음')], ...badChips(e)];
  return [...badChips(e), ...(sc.fol ? [] : [[tr('フォローなし', '맞팔 없음')]]), ...(sc.act >= 20 ? [] : [[sc.act ? tr('投稿が少ない', '게시물 적음') : tr('投稿がない', '게시물 없음')]]), ...(sc.react ? [] : [[tr('反応なし', '반응 없음')]])];
}
function cutRow(r, a, base, info, btns, form) {
  const why = esc(whyOf(r).join('・')), sc = r.e?.sc;
  return `<li class="cr${r.over ? ' fcover' : ''}${form ? ' open' : ''}" title="${tr('押すと詳細', '누르면 상세')}"><span class="ac"><a href="${esc(profUrl(r.ch, a))}" target="_blank" rel="noopener">${esc(a)}</a></span>` +
    `<span class="cj">${cutWhy(r).slice(0, 3).map(([t, l]) => `<span class="fcs${l ? ' fcs-cand' : ''}"${l ? ` title="${esc(l)}"` : ''}>${esc(t)}</span>`).join('')}</span>` +
    `<span class="cp">${sc ? tr(`${sc.pt}点`, `${sc.pt}점`) : ''}</span>` +
    `<span class="ct">${r.over ? tr('明日以降', '내일 이후') : `<button type="button" class="logbtn sm" data-fc="gone"${r.it ? ' data-from="follow"' : ''} data-why="${why}" ${base}>${tr('解除した', '언팔함')}</button>`}</span>` +
    `<div class="cutd"${form ? '' : ' hidden'}><p><b>${esc(a)}</b>：${why}</p><p>${info}</p>${btns ? `<span class="its-acts">${btns}</span>` : ''}${form}</div></li>`;
}

// スコアの付け方（点検の欄・運用のきまりに出す）
const ptText = (ch) => Object.entries(REACT_PT[ch]).map(([k, n]) => `${RXL()[k]}${n}`).join('・');
const badText = () => Object.entries(BAD_L()).filter(([k]) => k !== 'harm').map(([k, [t]]) => t + (k === 'copy' ? tr('は0点', '은 0점') : BAD_PT[k] + (k === 'spam' ? tr('×回数', '×횟수') : ''))).join('・');
export const badRule = () => Object.entries(BAD_L()).filter(([k]) => k !== 'harm').map(([k, [t, how]]) => `<b>${esc(t)}</b>（${k === 'copy' ? tr('0点', '0점') : `−${BAD_PT[k]}`}）${esc(how)}`).join('<br>');
export const scoreRule = () => tr(`最近${REACT_DAYS}日の点数＝こちらへの反応（X：${ptText('X')}、IG：${ptText('IG')}。合わせて${REACT_MAX}点まで）＋何日も反応（2〜3日5・4日以上10）＋うちをフォローしている20＋活動（30日以内に投稿か反応20・60日以内の投稿10）＋雰囲気（近い10・まだ分けていない5・合わない0）−うちに悪い影響（${badText()}。合わせて${BAD_MAX}点まで。BOTは反応があれば引かない）。${SCORE_OK}点以上 → ${SCORE_DAYS}日後にまた見る。未満 → 解除候補に入れ、${GRACE_DAYS}日待つ。${GRACE_DAYS}日後は30日の点数を使わず、<b>その${GRACE_DAYS}日間によくなったか</b>だけを見る：こちらへの反応が1回でもあった・止まっていた投稿を再開した・うちのフォローを戻した、のどれかがあれば残して${SCORE_DAYS}日後にまた採点。どれもなければ解除する。<br><b>点数より先に見ること</b>：①なりすまし・詐欺・成人向け・${REACT_DAYS}日に${SPAM_MAX}回以上の宣伝は、点数や反応に関係なく解除候補。②それ以外で${REACT_DAYS}日以内に反応があった人は候補にしない。③フォローして${NEW_DAYS}日たっていない人と、記録が足りなくて${SCORE_OK}点に届くか決められない人は「まだわからない」として候補に入れない（反応の記録が${REACT_DAYS}日分たまるのは ${md(RX_READY)}）。`, `최근 ${REACT_DAYS}일 점수 = 우리에게 준 반응(X: ${ptText('X')}, IG: ${ptText('IG')}. 합쳐서 ${REACT_MAX}점까지) + 여러 날 반응(2~3일 5·4일 이상 10) + 우리를 팔로우 중 20 + 활동(30일 이내 게시물이나 반응 20·60일 이내 게시물 10) + 분위기(비슷 10·아직 분류 전 5·안 맞음 0) − 우리에게 나쁜 영향(${badText()}. 합쳐서 ${BAD_MAX}점까지. BOT은 반응이 있으면 감점 안 함). ${SCORE_OK}점 이상 → ${SCORE_DAYS}일 후 다시 확인. 미만 → 언팔로우 후보에 넣고 ${GRACE_DAYS}일 기다린다. ${GRACE_DAYS}일 후에는 30일 점수를 쓰지 않고 <b>그 ${GRACE_DAYS}일 동안 나아졌는지</b>만 본다: 우리에게 반응이 한 번이라도 있음·멈췄던 게시를 재개·우리 팔로우를 되돌림 중 하나라도 있으면 남기고 ${SCORE_DAYS}일 후 다시 채점. 하나도 없으면 언팔로우.<br><b>점수보다 먼저 보는 것</b>: ①사칭·사기·성인물·${REACT_DAYS}일에 ${SPAM_MAX}회 이상 광고는 점수나 반응과 관계없이 언팔로우 후보. ②그 외에 ${REACT_DAYS}일 이내 반응이 있는 사람은 후보에 넣지 않는다. ③팔로우하고 ${NEW_DAYS}일이 안 된 사람과, 기록이 부족해 ${SCORE_OK}점에 닿는지 정할 수 없는 사람은 "아직 모름"으로 두고 후보에 넣지 않는다(반응 기록이 ${REACT_DAYS}일치 쌓이는 날은 ${md(RX_READY)}).`);
// 点数の様子（2026-12-24 本人「これだと落第おおいかもしれない。やってみながら確認しよ」「良いものに改善したい」）：
// ①アカウントごとの合格・落第と、線を下げたときの落第 ②採点から30日たった人の答え合わせ（点の高い人ほど反応をくれているか、解除した人はどうなったか）
export function scoreBox(regs, ps) {
  const pct = (a, n) => `${Math.round((a / n) * 100)}%`, rowsA = [], all = [];
  for (const p of ps) for (const ch of ['X', 'IG']) {
    const es = Object.values(regs[p]?.people?.[ch] || {}).filter((e) => !isOwn(e.acct) && !e.keep); all.push(...es);
    const n = es.filter((e) => e.sc), unk = es.filter((e) => scored(e) && e.state !== 'gone' && !e.sc).length; if (!n.length) continue;
    const low = (t) => n.filter((e) => e.sc.pt < t).length;
    rowsA.push(`<tr><th scope="row">${esc(chName(p, ch))}</th><td>${n.length - low(SCORE_OK)}</td><td>${low(SCORE_OK)}<small> ${pct(low(SCORE_OK), n.length)}</small></td><td>${pct(low(SCORE_OK - 5), n.length)}</td><td>${pct(low(SCORE_OK - 10), n.length)}</td><td>${unk}</td></tr>`);
  }
  const R = scoreReview(all), done = R.bands.some((b) => b.n);
  const c = (a, n) => (n ? `${a}<small> ${pct(a, n)}</small>` : '—');
  const a = rowsA.length ? `<table><thead><tr><th>SNS</th><th>${tr('合格', '합격')}</th><th>${tr('落第', '탈락')}</th><th>${tr(`${SCORE_OK - 5}点なら`, `${SCORE_OK - 5}점이면`)}</th><th>${tr(`${SCORE_OK - 10}点なら`, `${SCORE_OK - 10}점이면`)}</th><th>${tr('まだわからない', '아직 모름')}</th></tr></thead><tbody>${rowsA.join('')}</tbody></table>` : `<p class="none">${tr('まだ採点した人がいません。', '아직 채점한 사람이 없습니다.')}</p>`;
  const b = done ? `<table><thead><tr><th>${tr('採点したときの点', '채점 당시 점수')}</th><th>${tr('人数', '인원')}</th><th>${tr('その後30日に反応', '그 후 30일에 반응')}</th><th>${tr('うちのフォローを外した', '우리 팔로우를 끊음')}</th></tr></thead><tbody>${R.bands.map((x) => `<tr><th scope="row">${x.to > 100 ? tr(`${x.from}点以上`, `${x.from}점 이상`) : `${x.from}〜${x.to - 1}`}</th><td>${x.n}</td><td>${c(x.react, x.n)}</td><td>${c(x.left, x.n)}</td></tr>`).join('')}<tr><th scope="row">${tr('点数で解除した人', '점수로 언팔로우한 사람')}</th><td>${R.cut.n}</td><td>${c(R.cut.react, R.cut.n)}</td><td>${c(R.cut.left, R.cut.n)}</td></tr>${Object.entries(R.bad).map(([k, x]) => `<tr><th scope="row">${tr('減点：', '감점: ')}${esc(BAD_L()[k]?.[0] || k)}</th><td>${x.n}</td><td>${c(x.react, x.n)}</td><td>${c(x.left, x.n)}</td></tr>`).join('')}</tbody></table><p class="foot">${tr('点の高い人ほど反応が多ければ、点数は当たっている。低い点の人や解除した人の反応が多ければ、線や配点を直す。', '점수가 높을수록 반응이 많으면 점수가 맞는 것. 낮은 점수나 언팔로우한 사람의 반응이 많으면 기준이나 배점을 고친다.')}</p>` : `<p class="none">${R.first ? tr(`答え合わせは ${md(R.first)} から（採点の${SCORE_DAYS}日後）。`, `결과 확인은 ${md(R.first)}부터(채점 ${SCORE_DAYS}일 후).`) : tr(`採点から${SCORE_DAYS}日たつと、点数が当たっていたかをここに出します。`, `채점하고 ${SCORE_DAYS}일이 지나면 점수가 맞았는지 여기에 나옵니다.`)}</p>`;
  return `<h3>${tr(`合格と落第（${SCORE_OK}点以上で残す）`, `합격과 탈락(${SCORE_OK}점 이상이면 유지)`)}</h3><div class="card tbl fcscore">${a}</div><h3>${tr('採点から30日後の答え合わせ', '채점 30일 후 결과 확인')}</h3><div class="card tbl fcscore">${b}</div>`;
}
export function renderCheck(el, docs, regs) {
  const v = viewOf(); if (v !== VIEW) { VIEW = v; OPEN = null; }
  const all = rows(docs, regs).filter((r) => PFILTER === 'all' || r.p === PFILTER), L = LB();
  const cnt = {}; for (const r of all) cnt[r.kind] = (cnt[r.kind] || 0) + 1;
  cnt.todo = (cnt.wait7 || 0) + (cnt.unf || 0) + (cnt.cand || 0) + (cnt.due || 0) + (cnt.wait14 || 0); cnt.all = all.length;
  // 解除の順番（2026-12-24 本人「スコアで解除対象になるスコアになってからのルールに」）：最優先解除 → 解除と決まった人（減点のある人を先に）。雰囲気・活動だけでは入れない
  const pri = (r) => (topOf(r.e) ? -2 : badRow(r) ? -1 : 0);
  if (VIEW === 'cut') return drawCut(el, all, regs, pri);
  if (VIEW === 'score') { el.innerHTML = scoreBox(regs, WORK); return; }
  const base = (r) => !['gone', 'wait7', 'wait14', 'off'].includes(r.kind) && !r.e?.keep && !isOwn(r.e?.acct || r.it?.acct);
  const inOrder = (r) => base(r) && (['unf', 'cand'].includes(r.kind) || !!topOf(r.e));
  const toCls = (r) => base(r) && !!r.e && r.kind !== 'cand' && relOf(r.e) === null;
  cnt.cls = all.filter(toCls).length;
  cnt.order = all.filter(inOrder).length;
  const pick = FILTER === 'all' ? all : FILTER === 'todo' ? all.filter((r) => ['wait7', 'unf', 'cand', 'due', 'wait14'].includes(r.kind))
    : FILTER === 'cls' ? all.filter(toCls).sort((a, b) => (a.e.mutual === false ? 0 : 1) - (b.e.mutual === false ? 0 : 1) || a.k.localeCompare(b.k))
    : FILTER === 'order' ? all.filter(inOrder).sort((a, b) => pri(a) - pri(b) || (a.e?.since || '').localeCompare(b.e?.since || ''))
    : FILTER === 'low' ? all.filter((r) => r.kind === 'low').sort((a, b) => badRow(b) - badRow(a))   // 余裕が足りないアカウントは上（減点の大きい人）から先に外せる
    : all.filter((r) => r.kind === FILTER);
  const ps = Object.keys(PROJ).filter((p) => regs[p] && (Object.keys(regs[p].people.X).length || Object.keys(regs[p].people.IG).length || all.some((r) => r.p === p)));
  const pf = ps.length > 1 ? `<div class="anaf" role="group" aria-label="${tr('プロジェクト', '프로젝트')}">${[['all', tr('すべて', '전체')], ...ps.map((p) => [p, PROJ[p]])].map(([k, l]) => `<button type="button" data-fcp="${esc(k)}" aria-pressed="${PFILTER === k}">${esc(l)}</button>`).join('')}</div>` : '';
  const sf = `<div class="anaf" role="group" aria-label="${tr('状態', '상태')}">${['todo', 'order', 'cls', 'wait7', 'unf', 'cand', 'due', 'wait14', 'low', 'watch', 'gone', 'off', 'all'].filter((k) => cnt[k] || FILTER === k || ['todo', 'all'].includes(k)).map((k) => `<button type="button" data-fcf="${k}" aria-pressed="${FILTER === k}">${esc(L[k])}${cnt[k] ? ' ' + cnt[k] : ''}</button>`).join('')}</div>`;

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
  // 解除の1日の上限（unfLimit）：今日の数と、今日やる分（残り）だけを先頭に
  const today = kstDay(), done = {};
  for (const p of WORK) for (const ch of ['X', 'IG']) done[`${p}|${ch}`] = Object.values(regs[p]?.people?.[ch] || {}).filter((x) => x.state === 'gone' && x.goneAt === today).length;
  let lim = '';
  if (FILTER === 'order') {
    const left = {}; for (const k of Object.keys(done)) left[k] = Math.max(0, unfLimit(...k.split('|')) - done[k]);
    for (const r of pick) { const k = `${r.p}|${r.ch}`; if (k in left) { r.over = left[k] <= 0; if (!r.over) left[k]--; } }
    pick.sort((a, b) => (a.over ? 1 : 0) - (b.over ? 1 : 0));
    lim = `<p class="foot fclim">${tr(`解除は1アカウント1日${UNF_LIMIT}人まで（NACHA は30人）。今日：`, `언팔로우는 계정당 하루 ${UNF_LIMIT}명까지(NACHA는 30명). 오늘: `)}${Object.entries(done).filter(([k]) => vps.includes(k.split('|')[0])).map(([k, n]) => { const [p, ch] = k.split('|'), L = unfLimit(p, ch); return `${esc(chName(p, ch))} ${n >= L ? `<b class="warn">${n}/${L}</b>` : `${n}/${L}`}`; }).join('・')}</p>`;
  }
  const MAX = MOREN;   // はじめは50人、「もっと見る」で50人ずつ
  const lst = pick.length
    ? `${lim}<div class="card"><ul class="its fcl">${pick.slice(0, MAX).map((r) => rowHtml(r)).join('')}</ul>${pick.length > MAX ? `<div class="logbar"><button type="button" class="logbtn" data-fcmore>${tr(`もっと見る（あと${pick.length - MAX}人）`, `더 보기(남은 ${pick.length - MAX}명)`)}</button></div>` : ''}</div>`
    : `<div class="card"><p class="none">${FILTER === 'todo' ? tr('いまやることはありません。', '지금 할 일은 없습니다.') : tr('この状態の人はいません。', '이 상태인 사람은 없습니다.')}</p></div>`;
  el.innerHTML = pf + sf + addBox + vibe + lst;
}

// 今日外せる人だけ先に見せ、上限をこえた人はたたむ（2026-12-29 remitech「１ページにすべてを込めず」）
const cutList = (mine) => {
  const now = mine.filter((r) => !r.over), later = mine.filter((r) => r.over), ul = (a) => `<ul class="crs">${a.map((r) => rowHtml(r, true)).join('')}</ul>`;
  return `<div class="card cl fcc">${now.length ? ul(now) : `<p class="none">${tr('今日の分は終わりました。', '오늘 분은 끝났습니다.')}</p>`}${later.length ? `<details class="later"><summary>${tr(`明日以降 ${later.length}人`, `내일 이후 ${later.length}명`)}</summary>${ul(later)}</details>` : ''}</div>`;
};
// 解除する人だけの画面
function drawCut(el, all, regs, pri) {
  const today = kstDay(), ok = (r) => !r.e?.keep && !isOwn(r.e?.acct || r.it?.acct);
  const go = all.filter((r) => ok(r) && ['unf', 'cand'].includes(r.kind)).sort((a, b) => pri(a) - pri(b) || (a.e?.since || a.it?.date || '').localeCompare(b.e?.since || b.it?.date || ''));
  // アカウントごとに分ける（上限がアカウントごとで、スマホでも1人1行に収めるため。2026-12-24 本人「できればモバイルでは一行で表示されてほしい」）
  const ps = WORK.filter((p) => regs[p]), groups = [];
  for (const p of ps.filter((x) => PFILTER === 'all' || PFILTER === x)) for (const ch of ['X', 'IG']) {
    const L = unfLimit(p, ch), n = Object.values(regs[p].people[ch]).filter((x) => x.state === 'gone' && x.goneAt === today).length;
    const mine = go.filter((r) => r.p === p && r.ch === ch);
    mine.forEach((r, k) => { r.over = k >= L - n; });
    if (mine.length || n) groups.push(`<h3 class="fcg">${esc(chName(p, ch))} <b>${mine.length}${tr('人', '명')}</b><small>${tr('今日', '오늘')} ${n}/${L}</small></h3>` + (mine.length ? cutList(mine) : ''));
  }
  const seg = (attr, on, opts) => `<div class="anaf" role="group">${opts.map(([k, t]) => `<button type="button" data-${attr}="${k}" aria-pressed="${on === k}">${t}</button>`).join('')}</div>`;
  el.innerHTML = `<div class="fccut">${ps.length > 1 ? seg('fcp', PFILTER, [['all', tr('すべて', '전체')], ...ps.map((p) => [p, esc(PROJ[p])])]) : ''}</div>` +
    (go.length ? '' : `<div class="card"><p class="none">${tr('いません。', '없습니다.')}</p></div>`) + groups.join('');
}

export function bindCheck(el, redraw) {
  if (el.dataset.fcBound) return;
  el.dataset.fcBound = '1';
  el.addEventListener('click', async (ev) => {
    const li = ev.target.closest('.fcc li.cr'); if (li && !ev.target.closest('a,button,input,label,.cutd')) { const d = li.querySelector('.cutd'); d.hidden = !d.hidden; li.classList.toggle('open', !d.hidden); return; }
    if (ev.target.closest('button[data-fcmore]')) { MOREN += 50; return redraw(false); }
    const f = ev.target.closest('button[data-fcf]'); if (f) { FILTER = f.dataset.fcf; MOREN = 50; return redraw(false); }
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
      else if (act === 'gone') await unfollow(p, ch, a, { from: b.dataset.from || 'fb', why: b.dataset.why || '', by: 'owner' });
      else if (act === 'del') await remove(p, ch, a);
      else if (act === 'keep') await mark(p, ch, a, { keep: !!b.dataset.v });
      else if (act === 'reacted') await mark(p, ch, a, { reacted: !!b.dataset.v });
      else if (act === 'top') await mark(p, ch, a, { top: !!b.dataset.v });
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
        const r = await add(form.p.value, { ch: form.ch.value, date: form.date.value, from: form.from.value, items: accts.map((acct) => ({ acct })), by: 'owner' });
        if (r.hold) { if (r.added || r.kept) await redraw(true); throw new Error(holdMsg(r.hold)); }
      } else {
        const { p, ch, a } = form.dataset;
        if (ev.submitter?.dataset.only) await mark(p, ch, a, readBad(form));
        else await check(p, ch, a, { ...readBad(form), lastPost: form.lastPost.value, posts: form.posts.value, react: Object.fromEntries([...form.querySelectorAll('[name^="rx-"]')].filter((i) => i.value).map((i) => [i.name.slice(3), +i.value])), date: form.date.value, priv: !!form.priv?.checked, ...(form.mutual?.value ? { mutual: form.mutual.value === '1' } : {}) }, 'owner');
        OPEN = null;
      }
      await redraw(true);
    } catch (err) { msg.className = 'logmsg err'; msg.textContent = err.message || tr('保存できませんでした', '저장하지 못했습니다'); sub.disabled = false; }
  });
}
