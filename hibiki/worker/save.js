// ゲームの記録の置き場（2027-01-02 本人「とわなにか統合ログインでだれでもオンラインできるように」「ろぐいんはとわなにか統合ログインを使う」）
// POST /save/town { game, s? } → { s }（残すほうを返す。なければ { s: null }）  POST /save/wipe { game } → { ok }
// とわなにか共通ログイン（Firebase）の札（Authorization: Bearer）が要る。uid ごとに1つの箱（"save:<uid>"）。本人だけが読める。
// 置くのは下の KEEP の項目だけ（町の形、日数、キャラ）。名前・メール・書いた言葉は置かない。作品を足す時は SAVE_GAMES に1つ足す。
export const SAVE_GAMES = ["triathlon"];
export const SAVE_MAX = 32 * 1024;
const KEEP = ["v", "id", "day", "n", "near", "stress", "built", "plan", "wish", "done", "told", "log", "saidBig", "saidHome", "kd", "born", "at"];

function clean(s, now) {
  if (!s || typeof s !== "object" || Array.isArray(s) || s.v !== 1 || typeof s.id !== "string" || !Array.isArray(s.built) || !Number.isFinite(s.at)) return null;
  const o = {}; for (const k of KEEP) if (s[k] !== undefined) o[k] = s[k];
  o.at = Math.min(s.at, now); // 時計が進んだ端末の記録が、ずっと勝たないように
  return JSON.stringify(o).length <= SAVE_MAX ? o : null;
}

// storage: Durable Object の storage と同じ形
export async function saveHandle(storage, action, input, now = Date.now()) {
  const game = input && input.game;
  if (!SAVE_GAMES.includes(game)) return { error: "bad" };
  const key = "save:" + game;
  if (action === "wipe") { await storage.delete(key); return { ok: true }; }
  if (action !== "town") return { error: "bad" };
  const had = (await storage.get(key)) || null;
  if (input.s === undefined) return { s: had };
  const s = clean(input.s, now); if (!s) return { error: "bad" };
  // 同じ町なら新しいほう。別々に始めた町なら、たくさん話したほう（前の町を、始めたばかりの町で消さない）
  if (had && (had.born === s.born ? had.at >= s.at : (had.n || 0) >= (s.n || 0))) return { s: had };
  await storage.put(key, s);
  return { s };
}
