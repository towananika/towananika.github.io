// ゲーム（/play/）を開いた・はじめた数（2026-12-25 ひびき「一般ユーザー10人にヒットされるようにして」）。
//   POST /play/hit { g, e }  → 1つ数える。g はゲーム（GAMES）、e は できごと（EVENTS）
//   GET  /play/stats?g=…     → 最近60日の数（だれでも読める。中身は数だけ）
// 名前・IP・端末の印は、受け取らず、置かない。「はじめての人」は端末の側で見分けて new / first として送る。
// だれでも数を増やせるので、目安として読む。
import { isAI } from "./autoai.js";

export const GAMES = ["triathlon", "who", "about"]; // ゲーム、入口の遊び、紹介ページ
// open＝開いた、new＝その端末で初めて開いた、start＝遊びはじめた、first＝その端末で初めて遊びはじめた、stay＝合計1分いた、stayer＝その端末で初めて1分いた
// ボットは、どのできごとでも bot に1つ足すだけ。人の数にはまぜない
export const EVENTS = ["open", "new", "start", "first", "stay", "stayer"];
const CAP = 100000, KEEP = 60;
const day = (now) => new Date(now + 9 * 3600e3).toISOString().slice(0, 10); // 日本時間

export async function playCount(storage, action, input = {}, now = Date.now()) {
  if (!GAMES.includes(input.g)) return { error: "bad" };
  const key = (t) => "p:" + input.g + ":" + day(t);
  if (action === "stats") {
    const days = {};
    for (let i = 0; i < KEEP; i++) {
      const v = await storage.get(key(now - i * 864e5));
      if (v) days[day(now - i * 864e5)] = v;
    }
    return { days };
  }
  if (action !== "hit" || !EVENTS.includes(input.e)) return { error: "bad" };
  const e = isAI(input.ua) ? "bot" : input.e;
  const v = (await storage.get(key(now))) || {};
  if ((v[e] || 0) < CAP) v[e] = (v[e] || 0) + 1;
  await storage.put({ [key(now)]: v });
  const old = key(now - KEEP * 864e5);
  if (await storage.get(old)) await storage.delete(old);
  return { ok: true };
}
