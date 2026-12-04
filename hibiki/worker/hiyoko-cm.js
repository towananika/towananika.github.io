import { HIYOKO_RANK } from "./hiyoko.js";
// HIYOKO コメント管理（2026-11-30）。Instagram の自分の投稿についたコメントを集め、
// 「運営者の声」の型から返信の下書きを選ぶ（無料。有料の AI は使わない）。返信を送るのは人（ジソン）。ここは下書きと「済み」の記録まで。
// トークン（ig:token）は hiyoko-ig.js と同じものを使う。
//   POST /hiyoko/cm_list                         → { items, posts, open, last, err, ig }   管理者以上
//   POST /hiyoko/cm_set     { id, status, draft, kind } → 状態・下書き・種類（手で直す）を保存   管理者以上
//   cm_list の未対応には opts（その種類の返信候補の一覧）がつく
//   POST /hiyoko/cm_redraft { id }                → その1件を次の案に替える                     管理者以上
//   POST /hiyoko/cm_run                           → いますぐ集める                              管理者以上
// 10分ごとの cron でも集める。Cloudflare 無料プランは1回50件まで外部を呼べるので、BUDGET 内でとめる。
const FB_API = "https://graph.facebook.com/v23.0";
const IG_API = "https://graph.instagram.com/v23.0";
const DAY = 86400000;
const KEEP = 30 * DAY;      // 30日より前のコメントは捨てる
const POSTS = 20;           // 新しい投稿から何件見るか
const BUDGET = 40;

// 下書きは「運営者の声」の型から選ぶ（無料。有料の AI は使わない、2026-11-30 依頼主）。
// 種類はことばと絵文字で見分け、言語は文字で見分ける。「別の案」で次の型に替わる。
const BOT = /\b(dm|inbox)\b|quick chat|promot|collab|whats ?app|telegram|t\.me\/|signal|followers?\b|giveaway|ambassador|marketing|investment|earn \$|check (my|your) (dm|bio|profile)/i;
const BUY = /how (to|do i|can i|do you) buy|where (to|can i|do i) buy|purchase|coinstore|어디서 사|어떻게 사|どこで買|買い方/i;
const PRICE = /price|pump|moon|go(es)? up|list(ing)? on|binance|chart|dump|\bath\b|\$\s?\d|hodl|가격|상장|価格|上場/i;
const BAD = /scam|fake|rug|not work|doesn'?t work|don'?t work|broken|\bbug\b|error|can'?t (log|open|withdraw|connect)|withdraw|refund|사기|안 ?돼|오류|詐欺|できない|エラー/i;
const APPQ = /how (to|do i) (play|use|download|start|join)|\bapp\b|download|vitalis|happy chick|install|게임|앱|アプリ|ゲーム/i;
const WHO = /who (is|are) (this|you|hiyoko)|what (is|are) (this|hiyoko|you)|is (it|this|he|she) a (chick|duck|bird)|누구|정체|誰|だれ|何者/i;
const WANT = /please (make|add|do)|make (a|more)|more (of|videos|please)|we want|i want a|plush|merch|sticker pack|굿즈|만들어|グッズ|作って|もっと/i;
const ANS = /i got (it|you)|got (it|you)|caught|gotcha|my guess|i guess|\b(egg|number|no\.?) ?\d\b|^\s*\d\s*$|answer|정답|잡았|つかまえ|正解|答え/i;
const DID = /drinking|drank|did it|just did|done ✅|on it|stretch(ed|ing)|i'?m drinking|마셨|했어요|飲んだ|やった|しました/i;
const SAME = /\bsame\b|\bme\b ?(too|every|rn|today)?$|mood|literally me|so me|this is me|relatable|me fr|공감|나야|ㅇㅈ|わかる|それな|私だ/i;
const HI = /^\s*(gm|gn|good (morning|night)|hello|hi+|hey|yo|안녕|좋은 아침|おはよう|こんにちは|おやすみ)(?![a-z])/i;
const LOVE = /lo+ve|luv|❤|💛|💕|💖|😍|🥰|😘|사랑|좋아|好き|愛/i;
const NICE = /\b(cute|cutie|adorable|kawaii|sweet|great|nice|cool|amazing|awesome|beautiful|funny|lol|lmao|haha+)\b|귀여|예쁘|최고|かわい|可愛|すごい|最高|笑/i;
// 16種類（企画ドキュメント 2026-11-30）。上から順に当てはめる
export function classify(text) {
  const t = String(text || "").trim();
  const lang = /[가-힣]/.test(t) ? "ko" : /[぀-ヿ一-鿿]/.test(t) ? "ja" : "en";
  const tags = t.match(/@[\w.]+/g) || [];
  const rest = t.replace(/@[\w.]+/g, "").trim();
  let kind = "other", word = "";
  if (!t) kind = "gif";
  else if (BOT.test(t)) kind = "bot";
  else if (BUY.test(t)) kind = "buy";
  else if (PRICE.test(t)) kind = "price";
  else if (BAD.test(t)) kind = "complaint";
  else if (tags.length && rest.length < 25 && !/[?？]/.test(rest)) kind = "tag";
  else if (!/[\p{L}\p{N}]/u.test(t)) kind = "emoji";
  else if (ANS.test(t)) kind = "answer";
  else if (WANT.test(t)) kind = "want";
  else if (WHO.test(t)) kind = "who";
  else if (APPQ.test(t) && /[?？]|how|어떻게|どう/i.test(t)) kind = "appq";
  else if (/[?？]/.test(t)) kind = "question";
  else if (DID.test(t)) kind = "did";
  else if (SAME.test(t)) kind = "same";
  else if (HI.test(t)) kind = "hi";
  else if (LOVE.test(t)) kind = "love";
  else if (NICE.test(t)) { kind = "praise"; const m = t.match(/\b(cute|cutie|adorable|kawaii|sweet|beautiful|funny)\b/i); word = m ? m[1].toLowerCase() : ""; }
  return { kind, lang, word, friend: tags[0] || "" };
}
// 返信の型（2026-12-04 改：部品の組み合わせ）。決まり：
// ・そのまま貼れる文だけ（相手の言葉・友だちの名前などを書きかえる型は使わない、依頼主 2026-12-04）
// ・作り話を書かない／わざと崩した言葉を使わない／はしゃぎすぎない（「！！」なし、絵文字は1つまで）
// ・少ない部品（書き出し a × 本文 b × 絵文字 e）を組み合わせ、最近使った部品はなるべく避けて選ぶ → 同じ文が続かない
// 配列だけの種類は、そのまま1文ずつの候補。b・e の "" は「つけない」。
const P = (a, b = [""], e = [""]) => ({ a, b, e });
export const TEMPLATES = {
  en: {
    love: P(["thank you.", "thanks so much.", "that's kind of you."], ["glad you like hiyoko", "that means a lot", "it makes our day"], ["", "💛", "🐣"]),
    praise: P(["thank you.", "thanks.", "appreciate it."], ["glad you enjoyed it", "which part did you like most?", "more coming soon"], ["", "🐣", "✨"]),
    emoji: ["💛", "🐣", "🥰", "✨"],
    gif: ["good choice of gif", "thanks for the reaction 😄", "that sums it up", "perfect reaction"],
    tag: P(["welcome, both of you.", "thanks for sharing it.", "thanks for bringing a friend."], ["hope you enjoy it", "glad you found us", "make yourselves at home", ""], ["", "👋", "🐣"]),
    answer: P(["good guess.", "nice one.", "interesting answer."], ["anyone else want to try?", "let's see what others say", "we'll share the answer soon", ""], ["", "🎯", "🤔"]),
    same: P(["same here.", "you're not the only one.", "we feel that too."], ["seems a lot of people feel this way", "thanks for sharing", ""], ["", "😮‍💨", "🫶"]),
    did: P(["nice.", "good job.", "well done."], ["keep it up", "how did it go?", "one step at a time"], ["", "💧", "👏"]),
    hi: P(["hi.", "hello.", "hey there."], ["thanks for stopping by", "have a good day", "nice to see you here"], ["", "👋", "☀️"]),
    who: P(["that's hiyoko, a little chick.", "meet hiyoko.", "this is hiyoko."], ["more in our bio", "say hi anytime"], ["", "🐣"]),
    appq: P(["all the links are in our bio.", "you can start from the link in our bio.", "the link in our bio has everything."], ["tell us if you get stuck", "ask here if anything is unclear"]),
    want: P(["good idea.", "thanks for the idea.", "love that idea."], ["we'll pass it on", "we've noted it", "we'll share it with the team"], ["", "📝", "💡"]),
    question: P(["good question.", "thanks for asking.", "let us check."], ["we'll check and reply here", "we'll get back to you here"]),
    price: P(["we don't comment on price.", "no price talk from us, sorry.", "we can't say anything about price."], ["happy to talk about what's live now, like happy chick and vitalis"]),
    buy: P(["it's on coinstore.", "you can find it on coinstore."], ["search HYK/USDT"]),
    complaint: P(["sorry about that.", "sorry for the trouble.", "thanks for letting us know."], ["what happened? a screenshot would help us check", "which app was it? a screenshot would help us check"]),
    other: P(["thanks for the comment", "thanks for watching", "glad you're here"], [""], ["", "🐣", "💛"]),
  },
  ja: {
    love: P(["ありがとうございます。", "うれしいです、ありがとうございます。", "あたたかいコメント、ありがとうございます。"], ["気に入ってもらえてよかったです", "この投稿が届いてよかったです", "励みになります"], ["", "💛", "🐣"]),
    praise: P(["ありがとうございます。", "うれしいです。", "そう言ってもらえてうれしいです。"], ["楽しんでもらえてよかったです", "どこがよかったですか？", "次の投稿もお楽しみに"], ["", "🐣", "✨"]),
    emoji: ["💛", "🐣", "🥰", "✨"],
    gif: ["いいGIFですね", "ぴったりの反応です😄", "まさにそれです", "その反応、うれしいです"],
    tag: P(["おふたりとも、ようこそ。", "シェアありがとうございます。", "お友だちを呼んでくれてありがとうございます。"], ["楽しんでもらえたらうれしいです", "ゆっくり見ていってください", "これからもよろしくお願いします", ""], ["", "👋", "🐣"]),
    answer: P(["いい予想です。", "早いですね。", "おもしろい答えです。"], ["ほかの人はどうですか？", "みんなの答えも楽しみです", "答えはもうすぐ出します", ""], ["", "🎯", "🤔"]),
    same: P(["わかります。", "同じ人、多いみたいです。", "私たちもです。"], ["コメントありがとうございます", "共感してもらえてうれしいです", ""], ["", "😮‍💨", "🫶"]),
    did: P(["いいですね。", "おつかれさまです。", "すばらしいです。"], ["その調子です", "どうでしたか？", "少しずつで大丈夫です"], ["", "💧", "👏"]),
    hi: P(["こんにちは。", "コメントありがとうございます。", "来てくれてありがとうございます。"], ["よい一日を", "今日もおつかれさまです", "また遊びに来てください"], ["", "👋", "☀️"]),
    who: P(["ひよこです。", "小さなひよこ、HIYOKO です。", "HIYOKO といいます。"], ["くわしくはプロフィールのリンクへ", "よろしくお願いします"], ["", "🐣"]),
    appq: P(["リンクはプロフィールにあります。", "プロフィールのリンクから始められます。", "プロフィールのリンクにまとめています。"], ["つまずいたら教えてください", "わからないことはここで聞いてください"]),
    want: P(["いいアイデアですね。", "アイデアありがとうございます。", "すてきなアイデアです。"], ["チームに伝えます", "メモしました", "参考にします"], ["", "📝", "💡"]),
    question: P(["ご質問ありがとうございます。", "確認しますね。", "調べてみます。"], ["ここでお返事します", "わかったらここでお知らせします"]),
    price: P(["価格のことは私たちにも分からないんです。", "値段の話はしていないんです。", "価格についてはお話しできないんです。"], ["いま動いている Happy Chick や Vitalis のことなら話せます"]),
    buy: P(["Coinstore にあります。", "Coinstore で買えます。"], ["HYK/USDT で検索してみてください"]),
    complaint: P(["ご不便をおかけしてすみません。", "すみません、確認します。", "教えてくれてありがとうございます。"], ["どのアプリで、どうなりましたか？画面の写真があると助かります", "どの画面で起きましたか？写真があると確認しやすいです"]),
    other: P(["コメントありがとうございます", "見てくれてありがとうございます", "来てくれてうれしいです"], [""], ["", "🐣", "💛"]),
  },
  ko: {
    love: P(["고마워요.", "정말 고마워요.", "따뜻한 댓글 고마워요."], ["좋아해 주셔서 기뻐요", "이 게시물이 닿아서 다행이에요", "큰 힘이 돼요"], ["", "💛", "🐣"]),
    praise: P(["힘이 돼요.", "기뻐요.", "그렇게 말해 주셔서 고마워요."], ["재밌게 봐주셔서 다행이에요", "어떤 부분이 좋았어요?", "다음 게시물도 기대해 주세요"], ["", "🐣", "✨"]),
    emoji: ["💛", "🐣", "🥰", "✨"],
    gif: ["딱 맞는 짤이에요", "반응 고마워요😄", "바로 그거예요", "완벽한 반응이에요"],
    tag: P(["두 분 모두 어서 오세요.", "공유 고마워요.", "친구를 불러 주셔서 고마워요."], ["재밌게 봐주세요", "편하게 둘러보세요", "앞으로 잘 부탁해요", ""], ["", "👋", "🐣"]),
    answer: P(["좋은 추측이에요.", "빠르네요.", "재밌는 답이에요."], ["다른 분들은요?", "다른 분들 답도 기대돼요", "정답은 곧 알려드릴게요", ""], ["", "🎯", "🤔"]),
    same: P(["공감돼요.", "같은 분들이 많네요.", "저희도 그래요."], ["댓글 고마워요", "공감해 주셔서 기뻐요", ""], ["", "😮‍💨", "🫶"]),
    did: P(["좋아요.", "수고했어요.", "멋져요."], ["그 기세로", "어땠어요?", "천천히 해도 괜찮아요"], ["", "💧", "👏"]),
    hi: P(["안녕하세요.", "반가워요.", "와 주셔서 고마워요."], ["좋은 하루 보내세요", "오늘도 수고 많으세요", "또 놀러 오세요"], ["", "👋", "☀️"]),
    who: P(["히요코예요.", "작은 병아리 HIYOKO예요.", "HIYOKO라고 해요."], ["자세한 건 프로필 링크에 있어요", "잘 부탁해요"], ["", "🐣"]),
    appq: P(["링크는 프로필에 있어요.", "프로필 링크에서 시작할 수 있어요.", "프로필 링크에 모아 뒀어요."], ["막히면 알려주세요", "궁금한 건 여기서 물어보세요"]),
    want: P(["좋은 아이디어네요.", "아이디어 고마워요.", "멋진 아이디어예요."], ["팀에 전할게요", "메모해 뒀어요", "참고할게요"], ["", "📝", "💡"]),
    question: P(["질문 고마워요.", "확인해 볼게요.", "알아볼게요."], ["여기에 답글 드릴게요", "알게 되면 여기서 알려드릴게요"]),
    price: P(["가격은 저희도 알 수 없어요.", "가격 얘기는 하지 않아요, 미안해요.", "가격에 대해서는 말씀드릴 수 없어요."], ["지금 운영 중인 Happy Chick이랑 Vitalis 얘기라면 해드릴 수 있어요"]),
    buy: P(["Coinstore에 있어요.", "Coinstore에서 살 수 있어요."], ["HYK/USDT로 검색해 보세요"]),
    complaint: P(["불편을 드려서 죄송해요.", "죄송해요, 확인해 볼게요.", "알려 주셔서 고마워요."], ["어떤 앱에서 어떻게 됐는지 알려주실래요? 화면 캡처가 있으면 도움이 돼요", "어느 화면에서 생겼나요? 캡처가 있으면 확인하기 쉬워요"]),
    other: P(["댓글 고마워요", "봐주셔서 고마워요", "와 주셔서 기뻐요"], [""], ["", "🐣", "💛"]),
  },
};
function h(s) { let x = 0; for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0; return x; }
// 部品をつないで1文にする（英・韓はスペース、日本語はそのまま）
function join(lang, a, b, e) {
  const sp = lang === "ja" ? "" : " ";
  let t = b ? a + sp + b : a.replace(/[.。]$/, "");
  if (e) t += (lang === "en" ? " " : "") + e;
  return t;
}
// その言語・種類でできる文を全部（部品の番号つき）
export function combos(lang, kind) {
  const L = TEMPLATES[lang] || TEMPLATES.en, T = L[kind] || L.other;
  if (Array.isArray(T)) return T.map((t, i) => ({ t, p: [i, -1, -1] }));
  const out = [];
  T.a.forEach((a, i) => T.b.forEach((b, j) => T.e.forEach((e, k) => out.push({ t: join(lang, a, b, e), p: [i, j, k] }))));
  return out;
}
// 最近の下書き（新しい順）とくらべて、同じ書き出し・本文・絵文字ほど点が高い（＝出にくい）。同じ文は最後に回す
function score(c, recent, used) {
  let s = used.has(c.t) ? 100 : 0;
  recent.forEach((r, i) => {
    const w = 1 / (i + 1);
    if (r.p[0] === c.p[0]) s += 1 * w;
    if (r.p[1] >= 0 && r.p[1] === c.p[1]) s += 1.5 * w;
    if (r.p[2] > 0 && r.p[2] === c.p[2]) s += 0.5 * w;
    if (r.t === c.t) s += 5 * w;
  });
  return s;
}
// ほかのコメントの下書きから「最近使った部品」を集める（同じ言語・種類、3日以内、新しい順）
export function recentOf(items, lang, kind, now = Date.now(), skipId = "") {
  const C = new Map(combos(lang, kind).map((c) => [c.t, c]));
  const xs = Object.values(items || {}).filter((x) => x.id !== skipId && x.draft && x.lang === lang && x.kind === kind && now - (x.dt || Date.parse(x.at)) < 3 * DAY)
    .sort((a, b) => (b.dt || Date.parse(b.at)) - (a.dt || Date.parse(a.at)));
  const used = new Set(Object.values(items || {}).filter((x) => x.id !== skipId && x.draft && now - (x.dt || Date.parse(x.at)) < 3 * DAY).map((x) => x.draft));
  return { recent: xs.map((x) => C.get(x.draft)).filter(Boolean).slice(0, 8), used };
}
// そのコメントに合う文を、出す順に並べる（種類は手で直したもの it.fix を優先）
function ordered(it, ctx) {
  const c = classify(it.text), kind = it.fix || c.kind;
  if (kind === "bot") return [];
  const r = ctx || { recent: [], used: new Set() };
  return combos(c.lang, kind).map((x) => ({ ...x, s: score(x, r.recent, r.used) + (h(it.id + x.t) % 1000) / 1e5 }))
    .sort((a, b) => a.s - b.s);
}
// 候補の一覧（4つまで）。書き出しも本文もなるべくばらばらに
export function options(it, ctx) {
  const all = ordered(it, ctx), out = [], A = new Set(), B = new Set();
  for (const pass of [0, 1, 2]) for (const x of all) {
    if (out.length >= 4) break;
    if (out.includes(x.t)) continue;
    if (pass === 0 && (A.has(x.p[0]) || (x.p[1] >= 0 && B.has(x.p[1])))) continue;
    if (pass === 1 && A.has(x.p[0]) && x.p[1] >= 0 && B.has(x.p[1])) continue;
    out.push(x.t); A.add(x.p[0]); B.add(x.p[1]);
  }
  return out;
}
export const KINDS = ["complaint", "buy", "price", "question", "appq", "who", "tag", "answer", "love", "praise", "want", "did", "same", "hi", "emoji", "gif", "other", "bot"];
// n 番目の案（0 がいちばん出しやすい文）
export function draft(it, n = 0, ctx) {
  const c = classify(it.text), kind = it.fix || c.kind, o = options(it, ctx);
  return { kind, lang: c.lang, draft: o.length ? o[n % o.length] : "" };
}
// 一覧用：items 全体を見て ctx を作る
function ctxFor(items, it, now) { const c = classify(it.text); return recentOf(items, c.lang, it.fix || c.kind, now, it.id); }

async function gget(f, path, params, token) {
  const base = /^EAA/.test(token) ? FB_API : IG_API;
  const r = await f(base + path + "?" + new URLSearchParams({ ...params, access_token: token }));
  let j = null; try { j = await r.json(); } catch (e) { j = null; }
  if (!r.ok || !j || j.error) throw new Error((j && j.error && j.error.message) || ("http " + r.status));
  return j;
}

// 1回分の取り込み
export async function cmRun(storage, f = fetch, now = Date.now()) {
  let calls = 0;
  const ff = (u, o) => { calls++; return f(u, o); };
  const t = await storage.get("ig:token");
  if (!t) return { error: "no_token" };
  const me = String(t.user || "hiyoko_global").toLowerCase();
  const ME = t.fb ? "/" + t.igid : "/me";
  const items = (await storage.get("cm:items")) || {};
  const posts = (await storage.get("cm:posts")) || {};
  const seen = (await storage.get("cm:seen")) || {};   // 投稿ごとの前回のコメント数
  const st = (await storage.get("cm:status")) || {};
  try {
    const j = await gget(ff, ME + "/media", { fields: "id,caption,permalink,timestamp,comments_count,media_type,thumbnail_url,media_url", limit: POSTS }, t.token);
    const openPost = new Set(Object.values(items).filter((x) => x.status === "open").map((x) => x.post));
    for (const m of j.data || []) {
      posts[m.id] = { id: m.id, url: m.permalink, at: m.timestamp, text: String(m.caption || "").slice(0, 200), thumb: m.thumbnail_url || (m.media_type === "IMAGE" ? m.media_url : "") || "", n: m.comments_count || 0 };
      if (now - Date.parse(m.timestamp) > KEEP) continue;
      if (!m.comments_count) continue;
      if (seen[m.id] === m.comments_count && !openPost.has(m.id)) continue;
      if (calls >= BUDGET - 2) break;
      const c = await gget(ff, "/" + m.id + "/comments", { fields: "id,text,username,from,timestamp,like_count,replies{id,text,username,from,timestamp}", limit: 50 }, t.token);
      for (const x of c.data || []) {
        // 名前（username）は権限によって空のことがあるので、from も見る
        const nm = (y) => String(y.username || (y.from && y.from.username) || "");
        const own = (y) => nm(y).toLowerCase() === me || (t.igid && y.from && y.from.id === t.igid);
        if (own(x)) continue;
        const mine = ((x.replies && x.replies.data) || []).filter(own);
        const old = items[x.id];
        const it = { status: "open", draft: "", kind: "", lang: "", ja: "", ...(old || {}),
          id: x.id, post: m.id, user: nm(x), text: String(x.text || "").slice(0, 1000), at: x.timestamp, likes: x.like_count || 0 };
        if (mine.length) { it.reply = String(mine[mine.length - 1].text || "").slice(0, 300); if (it.status === "open") { it.status = "done"; it.by = "auto"; it.done = now; } }
        items[x.id] = it;
      }
      seen[m.id] = m.comments_count;
    }
    // 下書き：まだないもの。古いコメントから順に、最近使った部品を避けて選ぶ（選んだものもすぐ「最近」に入る）
    let drafted = 0;
    for (const x of Object.values(items).sort((a, b) => Date.parse(a.at) - Date.parse(b.at))) {
      if (x.status !== "open" || x.kind) continue;
      Object.assign(x, draft(x, 0, ctxFor(items, x, now)), { n: 0, dt: now + drafted }); drafted++;  // dt で新しい順がわかるように1ずつずらす
    }
    for (const id of Object.keys(items)) if (now - Date.parse(items[id].at) > KEEP) delete items[id];
    for (const id of Object.keys(posts)) if (now - Date.parse(posts[id].at) > KEEP) { delete posts[id]; delete seen[id]; }
    await storage.put("cm:items", items); await storage.put("cm:posts", posts); await storage.put("cm:seen", seen);
    await storage.put("cm:status", { last: now, ok: now, err: "" });
    return { ok: true, drafted, open: Object.values(items).filter((x) => x.status === "open").length };
  } catch (e) {
    await storage.put("cm:items", items);
    await storage.put("cm:status", { ...st, last: now, err: String(e.message).slice(0, 200) });
    return { error: "ig", detail: String(e.message).slice(0, 200) };
  }
}

export async function cmHandle(storage, action, input, who, rank, f = fetch, now = Date.now()) {
  const r = who.owner ? HIYOKO_RANK.owner : typeof rank === "number" ? rank : HIYOKO_RANK.guest;
  if (r < HIYOKO_RANK.admin) return { error: "forbidden" };
  if (action === "cm_list") {
    const all = (await storage.get("cm:items")) || {};
    const items = Object.values(all).map((x) => x.status === "open" ? { ...x, opts: options(x, ctxFor(all, x, now)) } : x).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    const s = (await storage.get("cm:status")) || {};
    return { items, posts: (await storage.get("cm:posts")) || {}, open: items.filter((x) => x.status === "open").length,
      last: s.last || 0, ok: s.ok || 0, err: s.err || "", ig: !!(await storage.get("ig:token")) };
  }
  if (action === "cm_set") {
    const items = (await storage.get("cm:items")) || {};
    const it = items[String(input.id || "")];
    if (!it) return { error: "none" };
    if (["open", "done", "hidden"].includes(input.status)) { it.status = input.status; it.by = input.status === "open" ? "" : (who.email || "owner"); it.done = input.status === "open" ? 0 : now; }
    if (typeof input.draft === "string") it.draft = input.draft.slice(0, 500);
    // 種類を手で直す → 候補もその種類のものに
    if (KINDS.includes(input.kind)) { it.fix = input.kind; it.kind = input.kind; it.draft = options(it, ctxFor(items, it, now))[0] || ""; it.dt = now; }
    if (input.del && it.test) { delete items[it.id]; await storage.put("cm:items", items); return { ok: true, deleted: it.id }; }
    await storage.put("cm:items", items);
    return { ok: true, item: { ...it, opts: options(it, ctxFor(items, it, now)) } };
  }
  if (action === "cm_redraft") {
    const items = (await storage.get("cm:items")) || {};
    const it = items[String(input.id || "")];
    if (!it) return { error: "none" };
    const n = (it.n || 0) + 1;
    Object.assign(it, draft(it, n, ctxFor(items, it, now)), { n, dt: now });
    await storage.put("cm:items", items);
    return { ok: true, item: { ...it, opts: options(it, ctxFor(items, it, now)) } };
  }
  // テスト用のコメント（画面の中だけ。IG・X には出ない。「テスト」の札つき、cm_set {del} で消せる）
  // { pf: "ig"|"x", n: 1〜5, text } → n件。種類がばらけるよう、見本を順番に使う
  if (action === "cm_test") {
    const items = (await storage.get("cm:items")) || {};
    const T = ["so cute 🐣", "how do i buy?", "かわいい", "귀여워요", "same 😮‍💨", "I got it", "gm hiyoko", "when binance?", "アプリが開かない", "이거 뭐예요?", "I love this", "おはよう"];
    const pf = input.pf === "x" ? "x" : "ig", n = Math.min(5, Math.max(1, Number(input.n) || 1));
    const one = typeof input.text === "string" && input.text.trim() ? input.text.trim().slice(0, 300) : "";
    const k0 = (Math.floor(now / 1000) + (pf === "x" ? 2 : 0)) % T.length, out = [];
    for (let i = 0; i < n; i++) {
      const at = now - (n - 1 - i) * 1000, id = "test-" + pf + "-" + at;
      const it = { id, post: "test", user: "test_user" + (i + 1), text: one || T[(k0 + i * 5) % T.length], at: new Date(at).toISOString(), likes: 0, status: "open", test: true, pf, draft: "", kind: "", lang: "" };
      items[id] = it;
      Object.assign(it, draft(it, 0, ctxFor(items, it, at)), { n: 0, dt: at });
      out.push(it);
    }
    await storage.put("cm:items", items);
    const ex = (it) => ({ ...it, opts: options(it, ctxFor(items, it, now)) });
    return { ok: true, item: ex(out[0]), items: out.map(ex) };
  }
  // X 用（コメントは集めない）：言語と種類から候補を4つ。recent＝その端末で最近コピーした文（新しい順）→ 部品がかぶらないように選ぶ
  if (action === "cm_opts") {
    const lang = ["en", "ja", "ko"].includes(input.lang) ? input.lang : "en", kind = KINDS.includes(input.kind) ? input.kind : "love";
    const C = new Map(combos(lang, kind).map((c) => [c.t, c]));
    const rec = (Array.isArray(input.recent) ? input.recent : []).slice(0, 12).map(String);
    const ctx = { recent: rec.map((t) => C.get(t)).filter(Boolean), used: new Set(rec) };
    const it = { id: "x" + (h(rec.join("|")) % 997), text: "", fix: kind };
    return { ok: true, opts: kind === "bot" ? [] : options({ ...it, text: lang === "ja" ? "あ" : lang === "ko" ? "아" : "a" }, ctx) };
  }
  if (action === "cm_run") return cmRun(storage, f, now);
  return { error: "bad" };
}
