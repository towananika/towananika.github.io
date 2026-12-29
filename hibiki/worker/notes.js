// トライアスロンの資料（/triathlon-notes/）と開発ページ（/triathlon-game/dev/）を開く鍵の置き場
// 2026-12-27 本人「オーナーとしてログインした私には見せられるようにして」「この開発ページは管理者以上の権限でみれる。会員管理で、一般、関係者、管理者、オーナーなどある。」
// 共通ログインの札（Authorization: Bearer）で本人を確かめ、段階に合う鍵だけを渡す。役割は会員管理（people.js、プロジェクト "triathlon-game"）のもの。
// 鍵はこの箱（Durable Object "notes"）だけに置き、公開リポジトリには置かない。
//   POST /notes/keys                       → { level, keys: { owner?, admin?, member? } }  関係者は member、管理者は admin と member、オーナーは全部。一般は forbidden
//   POST /notes/put  { key, for? }         → { ok, at }    オーナーだけ。for は "member"、"admin"、"owner"（なければ owner）。画面が、本当に開けた鍵だけを送る
//   POST /notes/key                        → { key, at }   オーナーだけ（前の画面のため。まだなければ { error: "none" }）
// 関係者が見られるのは「絵、キャラ、声だけ」（2026-12-27 本人の答え）。
//   POST /notes/site { site }              → { level, keys: { admin?, member? } }  ほかのプロジェクトの内側のページ（/lock/）の鍵。役割は、そのプロジェクトのもの
//     この鍵は置かずに、オーナーの鍵から毎回作る（siteKey）。/lock/build.mjs と同じ作り方
// 鍵は64けた。オーナーの鍵は合言葉から作ったもの（合言葉そのものは来ない）。
const KEY = /^[0-9a-f]{64}$/, BOX = { owner: "key", admin: "key:admin", member: "key:member" }, SEES = { owner: ["owner", "admin", "member"], admin: ["admin", "member"], member: ["member"] };

export async function siteKey(ownerKey, site, level) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(ownerKey), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`site:${site}:${level}`)))].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// who: { owner: bool, role: "admin" | "member" | "" }
export async function notesHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  const level = who.owner === true ? "owner" : who.role === "admin" || who.role === "member" ? who.role : "";
  if (action === "keys" && level) {
    const keys = {};
    for (const n of SEES[level]) { const v = await storage.get(BOX[n]); if (v) keys[n] = v.key; }
    return { level, keys };
  }
  if (action === "site" && level) {
    const own = await storage.get("key"), keys = {};
    if (!own) return { error: "none" };
    if (!/^[a-z][a-z0-9-]{1,30}$/.test(input.site || "")) return { error: "bad" };
    for (const n of level === "member" ? ["member"] : ["admin", "member"]) keys[n] = await siteKey(own.key, input.site, n);
    return { level, keys };
  }
  if (level !== "owner") return { error: "forbidden" };
  if (action === "key") return (await storage.get("key")) || { error: "none" };
  if (action === "put") {
    const n = input.for === undefined ? "owner" : input.for;
    if (typeof input.key !== "string" || !KEY.test(input.key) || !Object.hasOwn(BOX, n)) return { error: "bad" };
    await storage.put(BOX[n], { key: input.key, at: now });
    return { ok: true, at: now };
  }
  return { error: "bad" };
}
