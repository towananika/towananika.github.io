// とわなにか全メンバーの名簿（2026-12-04）。ログイン（Firebase：Google かメール）は全プロジェクトで1つ、役割はプロジェクトごと。
//   POST /people/seen  { site }                    → { ok }      確認ずみメールでログインした人（各サイトが1回呼ぶ）。どのサイトに来たかを残す
//   POST /people/list                              → { people, roles, projects }  オーナーだけ。1人1行（メールでまとめる）
//   POST /people/role  { email, project, role }    → { roles }   オーナーだけ。project は ROLE_PROJECTS か "all"（全プロジェクト一律）
//        role: "member"（関係者）| "admin"（管理者）| ""（外す）。HIYOKO はこの箱の members/admins を直接変える（会員管理と同じ）
// 置き場は HIYOKO と同じ箱（"hiyoko"）。pp:list = { email: { name, first, last, sites: { site: 最後に来た時刻 } } }、pp:roles = { email: { project: role } }
import { hiyokoHandle, hiyokoEmail, hiyokoName, isOwnerMail, ownerMails } from "./hiyoko.js";

export const PEOPLE_SITES = ["hiyoko", "nacha", "remitech", "reel", "yuyu", "triathlon", "hibiki", "lang", "uso", "drive", "tool", "login", "triathlon-game", "triathlon-notes", "densha"];
export const ROLE_PROJECTS = ["hiyoko", "nacha", "remitech", "reel", "yuyu", "triathlon", "triathlon-game"];   // triathlon＝九つの光、triathlon-game＝新しいゲーム「トライアスロン」（2026-12-27）
const MAX_PEOPLE = 5000;

async function hiyokoRoles(storage) {
  const members = (await storage.get("members")) || [], admins = (await storage.get("admins")) || [];
  const out = {};
  for (const e of members) out[e] = admins.includes(e) ? "admin" : "member";
  return out;
}

export async function peopleHandle(storage, action, input = {}, who = {}, now = Date.now()) {
  if (action === "seen") {
    if (!who.email) return { error: "login" };
    const site = PEOPLE_SITES.includes(input.site) ? input.site : "login";
    const list = (await storage.get("pp:list")) || {};
    const p = list[who.email] || { first: now, sites: {} };
    if (!list[who.email] && Object.keys(list).length >= MAX_PEOPLE) return { error: "too_many" };
    if (p.last && now - p.last < 600000 && p.sites[site]) return { ok: true };
    p.name = hiyokoName(who.name) || p.name || "";
    p.last = now; p.sites = { ...p.sites, [site]: now };
    list[who.email] = p; await storage.put("pp:list", list);
    return { ok: true };
  }
  // サーバーの中だけで使う（外からは呼べない）：この人の、1つのプロジェクトでの役割。notes.js の判定に使う
  if (action === "mine") {
    if (!who.email || !ROLE_PROJECTS.includes(input.project)) return { role: "" };
    const all = input.project === "hiyoko" ? await hiyokoRoles(storage) : Object.fromEntries(Object.entries((await storage.get("pp:roles")) || {}).map(([e, r]) => [e, r[input.project]]));
    if (input.project === "hiyoko" && ((await storage.get("paused")) || []).includes(who.email)) return { role: "" };   // 止めている人には渡さない
    return { role: (Object.hasOwn(all, who.email) && all[who.email]) || "" };
  }
  if (!who.owner) return { error: "forbidden" };
  const roles = (await storage.get("pp:roles")) || {};
  const merged = async () => {
    const out = {};
    for (const [e, r] of Object.entries(roles)) out[e] = { ...r };
    for (const [e, r] of Object.entries(await hiyokoRoles(storage))) (out[e] = out[e] || {}).hiyoko = r;
    for (const e of (await storage.get("paused")) || []) if (out[e] && out[e].hiyoko) out[e].hiyokoPaused = true;
    return out;
  };
  if (action === "list") {
    const list = (await storage.get("pp:list")) || {};
    const names = (await storage.get("names")) || {};
    const minfo = (await storage.get("minfo")) || {};
    const people = {};
    for (const [e, p] of Object.entries(list)) people[e] = { ...p };
    // HIYOKO の関係者で、まだ名簿に来ていない人も1行にする
    for (const e of Object.keys(await hiyokoRoles(storage))) if (!people[e]) people[e] = { first: (minfo[e] || {}).at || 0, last: (minfo[e] || {}).last || 0, sites: {} };
    for (const e of Object.keys(people)) if (names[e]) people[e].name = names[e];
    return { people, roles: await merged(), projects: ROLE_PROJECTS, owners: await ownerMails([who.email || "", ...Object.keys(people)]) };
  }
  if (action === "role") {
    const e = hiyokoEmail(input.email);
    if (!e) return { error: "bad_email" };
    if (await isOwnerMail(e)) return { error: "owner" };
    const role = input.role === "admin" || input.role === "member" ? input.role : "";
    if (input.role && !role) return { error: "bad" };
    const targets = input.project === "all" ? ROLE_PROJECTS : ROLE_PROJECTS.includes(input.project) ? [input.project] : null;
    if (!targets) return { error: "bad" };
    for (const pj of targets) {
      if (pj === "hiyoko") {
        const cur = (await hiyokoRoles(storage))[e] || "";
        if (role && cur !== role) {
          if (!cur) await hiyokoHandle(storage, "member", { email: e, on: true }, who, now);
          await hiyokoHandle(storage, "admin", { email: e, on: role === "admin" }, who, now);
        } else if (!role && cur) await hiyokoHandle(storage, "member", { email: e, on: false }, who, now);
        continue;
      }
      const r = { ...(roles[e] || {}) };
      if (role) r[pj] = role; else delete r[pj];
      if (Object.keys(r).length) roles[e] = r; else delete roles[e];
    }
    await storage.put("pp:roles", roles);
    return { roles: await merged() };
  }
  return { error: "bad" };
}
