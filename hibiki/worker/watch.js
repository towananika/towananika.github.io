// 保安の記録（2026-12-29、本人「サーバーやサイトへの攻撃や不正なアクセスなどをモニタリングすること」）
// この worker が断ったアクセスと、権限の変更だけを残す。見るのは /triathlon-notes/ の「保安」のページ。
//   POST /watch/list   → { level, now, keep, events }  管理者以上（プロジェクト "triathlon-game"）
//   POST /watch/form { r }  → { ok }                   資料のページの合言葉の欄が、結果だけを知らせる。だれでも送れるので、参考の数
// 残さないもの：IP アドレス、メール、名前、送られてきた中身、合言葉。
// 同じ相手かどうかは、毎日変わるでたらめな塩で作った4けたの印だけで見る（日をまたぐと、同じ人でもつながらない）。
// 1件 = { t: 最初の時刻, l: 最後の時刻, k: 種類, p: 場所, w: 印, c: 国, n: 回数, ok?: そのあと正しく開けた }
//   k：login（ログインの札がない・期限切れ・にせもの）/ forbidden（ログインしているが権限がない）/ origin（よそのサイトや道具から）
//      blocked（試しすぎで止めた）/ form（合言葉のまちがい）/ box（ほかの箱で開いた）/ role（権限の変更）/ key（鍵の置きかえ）
const KEEP = 30 * 86400000, MERGE = 10 * 60000, MAX = 900, KINDS = ["login", "forbidden", "origin", "blocked", "form", "box", "role", "key"];
const OWNER_ONLY = ["box"];
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

async function mark(storage, who, now) {
  const day = Math.floor(now / 86400000);
  let s = await storage.get("salt");
  if (!s || s.day !== day) { s = { day, v: hex(crypto.getRandomValues(new Uint8Array(16))) }; await storage.put("salt", s); }
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s.v + who))).slice(0, 4);
}

export async function watchHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  if (action === "add") {   // サーバーの中だけで使う（外からは呼べない）
    const n = Math.min(10000, Math.max(1, Math.floor(Number(input.n) || 1)));
    if (!KINDS.includes(input.k)) return { error: "bad" };
    const w = await mark(storage, String(input.who || ""), now), p = String(input.p || "").replace(/[^a-z0-9/_-]/g, "").slice(0, 30), c = /^[A-Z]{2}$/.test(input.c || "") ? input.c : "";
    const all = ((await storage.get("events")) || []).filter((e) => now - e.l < KEEP);
    const same = all.find((e) => e.k === input.k && e.p === p && e.w === w && now - e.l < MERGE);
    if (same) { same.n += n; same.l = now; } else all.unshift({ t: now, l: now, k: input.k, p, w, c, n });
    // 1つの値に入る大きさに合わせて、古い順に落とす
    await storage.put("events", all.slice(0, MAX));
    return { ok: true };
  }
  if (action === "ok") {    // 正しく開けた：1時間以内に同じ相手の失敗があれば、印をつける（打ちまちがいや期限切れと見分けるため）
    const all = (await storage.get("events")) || [];
    if (!all.some((e) => now - e.l < 3600000 && !e.ok)) return { ok: true };
    const w = await mark(storage, String(input.who || ""), now); let hit = false;
    for (const e of all) if (e.w === w && now - e.l < 3600000 && !e.ok && ["login", "form", "blocked"].includes(e.k)) { e.ok = 1; hit = true; }
    if (hit) await storage.put("events", all);
    return { ok: true };
  }
  if (action === "list") {
    const level = who.owner === true ? "owner" : who.role === "admin" ? "admin" : "";
    if (!level) return { error: "forbidden" };
    const all = ((await storage.get("events")) || []).filter((e) => now - e.l < KEEP);
    return { level, now, keep: KEEP / 86400000, events: level === "owner" ? all : all.filter((e) => !OWNER_ONLY.includes(e.k)) };
  }
  return { error: "bad" };
}

// 断った返事（と権限の変更）を、記録の1件に変える。記録しない返事は null
export function watchKind(path, status, body = {}) {
  const p = path.replace(/^\/+/, "").split("/").slice(0, 2).join("/");
  if (status === 429) return { k: "blocked", p };
  if (status === 401) return { k: "login", p };
  if (status === 403) return { k: body.error === "origin" ? "origin" : "forbidden", p };
  if (status === 200 && ["people/role", "hiyoko/member", "hiyoko/admin", "hiyoko/pause"].includes(p)) return { k: "role", p };
  if (status === 200 && p === "notes/put") return { k: "key", p };
  return null;
}

// 攻撃で記録のほうがいっぱいにならないよう、同じ相手の同じ種類は20秒に1回だけ書き、その間は数だけ足す（数はおおよそ）
const held = new Map();
export function watchHold(key, now = Date.now()) {
  if (held.size > 500) held.clear();
  const h = held.get(key);
  if (h && now - h.t < 20000) { h.n++; return 0; }
  held.set(key, { t: now, n: 0 });
  return 1 + (h ? h.n : 0);
}
