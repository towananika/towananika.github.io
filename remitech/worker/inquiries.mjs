// HIYOKO の問い合わせ（ハイワークスのメール。2026-12-24 remitech「タスクの作業で、ハイワークスを追加」「このページでは共有リンクを追加。このリンクでアクセスしたら中身が見れる設定」）
//
// - お客さんの名前・アドレス・本文が入るので、中身はサーバー（Durable Object の inq:d:<id>）にだけ置く。公開リポジトリ・テスト・例に本物を書かない
// - 読む：関係者以上（役割のある人）と、共有リンクを開いた人。書く：管理者とオーナー。消す・共有リンク：オーナーだけ
// - 共有リンクは見るだけ。合言葉そのものは保存せず sha256 だけ（board:inqshares）。期限つきで、1件ずつ取り消せる
//   共有リンクの画面には、メールアドレス・担当・社内メモ・返信の下書き・書いた人を出さない（sharedView）
// - 1件＝1人（1社）。同じ人のメールは mails にまとめる。文は { ja, ko } の2つの言語で持つ

export const STATUSES = ["new", "check", "doing", "done", "none"];   // 未返信・要確認・確認中・返信ずみ・返信不要
export const SHARE_DAYS = [7, 30, 90];
export const MAX_ITEMS = 300, MAX_ITEM_CHARS = 400000;
const MAX_MAILS = 200, MAX_REPLIES = 100, MAX_SHARES = 50, KEEP_AFTER = 30 * 864e5, MAX_AHEAD = 365 * 864e5;

const text = (s, n) => String(s ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").trim().slice(0, n);
const line = (s, n) => text(s, n * 2).replace(/\s+/g, " ").slice(0, n);
const two = (v, n, f = text) => { const o = v && typeof v === "object" ? v : { ja: v }; return { ja: f(o.ja, n), ko: f(o.ko, n) }; };
const some = (v) => !!(v.ja || v.ko);
// 韓国時間の "2026-12-24T17:05"
const AT = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d$/;
export const okId = (id) => typeof id === "string" && /^[a-z0-9-]{1,40}$/.test(id);
const byAt = (a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0);

// 1件の形をそろえる。だめなら null
export function cleanItem(src) {
  if (!src || typeof src !== "object" || !okId(src.id)) return null;
  const name = two(src.name, 80, line);
  if (!some(name)) return null;
  const mails = (Array.isArray(src.mails) ? src.mails : []).filter((m) => m && AT.test(m.at)).slice(-MAX_MAILS).map((m) => ({
    at: m.at, from: line(m.from, 200), subject: two(m.subject, 300, line), body: two(m.body, 20000),
    lang: ["ja", "ko", "en"].includes(m.lang) ? m.lang : "ja", sum: !!m.sum,   // sum＝本文そのものではなく要点だけ
    hw: /^\d{1,15}$/.test(m.hw) ? String(m.hw) : "",   // ハイワークスのメール番号（件名のリンク用。共有リンクの人には出さない）
  })).sort(byAt);
  const replies = (Array.isArray(src.replies) ? src.replies : []).filter((r) => r && AT.test(r.at)).slice(-MAX_REPLIES)
    .map((r) => ({ at: r.at, by: line(r.by, 40), body: two(r.body, 20000) })).filter((r) => some(r.body)).sort(byAt);
  return {
    id: src.id, name, status: STATUSES.includes(src.status) ? src.status : "new",
    subject: two(src.subject, 300, line), points: two(src.points, 6000), draft: two(src.draft, 20000), memo: two(src.memo, 3000),
    person: line(src.person, 40), mails, replies,
  };
}

// 書き込み。old は保存ずみの1件（なければ null）。返すのは { item } か { error }
//   save  { item, rev }          1件まるごと（新しく作る・メールを足す）。rev が保存ずみとちがえば "stale"（ほかの人が先に書いた）
//   patch { id, status?, person?, memo?, draft? }  その欄だけ
//   reply { id, at, by, body }   返信履歴に足す。返信ずみにして下書きを空にする
export function applyWrite(old, b, who, now = Date.now()) {
  let next;
  if (b.op === "save") {
    if (old && b.rev !== old.rev) return { error: "stale" };
    next = cleanItem(b.item);
    if (!next) return { error: "bad" };
  } else {
    if (!old) return { error: "not-found" };
    if (b.op === "patch") {
      if ("status" in b && !STATUSES.includes(b.status)) return { error: "bad" };
      const pick = {};
      for (const k of ["status", "person", "memo", "draft"]) if (k in b) pick[k] = b[k];
      next = cleanItem({ ...old, ...pick });
    } else if (b.op === "reply") {
      if (!AT.test(b.at) || !some(two(b.body, 20000))) return { error: "bad" };
      next = cleanItem({ ...old, replies: [...old.replies, { at: b.at, by: b.by, body: b.body }], status: "done", draft: null });
    } else return { error: "op" };
  }
  const item = { ...next, rev: (old ? old.rev : 0) + 1, updated: now, savedBy: line(who, 40) };
  if (JSON.stringify(item).length > MAX_ITEM_CHARS) return { error: "too-large" };
  return { item };
}

// ===== 共有リンク =====
const isHash = (h) => typeof h === "string" && /^[0-9a-f]{64}$/.test(h);
export const isToken = (t) => typeof t === "string" && /^[0-9a-f]{48}$/.test(t);
export function cleanShares(list, now = Date.now()) {
  return (Array.isArray(list) ? list : []).filter((v) => v && isHash(v.hash) && typeof v.exp === "number" && v.exp + KEEP_AFTER > now && !(v.revokedAt && v.revokedAt + KEEP_AFTER < now)).slice(-MAX_SHARES);
}
export function makeShare(b, hash, now = Date.now()) {
  if (!isHash(hash) || !SHARE_DAYS.includes(b && b.days)) return { error: "bad" };
  return { share: { id: hash.slice(0, 10), hash, note: line(b.note, 40), created: now, exp: now + b.days * 864e5, revokedAt: 0 } };
}
// 期限を延ばす（同じリンクのまま）。いまの期限に足す。期限切れなら今日から。取り消したリンクは戻せない。いちばん先は1年後まで
export function extendShare(v, days, now = Date.now()) {
  if (!v || !SHARE_DAYS.includes(days)) return { error: "bad" };
  if (v.revokedAt) return { error: "revoked" };
  const exp = Math.max(v.exp, now) + days * 864e5;
  return exp > now + MAX_AHEAD ? { error: "too-long" } : { share: { ...v, exp } };
}
export const shareState = (v, now = Date.now()) => (v.revokedAt ? "revoked" : v.exp <= now ? "expired" : "open");
export const shareView = (v, now = Date.now()) => ({ id: v.id, note: v.note, created: v.created, exp: v.exp, state: shareState(v, now) });
export const findShare = (list, hash, now = Date.now()) => (list || []).find((v) => v.hash === hash && shareState(v, now) === "open") || null;

// 共有リンクの人に返す形。本文の中のメールアドレスも伏せる
const MAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+/g;
const hide = (v) => ({ ja: v.ja.replace(MAIL, "•••@•••"), ko: v.ko.replace(MAIL, "•••@•••") });
export function sharedView(it) {
  return {
    id: it.id, name: hide(it.name), status: it.status, subject: hide(it.subject), points: hide(it.points),
    mails: it.mails.map((m) => ({ at: m.at, subject: hide(m.subject), body: hide(m.body), lang: m.lang, sum: m.sum })),
    replies: it.replies.map((r) => ({ at: r.at, body: hide(r.body) })),
  };
}
