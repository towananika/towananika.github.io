// あそび場 CITY（/play/city/）の町の置き場（2026-12-13 本人「サーバーにのせるものにしたい」）
// ログインなし。端末が作った64桁の合言葉（id）ごとに1つの箱（"city:<id>"）。合言葉を知る人だけが読める。
// POST /city/get { id } → { s, at }（なければ { s: null }）  POST /city/put { id, s } → { ok, at }
// s は町のセーブ（JSON 文字列）。中身は読まない。新しい方を残すのは画面側（savedAt をくらべる）。
export const CITY_MAX = 256 * 1024;
export const CITY_ID = /^[0-9a-f]{64}$/;

export async function cityHandle(storage, action, input = {}, now = Date.now()) {
  if (action === "get") {
    const r = await storage.get("c:save");
    return r ? { s: r.s, at: r.at } : { s: null };
  }
  if (action !== "put") return { error: "bad" };
  if (typeof input.s !== "string" || !input.s) return { error: "bad" };
  if (input.s.length > CITY_MAX) return { error: "too_big" };
  try { JSON.parse(input.s); } catch (e) { return { error: "bad" }; }
  await storage.put("c:save", { s: input.s, at: now });
  return { ok: true, at: now };
}
