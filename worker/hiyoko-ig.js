import { HIYOKO_RANK } from "./hiyoko.js";
// HIYOKO Instagram の数字を自動で取る（2026-11-30）。月曜の手動エクスポートの代わり。
// Instagram API（Instagram ログイン）を使う。無料。トークンは運営者（オーナー）が管理ページから入れる。
// トークンと数字は "hiyoko" の箱（Durable Object）だけに置き、公開リポジトリには置かない。
//   POST /hiyoko/ig_token  { token }  → { ok, user, exp }   オーナー（入れるときに本物か確かめる）
//   POST /hiyoko/ig_status             → { connected, user, exp, last, err, days, posts }  オーナー
//   POST /hiyoko/ig_run                → いますぐ取る（オーナー）
//   POST /hiyoko/ig_data               → { account, days, posts, at }  関係者・オーナー
// 毎日1回（cron）：トークンを7日ごとに延長 → アカウントの数字（前日分）＋直近60日の投稿の数字を取る。
const API = "https://graph.instagram.com/v23.0";
// Facebook ログインの道（2026-11-30）：Instagram テスターが追加できないとき用。IG をつないだ Facebook ページのトークン（EAA…）を使う
const FB_API = "https://graph.facebook.com/v23.0";
const isFb = (token) => /^EAA/.test(token);
// @hiyoko_global の Instagram ビジネスアカウント ID（公開の番号。Facebook ページがなくてもビジネスポートフォリオ経由で読める、2026-11-30）
export const HIYOKO_IG_ID = "17841458627277547";
const DAY = 86400000;
const KEEP_DAYS = 800;          // 日ごとの記録はおよそ2年分
const POST_WINDOW = 60 * DAY;   // 数字を取り直す投稿（投稿から60日まで）
const MAX_POSTS = 1500;
const MEDIA_F = "id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count";
const COMMON_M = "reach,views,likes,comments,shares,saved,total_interactions";
const BUDGET = 45;   // Cloudflare の無料プランは1回50件まで

// path が "https://..." のとき（次のページ）は、そのまま読む（graph.instagram.com だけ）
async function get(f, path, params, token) {
  let u;
  if (path.startsWith("https://")) { if (!/^https:\/\/graph\.(instagram|facebook)\.com\//.test(path)) throw new Error("bad paging url"); u = path; }
  else u = (isFb(token) ? FB_API : API) + path + "?" + new URLSearchParams({ ...params, access_token: token });
  const r = await f(u);
  let j = null; try { j = await r.json(); } catch (e) { j = null; }
  if (!r.ok || !j || j.error) throw new Error((j && j.error && j.error.message) || ("http " + r.status));
  return j;
}
function vals(data) {
  const o = {};
  for (const m of data || []) {
    const v = m.total_value ? m.total_value.value : m.values && m.values[0] ? m.values[0].value : null;
    o[m.name] = typeof v === "number" ? v : v;
    const b = m.total_value && m.total_value.breakdowns && m.total_value.breakdowns[0];
    if (b && b.results) for (const x of b.results) o[m.name + ":" + (x.dimension_values || []).join("_")] = x.value;
  }
  return o;
}
function ymd(ms) { return new Date(ms).toISOString().slice(0, 10); }

// 1回分の取り込み。f は fetch（テストで差しかえる）
export async function igRun(storage, f = fetch, now = Date.now()) {
  let calls = 0;
  const ff = (u) => { calls++; return f(u); };
  let t = await storage.get("ig:token");
  if (!t) return { error: "no_token" };
  const st = (await storage.get("ig:status")) || {};
  try {
    // トークンの延長（60日で切れる。7日ごとに延ばす）
    const ME = t.fb ? "/" + t.igid : "/me";
    if (!t.fb && now - (t.ref || t.at) > 7 * DAY) {
      const q = new URLSearchParams({ grant_type: "ig_refresh_token", access_token: t.token });
      const r = await ff("https://graph.instagram.com/refresh_access_token?" + q);
      const j = await r.json().catch(() => null);
      if (r.ok && j && j.access_token) { t = { ...t, token: j.access_token, ref: now, exp: now + (j.expires_in || 0) * 1000 }; await storage.put("ig:token", t); }
    }
    const me = await get(ff, ME, { fields: "username,followers_count,follows_count,media_count" }, t.token);
    // きのう（UTC）1日分のアカウントの数字
    const end = Math.floor(now / DAY) * DAY, start = end - DAY;
    const days = (await storage.get("ig:days")) || {};
    const d = { followers: me.followers_count };
    try {
      const a = await get(ff, ME + "/insights", { metric: "follows_and_unfollows", period: "day", metric_type: "total_value", breakdown: "follow_type", since: start / 1000, until: end / 1000 }, t.token);
      const v = vals(a.data); d.follows = v["follows_and_unfollows:FOLLOWER"] ?? null; d.unfollows = v["follows_and_unfollows:NON_FOLLOWER"] ?? null;
    } catch (e) { d.err = String(e.message).slice(0, 120); }
    try {
      const a = await get(ff, ME + "/insights", { metric: "reach,views,profile_views,accounts_engaged,total_interactions", period: "day", metric_type: "total_value", since: start / 1000, until: end / 1000 }, t.token);
      Object.assign(d, vals(a.data));
    } catch (e) { d.err = (d.err ? d.err + " / " : "") + String(e.message).slice(0, 120); }
    days[ymd(start)] = d;
    const keys = Object.keys(days).sort();
    while (keys.length > KEEP_DAYS) delete days[keys.shift()];
    await storage.put("ig:days", days);
    // 投稿：新しい順に、60日より前のものが出るまで。Worker は1回の外部呼び出しが50件までなので、
    // 共通の数字は一覧の呼び出しにまとめて取り（insights.metric(...)）、種類ごとの数字は残りの回数で新しい投稿から取る（2026-11-30）
    const posts = (await storage.get("ig:posts")) || {};
    let next = null, page = 0, n = 0;
    const fresh = [];
    do {
      const p0 = { fields: MEDIA_F + ",insights.metric(" + COMMON_M + ")", limit: 50 };
      let j;
      try { j = await get(ff, next || ME + "/media", p0, t.token); }
      catch (e) { j = await get(ff, next ? next.replace(/,insights\.metric\([^)]*\)/, "").replace(/%2Cinsights\.metric%28[^&]*%29/i, "") : ME + "/media", { fields: MEDIA_F, limit: 50 }, t.token); }
      next = null; let old = false;
      for (const m of j.data || []) {
        const ts = Date.parse(m.timestamp);
        if (now - ts > POST_WINDOW) { old = true; break; }
        const ins = m.insights ? vals(m.insights.data) : {};
        posts[m.id] = { ...(posts[m.id] || {}), id: m.id, at: m.timestamp, type: m.media_product_type || m.media_type, media: m.media_type, url: m.permalink,
          text: String(m.caption || "").slice(0, 300), likes: m.like_count, comments: m.comments_count, ...ins, got: now };
        delete posts[m.id].err;
        fresh.push({ id: m.id, reel: m.media_product_type === "REELS", has: !!m.insights });
        n++;
      }
      if (!old && j.paging && j.paging.next && ++page < 5 && calls < BUDGET) next = j.paging.next;
    } while (next);
    for (const x of fresh) {
      if (calls >= BUDGET) break;
      const extra = x.reel ? "ig_reels_avg_watch_time" : "follows,profile_visits";
      for (const metric of x.has ? [extra] : [COMMON_M + "," + extra, COMMON_M]) {
        if (calls >= BUDGET) break;
        try { Object.assign(posts[x.id], vals((await get(ff, "/" + x.id + "/insights", { metric }, t.token)).data)); break; }
        catch (e) { if (!x.has) posts[x.id].err = String(e.message).slice(0, 120); }
      }
    }
    const ids = Object.keys(posts).sort((a, b) => Date.parse(posts[b].at) - Date.parse(posts[a].at));
    for (const id of ids.slice(MAX_POSTS)) delete posts[id];
    await storage.put("ig:posts", posts);
    await storage.put("ig:account", { user: me.username, followers: me.followers_count, following: me.follows_count, media: me.media_count, at: now });
    await storage.put("ig:status", { last: now, ok: now, err: "", n });
    return { ok: true, n };
  } catch (e) {
    await storage.put("ig:status", { ...st, last: now, err: String(e.message).slice(0, 200) });
    return { error: "ig", detail: String(e.message).slice(0, 200) };
  }
}

// 画面からの操作。who は hiyoko.js と同じ形。isMember は関係者か
// rank は hiyoko.js の順位（数）。true/false を渡したときは 関係者／一般 として扱う（前の形）
export async function igHandle(storage, action, input, who, rank, f = fetch, now = Date.now()) {
  const r = who.owner ? HIYOKO_RANK.owner : typeof rank === "number" ? rank : rank ? HIYOKO_RANK.member : HIYOKO_RANK.guest;
  if (action === "ig_data") {
    if (r < HIYOKO_RANK.member) return { error: "forbidden" };
    const posts = Object.values((await storage.get("ig:posts")) || {}).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    return { account: (await storage.get("ig:account")) || null, days: (await storage.get("ig:days")) || {}, posts, at: ((await storage.get("ig:status")) || {}).ok || 0 };
  }
  // トークンを入れる・止める・状態を見る・今すぐ取り込むは、管理者以上（いまはオーナーと同じ。トークンはどこにも返さない）
  if (r < HIYOKO_RANK.admin) return { error: "forbidden" };
  if (action === "ig_token") {
    const token = String(input.token || "").trim();
    if (!/^[A-Za-z0-9_\-.|]{40,600}$/.test(token)) return { error: "bad_token" };
    if (isFb(token)) {
      // Facebook のユーザートークン → IG がつながったページを探し、そのページのトークンを置く（長期ユーザートークンからなら期限なし）
      let j = { data: [] }, err = "";
      try { j = await get(f, "/me/accounts", { fields: "name,access_token,instagram_business_account{id,username}", limit: 50 }, token); }
      catch (e) { err = String(e.message).slice(0, 200); }
      let pg = (j.data || []).find((x) => x.instagram_business_account && x.access_token);
      // ページのトークンそのものを貼ったとき：/me がページ
      if (!pg) { try { const m = await get(f, "/me", { fields: "name,instagram_business_account{id,username}" }, token); if (m.instagram_business_account) pg = { ...m, access_token: token }; } catch (e) { /* ユーザーのトークン */ } }
      // ページがない：ビジネスポートフォリオで IG を持っているユーザーのトークンなら、IG の ID で直接読める
      if (!pg) {
        try {
          const ig = await get(f, "/" + HIYOKO_IG_ID, { fields: "id,username" }, token);
          await storage.put("ig:token", { token, fb: true, igid: ig.id, at: now, ref: now, exp: now + 60 * DAY, user: ig.username, direct: true });
          return { ok: true, user: ig.username, exp: now + 60 * DAY };
        } catch (e) { if (!err) err = String(e.message).slice(0, 200); }
      }
      if (!pg && err && !/accounts/.test(err)) return { error: "bad_token", detail: err };
      if (!pg) {
        // 何が足りないかを返す：見えたページ（IGつきか）と、許可された権限
        let perms = [];
        try { perms = ((await get(f, "/me/permissions", {}, token)).data || []).filter((x) => x.status === "granted").map((x) => x.permission); } catch (e) { /* ページのトークン */ }
        return { error: "no_ig_page", pages: (j.data || []).map((x) => x.name).slice(0, 10), perms };
      }
      const ig = pg.instagram_business_account;
      await storage.put("ig:token", { token: pg.access_token, fb: true, igid: ig.id, at: now, ref: now, exp: 0, user: ig.username, page: pg.name });
      return { ok: true, user: ig.username, exp: 0 };
    }
    let me;
    try { me = await get(f, "/me", { fields: "user_id,username" }, token); } catch (e) { return { error: "bad_token", detail: String(e.message).slice(0, 200) }; }
    // 短いトークン（1時間）なら長いもの（60日）に替えられないので、そのまま。延長は cron が24時間後から行う
    await storage.put("ig:token", { token, at: now, ref: now - 7 * DAY + DAY, exp: now + 60 * DAY, user: me.username });
    return { ok: true, user: me.username, exp: now + 60 * DAY };
  }
  if (action === "ig_status") {
    const t = await storage.get("ig:token"), s = (await storage.get("ig:status")) || {};
    const days = (await storage.get("ig:days")) || {}, posts = (await storage.get("ig:posts")) || {};
    return { connected: !!t, user: t ? t.user : "", exp: t ? t.exp : 0, last: s.last || 0, ok: s.ok || 0, err: s.err || "", days: Object.keys(days).length, posts: Object.keys(posts).length };
  }
  if (action === "ig_off") { await storage.delete("ig:token"); return { ok: true }; }
  if (action === "ig_run") return igRun(storage, f, now);
  return { error: "bad" };
}
