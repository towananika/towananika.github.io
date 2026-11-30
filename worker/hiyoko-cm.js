import { HIYOKO_RANK } from "./hiyoko.js";
// HIYOKO コメント管理（2026-11-30）。Instagram の自分の投稿についたコメントを集め、
// 「運営者の声」の型から返信の下書きを選ぶ（無料。有料の AI は使わない）。返信を送るのは人（ジソン）。ここは下書きと「済み」の記録まで。
// トークン（ig:token）は hiyoko-ig.js と同じものを使う。
//   POST /hiyoko/cm_list                         → { items, posts, open, last, err, ig }   管理者以上
//   POST /hiyoko/cm_set     { id, status, draft } → 状態（open/done/hidden）と下書きを保存      管理者以上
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
const LOVE = /lo+ve|luv|❤|💛|💕|💖|😍|🥰|😘|사랑|좋아|好き|愛/i;
const NICE = /\b(cute|cutie|adorable|kawaii|sweet|great|nice|cool|amazing|awesome|beautiful|funny|lol|lmao|haha+)\b|귀여|예쁘|최고|かわい|可愛|すごい|最高|笑/i;
export function classify(text) {
  const t = String(text || "");
  const lang = /[가-힣]/.test(t) ? "ko" : /[぀-ヿ一-鿿]/.test(t) ? "ja" : "en";
  let kind = "other", word = "";
  if (!/[\p{L}\p{N}]/u.test(t)) kind = "emoji";
  else if (BOT.test(t)) kind = "bot";
  else if (BUY.test(t)) kind = "buy";
  else if (PRICE.test(t)) kind = "price";
  else if (BAD.test(t)) kind = "complaint";
  else if (/[?？]/.test(t)) kind = "question";
  else if (LOVE.test(t)) kind = "love";
  else if (NICE.test(t)) { kind = "praise"; const m = t.match(/\b(cute|cutie|adorable|kawaii|sweet|beautiful|funny)\b/i); word = m ? m[1].toLowerCase() : ""; }
  return { kind, lang, word };
}
const T = {
  en: {
    love: ["ok hiyoko is blushing now 😳", "hiyoko says it back 💛", "we're passing this straight to hiyoko", "love you back, from all of us", "this one goes on our fridge"],
    praiseW: ["{w} is exactly the right word", "{w}? hiyoko is going to get a big head now", "we'll take {w}, thank you"],
    praise: ["glad you liked it. which part got you?", "thank you, that means a lot to the team", "haha we hoped someone would feel that way", "you just made the team smile"],
    emoji: ["🥰 hi back", "🐣🐣", "💛 hi", "hi hi 👋"],
    question: ["good one. let us check and reply here soon", "not 100% sure yet, we'll ask the team and come back here", "we'll find out and answer you right here"],
    price: ["honestly no one can tell where price goes, us included. what we can talk about is what's live now, like happy chick and vitalis", "we don't talk price, sorry. happy to tell you about what's actually built though"],
    buy: ["it's on coinstore, search HYK/USDT. take your time with it", "coinstore has it, just search HYK/USDT. go easy"],
    complaint: ["sorry, that's frustrating. what happened exactly? a screenshot helps, we'll look at it", "sorry about that. which app and what do you see? we'll check it"],
    other: ["thanks for stopping by 🐣", "haha we like this", "glad you're here", "noted, thank you"],
  },
  ja: {
    love: ["ひよこ、照れてます😳", "ひよこにそのまま伝えますね💛", "うれしい、チームみんなで読みました", "こちらこそ大好きです"],
    praiseW: ["ありがとうございます、チームにも伝えます！"],
    praise: ["ありがとうございます、チームにも伝えます！", "そう言ってもらえてうれしいです。どこがよかったですか？", "うれしい、作ってよかったです"],
    emoji: ["🥰", "🐣🐣", "💛"],
    question: ["確認して、ここでお返事しますね", "チームに聞いてみます、少し待ってください"],
    price: ["価格のことは私たちにも分からないんです。いま動いている Happy Chick や Vitalis のことなら話せます"],
    buy: ["Coinstore で HYK/USDT を検索すると出てきます。ゆっくりどうぞ"],
    complaint: ["ご不便をおかけしてすみません。どのアプリで、どうなりましたか？画面の写真があると助かります"],
    other: ["見てくれてありがとうございます🐣", "うれしいです、ありがとう"],
  },
  ko: {
    love: ["히요코가 부끄러워하고 있어요😳", "히요코한테 그대로 전할게요💛", "저희도 정말 좋아해요"],
    praiseW: ["귀엽다고 해주셔서 감사해요 ㅎㅎ 팀한테도 전해줄게요"],
    praise: ["귀엽다고 해주셔서 감사해요 ㅎㅎ 팀한테도 전해줄게요", "좋게 봐주셔서 고마워요. 어떤 부분이 좋았어요?", "그렇게 말해주시니 힘이 나요"],
    emoji: ["🥰", "🐣🐣", "💛"],
    question: ["확인해서 여기에 답글 드릴게요", "팀에 물어보고 다시 알려드릴게요"],
    price: ["가격은 저희도 알 수 없어요. 지금 운영 중인 Happy Chick이랑 Vitalis 얘기라면 얼마든지요"],
    buy: ["Coinstore에서 HYK/USDT를 검색하면 나와요. 천천히 보세요"],
    complaint: ["불편을 드려서 죄송해요. 어떤 앱에서 어떻게 됐는지 알려주실래요? 화면 캡처가 있으면 도움이 돼요"],
    other: ["봐주셔서 고마워요🐣", "반가워요, 고마워요"],
  },
};
function h(s) { let x = 0; for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0; return x; }
// n 番目の案（0から）。同じコメントには同じ案、「別の案」で n が1つ進む
export function draft(it, n = 0) {
  const { kind, lang, word } = classify(it.text);
  if (kind === "bot") return { kind, lang, draft: "" };
  const L = T[lang] || T.en;
  let list = kind === "praise" && word && L.praiseW ? L.praiseW.concat(L.praise) : L[kind] || L.other;
  const s = list[(h(it.id) + n) % list.length].replace("{w}", word);
  return { kind, lang, draft: s };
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
    for (const x of Object.values(items)) if (x.status === "open" && !x.kind) { Object.assign(x, draft(x, 0), { n: 0 }); drafted++; }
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
    const items = Object.values((await storage.get("cm:items")) || {}).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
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
    await storage.put("cm:items", items);
    return { ok: true, item: it };
  }
  if (action === "cm_redraft") {
    const items = (await storage.get("cm:items")) || {};
    const it = items[String(input.id || "")];
    if (!it) return { error: "none" };
    const n = (it.n || 0) + 1;
    Object.assign(it, draft(it, n), { n });
    await storage.put("cm:items", items);
    return { ok: true, item: it };
  }
  if (action === "cm_run") return cmRun(storage, f, now);
  return { error: "bad" };
}
