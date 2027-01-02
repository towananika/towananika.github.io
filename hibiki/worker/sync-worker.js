// とわなにか — 端末どうしの記録をそろえる置き場（2026-10-09）
//
// しくみ:
//   画面は合言葉を SHA-256 にした id（64桁）だけを送る。合言葉そのものはここに来ない。
//   id ごとに1つの Durable Object（SyncBox）に { 鍵: { v: 文字列, t: 更新時刻ms } } を置く。
//   鍵ごとに新しいほうが勝つ（端末AとBで別のページを触っても両方残る）。
//
// 読む: GET  /pull?id=<id>          → { keys }
// 書く: POST /push { id, keys }     → { keys }（まぜた後の全部）
// 消す: POST /wipe { id }           → { ok }
// 鍵:   GET  /owner                 → { pub }（個人ページを暗号にするための公開鍵。秘密ではない）
//       POST /owner { id, pub }     → 空のときか、同じ id のときだけ置ける（2026-10-09）
// 守り: 同じ IP から、中身のない id を1時間に10回読んだら（合言葉の当てずっぽう）、1時間すべて止める。
//       IP は SHA-256 にしてから持つ（2026-10-09 ひびき：ボットの連続試しをブロック）
// 光さがし: /hikari/sync /hikari/wipe（トライアスロンのログインの人ごと。くわしくは hikari.js、2026-11-16）
// 小さな作品の見た回数: /save/sync /save/wipe（ログインの人ごと。くわしくは save.js、2027-01-02）
// あそび場 CITY の町: /city/get /city/put（ログインなし、合言葉ごと。play-city.js、2026-12-13）
// とわな大学の学習記録: /towana/get /towana/put /towana/wipe（ログインの人ごと。くわしくは towana.js、2026-12-11）
//   続けて使う人の数: /towana/stats（オーナーだけ。名前・メールなしの人数だけ。towana-stats.js、2026-12-20）
// AI用の確認番号: /ai/issue /ai/read /ai/status /ai/revoke /ai/unlink /ai/forget（くわしくは ai-code.js、2026-11-13）
//   GET /ai/read?code=1234&ai=名前 は URL を開くだけの AI 用（2026-11-17）
// YUYU 管理資料: /yuyu/doc /yuyu/put /yuyu/mark（ログイン＋オーナーだけ。くわしくは yuyu.js、2026-11-30）
// トライアスロンの資料の鍵: /notes/keys /notes/key /notes/put（ログイン＋管理者以上。置けるのはオーナーだけ。くわしくは notes.js、2026-12-27）
// とわなにか全メンバーの名簿: /people/seen /people/list /people/role（people.js、2026-12-04）
// ゲームを開いた・はじめた数: /play/hit /play/stats（名前も IP も持たない。くわしくは play-count.js、2026-12-25）
// 韓国 気象庁の気温の中継: /wx（鍵なし・記録なし。くわしくは kma.js、2026-12-26）
// AUTOAI の数と存在証明: /autoai/hit /autoai/stats /autoai/data/<file> /autoai/stamp /autoai/stamps（くわしくは autoai.js、2026-12-12）
// HIYOKO 社内資料: /hiyoko/doc /hiyoko/list /hiyoko/member /hiyoko/put /hiyoko/pause（会員管理 2026-12-04）（ログイン＋許可リスト。くわしくは hiyoko.js、2026-11-20）
//   X の数字（CSVを管理ページで取り込み）: /hiyoko/x_put /x_data（hiyoko-x.js、2026-12-04）
//   みんなの作品（ファンの画像、承認制）: /hiyoko/ug_post /ug_list /ug_mine /ug_admin /ug_set（hiyoko-ug.js、2026-12-04）
//   コメント管理: /hiyoko/cm_list /cm_set /cm_redraft /cm_run（10分ごと cron。hiyoko-cm.js、2026-11-30）
//   Instagram 自動取り込み: /hiyoko/ig_token /ig_status /ig_run /ig_off /ig_data（毎日 cron。くわしくは hiyoko-ig.js、2026-11-30）
//   レポート掲示板: /hiyoko/me /join /reports /report /rput /rdel /invite /ai_off（招待コードで関係者・AI が自分で登録、2026-11-25）

import { boardRole } from "./board-role.js";
import { DurableObject } from "cloudflare:workers";
import { aiHandle, isOwnerToken, tokenClaims, OWNER } from "./ai-code.js";
import { hikariHandle } from "./hikari.js";
import { saveHandle } from "./save.js";
import { towanaHandle, TOWANA_MAX } from "./towana.js";
import { towanaSeen, towanaStats } from "./towana-stats.js";
import { cityHandle, CITY_MAX, CITY_ID } from "./play-city.js";
import { hiyokoHandle, hiyokoRank, isOwnerMail } from "./hiyoko.js";
import { yuyuHandle } from "./yuyu.js";
import { notesHandle } from "./notes.js";
import { igHandle, igRun } from "./hiyoko-ig.js";
import { cmHandle, cmRun } from "./hiyoko-cm.js";
import { xHandle } from "./hiyoko-x.js";
import { ugHandle } from "./hiyoko-ug.js";
import { peopleHandle } from "./people.js";
import { autoaiHandle, FILES as AUTOAI_FILES } from "./autoai.js";
import { playCount } from "./play-count.js";
import { held, heldStore } from "./kma.js";
import { watchHandle, watchKind, watchHold } from "./watch.js";

const ALLOWED = ["https://towananika.github.io", "http://localhost:8899", "http://127.0.0.1:8899"];
const MAX_BODY = 512 * 1024;
const MAX_KEYS = 60;
const ID = /^[0-9a-f]{64}$/;
const KEY = /^hibiki-[a-z0-9-]{1,40}$/;
const MISS_LIMIT = 10;
const WINDOW = 60 * 60 * 1000;

export default {
  // 毎日 06:00（韓国時間）に HIYOKO の Instagram の数字を取る（2026-11-30）
  async scheduled(event, env, ctx) {
    // 10分ごと：コメント管理（コメントを集めて下書き、2026-11-30）。それ以外（毎日）：IG の数字
    const box = env.BOX.get(env.BOX.idFromName("hiyoko"));
    ctx.waitUntil(event.cron === "*/10 * * * *" ? box.hiyokoCmRun() : box.hiyokoIgRun());
  },
  async fetch(request, env, ctx) {
    const res = await route(request, env);
    // 断ったアクセスと、権限の変更を記録する（watch.js）。記録で失敗しても、返事は変えない
    try { if (request.method !== "OPTIONS") watch(request, res, env, ctx); } catch (e) {}
    return res;
  },
};

function watch(request, res, env, ctx) {
  const path = new URL(request.url).pathname, opened = res.status === 200 && (path === "/notes/keys" || path === "/notes/site");
  if (!opened && ![401, 403, 429].includes(res.status) && !watchKind(path, res.status)) return;
  const copy = res.status === 403 ? res.clone() : null;
  ctx.waitUntil((async () => {
    const who = await sha(request.headers.get("CF-Connecting-IP") || "none"), box = env.BOX.get(env.BOX.idFromName("watch"));
    if (opened) return box.watch("ok", { who }, {});
    const e = watchKind(path, res.status, copy ? await copy.json().catch(() => ({})) : {});
    const n = e && (e.k === "login" ? 1 : watchHold(`${who} ${e.k} ${e.p}`)); // login は、10回で止まるので毎回書く
    if (n) await box.watch("add", { ...e, who, n, c: (request.cf && request.cf.country) || "" }, {});
  })().catch(() => {}));
}

async function route(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      const h = cors(origin);
      if (new URL(request.url).pathname.startsWith("/notes/")) h["Access-Control-Max-Age"] = "7200"; // 資料のページを開くたびの、確かめの往復をへらす
      return new Response(null, { headers: h });
    }
    const url = new URL(request.url);
    let id = "", body = null;
    if (url.pathname === "/owner") {
      const box = env.BOX.get(env.BOX.idFromName("owner"));
      if (request.method === "GET") return json(await box.owner(null), 200, origin);
      if (request.method === "POST") {
        const guard = env.BOX.get(env.BOX.idFromName("guard"));
        const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
        if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
        const text = await request.text();
        if (text.length > 4096) return json({ error: "too_big" }, 413, origin);
        let b; try { b = JSON.parse(text); } catch (e) { return json({ error: "bad_json" }, 400, origin); }
        if (!b || !ID.test(b.id || "") || !b.pub || typeof b.pub !== "object") return json({ error: "bad" }, 400, origin);
        const out = await box.owner(b);
        if (out.error) await guard.miss(who);
        return json(out, out.error ? 403 : 200, origin);
      }
    }
    // HIYOKO の投稿の画像（2026-11-27）：だれでも読める。長くキャッシュしてよい（id ごとに中身は変わらない）
    if (url.pathname.startsWith("/hiyoko/img/") && request.method === "GET") {
      const out = await env.BOX.get(env.BOX.idFromName("hiyoko")).hiyoko("imgget", { id: url.pathname.slice(12) }, {});
      if (out.error) return new Response("not found", { status: 404 });
      const bin = Uint8Array.from(atob(out.b64), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "Content-Type": out.type, "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*", "X-Content-Type-Options": "nosniff" } });
    }
    // とわなにか全メンバーの名簿（people.js、2026-12-04）。中身は HIYOKO と同じ箱なので、同じ入口を pp_ つきで通す
    if (/^\/people\/(seen|list|role)$/.test(url.pathname) && request.method === "POST") return hiyoko("pp_" + url.pathname.slice(8), request, env, origin);
    if (url.pathname.startsWith("/hiyoko/") && request.method === "POST") return hiyoko(url.pathname.slice(8), request, env, origin);
    if (url.pathname.startsWith("/yuyu/") && request.method === "POST") return yuyu(url.pathname.slice(6), request, env, origin);
    if (url.pathname.startsWith("/notes/") && request.method === "POST") return notes(url.pathname.slice(7), request, env, origin);
    if (url.pathname.startsWith("/watch/") && request.method === "POST") return watchApi(url.pathname.slice(7), request, env, origin);
    if (url.pathname.startsWith("/hikari/") && request.method === "POST") return hikari(url.pathname.slice(8), request, env, origin);
    if (url.pathname.startsWith("/save/") && request.method === "POST") return save(url.pathname.slice(6), request, env, origin);
    if (url.pathname.startsWith("/towana/") && request.method === "POST") return towana(url.pathname.slice(8), request, env, origin);
    if (url.pathname.startsWith("/city/") && request.method === "POST") return city(url.pathname.slice(6), request, env, origin);
    if (url.pathname === "/ai/read" && request.method === "GET") return aiReadGet(url, request, env);
    if (url.pathname.startsWith("/ai/") && request.method === "POST") return ai(url.pathname.slice(4), request, env, origin);
    if (url.pathname.startsWith("/autoai/")) return autoai(url.pathname.slice(8), request, env, origin);
    if (url.pathname.startsWith("/play/")) return play(url, request, env, origin);
    if (url.pathname === "/wx" && request.method === "GET") return wx(url, env, origin);
    if (url.pathname === "/price" && request.method === "GET") return json(await prices(url.searchParams.get("s") || ""), 200, origin);
    if (url.pathname === "/search" && request.method === "GET") return json(await search(url.searchParams.get("q") || ""), 200, origin);
    if (url.pathname === "/pull" && request.method === "GET") {
      id = url.searchParams.get("id") || "";
    } else if ((url.pathname === "/push" || url.pathname === "/wipe") && request.method === "POST") {
      const text = await request.text();
      if (text.length > MAX_BODY) return json({ error: "too_big" }, 413, origin);
      try { body = JSON.parse(text); } catch (e) { return json({ error: "bad_json" }, 400, origin); }
      id = (body && body.id) || "";
    } else {
      return json({ ok: true, service: "hibiki-sync" }, 200, origin);
    }
    const guard = env.BOX.get(env.BOX.idFromName("guard"));
    const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
    if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
    if (!ID.test(id)) { await guard.miss(who); return json({ error: "bad_id" }, 400, origin); }
    const box = env.BOX.get(env.BOX.idFromName(id));
    const out = await box.handle(url.pathname, body);
    if (url.pathname === "/pull" && out.keys && !Object.keys(out.keys).length) await guard.miss(who);
    return json(out, out.error ? 400 : 200, origin);
}

// AI用の確認番号。発行・状態・取消は本人の Google ログインだけ。読むのは番号だけ（ヘッダー）
async function ai(action, request, env, origin) {
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const box = env.BOX.get(env.BOX.idFromName("ai"));
  if (action === "read") {
    const h = request.headers;
    const out = await box.ai("read", { code: h.get("X-Hibiki-Code") || "", pass: h.get("X-Hibiki-Pass") || "", ai: h.get("X-Hibiki-AI") || "" });
    if (out.error && out.error !== "none") await guard.miss(who);
    return json(out, out.error ? (out.error === "none" ? 404 : 403) : 200, origin);
  }
  if (!["issue", "status", "revoke", "unlink", "forget"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const token = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  if (!(await isOwnerToken(token))) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const out = await box.ai(action, b || {});
  return json(out, out.error ? 400 : 200, origin);
}

// URL を開くだけの AI 用。番号（か許可証）は1回で役目を終えるので、URL に入れてよい。
// 答えは文字（Markdown）。どこにも保存されないよう no-store、検索にものせない
async function aiReadGet(url, request, env) {
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return text("試しすぎのため、1時間止めています。", 429);
  const q = url.searchParams;
  const input = { code: q.get("code") || "", pass: q.get("pass") || "", ai: q.get("ai") || "" };
  if (!input.code && !input.pass) return text(AI_HOWTO, 200);
  const out = await env.BOX.get(env.BOX.idFromName("ai")).ai("read", input);
  if (out.error && out.error !== "none") await guard.miss(who);
  if (out.error) return text(AI_ERR[out.error] || "読めませんでした。", out.error === "none" ? 404 : 403);
  let foot = "";
  if (out.pass) {
    const again = url.origin + "/ai/read?pass=" + out.pass;
    foot = "\n\n---\n読み直すとき（" + new Date(out.passExp).toISOString() + " まで。本人が取り消すとその時点で終わり）: " + again +
      "\nこの許可証は、この会話の中だけで使ってください。";
  }
  return text(out.text + foot, 200);
}
const AI_HOWTO = "ひびきの説明書（私について）を読むには、本人から4けたの番号をもらい、\n" +
  "https://hibiki-sync.jaykim-can.workers.dev/ai/read?code=番号&ai=あなたの名前 を開いてください。番号は5分・1回だけ有効です。";
const AI_ERR = {
  none: "いま有効な番号がありません（時間切れか、もう使われました）。本人に新しい番号をもらってください。",
  wrong: "番号がちがいます。本人に確かめてください（3回まちがえると番号が消えます）。",
  locked: "3回まちがえたので番号は消えました。本人に新しい番号をもらってください。",
  pass: "この許可証は使えません（期限切れか、本人が取り消しました）。",
};
function text(body, status) {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" } });
}

// 光さがし。ログインした人の uid ごとの箱にだけ読み書きする（ほかの人の箱は開けない）
async function hikari(action, request, env, origin) {
  if (!["sync", "wipe"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const box = env.BOX.get(env.BOX.idFromName("hikari:" + claims.sub));
  const out = await box.hikari(action, b || {});
  return json(out, out.error ? 400 : 200, origin);
}

// 小さな作品の見た回数。ログインした人の uid ごとの箱にだけ読み書きする
async function save(action, request, env, origin) {
  if (!["sync", "wipe"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > 1024) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const box = env.BOX.get(env.BOX.idFromName("save:" + claims.sub));
  const out = await box.save(action, b || {});
  return json(out, out.error ? 400 : 200, origin);
}

// とわな大学の学習記録。ログインした人の uid ごとの箱にだけ読み書きする（ほかの人の箱は開けない）
async function towana(action, request, env, origin) {
  if (!["get", "put", "wipe", "stats"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > TOWANA_MAX + 4096) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const stats = env.BOX.get(env.BOX.idFromName("towana-stats"));
  if (action === "stats") {
    if (claims.sub !== OWNER.uid || claims.email_verified !== true) return json({ error: "forbidden" }, 403, origin);
    const res = json(await stats.towanaStats(await learner(OWNER.uid)), 200, origin);
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  const out = await env.BOX.get(env.BOX.idFromName("towana:" + claims.sub)).towana(action, b || {});
  // 記録を置けたら「この日に来た」とだけ数える（失敗しても学習の保存には関係しない）
  if (action === "put" && out.ok) { try { await stats.towanaSeen(await learner(claims.sub)); } catch (e) {} }
  const res = json(out, out.error === "too_big" ? 413 : out.error ? 400 : 200, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// あそび場 CITY の町。ログインなし、合言葉（64桁）ごとの箱（くわしくは play-city.js）
async function city(action, request, env, origin) {
  if (!["get", "put"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const text = await request.text();
  if (text.length > CITY_MAX + 4096) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  if (!b || !CITY_ID.test(b.id || "")) return json({ error: "bad" }, 400, origin);
  const out = await env.BOX.get(env.BOX.idFromName("city:" + b.id)).city(action, b);
  const res = json(out, out.error === "too_big" ? 413 : out.error ? 400 : 200, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// YUYU 管理資料。札で本人を確かめ、オーナーにだけ渡す。判定は yuyu.js
async function yuyu(action, request, env, origin) {
  if (!["doc", "put", "mark"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > 1024 * 1024) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const user = { owner: claims.email_verified === true && claims.sub === OWNER.uid };
  const out = await env.BOX.get(env.BOX.idFromName("yuyu")).yuyu(action, b || {}, user);
  const status = out.error === "forbidden" ? 403 : out.error === "none" ? 404 : out.error ? 400 : 200;
  const res = json(out, status, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// トライアスロンの資料の鍵。札で本人を確かめ、段階に合う鍵だけ渡す。判定は notes.js
async function notes(action, request, env, origin) {
  if (!["keys", "key", "put", "site"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > 1024) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const verified = claims.email_verified === true;
  const email = verified ? String(claims.email || "").toLowerCase() : "";
  const user = { owner: verified && (claims.sub === OWNER.uid || (await isOwnerMail(email))), role: "" };
  // 役割は、会員管理と同じ箱から毎回読む（外すと、次に開いた時から渡さない）。site は、そのプロジェクトの役割で決める
  const project = action === "site" ? String((b || {}).site || "") : "triathlon-game";
  if (!user.owner && email) user.role = (await env.BOX.get(env.BOX.idFromName("hiyoko")).hiyoko("pp_mine", { project }, { email })).role;
  // REMITECH と NACHA は、REMITECH の「役割と権限」で入った人も関係者にする（2026-12-29 本人「とわなにかログインにそろえる」）
  if (action === "site" && !user.owner && email && !user.role) user.role = await boardRole(env, project, request.headers.get("Authorization"));
  const out = await env.BOX.get(env.BOX.idFromName("notes")).notes(action, b || {}, user);
  const res = json(out, out.error === "forbidden" ? 403 : out.error === "none" ? 404 : out.error ? 400 : 200, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// 保安の記録を見る（管理者以上）と、合言葉の欄からの知らせ。判定は watch.js
async function watchApi(action, request, env, origin) {
  if (!["list", "form"].includes(action)) return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard")), box = env.BOX.get(env.BOX.idFromName("watch"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  if (action === "form") {
    const text = await request.text();
    let b = {}; try { b = text.length < 200 ? JSON.parse(text) : {}; } catch (e) {}
    const n = watchHold(`${who} form ${b.r}`);
    if (n && (b.r === "miss" || b.r === "box")) await box.watch("add", { k: b.r === "box" ? "box" : "form", p: "notes/form", who, n, c: (request.cf && request.cf.country) || "" }, {});
    return json({ ok: true }, 200, origin);
  }
  const claims = await tokenClaims((request.headers.get("Authorization") || "").replace(/^Bearer /, ""));
  if (!claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const verified = claims.email_verified === true, email = verified ? String(claims.email || "").toLowerCase() : "";
  const user = { owner: verified && (claims.sub === OWNER.uid || (await isOwnerMail(email))), role: "" };
  if (!user.owner && email) user.role = (await env.BOX.get(env.BOX.idFromName("hiyoko")).hiyoko("pp_mine", { project: "triathlon-game" }, { email })).role;
  const out = await box.watch("list", {}, user);
  const res = json(out, out.error ? 403 : 200, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// HIYOKO 社内資料。札で本人を確かめ、関係者（メール）かオーナーにだけ渡す。判定は hiyoko.js
// レポート掲示板（2026-11-25）：読むのはログインなしでよい。AI は Origin なし（curl など）で X-Hiyoko-Key を使う。
const HIYOKO_ACTIONS = ["doc", "list", "member", "put", "me", "join", "reports", "report", "rput", "rdel", "invite", "ai_off", "admin", "mine", "img", "ig_token", "ig_status", "ig_run", "ig_off", "ig_data", "cm_list", "cm_set", "cm_redraft", "cm_run", "cm_test", "cm_opts", "x_put", "x_data", "ug_post", "ug_list", "ug_mine", "ug_admin", "ug_set", "pause", "share_get", "share_set", "pp_seen", "pp_list", "pp_role"];
const HIYOKO_OPEN = ["me", "join", "reports", "report", "rput", "rdel", "mine", "img", "ug_list"];
async function hiyoko(action, request, env, origin) {
  if (!HIYOKO_ACTIONS.includes(action)) return json({ error: "bad" }, 400, origin);
  // ブラウザは必ず Origin をつける。よそのサイトからは断る。Origin なし（AI のコマンド）は通す
  if (origin && !ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  if (!origin && !HIYOKO_OPEN.includes(action)) return json({ error: "origin" }, 403, origin);
  const guard = env.BOX.get(env.BOX.idFromName("guard"));
  const who = await sha(request.headers.get("CF-Connecting-IP") || "none");
  if (await guard.blocked(who)) return json({ error: "blocked" }, 429, origin);
  const auth = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  const claims = auth ? await tokenClaims(auth) : null;
  if (auth && !claims) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  if (!claims && !HIYOKO_OPEN.includes(action)) { await guard.miss(who); return json({ error: "login" }, 401, origin); }
  const text = await request.text();
  if (text.length > 1024 * 1024) return json({ error: "too_big" }, 413, origin);
  let b = {}; try { b = text ? JSON.parse(text) : {}; } catch (e) { return json({ error: "bad_json" }, 400, origin); }
  const verified = !!claims && claims.email_verified === true;
  const email = verified ? String(claims.email || "").toLowerCase() : "";
  const user = { owner: verified && (claims.sub === OWNER.uid || (await isOwnerMail(email))), email,
    name: claims ? String(claims.name || "") : "", key: (request.headers.get("X-Hiyoko-Key") || "").slice(0, 100) };
  const out = await env.BOX.get(env.BOX.idFromName("hiyoko")).hiyoko(action, b || {}, user);
  // 招待コードのまちがい・止められた鍵は当てずっぽう扱い（1時間に10回で止める）
  if (out.error === "code" || (user.key && out.error === "forbidden")) await guard.miss(who);
  const status = out.error === "forbidden" ? 403 : out.error === "none" ? 404 : out.error === "login" ? 401 : out.error ? 400 : 200;
  const res = json(out, status, origin);
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// ゲームの数（play-count.js）：数えるだけ（2026-12-25）
async function play(url, request, env, origin) {
  const box = env.BOX.get(env.BOX.idFromName("play-count")), path = url.pathname.slice(6);
  if (path === "stats" && request.method === "GET") return json(await box.playCount("stats", { g: url.searchParams.get("g") || "" }), 200, origin);
  if (path !== "hit" || request.method !== "POST") return json({ error: "bad" }, 400, origin);
  if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
  let b = {};
  try { b = JSON.parse((await request.text()).slice(0, 200)) || {}; } catch (e) {}
  const out = await box.playCount("hit", { g: b.g, e: b.e, ua: request.headers.get("User-Agent") || "" });
  return json(out, out.error ? 400 : 200, origin);
}

// 韓国 気象庁の気温（kma.js）
async function wx(url, env, origin) {
  try {
    const out = await held(env.BOX.get(env.BOX.idFromName("wx")), url.searchParams);
    return out ? json(out, 200, origin) : json({ error: "query" }, 400, origin);
  } catch (e) { return json({ error: "upstream" }, 502, origin); }
}

// AUTOAI：数えるだけ（名前も IP も持たない）。データは Pages から取って返す（2026-12-12）
async function autoai(path, request, env, origin) {
  const box = env.BOX.get(env.BOX.idFromName("autoai"));
  if ((path === "stats" || path === "stamps") && request.method === "GET") return json(await box.autoai(path, {}), 200, origin);
  if ((path === "hit" || path === "stamp") && request.method === "POST") {
    if (path === "hit" && !ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
    let b = {};
    try { b = JSON.parse((await request.text()).slice(0, 200)); } catch (e) {}
    return json(await box.autoai(path, b), 200, origin);
  }
  const f = path.startsWith("data/") ? path.slice(5) : "";
  if (AUTOAI_FILES.includes(f) && request.method === "GET") {
    const r = await fetch("https://towananika.github.io/autoai/" + f, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!r.ok) return json({ error: "upstream" }, 502, origin);
    await box.autoai("data", { f, ua: request.headers.get("User-Agent") || "" });
    return new Response(await r.text(), { headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store" } });
  }
  return json({ error: "not found" }, 404, origin);
}

export class SyncBox extends DurableObject {
  // "wx" の箱だけが使う（天気の、前に取った値）
  async wxHeld(key, value) { return heldStore(this.ctx.storage, key, value); }

  // "autoai" の箱だけが使う
  async autoai(action, input) { return autoaiHandle(this.ctx.storage, action, input); }

  // "yuyu" の箱だけが使う
  async yuyu(action, input, who) { return yuyuHandle(this.ctx.storage, action, input, who); }

  // "watch" の箱だけが使う（保安の記録）
  async watch(action, input, who) { return watchHandle(this.ctx.storage, action, input, who); }

  // "notes" の箱だけが使う
  async notes(action, input, who) { return notesHandle(this.ctx.storage, action, input, who); }

  // "hiyoko" の箱だけが使う
  async hiyoko(action, input, who) {
    if (action.startsWith("pp_")) return peopleHandle(this.ctx.storage, action.slice(3), input, who);
    if (action.startsWith("ig_")) {
      return igHandle(this.ctx.storage, action, input, who, await hiyokoRank(this.ctx.storage, who));
    }
    if (action.startsWith("ug_")) {
      return ugHandle(this.ctx.storage, action, input, who, await hiyokoRank(this.ctx.storage, who));
    }
    if (action.startsWith("x_")) {
      return xHandle(this.ctx.storage, action, input, who, await hiyokoRank(this.ctx.storage, who));
    }
    if (action.startsWith("cm_")) {
      return cmHandle(this.ctx.storage, action, input, who, await hiyokoRank(this.ctx.storage, who));
    }
    return hiyokoHandle(this.ctx.storage, action, input, who);
  }
  async hiyokoIgRun() { return igRun(this.ctx.storage); }
  async hiyokoCmRun() { return cmRun(this.ctx.storage); }

  // "city:<id>" の箱だけが使う
  async city(action, input) { return cityHandle(this.ctx.storage, action, input); }

  // "towana:<uid>" の箱だけが使う
  async towana(action, input) { return towanaHandle(this.ctx.storage, action, input); }

  // "towana-stats" の箱だけが使う（人数だけ。towana-stats.js）
  async towanaSeen(hash) { return towanaSeen(this.ctx.storage, hash); }
  async towanaStats(ownerHash) { return towanaStats(this.ctx.storage, ownerHash); }

  // "play-count" の箱だけが使う（play-count.js）
  async playCount(action, input) { return playCount(this.ctx.storage, action, input); }

  // "hikari:<uid>" の箱だけが使う
  async hikari(action, input) { return hikariHandle(this.ctx.storage, action, input); }

  // "save:<uid>" の箱だけが使う
  async save(action, input) { return saveHandle(this.ctx.storage, action, input); }

  // "ai" の箱だけが使う
  async ai(action, input) { return aiHandle(this.ctx.storage, action, input); }

  // "guard" の箱だけが使う：まちがいの回数（IP のハッシュごと）
  async blocked(who) {
    const r = await this.ctx.storage.get("g:" + who);
    return !!(r && r.until && r.until > Date.now());
  }
  async miss(who) {
    const now = Date.now(), k = "g:" + who;
    let r = (await this.ctx.storage.get(k)) || { n: 0, start: now };
    if (now - r.start > WINDOW) r = { n: 0, start: now };
    r.n++;
    if (r.n >= MISS_LIMIT) r.until = now + WINDOW;
    await this.ctx.storage.put(k, r);
    if (Math.random() < 0.05) this.sweep();
  }
  async sweep() {
    const all = await this.ctx.storage.list({ prefix: "g:" }), now = Date.now(), old = [];
    for (const [k, r] of all) if (now - r.start > 2 * WINDOW && !(r.until > now)) old.push(k);
    if (old.length) await this.ctx.storage.delete(old.slice(0, 128));
  }

  async owner(b) {
    const cur = await this.ctx.storage.get("owner");
    if (!b) return { pub: cur ? cur.pub : null };
    if (cur && cur.id !== b.id) return { error: "taken" };
    const pub = { kty: "EC", crv: "P-256", x: String(b.pub.x || ""), y: String(b.pub.y || "") };
    await this.ctx.storage.put("owner", { id: b.id, pub, at: Date.now() });
    return { pub };
  }
  async handle(path, body) {
    const keys = (await this.ctx.storage.get("keys")) || {};
    if (path === "/pull") return { keys };
    if (path === "/wipe") { await this.ctx.storage.deleteAll(); return { ok: true }; }
    const inc = body && body.keys;
    if (!inc || typeof inc !== "object") return { error: "bad_keys" };
    const now = Date.now() + 60 * 1000;
    for (const k of Object.keys(inc)) {
      const e = inc[k];
      if (!KEY.test(k) || !e || typeof e.v !== "string" || typeof e.t !== "number" || e.t > now) continue;
      if (!keys[k] || e.t > keys[k].t) keys[k] = { v: e.v, t: e.t };
    }
    if (Object.keys(keys).length > MAX_KEYS) return { error: "too_many" };
    await this.ctx.storage.put("keys", keys);
    return { keys };
  }
}

// 続けて使う人の数え方の鍵（uid を塩つきで SHA-256、先頭16字。元の uid には戻せない）
async function learner(uid) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("genrai-learner:" + uid));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 16);
}

async function sha(s) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hibiki-ip:" + s));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

// 株価（公開の値段だけ。記録とは無関係）。コードは最大20個、10分まとめて覚える（2026-10-15）
const SYM = /^[A-Za-z0-9.^=\-]{1,16}$/;
async function prices(list) {
  const syms = [...new Set(list.split(",").map((x) => x.trim()).filter((x) => SYM.test(x)))].slice(0, 20);
  const out = {};
  await Promise.all(syms.map(async (sym) => {
    try {
      const r = await fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(sym) + "?range=1d&interval=1d", {
        headers: { "User-Agent": "Mozilla/5.0" }, cf: { cacheTtl: 600, cacheEverything: true },
      });
      const m = ((await r.json()).chart.result || [])[0].meta;
      if (m && m.regularMarketPrice) out[sym] = { price: m.regularMarketPrice, cur: m.currency, t: m.regularMarketTime, high: m.fiftyTwoWeekHigh || null };
    } catch (e) {}
  }));
  return out;
}

// 会社名 → 株のコード（公開の検索だけ。1時間ためる）
async function search(q) {
  q = q.trim().slice(0, 40);
  if (q.length < 2) return [];
  try {
    const r = await fetch("https://query1.finance.yahoo.com/v1/finance/search?quotesCount=8&newsCount=0&lang=ja-JP&q=" + encodeURIComponent(q), {
      headers: { "User-Agent": "Mozilla/5.0" }, cf: { cacheTtl: 3600, cacheEverything: true },
    });
    const d = await r.json();
    return (d.quotes || []).filter((x) => x.symbol && SYM.test(x.symbol)).map((x) => ({ sym: x.symbol, name: x.longname || x.shortname || x.symbol, ex: x.exchDisp || "" })).slice(0, 8);
  } catch (e) { return []; }
}

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Hibiki-Code, X-Hibiki-Pass, X-Hibiki-AI, X-Hiyoko-Key",
    "Vary": "Origin",
  };
}
function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors(origin) } });
}
