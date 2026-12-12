// AUTOAI の数え方（2026-12-12）：/autoai/ が「勝っているか」を見るための、名前も IP も持たない日ごとの数。
//   POST /autoai/hit { e }          → ページを見た・道具を使ったを1つ数える（e は EVENTS のどれか）
//   GET  /autoai/data/<file>        → prices.json / ledger.json を Pages から取って返し、人かAIかで数える
//   GET  /autoai/stats              → 最近60日の数（だれでも読める。中身は数だけ）
//   POST /autoai/stamp { h }         → 存在証明：SHA-256（64桁）をその日の箱に入れる。中身は来ない、指紋だけ
//   GET  /autoai/stamps              → 最近14日の指紋 { days: { 日付: [h...] } }。毎日の台帳がこれを刻む
// 箱は "autoai" 1つ。鍵 "d:YYYY-MM-DD" に { 名前: 数 }。だれでも数を増やせるので、目安として読む。
export const EVENTS = ["view:index", "view:ledger", "view:stats", "view:stamp", "use:diag", "use:stamp", "use:check"];
export const FILES = ["prices.json", "ledger.json"];
const CAP = 100000, KEEP = 60, STAMP_CAP = 5000;
const AI_UA = /bot|crawl|spider|claude|anthropic|gpt|openai|perplexity|gemini|google-extended|bytespider|amazonbot|meta-external|cohere|python|curl|node|go-http|axios|httpx|wget/i;

export const isAI = (ua) => !ua || AI_UA.test(ua);
const day = (now) => new Date(now + 9 * 3600e3).toISOString().slice(0, 10); // 日本時間

export async function autoaiHandle(storage, action, input = {}, now = Date.now()) {
  if (action === "stats") {
    const out = {}, d0 = now - KEEP * 864e5;
    for (let t = now; t > d0; t -= 864e5) {
      const k = day(t), v = await storage.get("d:" + k);
      if (v) out[k] = v;
    }
    return { days: out };
  }
  if (action === "stamp") {
    const h = String(input.h || "").toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(h)) return { error: "bad" };
    const k = "s:" + day(now), list = (await storage.get(k)) || [];
    if (!list.includes(h)) {
      if (list.length >= STAMP_CAP) return { error: "full" };
      list.push(h);
      await storage.put({ [k]: list });
    }
    return { ok: true, day: day(now), n: list.indexOf(h) + 1 };
  }
  if (action === "stamps") {
    const out = {};
    for (let i = 0; i < 14; i++) {
      const k = day(now - i * 864e5), v = await storage.get("s:" + k);
      if (v) out[k] = v;
    }
    return { days: out };
  }
  let name;
  if (action === "hit") name = EVENTS.includes(input.e) ? input.e : null;
  else if (action === "data") name = FILES.includes(input.f) ? "data:" + input.f + ":" + (isAI(input.ua) ? "ai" : "human") : null;
  if (!name) return { error: "bad" };
  const k = "d:" + day(now), v = (await storage.get(k)) || {};
  if ((v[name] || 0) < CAP) v[name] = (v[name] || 0) + 1;
  await storage.put({ [k]: v });
  // 古い日は消す（KEEP 日より前の1日分）
  const old = day(now - KEEP * 864e5);
  if (await storage.get("d:" + old)) await storage.delete("d:" + old);
  if (await storage.get("s:" + old)) await storage.delete("s:" + old);
  return { ok: true };
}
