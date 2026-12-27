// トライアスロンの資料（/triathlon-notes/）の非公開ページを開く鍵の置き場（2026-12-27 本人「オーナーとしてログインした私には見せられるようにして」）
// 共通ログインの札（Authorization: Bearer）で本人を確かめ、オーナーにだけ渡す。鍵はこの箱（Durable Object "notes"）だけに置き、公開リポジトリには置かない。
//   POST /notes/key            → { key, at }   オーナーだけ（まだなければ { error: "none" }）
//   POST /notes/put  { key }   → { ok, at }    オーナーだけ。画面が、合言葉で本当に開けた鍵だけを送る
// 鍵は合言葉から作った64けた（合言葉そのものは来ない）。
const KEY = /^[0-9a-f]{64}$/;

// who: { owner: bool }
export async function notesHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  if (who.owner !== true) return { error: "forbidden" };
  if (action === "key") return (await storage.get("key")) || { error: "none" };
  if (action === "put") {
    if (typeof input.key !== "string" || !KEY.test(input.key)) return { error: "bad" };
    await storage.put("key", { key: input.key, at: now });
    return { ok: true, at: now };
  }
  return { error: "bad" };
}
