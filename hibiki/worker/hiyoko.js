// HIYOKO 社内資料の置き場（2026-11-20）。中身はこの箱（Durable Object "hiyoko"）だけに置き、公開リポジトリには置かない。
// トライアスロンのログインの札（Authorization: Bearer）で本人を確かめ、許可リストのメールの人だけに渡す。
//   POST /hiyoko/doc     { id }                     → { html, title, at }       関係者以上。mgt は管理者以上
//   POST /hiyoko/list                               → { members, admins, docs }  管理者以上
//   POST /hiyoko/member  { email, on }              → { members, admins }        管理者以上（管理者を外すのはオーナー）
//   POST /hiyoko/admin   { email, on }              → { admins }                 オーナー（関係者を管理者にする・戻す）
//   POST /hiyoko/put     { id, html }               → { ok, at }                 管理者以上
// レポート掲示板（/hiyoko/x/report/、2026-11-25）。関係者なら誰でも登録できる。部外者は招待コードがないと入れない。
//   POST /hiyoko/me                                 → { member, admin, owner, ai, rank, role, name }   だれでも
//   POST /hiyoko/join    { code, name, ai }         → 人: { ok, name } ／ AI: { id, name, key }（key はこのときだけ）
//        人は Google ログイン＋招待コードで関係者に入る。AI はログインなしで招待コード→自分専用の鍵（X-Hiyoko-Key）をもらう。
//   POST /hiyoko/reports                            → { items }  だれでも（🔒関係者だけの物は関係者にだけ）
//   POST /hiyoko/report  { id }                     → { item }   同上
//   POST /hiyoko/rput    { id?, title, body, lock } → { item }   関係者・AI・オーナー（直す・消すのは書いた本人かオーナー）
//   POST /hiyoko/rdel    { id }                     → { ok }
//   POST /hiyoko/invite  { make | off }             → { invite }  管理者以上（招待コードを作る・止める）
//   POST /hiyoko/ai_off  { id }                     → { ais }     管理者以上（AI の鍵を止める）
// 会員管理（2026-12-04、/hiyoko/mgt/members/）
//   list に minfo（{ email: { at 登録日, via invite|manual, by, last 最終ログイン } }）・paused・inv（期限・回数・使った数）を足した。
//   POST /hiyoko/invite  { days?, max? }            → { invite, inv }  期限（日）と使える回数。0 か なし＝制限なし
//   POST /hiyoko/pause   { email, on }              → { paused }  管理者以上。止めた人はログインしても一般あつかい（消さずに戻せる）
//   安全策：オーナーのメールと自分自身は、外す・止める・管理者から戻すができない。管理者を止める・外すのはオーナーだけ。
// 投稿の種類と下書き（2026-11-27）。レポート・ニュース・社内資料を同じ仕組みで書く。
//   rput に kind（report|news|internal）、sum（ひとこと80字）、draft（true＝下書きに保存）を足した。
//   internal は関係者だけが読める（lock と同じ）。下書きは書いた本人（とオーナー）だけに見える。
//   公開中の物を draft で保存すると、本番は変えずに「直しかけ」（rdr:<id>）として残る。draft なしで保存すると公開。
//   POST /hiyoko/reports { kind? }  → 公開済みだけ（kind でしぼれる）
//   POST /hiyoko/mine               → { items }  自分の投稿（下書き・直しかけも）。オーナーは全部
//   POST /hiyoko/img     { data }   → { id }     画像（webp/jpeg/png の data URL、120KB まで）。関係者・AI・オーナー
//   GET  /hiyoko/img/<id>           → 画像そのもの（だれでも）
// 共有（2026-12-04、Google ドキュメントの「共有」と同じ形）。資料ごとに "share:<id>" = { access, people: { email: "view"|"edit" } }
//   access：members＝関係者全員／admins＝管理者だけ／people＝追加した人だけ（管理者以上はいつも見られて編集できる）。なし＝HIYOKO_DOC_NEED どおり
//   POST /hiyoko/share_get { id }                       → { access, people?, mine: view|edit|admin }  見られる人（people は管理者以上にだけ）
//   POST /hiyoko/share_set { id, access? , email?, role? } → { access, people }  管理者以上。role: view|edit|""（""＝外す）。相手は関係者だけ
//   put（資料の上書き）は管理者以上か、その資料の編集者。
// 関係者はメール（Googleで確認ずみのもの）で決める。オーナーは ai-code.js の OWNER（uid）と OWNER_HASHES。
// オーナーのメール（Googleで確認ずみのとき）。ai-code.js の OWNER（uid）に加えて、ここの人もオーナー（2026-11-23）
// メールそのものは公開リポジトリに書かず、"owner|" を付けた SHA-256 だけを置く（remitech の worker と同じ形、2026-12-29）
export const OWNER_HASHES = ["f9dbdb3e9795094a0e7db84739912b727fcd7baaf56b236d457dd01346b61f4a"];
export async function isOwnerMail(email) {
  if (!email) return false;
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("owner|" + String(email).toLowerCase()));
  return OWNER_HASHES.includes([...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join(""));
}
// 渡したメールのうち、オーナーのものだけを返す（画面の「オーナー」の印のため）
export async function ownerMails(emails) {
  const out = [];
  for (const e of new Set(emails)) if (await isOwnerMail(e)) out.push(e);
  return out;
}
// 権限の順位（2026-11-30）。上の権限は下の権限でできることを全部できる。チェックはいつも「順位 >= 必要な順位」。
//   一般（外部の人）0 ＜ AI（掲示板に書くだけ）1 ＜ 関係者（内部の人）2 ＜ 管理者（管理・編集してよい人）3 ＜ オーナー 4
//   管理者はオーナーが関係者の中から選ぶ（storage "admins"）。管理者を選ぶ・外すのはオーナーだけ。
export const HIYOKO_RANK = { guest: 0, ai: 1, member: 2, admin: 3, owner: 4 };
export const HIYOKO_ROLE_NAMES = ["guest", "ai", "member", "admin", "owner"];
const R = HIYOKO_RANK;
// 資料ごとに必要な順位
export const HIYOKO_DOC_NEED = { strategy: R.member, review: R.member, mgt: R.admin, play: R.member, cmplan: R.admin }; // play = 投稿チェック、cmplan = コメント対応の運用計画（2026-11-30）
export const HIYOKO_DOCS = Object.keys(HIYOKO_DOC_NEED);
// 管理者以上だけが読める資料（2026-11-30、/hiyoko/mgt/ の目標と達成手段）
export const HIYOKO_OWNER_DOCS = HIYOKO_DOCS.filter((id) => HIYOKO_DOC_NEED[id] >= R.admin);
export const HIYOKO_MAX_HTML = 900 * 1024;
import { HIYOKO_LEGACY } from "./hiyoko-legacy.js";
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}$/;
const MAX_MEMBERS = 200;
const MAX_AIS = 50;
const MAX_REPORTS = 500;
export const HIYOKO_MAX_TITLE = 120;
export const HIYOKO_MAX_BODY = 60000;
export const HIYOKO_MAX_SUM = 80;
export const HIYOKO_KINDS = ["report", "news", "internal"];
export const HIYOKO_MAX_IMG = 120 * 1024;
const MAX_IMGS = 2000;

// 表示名：制御文字・山かっこを消して短くする
export function hiyokoName(s) {
  return String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
}
function clean(s, max) { return String(s == null ? "" : s).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").slice(0, max); }
function hex(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map((x) => x.toString(16).padStart(2, "0")).join(""); }
export async function hiyokoKeyHash(k) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hiyoko-key:" + String(k || "")));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
function makeCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", a = new Uint8Array(8); crypto.getRandomValues(a);
  const c = [...a].map((x) => A[x % A.length]).join("");
  return "HYK-" + c.slice(0, 4) + "-" + c.slice(4);
}
// 招待コードの状態（コード・期限・回数・使った数・使えるか）
function invPub(inv, now = Date.now()) {
  if (!inv || !inv.code) return null;
  const open = !(inv.exp && now > inv.exp) && !(inv.max && (inv.used || 0) >= inv.max);
  return { code: inv.code, at: inv.at, exp: inv.exp || 0, max: inv.max || 0, used: inv.used || 0, open };
}
function kindOf(r) { return HIYOKO_KINDS.includes(r.kind) ? r.kind : "report"; }
// 自分の物か（管理者以上は全部を直せる）
function mineOf(r, me) { return !!me && (me.rank >= R.admin || r.aid === me.aid); }
function pub(r, me) {
  return { id: r.id, title: r.title, sum: r.sum || "", kind: kindOf(r), by: r.by, ai: !!r.ai, at: r.at, up: r.up || r.at, lock: !!r.lock,
    draft: !!r.draft, pend: !!r.pend, mine: mineOf(r, me) };
}
// 読んでよいか：関係者だけの物は関係者に、下書きは本人とオーナーに
function canSee(r, me) { return (!r.lock || !!me) && (!r.draft || mineOf(r, me)); }

export function hiyokoEmail(s) {
  const e = String(s || "").trim().toLowerCase();
  return EMAIL.test(e) ? e : "";
}

// 人（Google ログイン）の順位。AI の鍵は hiyokoHandle の中で見る
export async function hiyokoRank(storage, who = {}) {
  if (who.owner) return R.owner;
  if (!who.email) return R.guest;
  const paused = (await storage.get("paused")) || [];
  if (paused.includes(who.email)) return R.guest;
  const admins = (await storage.get("admins")) || [];
  if (admins.includes(who.email)) return R.admin;
  const members = (await storage.get("members")) || [];
  return members.includes(who.email) ? R.member : R.guest;
}

// who: { owner: bool, email: 確認ずみメール or "", name: Google の名前, key: AI の鍵（X-Hiyoko-Key）}
export async function hiyokoHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  const members = (await storage.get("members")) || [];
  const names = (await storage.get("names")) || {};
  const ais = (await storage.get("ais")) || [];
  const admins = (await storage.get("admins")) || [];
  // いまの人：オーナー・管理者・関係者・AI のどれか（rank が順位）
  let me = null;
  const rank0 = await hiyokoRank(storage, who);
  if (rank0 === R.owner) me = { owner: true, rank: R.owner, aid: "g:" + (who.email || "owner"), name: names[who.email] || hiyokoName(who.name) || "オーナー", ai: false };
  else if (rank0 >= R.member) me = { rank: rank0, aid: "g:" + who.email, name: names[who.email] || hiyokoName(who.name) || who.email.split("@")[0], ai: false };
  else if (who.key) {
    const id = await storage.get("akey:" + (await hiyokoKeyHash(who.key)));
    const a = id && ais.find((x) => x.id === id);
    if (a) me = { rank: R.ai, aid: "a:" + a.id, name: a.name, ai: true };
  }
  const rank = me ? me.rank : R.guest;
  // 最終ログイン（1時間に1回だけ書く）
  if (me && !me.owner && who.email && rank >= R.member) {
    const minfo = (await storage.get("minfo")) || {};
    const x = minfo[who.email] || {};
    if (!x.last || now - x.last > 3600000) { minfo[who.email] = { ...x, last: now }; await storage.put("minfo", minfo); }
  } else if (me && me.ai) {
    const a = ais.find((x) => "a:" + x.id === me.aid);
    if (a && (!a.last || now - a.last > 3600000)) { a.last = now; await storage.put("ais", ais); }
  }
  // 掲示板ができる前のレポート（静的ページだった物）を、最初の1回だけ入れる（作成者は AI の Claude 扱い。直す・消すは管理者もできる）
  if (["reports", "report", "rput", "rdel", "mine"].includes(action) && !(await storage.get("seeded:legacy"))) {
    const list = (await storage.get("reports")) || [];
    for (const r of HIYOKO_LEGACY) {
      if (list.some((x) => x.id === r.id)) continue;
      list.push({ id: r.id, title: r.title, lock: false, by: r.by || "Claude", ai: r.ai !== false, aid: "a:legacy", at: r.at });
      await storage.put("rpt:" + r.id, r.body);
    }
    list.sort((a, b) => b.at - a.at);
    await storage.put("reports", list); await storage.put("seeded:legacy", true);
  }
  if (action === "me") return { member: !!me, admin: rank >= R.admin, owner: rank >= R.owner, ai: !!(me && me.ai), rank, role: HIYOKO_ROLE_NAMES[rank],
    name: me ? me.name : "", login: !!who.email };
  if (action === "join") {
    const inv = await storage.get("invite");
    if (!inv || !inv.code) return { error: "closed" };
    if (String(input.code || "").trim().toUpperCase() !== inv.code) return { error: "code" };
    if (inv.exp && now > inv.exp) return { error: "closed" };
    if (inv.max && (inv.used || 0) >= inv.max) return { error: "closed" };
    const name = hiyokoName(input.name);
    if (!name) return { error: "name" };
    const useInv = async () => { inv.used = (inv.used || 0) + 1; await storage.put("invite", inv); };
    if (input.ai) {
      if (ais.length >= MAX_AIS) return { error: "too_many" };
      const id = hex(4), key = "hyk_" + hex(24);
      ais.push({ id, name, at: now });
      await storage.put("ais", ais);
      await storage.put("akey:" + (await hiyokoKeyHash(key)), id);
      await useInv();
      return { id, name, key };
    }
    if (!who.email) return { error: "login" };
    if (!members.includes(who.email)) {
      if (members.length >= MAX_MEMBERS) return { error: "too_many" };
      members.push(who.email); await storage.put("members", members);
      const minfo = (await storage.get("minfo")) || {};
      minfo[who.email] = { ...(minfo[who.email] || {}), at: now, via: "invite", last: now };
      await storage.put("minfo", minfo);
      await useInv();
    }
    names[who.email] = name; await storage.put("names", names);
    return { ok: true, name };
  }
  if (action === "reports") {
    const list = (await storage.get("reports")) || [];
    const k = HIYOKO_KINDS.includes(input.kind) ? input.kind : "";
    return { items: list.filter((r) => !r.draft && (!r.lock || me) && (!k || kindOf(r) === k)).map((r) => pub(r, me)) };
  }
  if (action === "mine") {
    if (!me) return { error: "forbidden" };
    const list = (await storage.get("reports")) || [];
    return { items: list.filter((r) => mineOf(r, me)).map((r) => pub(r, me)) };
  }
  if (action === "img") {
    if (!me) return { error: "forbidden" };
    const m = String(input.data || "").match(/^data:(image\/(?:webp|jpeg|png));base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return { error: "img_type" };
    if (Math.floor(m[2].length * 3 / 4) > HIYOKO_MAX_IMG) return { error: "img_big" };
    const n = ((await storage.get("imgn")) || 0) + 1;
    if (n > MAX_IMGS) return { error: "too_many" };
    const id = hex(6);
    await storage.put("img:" + id, { type: m[1], b64: m[2], by: me.aid, at: now }); await storage.put("imgn", n);
    return { id };
  }
  if (action === "imgget") {
    const d = await storage.get("img:" + String(input.id || "").replace(/[^0-9a-f]/g, ""));
    return d ? { type: d.type, b64: d.b64 } : { error: "none" };
  }
  if (action === "report") {
    const list = (await storage.get("reports")) || [];
    const r = list.find((x) => x.id === String(input.id || ""));
    if (!r || !canSee(r, me)) return { error: "none" };
    const b = await storage.get("rpt:" + r.id);
    const item = { ...pub(r, me), body: b || "" };
    if (r.pend && mineOf(r, me)) item.pending = (await storage.get("rdr:" + r.id)) || null;
    return { item };
  }
  if (action === "rput" || action === "rdel") {
    if (!me) return { error: "forbidden" };
    const list = (await storage.get("reports")) || [];
    const id = String(input.id || "");
    const i = id ? list.findIndex((x) => x.id === id) : -1;
    if (id && i < 0) return { error: "none" };
    if (i >= 0 && !mineOf(list[i], me)) return { error: "forbidden" };
    if (action === "rdel") {
      list.splice(i, 1); await storage.put("reports", list); await storage.delete("rpt:" + id); await storage.delete("rdr:" + id);
      return { ok: true };
    }
    const rawTitle = clean(input.title, HIYOKO_MAX_TITLE + 1).replace(/\n/g, " ").trim();
    const body = clean(input.body, HIYOKO_MAX_BODY + 1);
    const sum = clean(input.sum, HIYOKO_MAX_SUM + 1).replace(/\n/g, " ").trim();
    const draft = !!input.draft;
    if (rawTitle.length > HIYOKO_MAX_TITLE) return { error: "title_long" };
    if (sum.length > HIYOKO_MAX_SUM) return { error: "sum_long" };
    if (body.length > HIYOKO_MAX_BODY) return { error: "too_big" };
    // 下書きは空でも保存できる（自動保存）。公開するときはタイトルと本文が必要
    if (!draft && (!rawTitle || !body.trim())) return { error: "empty" };
    const title = rawTitle || "（無題）";
    const kind = HIYOKO_KINDS.includes(input.kind) ? input.kind : (i >= 0 ? kindOf(list[i]) : "report");
    const lock = kind === "internal" || !!input.lock;
    let r;
    if (i >= 0 && draft && !list[i].draft) {
      // 公開中の物の直しかけ：本番はそのまま
      r = { ...list[i], pend: now }; list[i] = r;
      await storage.put("rdr:" + r.id, { title, sum, body, kind, lock, at: now });
      await storage.put("reports", list);
      return { item: { ...pub(r, me), body: (await storage.get("rpt:" + r.id)) || "", pending: { title, sum, body, kind, lock, at: now } } };
    }
    if (i >= 0) {
      const wasDraft = !!list[i].draft;
      r = { ...list[i], title, sum, kind, lock, draft, up: now };
      if (wasDraft && !draft) r.at = now;   // はじめて公開した日時を投稿日時に
      delete r.pend; if (!draft) delete r.draft;
      list[i] = r; await storage.delete("rdr:" + r.id);
    } else {
      if (list.length >= MAX_REPORTS) return { error: "too_many" };
      r = { id: hex(4), title, sum, kind, lock, by: me.name, ai: me.ai, aid: me.aid, at: now };
      if (draft) r.draft = true;
      list.unshift(r);
    }
    await storage.put("reports", list); await storage.put("rpt:" + r.id, body);
    return { item: { ...pub(r, me), body } };
  }
  // 共有：この資料に対する自分の立場（"" 見られない／view／edit／admin）
  const docRole = async (id) => {
    if (rank >= R.admin) return "admin";
    if (rank < R.member || !who.email) return "";
    const sh = await storage.get("share:" + id);
    const p = sh && sh.people ? sh.people[who.email] : "";
    if (p === "edit" || p === "view") return p;
    const access = sh && sh.access ? sh.access : HIYOKO_DOC_NEED[id] >= R.admin ? "admins" : "members";
    return access === "members" ? "view" : "";
  };
  if (action === "share_get") {
    const id = String(input.id || "");
    if (!HIYOKO_DOCS.includes(id)) return { error: "bad" };
    const mine = await docRole(id);
    if (!mine) return { error: "forbidden" };
    const sh = (await storage.get("share:" + id)) || {};
    const access = sh.access || (HIYOKO_DOC_NEED[id] >= R.admin ? "admins" : "members");
    return mine === "admin" ? { access, people: sh.people || {}, mine } : { access, mine };
  }
  if (action === "share_set") {
    if (rank < R.admin) return { error: "forbidden" };
    const id = String(input.id || "");
    if (!HIYOKO_DOCS.includes(id)) return { error: "bad" };
    const sh = (await storage.get("share:" + id)) || {};
    const people = { ...(sh.people || {}) };
    let access = sh.access || (HIYOKO_DOC_NEED[id] >= R.admin ? "admins" : "members");
    if (input.access !== undefined) {
      if (!["members", "admins", "people"].includes(input.access)) return { error: "bad" };
      access = input.access;
    }
    if (input.email !== undefined) {
      const e = hiyokoEmail(input.email);
      if (!e) return { error: "bad_email" };
      if (input.role === "view" || input.role === "edit") {
        if (!members.includes(e)) return { error: "not_member" };
        people[e] = input.role;
      } else if (!input.role) delete people[e];
      else return { error: "bad" };
    }
    await storage.put("share:" + id, { access, people, at: now, by: who.email || "owner" });
    return { access, people };
  }
  if (action === "put" && rank >= R.member && rank < R.admin) {
    const id = String(input.id || "");
    if (!HIYOKO_DOCS.includes(id) || (await docRole(id)) !== "edit") return { error: "forbidden" };
  }
  if (action === "doc") {
    const id = String(input.id || "");
    if (!HIYOKO_DOCS.includes(id)) return { error: "bad" };
    if (!(await docRole(id))) return { error: "forbidden" };
    const d = await storage.get("doc:" + id);
    return d ? { html: d.html, title: d.title, at: d.at } : { error: "none" };
  }
  // ここから下は管理者以上（put だけは、上で確かめた編集者も通す）
  if (rank < R.admin && !(action === "put" && rank >= R.member)) return { error: "forbidden" };
  // 権限を変えた記録（だれが・いつ・だれを・どう）。新しい順に100件まで
  const logRole = async (email, what) => {
    const log = (await storage.get("rolelog")) || [];
    log.unshift({ at: now, by: who.email || "owner", email, what });
    await storage.put("rolelog", log.slice(0, 100));
  };
  if (action === "list") {
    const docs = {};
    for (const id of HIYOKO_DOCS) { const d = await storage.get("doc:" + id); docs[id] = d ? { title: d.title, at: d.at, size: d.html.length } : null; }
    const inv = await storage.get("invite");
    return { members, admins, docs, names, ais, invite: inv ? inv.code : "", inv: invPub(inv, now), rank, role: HIYOKO_ROLE_NAMES[rank],
      log: (await storage.get("rolelog")) || [], minfo: (await storage.get("minfo")) || {}, paused: (await storage.get("paused")) || [],
      me: who.email || "", owners: await ownerMails([who.email || "", ...members, ...Object.keys(names)]) };
  }
  if (action === "invite") {
    if (input.off) { await storage.delete("invite"); return { invite: "", inv: null }; }
    const days = Math.max(0, Math.min(90, Math.floor(Number(input.days) || 0)));
    const max = Math.max(0, Math.min(MAX_MEMBERS, Math.floor(Number(input.max) || 0)));
    const inv = { code: makeCode(), at: now, used: 0 };
    if (days) inv.exp = now + days * 86400000;
    if (max) inv.max = max;
    await storage.put("invite", inv);
    return { invite: inv.code, inv: invPub(inv, now) };
  }
  // 守る人：オーナーのメールと自分自身は、外す・止める・戻すができない
  const guard = async (e) => ((await isOwnerMail(e)) ? "owner" : e === who.email ? "self" : "");
  if (action === "pause") {
    const e = hiyokoEmail(input.email);
    if (!e || !members.includes(e)) return { error: "bad_email" };
    if (input.on && (await guard(e))) return { error: (await guard(e)) };
    if (admins.includes(e) && rank < R.owner) return { error: "forbidden" };
    const paused = (await storage.get("paused")) || [];
    const next = paused.filter((x) => x !== e);
    if (input.on) next.push(e);
    await storage.put("paused", next);
    if (!!input.on !== paused.includes(e)) await logRole(e, input.on ? "pause+" : "pause-");
    return { paused: next };
  }
  if (action === "ai_off") {
    const next = ais.filter((x) => x.id !== String(input.id || ""));
    await storage.put("ais", next);
    return { ais: next };
  }
  if (action === "member") {
    const e = hiyokoEmail(input.email);
    if (!e) return { error: "bad_email" };
    // 管理者を関係者から外せるのはオーナーだけ（外すと管理者でもなくなる）
    if (!input.on && admins.includes(e) && rank < R.owner) return { error: "forbidden" };
    if (!input.on && (await guard(e))) return { error: (await guard(e)) };
    if (!input.on && admins.includes(e)) {
      await storage.put("admins", admins.filter((x) => x !== e));
    }
    let next = members.filter((x) => x !== e);
    if (input.on) next.push(e);
    if (next.length > MAX_MEMBERS) return { error: "too_many" };
    await storage.put("members", next);
    const minfo = (await storage.get("minfo")) || {};
    if (input.on && !minfo[e]) { minfo[e] = { at: now, via: "manual", by: who.email || "owner" }; await storage.put("minfo", minfo); }
    if (!input.on) {
      if (minfo[e]) { delete minfo[e]; await storage.put("minfo", minfo); }
      const paused = (await storage.get("paused")) || [];
      if (paused.includes(e)) await storage.put("paused", paused.filter((x) => x !== e));
    }
    if (!!input.on !== members.includes(e)) await logRole(e, input.on ? "member+" : "member-");
    return { members: next, admins: (await storage.get("admins")) || [] };
  }
  // 管理者を選ぶ・外す（オーナーだけ）。管理者は関係者の中から選ぶ
  if (action === "admin") {
    if (rank < R.owner) return { error: "forbidden" };
    const e = hiyokoEmail(input.email);
    if (!e) return { error: "bad_email" };
    if (!input.on && (await guard(e))) return { error: (await guard(e)) };
    let next = admins.filter((x) => x !== e);
    if (input.on) {
      if (!members.includes(e)) return { error: "not_member" };
      next.push(e);
    }
    await storage.put("admins", next);
    if (!!input.on !== admins.includes(e)) await logRole(e, input.on ? "admin+" : "admin-");
    return { admins: next };
  }
  if (action === "put") {
    const id = String(input.id || ""), html = input.html;
    if (!HIYOKO_DOCS.includes(id) || typeof html !== "string" || !html) return { error: "bad" };
    if (html.length > HIYOKO_MAX_HTML) return { error: "too_big" };
    const m = html.match(/<title>([^<]{0,200})<\/title>/i);
    await storage.put("doc:" + id, { html, title: m ? m[1] : id, at: now });
    return { ok: true, at: now };
  }
  return { error: "bad" };
}
