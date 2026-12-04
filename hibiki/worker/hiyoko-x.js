import { HIYOKO_RANK } from "./hiyoko.js";
// HIYOKO の X（@HiyokoGlobal）の数字（2026-12-04）。X API は有料なので、X Analytics の書き出しCSVを
// 管理ページで読み（ブラウザで表にしてから）ここへ送る。公開リポジトリには置かない。
//   POST /hiyoko/x_put   { days: {"YYYY-MM-DD": {imp,likes,follows,unfollows,pv}}, posts: [{id,at,text,url,imp,likes,follows}], followers?: {n, date} }  管理者
//   POST /hiyoko/x_data  → { days, posts, account, at }  関係者
// 日ごと・投稿ごとは同じ日・同じ投稿なら新しいほうで上書き（書き出しを何度入れても重ならない）。
const DAY = 86400000;
const KEEP_DAYS = 800, KEEP_POSTS = 120 * DAY, MAX_POSTS = 600;
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const num = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 && n < 1e10 ? n : 0; };

export async function xHandle(storage, action, input, who, rank, now = Date.now()) {
  const r = who.owner ? HIYOKO_RANK.owner : typeof rank === "number" ? rank : rank ? HIYOKO_RANK.member : HIYOKO_RANK.guest;
  if (action === "x_data") {
    if (r < HIYOKO_RANK.member) return { error: "forbidden" };
    const posts = Object.values((await storage.get("x:posts")) || {}).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    const st = (await storage.get("x:status")) || {};
    return { days: (await storage.get("x:days")) || {}, posts, account: (await storage.get("x:account")) || null, at: st.at || 0 };
  }
  if (action !== "x_put") return { error: "bad" };
  if (r < HIYOKO_RANK.admin) return { error: "forbidden" };
  const inDays = input.days && typeof input.days === "object" ? input.days : {};
  const inPosts = Array.isArray(input.posts) ? input.posts : [];
  if (Object.keys(inDays).length > 1000 || inPosts.length > 2000) return { error: "too_many" };
  const days = (await storage.get("x:days")) || {};
  let nd = 0, np = 0;
  for (const [k, v] of Object.entries(inDays)) {
    if (!YMD.test(k) || !v || typeof v !== "object") continue;
    days[k] = { imp: num(v.imp), likes: num(v.likes), follows: num(v.follows), unfollows: num(v.unfollows), pv: num(v.pv) }; nd++;
  }
  const keys = Object.keys(days).sort();
  while (keys.length > KEEP_DAYS) delete days[keys.shift()];
  const posts = (await storage.get("x:posts")) || {};
  for (const p of inPosts) {
    if (!p || !/^\d{5,25}$/.test(String(p.id)) || !YMD.test(String(p.at || "").slice(0, 10))) continue;
    const url = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p.url || "") ? p.url : "https://x.com/HiyokoGlobal/status/" + p.id;
    posts[p.id] = { id: String(p.id), at: String(p.at).slice(0, 10), text: String(p.text || "").slice(0, 200), url, imp: num(p.imp), likes: num(p.likes), follows: num(p.follows) }; np++;
  }
  const ids = Object.keys(posts).filter((id) => now - Date.parse(posts[id].at) <= KEEP_POSTS).sort((a, b) => posts[b].at.localeCompare(posts[a].at));
  const keep = {}; for (const id of ids.slice(0, MAX_POSTS)) keep[id] = posts[id];
  const f = input.followers;
  if (f && num(f.n) > 0 && YMD.test(String(f.date || ""))) await storage.put("x:account", { followers: num(f.n), date: f.date, at: now });
  await storage.put("x:days", days); await storage.put("x:posts", keep); await storage.put("x:status", { at: now });
  return { ok: true, days: nd, posts: np, total: { days: Object.keys(days).length, posts: Object.keys(keep).length } };
}
