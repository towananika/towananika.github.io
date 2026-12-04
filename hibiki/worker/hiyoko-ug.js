import { HIYOKO_RANK, HIYOKO_MAX_IMG } from "./hiyoko.js";
// HIYOKO「みんなの作品」（2026-12-04）：ファンがひよこメーカーで作った画像を出し、管理者が承認したものだけ公開する。
//   POST /hiyoko/ug_post  { data: "data:image/jpeg;base64,...", name, chick }  Google でログインした人（メール確認ずみ）
//   POST /hiyoko/ug_list                     → { items:[{id,name,at,chick}] }  だれでも（承認ずみだけ）
//   POST /hiyoko/ug_mine                     → { items }  ログインした本人の作品（待ち・不可も）
//   POST /hiyoko/ug_admin                    → { items }  管理者（待ちを先に、全部）
//   POST /hiyoko/ug_set   { id, st: ok|no|del }          管理者
// 画像は社内レポートと同じ "img:<id>" に置くので GET /hiyoko/img/<id> で読める（id はでたらめな12けた）。
// メールは保存しない（ハッシュだけ。1日の数を数えるため）。
const DAY = 86400000, MAX_ITEMS = 3000, PER_DAY = 5;
function hex(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map((x) => x.toString(16).padStart(2, "0")).join(""); }
async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join(""); }
const pubItem = (x) => ({ id: x.id, name: x.name, at: x.at, chick: x.chick });

export async function ugHandle(storage, action, input, who, rank, now = Date.now()) {
  const r = who.owner ? HIYOKO_RANK.owner : typeof rank === "number" ? rank : HIYOKO_RANK.guest;
  const list = (await storage.get("ug:list")) || [];
  if (action === "ug_list") return { items: list.filter((x) => x.st === "ok").sort((a, b) => b.at - a.at).slice(0, 120).map(pubItem) };
  if (action === "ug_post" || action === "ug_mine") {
    if (!who.email) return { error: "login" };
    const uid = await sha("ug|" + who.email);
    if (action === "ug_mine") return { items: list.filter((x) => x.uid === uid).sort((a, b) => b.at - a.at).slice(0, 50).map((x) => ({ ...pubItem(x), st: x.st })) };
    const m = String(input.data || "").match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return { error: "img_type" };
    if (Math.floor(m[2].length * 3 / 4) > HIYOKO_MAX_IMG) return { error: "img_big" };
    if (list.filter((x) => x.uid === uid && now - x.at < DAY).length >= PER_DAY) return { error: "too_many_today" };
    if (list.length >= MAX_ITEMS) return { error: "too_many" };
    const id = hex(6);
    const name = String(input.name || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 20) || "ファン";
    const chick = String(input.chick || "").replace(/[^a-z0-9-]/g, "").slice(0, 20);
    await storage.put("img:" + id, { type: m[1], b64: m[2], by: "ug", at: now });
    list.push({ id, name, chick, at: now, uid, st: "wait" });
    await storage.put("ug:list", list);
    return { ok: true, id, st: "wait" };
  }
  if (r < HIYOKO_RANK.admin) return { error: "forbidden" };
  if (action === "ug_admin") {
    const ord = { wait: 0, ok: 1, no: 2 };
    return { items: list.slice().sort((a, b) => ord[a.st] - ord[b.st] || b.at - a.at).slice(0, 300).map((x) => ({ ...pubItem(x), st: x.st })) };
  }
  if (action === "ug_set") {
    const i = list.findIndex((x) => x.id === String(input.id || ""));
    if (i < 0) return { error: "none" };
    const st = String(input.st || "");
    if (st === "del") { await storage.delete("img:" + list[i].id); list.splice(i, 1); }
    else if (st === "ok" || st === "no" || st === "wait") list[i].st = st;
    else return { error: "bad" };
    await storage.put("ug:list", list);
    return { ok: true };
  }
  return { error: "bad" };
}
