// 小さな作品の「見た回数」の置き場（2027-01-02 本人「とわなにか統合ログインでだれでもオンラインできるように」）
// POST /save/sync { game, n } → { n }（多いほうを残して返す）  POST /save/wipe { game } → { ok }
// とわなにか共通ログイン（Firebase）の札（Authorization: Bearer）が要る。uid ごとに1つの箱（"save:<uid>"）。本人だけが読める。
// 置くのは作品の名前と回数だけ。名前・メール・日時は置かない。作品を足す時は SAVE_GAMES に1つ足す。
export const SAVE_GAMES = ["densha-ame"];
export const SAVE_MAX_N = 9999;
const num = (v) => (Number.isInteger(v) && v > 0 ? Math.min(v, SAVE_MAX_N) : 0);

// storage: Durable Object の storage と同じ形
export async function saveHandle(storage, action, input) {
  const game = input && input.game;
  if (!SAVE_GAMES.includes(game)) return { error: "bad" };
  const key = "save:" + game;
  if (action === "wipe") { await storage.delete(key); return { ok: true }; }
  if (action !== "sync") return { error: "bad" };
  const had = num(await storage.get(key)), n = Math.max(had, num(input.n));
  if (n > had) await storage.put(key, n);
  return { n };
}
