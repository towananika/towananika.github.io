// HIYOKO の問い合わせ（ハイワークスのメール。2026-12-24 remitech「タスクの作業で、ハイワークスを追加」「このページでは共有リンクを追加。このリンクでアクセスしたら中身が見れる設定」）
//
// - お客さんの名前・アドレス・本文が入るので、中身はサーバー（Durable Object の inq:d:<id>）にだけ置く。公開リポジトリ・テスト・例に本物を書かない
// - 読む：関係者以上（役割のある人）と、共有リンクを開いた人。書く：管理者とオーナー。消す・共有リンク：オーナーだけ
// - 共有リンクは見るだけ。照らし合わせは sha256。合言葉そのもの（token）も board:inqshares に置き、オーナーの一覧にだけ返す（2026-12-29 remitech「編集で共有したリンクもみたい」）。取り消すと token は消す。期限（無期限もある）つきで、1件ずつ直せる・取り消せる。取り消したものも履歴に残す
//   共有リンクの画面には、メールアドレス・担当・社内メモ・返信の下書き・書いた人を出さない（sharedView）
// - 1件＝1人（1社）。同じ人のメールは mails にまとめる。文は { ja, ko } の2つの言語で持つ

export const STATUSES = ["new", "check", "doing", "done", "none"];   // 未返信・要確認・確認中・返信ずみ・返信不要
export const SHARE_DAYS = [7, 30, 90, 0];   // 0＝無期限
export const MAX_ITEMS = 300, MAX_ITEM_CHARS = 400000;
const MAX_MAILS = 200, MAX_REPLIES = 100, MAX_SHARES = 200;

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
// exp＝終わりの時刻（0＝無期限）。使えるリンクは必ず残し、使えなくなったもの（履歴）は多すぎるときだけ古いものから消す
export function cleanShares(list, now = Date.now()) {
  const all = (Array.isArray(list) ? list : []).filter((v) => v && isHash(v.hash) && typeof v.exp === "number");
  const dead = all.filter((v) => shareState(v, now) !== "open"), drop = new Set(dead.slice(0, Math.max(0, all.length - MAX_SHARES)));
  return all.filter((v) => !drop.has(v));
}
export function makeShare(b, hash, now = Date.now()) {
  if (!isHash(hash) || !SHARE_DAYS.includes(b && b.days)) return { error: "bad" };
  return { share: { id: hash.slice(0, 10), hash, note: line(b.note, 40), created: now, exp: b.days ? now + b.days * 864e5 : 0, revokedAt: 0 } };
}
// 直す。b にある欄だけ：note＝メモ、until＝最後の日（韓国時間 "YYYY-MM-DD"。""＝無期限）。hash があれば新しいリンクに替える（前のリンクは開けなくなる。id は同じまま）
// 取り消したリンクは直せない
export function editShare(v, b, hash = "", now = Date.now()) {
  if (!v || (hash && !isHash(hash))) return { error: "bad" };
  if (v.revokedAt) return { error: "revoked" };
  const next = { ...v };
  if ("note" in b) next.note = line(b.note, 40);
  if ("until" in b) {
    next.exp = b.until === "" ? 0 : /^20\d\d-\d\d-\d\d$/.test(b.until) ? Date.parse(b.until + "T23:59:59+09:00") : NaN;
    if (Number.isNaN(next.exp)) return { error: "bad" };
    if (next.exp && next.exp <= now) return { error: "past" };
  }
  if (hash) { delete next.token; if (shareState(next, now) !== "open") return { error: "past" }; next.hash = hash; }
  return { share: next };
}
export const shareState = (v, now = Date.now()) => (v.revokedAt ? "revoked" : v.exp && v.exp <= now ? "expired" : "open");
// オーナーだけに返す形。token がないのは 2026-12-29 より前に作ったリンク（次に開かれたとき inquiryView が入れる）
export const shareView = (v, now = Date.now()) => ({ id: v.id, token: v.revokedAt ? "" : v.token || "", note: v.note, created: v.created, exp: v.exp, revokedAt: v.revokedAt || 0, state: shareState(v, now) });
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
