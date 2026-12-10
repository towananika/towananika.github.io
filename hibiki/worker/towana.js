// とわな大学（/univ/）の学習記録の置き場（2026-12-11 ひびき「とわな大学で勉強していたアカウントがモバイルでログインしたらその内容が読み込めてない」）
// POST /towana/get → { s, x, at }（なければ { s: null }）  POST /towana/put { s, x } → { ok, at }  POST /towana/wipe → { ok }
// とわなにか共通ログイン（Firebase）の札（Authorization: Bearer）が要る。uid ごとに1つの箱（"towana:<uid>"）。本人だけが読める。
// Firestore の langProgress/{uid} はルールを足さないと使えないので、こちらを本体にした（univ/CLOUD.md）。
// 中身はまぜない（まぜるのは画面の app.js の LANG_STATE.merge。送る前に必ず読んでまぜてから送る）。
export const TOWANA_MAX = 2 * 1024 * 1024;   // 記録＋端末の記録で 2MB まで
const CHUNK = 100 * 1024;                    // 1つの値は小さく分けて置く

export async function towanaHandle(storage, action, input = {}, now = Date.now()) {
  const meta = (await storage.get("tw:meta")) || null;
  if (action === "wipe") {
    const keys = ["tw:meta"]; for (let i = 0; i < ((meta && meta.n) || 0); i++) keys.push("tw:" + i);
    await storage.delete(keys); return { ok: true };
  }
  if (action === "get") {
    if (!meta) return { s: null };
    let body = ""; for (let i = 0; i < meta.n; i++) body += (await storage.get("tw:" + i)) || "";
    let o = {}; try { o = JSON.parse(body); } catch (e) { return { s: null }; }
    return { s: typeof o.s === "string" ? o.s : null, x: o.x && typeof o.x === "object" ? o.x : {}, at: meta.at };
  }
  if (action !== "put") return { error: "bad" };
  if (typeof input.s !== "string") return { error: "bad" };
  const x = {};
  for (const [k, v] of Object.entries(input.x && typeof input.x === "object" ? input.x : {})) if (/^towana-lang-[a-z0-9-]{1,40}$/.test(k) && typeof v === "string") x[k] = v;
  const body = JSON.stringify({ s: input.s, x });
  if (body.length > TOWANA_MAX) return { error: "too_big" };
  const n = Math.ceil(body.length / CHUNK) || 1, put = {};
  for (let i = 0; i < n; i++) put["tw:" + i] = body.slice(i * CHUNK, (i + 1) * CHUNK);
  put["tw:meta"] = { n, at: now };
  await storage.put(put);
  const old = []; for (let i = n; i < ((meta && meta.n) || 0); i++) old.push("tw:" + i);
  if (old.length) await storage.delete(old);
  return { ok: true, at: now };
}
