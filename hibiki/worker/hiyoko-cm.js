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
const HI = /^\s*(gm|gn|good (morning|night)|hello|hi+|hey|yo|안녕|좋은 아침|おはよう|こんにちは|おやすみ)\b/i;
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
// 返信の型（2026-11-30 改）。ボットっぽさを消す決まり：
// 作り話（「チームみんなで…」「冷蔵庫に貼る」など）を書かない／わざと崩した言葉を使わない／はしゃぎすぎない。
// ふつうの短い文で、相手の言葉に合わせる。同じ文は最近3日のどこかで使っていたら次の案にする。
export const TEMPLATES = {
  en: {
    love: ["thank you 💛", "thanks, glad you like hiyoko", "that's kind of you, thank you", "glad this one reached you"],
    praiseW: ["thank you, glad it came across as {w}", "{w} is what we were going for, thanks", "thanks, {w} is nice to hear"],
    praise: ["thank you, glad you enjoyed it", "thanks. which part did you like most?", "glad this one worked for you", "thanks for watching"],
    emoji: ["💛", "🐣", "thanks for the reaction"],
    gif: ["good choice of gif", "thanks for the reaction 😄", "that sums it up"],
    tag: ["hi {f}, thanks for coming by", "welcome {f} 🐣", "thanks for sharing it with {f}"],
    answer: ["good guess", "nice. anyone else want to try?", "that was quick", "interesting guess"],
    same: ["you're not the only one", "seems a lot of people feel the same", "glad it felt familiar"],
    did: ["nice, keep it up 💧", "good job", "nice. how did it go?"],
    hi: ["good morning ☀️", "hi, thanks for stopping by", "hello 👋 have a good day"],
    who: ["this is hiyoko 🐣 more in our bio", "hiyoko, a little chick. the links in our bio have the rest", "meet hiyoko 🐣 everything else is in our bio"],
    appq: ["all the links are in our bio. tell us if you get stuck", "start from the link in our bio. if anything breaks, tell us here"],
    want: ["good idea, we'll pass it on", "noted, thanks for the idea 📝", "we can't promise anything, but we've noted it"],
    question: ["good question. we'll check and reply here", "we're not sure yet. we'll check and come back to this thread"],
    price: ["we don't comment on price. happy to talk about what's live now, like happy chick and vitalis", "no price talk from us, sorry. ask anything about the apps though"],
    buy: ["it's on coinstore, search HYK/USDT. take your time with it", "coinstore has it, just search HYK/USDT"],
    complaint: ["sorry about that. what happened? a screenshot would help us check", "sorry for the trouble. which app, and what do you see?", "thanks for telling us. can you share a bit more so we can look into it?"],
    other: ["thanks for the comment", "thanks for watching 🐣", "glad you're here"],
  },
  ja: {
    love: ["ありがとうございます💛", "気に入ってもらえてよかったです", "そう言ってもらえてうれしいです", "うれしいです、ありがとうございます"],
    praise: ["ありがとうございます。どこがよかったですか？", "楽しんでもらえてよかったです", "見てくれてありがとうございます", "ありがとうございます、励みになります"],
    emoji: ["💛", "🐣", "反応ありがとうございます"],
    gif: ["いいGIFですね", "ぴったりの反応です😄"],
    tag: ["{f} さん、ようこそ👋", "シェアありがとうございます。{f} さんもようこそ"],
    answer: ["いい予想です", "早いですね。ほかの人はどうですか？", "なるほど、その答えですね"],
    same: ["同じ人、多いみたいです", "わかります", "共感してもらえてよかったです"],
    did: ["いいですね、その調子です💧", "おつかれさまです", "いいですね。どうでしたか？"],
    hi: ["おはようございます☀️", "こんにちは、見てくれてありがとうございます", "こんにちは👋 よい一日を"],
    who: ["ひよこです🐣 くわしくはプロフィールのリンクへ", "小さなひよこ、HIYOKO です。プロフィールのリンクに全部あります"],
    appq: ["リンクはプロフィールにあります。つまずいたら教えてください", "プロフィールのリンクから始められます。分からないところがあればここで聞いてください"],
    want: ["いいアイデアですね。チームに伝えます", "ありがとうございます、メモしました📝", "約束はできませんが、伝えておきます"],
    question: ["確認して、ここでお返事しますね", "チームに聞いてみます。少し待ってください"],
    price: ["価格のことは私たちにも分からないんです。いま動いている Happy Chick や Vitalis のことなら話せます", "値段の話はしていないんです。アプリのことなら何でも聞いてください"],
    buy: ["Coinstore で HYK/USDT を検索すると出てきます。ゆっくりどうぞ", "Coinstore にあります。HYK/USDT で検索してみてください"],
    complaint: ["ご不便をおかけしてすみません。どのアプリで、どうなりましたか？画面の写真があると助かります", "すみません、確認します。何が起きたか、もう少しくわしく教えてもらえますか？"],
    other: ["コメントありがとうございます", "見てくれてありがとうございます🐣"],
  },
  ko: {
    love: ["고마워요💛", "좋아해 주셔서 고마워요", "마음에 들었다니 다행이에요", "그렇게 말해주셔서 고마워요"],
    praise: ["고마워요. 어떤 부분이 좋았어요?", "재밌게 봐주셔서 다행이에요", "봐주셔서 고마워요", "고마워요, 힘이 돼요"],
    emoji: ["💛", "🐣", "반응 고마워요"],
    gif: ["딱 맞는 짤이에요", "반응 고마워요😄"],
    tag: ["{f} 님 어서 오세요👋", "공유 고마워요. {f} 님도 반가워요"],
    answer: ["좋은 추측이에요", "빠르네요. 다른 분들은요?", "그 답도 있네요"],
    same: ["같은 분들이 많네요", "공감돼요", "공감해 주셔서 다행이에요"],
    did: ["좋아요, 그 기세로💧", "수고했어요", "좋아요. 어땠어요?"],
    hi: ["좋은 아침이에요☀️", "안녕하세요, 봐주셔서 고마워요", "안녕하세요👋 좋은 하루 보내세요"],
    who: ["히요코예요🐣 자세한 건 프로필 링크에 있어요", "작은 병아리 HIYOKO예요. 프로필 링크에 다 있어요"],
    appq: ["링크는 프로필에 있어요. 막히면 알려주세요", "프로필 링크에서 시작할 수 있어요. 모르는 게 있으면 여기 물어보세요"],
    want: ["좋은 아이디어네요. 팀에 전할게요", "고마워요, 메모해 뒀어요📝", "약속은 못 하지만 전해둘게요"],
    question: ["확인해서 여기에 답글 드릴게요", "팀에 물어보고 다시 알려드릴게요"],
    price: ["가격은 저희도 알 수 없어요. 지금 운영 중인 Happy Chick이랑 Vitalis 얘기라면 해드릴 수 있어요", "가격 얘기는 하지 않아요, 미안해요. 앱에 대해서는 뭐든 물어보세요"],
    buy: ["Coinstore에서 HYK/USDT를 검색하면 나와요. 천천히 보세요", "Coinstore에 있어요. HYK/USDT로 검색해 보세요"],
    complaint: ["불편을 드려서 죄송해요. 어떤 앱에서 어떻게 됐는지 알려주실래요? 화면 캡처가 있으면 도움이 돼요", "죄송해요, 확인해 볼게요. 무슨 일이 있었는지 조금 더 알려주실래요?"],
    other: ["댓글 고마워요", "봐주셔서 고마워요🐣"],
  },
};
function h(s) { let x = 0; for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0; return x; }
// n 番目の案（0から）。同じコメントには同じ案、「別の案」で n が1つ進む
// そのコメントに合う返信の候補を全部（種類は手で直したもの it.fix を優先）
export function options(it) {
  const c = classify(it.text), kind = it.fix || c.kind;
  if (kind === "bot") return [];
  const L = TEMPLATES[c.lang] || TEMPLATES.en;
  let list = L[kind] || L.other;
  if (kind === "praise" && c.word && L.praiseW) list = L.praiseW.concat(list);
  if (kind === "tag" && !c.friend) list = L.other;
  return list.map((s) => s.replace("{w}", c.word).replace("{f}", c.friend));
}
export const KINDS = ["complaint", "buy", "price", "question", "appq", "who", "tag", "answer", "love", "praise", "want", "did", "same", "hi", "emoji", "gif", "other", "bot"];
export function draft(it, n = 0) {
  const c = classify(it.text), kind = it.fix || c.kind, o = options(it);
  return { kind, lang: c.lang, draft: o.length ? o[(h(it.id) + n) % o.length] : "" };
}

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
    // 下書き：まだないもの（型から選ぶ）
    let drafted = 0;
        // 最近3日（どの投稿でも）に使った文もとばす。同じ文の連発がいちばんボットっぽく見えるため
    const u = new Set();
    for (const x of Object.values(items)) if (x.draft && now - Date.parse(x.at) < 3 * DAY) u.add(x.draft);
    for (const x of Object.values(items).sort((a, b) => Date.parse(a.at) - Date.parse(b.at))) {
      if (x.status !== "open" || x.kind) continue;
      let n = 0, d = draft(x, 0);
      while (d.draft && u.has(d.draft) && n < 6) d = draft(x, ++n);
      Object.assign(x, d, { n }); if (d.draft) u.add(d.draft); drafted++;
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
    const items = Object.values((await storage.get("cm:items")) || {}).map((x) => x.status === "open" ? { ...x, opts: options(x) } : x).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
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
    if (KINDS.includes(input.kind)) { it.fix = input.kind; it.kind = input.kind; it.draft = options(it)[0] || ""; }
    await storage.put("cm:items", items);
    return { ok: true, item: { ...it, opts: options(it) } };
  }
  if (action === "cm_redraft") {
    const items = (await storage.get("cm:items")) || {};
    const it = items[String(input.id || "")];
    if (!it) return { error: "none" };
    const n = (it.n || 0) + 1;
    Object.assign(it, draft(it, n), { n });
    await storage.put("cm:items", items);
    return { ok: true, item: { ...it, opts: options(it) } };
  }
  if (action === "cm_run") return cmRun(storage, f, now);
  return { error: "bad" };
}
