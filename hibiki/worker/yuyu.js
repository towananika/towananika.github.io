// YUYU KANNONDO の管理資料の置き場（2026-11-30）。中身（投稿ドラフトの md）はこの箱（Durable Object "yuyu"）だけに置き、公開リポジトリには置かない。
// トライアスロンのログインの札（Authorization: Bearer）で本人を確かめ、管理者（オーナー）にだけ渡す。
//   POST /yuyu/doc   { id }        → { md, title, at }   管理者
//   POST /yuyu/put   { id, md }    → { ok, at, title }   管理者
//   POST /yuyu/mark  { key, on }    → { marks }            管理者（投稿管理の「予約した」。key は "2026-12-1:x" の形、x / ig / fb）
// 管理者はオーナー（ai-code.js の OWNER）。画面は /yuyu/admin/。
export const YUYU_DOCS = ["draft"];
export const YUYU_MAX_MD = 900 * 1024;
const MARK = /^20\d\d-(1[0-2]|[1-9])-([1-9]|[12]\d|3[01]):(x|ig|fb)$/;
const MAX_MARKS = 2000;

// who: { owner: bool }
export async function yuyuHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  if (!who.owner) return { error: "forbidden" };
  if (action === "mark") {
    const key = String(input.key || "");
    if (!MARK.test(key)) return { error: "bad" };
    const marks = (await storage.get("marks")) || {};
    if (input.on) marks[key] = now; else delete marks[key];
    if (Object.keys(marks).length > MAX_MARKS) return { error: "too_many" };
    await storage.put("marks", marks);
    return { marks };
  }
  const id = String(input.id || "");
  if (!YUYU_DOCS.includes(id)) return { error: "bad" };
  if (action === "doc") {
    const d = await storage.get("doc:" + id);
    const marks = (await storage.get("marks")) || {};
    return d ? { md: d.md, title: d.title, at: d.at, marks } : { error: "none", marks };
  }
  if (action === "put") {
    const md = input.md;
    if (typeof md !== "string" || !md.trim()) return { error: "bad" };
    if (md.length > YUYU_MAX_MD) return { error: "too_big" };
    const m = md.match(/^#\s+(.{1,200})$/m);
    const title = m ? m[1].trim() : id;
    await storage.put("doc:" + id, { md, title, at: now });
    return { ok: true, at: now, title };
  }
  return { error: "bad" };
}
