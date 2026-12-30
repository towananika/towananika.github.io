// 投稿管理ボード（/remitech/owner/board/）のチェック権限（2026-12-07 remitech指定）
//
// - ログインは とわなにか共通ログイン（Firebase）。画面は ID トークンを Authorization: Bearer で送る
// - オーナー（uid が OWNER_UID、メール確認ずみ）は全部できる
// - 管理者は「役割」（人ごと：ジソン・ウニョン など）に入っているメール（確認ずみ）で見分ける
//   役割は { name, emails, accounts, green }。accounts は「チャンネル|SNS」（例 hiyoko|X）の配列、"*" は全部
//   green:true の人が押したチェックは最初から緑（確定）。false は仮チェック（黄色）
// - 基本は「付与したアカウントだけ」（baseAll:false、2026-12-07 指定：管理者でも基本はチェックできない）。
//   管理ページの「基本の権限」で baseAll:true にすると、役割のある人は全部のアカウントをチェックできる
// - 役割の一覧はサーバー（Durable Object の board:roles）にだけ置く。メールは公開リポジトリに入れない
// - 段階（2026-12-08 remitech「一般ユーザー、関係者、管理者、オーナーであり、後者であるほど下の権限を持っている」）
//   一般（ログインなし・役割なし）＜ 関係者（level:"staff"）＜ 管理者（level:"admin"）＜ オーナー。上の段階は下の段階の権限を全部持つ
//   関係者：関係者だけのページ（組織図など）を見られる。予約管理の丸は押せない（accounts・green・baseAll は効かない）
//   管理者：関係者の全部 ＋ 付けたアカウントの丸を押せる。level のない古い役割は管理者として読む
// - 未ログインの人はボードからは書けない（ハブの予約タブは今までどおり編集用パスワードで書く。codeOff:true でそれも止める）

export const OWNER_UID = "3wzoIaBNjLf9x0BW3HRUcqOHCAG2";
export const FIREBASE_PROJECT = "triathlon-dcb18";
const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const MAX_ROLES = 20, MAX_EMAILS = 50, MAX_ACCOUNTS = 60;  // メールは共有リンクで人が増えるので 50 まで（2026-12-08）

function b64url(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
}
let jwksCache = null;
async function googleKeys(fetchFn) {
  if (jwksCache && jwksCache.until > Date.now()) return jwksCache.keys;
  const r = await fetchFn(JWKS_URL);
  if (!r.ok) throw new Error("jwks");
  const keys = (await r.json()).keys || [];
  jwksCache = { keys, until: Date.now() + 60 * 60 * 1000 };
  return keys;
}
// Firebase の ID トークンを確かめて中身を返す。だめなら null（hibiki/worker/ai-code.js と同じ確かめ方）
export async function tokenClaims(token, { fetchFn = fetch, now = Date.now(), project = FIREBASE_PROJECT } = {}) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 3) return null;
    const head = JSON.parse(new TextDecoder().decode(b64url(parts[0])));
    const body = JSON.parse(new TextDecoder().decode(b64url(parts[1])));
    if (head.alg !== "RS256" || !head.kid) return null;
    const jwk = (await googleKeys(fetchFn)).find((k) => k.kid === head.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true },
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
    if (!ok) return null;
    const t = Math.floor(now / 1000);
    const good = body.aud === project && body.iss === "https://securetoken.google.com/" + project &&
      typeof body.sub === "string" && body.sub.length > 0 && body.sub.length <= 128 &&
      typeof body.exp === "number" && body.exp > t && typeof body.iat === "number" && body.iat <= t + 60;
    return good ? body : null;
  } catch (e) {
    return null;
  }
}

const normEmail = (s) => String(s || "").trim().toLowerCase();

// 役割の一覧の形をそろえる（管理ページから来たものもここを通す）
export function cleanConfig(c) {
  const src = c && typeof c === "object" ? c : {};
  const roles = (Array.isArray(src.roles) ? src.roles : []).slice(0, MAX_ROLES).map((r) => ({
    name: String((r && r.name) || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 20),
    emails: [...new Set((Array.isArray(r && r.emails) ? r.emails : []).map(normEmail).filter((e) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e)))].slice(0, MAX_EMAILS),
    accounts: [...new Set((Array.isArray(r && r.accounts) ? r.accounts : []).map(String).filter((a) => a === "*" || /^[a-z0-9_-]{1,20}\|[A-Z]{1,4}$/.test(a)))].slice(0, MAX_ACCOUNTS),
    green: !!(r && r.green),
    level: r && r.level === "staff" ? "staff" : "admin",
  })).filter((r) => r.name);
  return { roles, codeOff: !!src.codeOff, baseAll: !!src.baseAll };
}

// トークンの中身から「誰か」を決める：{ owner, role } か null（役割なし）。members は会員管理で選んだ区分（board:grants）。
// 「役割と権限」の役割（名前つき）に入っている人は、そちらが先
export function whoIs(claims, config, members = []) {
  if (!claims) return null;
  if (claims.sub === OWNER_UID && claims.email_verified === true) return { owner: true, role: null };
  if (claims.email_verified !== true) return null;
  const mail = normEmail(claims.email);
  const role = mail && (config.roles || []).find((r) => r.emails.includes(mail));
  if (!role) return memberRole(claims, mail, members, config);
  if (role.level === "staff") return { owner: false, role: { ...role, accounts: [], green: false } };  // 関係者は押せない
  return { owner: false, role: config.baseAll ? { ...role, accounts: ["*"] } : role };
}

// 会員管理で区分を選んだ人の役割。管理者は担当プロジェクトの全SNS
function memberRole(claims, mail, members, config) {
  const g = mail && cleanGrants(members).find((x) => x.email === mail);
  if (!g || !g.level) return null;
  const name = String(claims.name || "").replace(/[\u0000-\u001f<>|]/g, "").trim().slice(0, 20) || (g.level === "admin" ? "管理者" : "関係者");
  const accounts = g.level !== "admin" ? [] : config.baseAll ? ["*"] : g.projects.flatMap((p) => ALL_SNS.map((s) => p + "|" + s));
  return { owner: false, role: { name, emails: [mail], accounts, green: false, level: g.level, projects: g.projects } };
}
// 管理者の担当プロジェクト（投稿管理の編集・ハイワークスの編集）。名前つきの役割は、押せるアカウントから
export function projectsOf(who) {
  if (!who) return [];
  if (who.owner) return [...PROJECTS];
  if (who.role.level === "staff") return [];
  return who.role.projects || PROJECTS.filter((p) => (who.role.accounts || []).some((a) => a === "*" || a.startsWith(p + "|")));
}

export const covers = (role, account) => !!role && (role.accounts.includes("*") || role.accounts.includes(account));

// 枠の鍵（チャンネル|日付|SNS|時刻）から「チャンネル|SNS」
export function accountOfSlot(slotKey) {
  const m = /^([a-z0-9_-]{1,20})\|\d{4}-\d{2}-\d{2}\|([A-Z]{1,4})\|\d{2}:\d{2}$/.exec(String(slotKey || ""));
  return m ? m[1] + "|" + m[2] : "";
}

// ボードからの書き込みを許すか。kind s（枠）と m（skip|・ok|・own| のメモ）だけ
export function allowWrite(who, kind, key) {
  if (!who) return false;
  if (who.owner) return true;
  if (kind === "s") return covers(who.role, accountOfSlot(key));
  if (kind === "m") {
    // need＝要対応（赤の点滅、2026-12-11）。担当の枠なら付け外しできる
    const m = /^(skip|ok|own|wip|post|need)\|(.+)$/.exec(String(key || ""));
    if (!m) return false;
    if (m[1] === "own") return false;                    // 担当の付け外しはオーナーだけ
    if (m[1] === "ok" && !who.role.green) return false;  // 確定（緑）は green の人だけ
    return covers(who.role, accountOfSlot(m[2]));
  }
  return false;
}

// 画面に返す自分の情報（ほかの人のメールは出さない）
// level は general（一般）・staff（関係者）・admin（管理者）・owner（オーナー）
export function meOf(who) {
  if (!who) return { owner: false, role: null, level: "general" };
  if (who.owner) return { owner: true, role: null, level: "owner" };
  const level = who.role.level === "staff" ? "staff" : "admin";
  return { owner: false, role: { name: who.role.name, accounts: who.role.accounts, green: who.role.green, level }, level };
}

// ===== 共有リンク（2026-12-08 remitech「共有機能をいれよう。リンクでアクセスしたら、関係者権限で Remitech 内ウェブにアクセスをもらうように」）=====
// オーナーが役割を選んでリンクを作る。リンクを開いた人が共通ログインすると、その人の確認ずみのメールがその役割に入る（＝関係者）。
// リンクの合言葉そのものは保存しない（sha256 だけ）。期限（日）と使える人数を付け、一覧から1件ずつ取り消せる。
// 入った人は「役割と権限」の役割のメールに出るので、外すときはそこから消す。
export const INVITE_DAYS = [1, 7, 30];
export const INVITE_USES = [1, 5, 20];
const MAX_INVITES = 50, KEEP_AFTER = 30 * 864e5;
const isHash = (h) => typeof h === "string" && /^[0-9a-f]{64}$/.test(h);

// 保存されている一覧の形をそろえる。期限・取り消しから30日過ぎたものは消す
export function cleanInvites(list, now = Date.now()) {
  return (Array.isArray(list) ? list : []).filter((v) => v && isHash(v.hash) && typeof v.exp === "number" && v.exp + KEEP_AFTER > now && !(v.revokedAt && v.revokedAt + KEEP_AFTER < now)).slice(-MAX_INVITES);
}
// 新しいリンク。だめなら { error }
export function makeInvite(input, cfg, hash, now = Date.now()) {
  const role = String((input && input.role) || "");
  const days = Number(input && input.days), uses = Number(input && input.uses);
  if (!isHash(hash)) return { error: "bad" };
  if (!(cfg.roles || []).some((r) => r.name === role)) return { error: "role" };
  if (!INVITE_DAYS.includes(days) || !INVITE_USES.includes(uses)) return { error: "bad" };
  return { invite: { id: hash.slice(0, 10), hash, role, created: now, exp: now + days * 864e5, max: uses, used: 0, joined: [], revokedAt: 0 } };
}
export function inviteState(v, now = Date.now()) {
  return v.revokedAt ? "revoked" : v.exp <= now ? "expired" : v.used >= v.max ? "full" : "open";
}
// オーナーに見せる形（合言葉の sha256 は出さない）
export const inviteView = (v, now = Date.now()) => ({ id: v.id, role: v.role, created: v.created, exp: v.exp, max: v.max, used: v.used, joined: v.joined || [], state: inviteState(v, now) });

// リンクで入る。claims は Firebase の中身。返すのは { error } か { cfg, invites, role, already }
export function joinInvite(cfg, invites, hash, claims, now = Date.now()) {
  if (!claims) return { error: "login" };
  if (claims.sub === OWNER_UID) return { error: "owner" };
  const mail = normEmail(claims.email);
  if (claims.email_verified !== true || !mail) return { error: "verify" };
  const v = (invites || []).find((x) => x.hash === hash);
  if (!v) return { error: "invalid" };
  const st = inviteState(v, now);
  if (st !== "open") return { error: st };
  const had = (cfg.roles || []).find((r) => r.emails.includes(mail));
  if (had) return { cfg, invites, role: had.name, level: had.level === "staff" ? "staff" : "admin", already: true };
  const idx = (cfg.roles || []).findIndex((r) => r.name === v.role);
  if (idx < 0) return { error: "role" };
  if (cfg.roles[idx].emails.length >= MAX_EMAILS) return { error: "full" };
  const roles = cfg.roles.map((r, i) => (i === idx ? { ...r, emails: [...r.emails, mail] } : r));
  const next = invites.map((x) => (x === v ? { ...x, used: x.used + 1, joined: [...(x.joined || []), { email: mail, at: now }] } : x));
  return { cfg: { ...cfg, roles }, invites: next, role: v.role, level: cfg.roles[idx].level === "staff" ? "staff" : "admin", already: false };
}

// ===== 組織図（2026-12-08 remitech「リミテクの組織図を作る。これは関係者のみ」）=====
// 名前・役職は公開リポジトリに置かない（人事の情報）。サーバーの board:org にだけ置き、関係者以上（オーナー・役割のある人）だけが読める。
// 書けるのはオーナーだけ（組織図のページの「編集」）。形は { sections:[{ name, boxes:[{ name, members:[{ name, pos }] }] }], updated }
//   sections の1つめはいちばん上（代表など）。box は部門・プロジェクトなど、members はその中の人と立場（総括・メンバーなど）
const ORG_SECTIONS = 6, ORG_BOXES = 40, ORG_MEMBERS = 20;
const orgText = (s, n) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
export function cleanOrg(o, now) {
  const src = o && typeof o === "object" ? o : {};
  const sections = (Array.isArray(src.sections) ? src.sections : []).slice(0, ORG_SECTIONS).map((s) => ({
    name: orgText(s && s.name, 20),
    boxes: (Array.isArray(s && s.boxes) ? s.boxes : []).slice(0, ORG_BOXES).map((b) => ({
      name: orgText(b && b.name, 40),
      members: (Array.isArray(b && b.members) ? b.members : []).slice(0, ORG_MEMBERS)
        .map((m) => ({ name: orgText(m && m.name, 20), pos: orgText(m && m.pos, 60) })).filter((m) => m.name),
    })).filter((b) => b.name),
  })).filter((s) => s.boxes.length);
  return { sections, updated: typeof now === "number" ? now : (typeof src.updated === "number" ? src.updated : 0) };
}

// ===== 会員ごとの閲覧権限（2026-12-29 remitech「レミテクページで会員管理に関するページを追加。今はオーナーである私のみ見られる非公開ページを見れる権限をあたえるため」）=====
// 人（確認ずみのメール）ごとに、区分（level：""＝一般・staff＝関係者・admin＝管理者）と担当プロジェクト（管理者だけ）を選ぶ。
// 区分ごとの権限（2026-12-29 remitech「ハイワークスは関係者でもみてよい。外部は予約見れない。共有リンクで見れるようにはできる。外部は一般ユーザーである。一般は投稿管理見れない」）：
//   一般＝KPI と予約管理の一般の画面だけ（同日「予約管理だけど、管理者ページと一般ページがあるので、一般は公開にして良い」）、関係者＝予約管理の社内の内容・投稿管理・タスク・ハイワークスを見る、管理者＝担当の予約と投稿管理を編集・HIYOKO 担当はハイワークスも編集
// pages は区分のほかに人ごとに足す「見る」だけの権限（いま画面で足せるのは AI記録）。書く・直す・会員管理は増えない。
// 置き場は board:grants = [{ email, level, projects, pages, at }]。付け外しはオーナーだけ（/board/members）。メールは公開リポジトリに入れない
//   posts＝投稿管理、ai＝AI記録、tasks＝タスク（いいね・フォローの分析も）、inquiries＝ハイワークス（お客さんの問い合わせ。タスクの中にあるので tasks も付く）
export const PAGES = ["posts", "ai", "tasks", "inquiries"];
export const PROJECTS = ["hiyoko", "nacha", "reel", "yuyu", "ret"];
const ALL_SNS = ["X", "IG", "IGS", "FB", "TT", "YT", "TG"];
const MAX_GRANTS = 300;
const okEmail = (e) => /^[^\s@<>]{1,64}@[^\s@<>]{1,190}\.[^\s@<>]{2,}$/.test(e);
export function cleanPages(list) {
  const on = new Set(Array.isArray(list) ? list : []);
  if (on.has("inquiries")) on.add("tasks");
  return PAGES.filter((p) => on.has(p));
}
export function cleanGrants(list) {
  const out = new Map();
  for (const g of Array.isArray(list) ? list : []) {
    const email = normEmail(g && g.email), pages = cleanPages(g && g.pages), level = g && (g.level === "staff" || g.level === "admin") ? g.level : "";
    const projects = level === "admin" ? PROJECTS.filter((p) => Array.isArray(g.projects) && g.projects.includes(p)) : [];
    if (okEmail(email) && (pages.length || level)) out.set(email, { email, level, projects, pages, at: typeof g.at === "number" ? g.at : 0 });
  }
  return [...out.values()].slice(0, MAX_GRANTS);
}
// 1人ぶんを入れかえる（区分が一般で pages も空なら外す）。level・projects を送らなければ前のまま。返すのは { error } か { grants }
export function setGrant(list, input, now = Date.now()) {
  const email = normEmail(input && input.email);
  if (!okEmail(email)) return { error: "email" };
  if (!Array.isArray(input.pages) || input.pages.some((p) => !PAGES.includes(p))) return { error: "pages" };
  const all = cleanGrants(list), old = all.find((g) => g.email === email) || {}, rest = all.filter((g) => g.email !== email);
  const level = input.level === undefined ? old.level || "" : input.level, projects = input.projects === undefined ? old.projects || [] : input.projects;
  if (!["", "staff", "admin"].includes(level)) return { error: "level" };
  if (!Array.isArray(projects) || projects.some((p) => !PROJECTS.includes(p))) return { error: "projects" };
  const next = cleanGrants([{ email, level, projects, pages: input.pages, at: now }]);
  if (next.length && rest.length >= MAX_GRANTS) return { error: "full" };
  return { grants: [...rest, ...next] };
}
// この人に付けた権限（確認ずみのメールだけ）
export function grantsOf(claims, list) {
  if (!claims || claims.email_verified !== true) return [];
  const email = normEmail(claims.email), g = email && cleanGrants(list).find((x) => x.email === email);
  return g ? g.pages : [];
}
// 開けるページ＝付けた権限＋区分（関係者以上は投稿管理・タスク・ハイワークス）。メニューの表示に使う
export const pagesOf = (who, granted) => (who && who.owner ? [...PAGES] : cleanPages([...granted, ...(who ? ["posts", "tasks", "inquiries"] : [])]));
// 予約の記録を、ログインなし・一般の人に返す形（予約管理の「一般」の画面）。出してよいものだけを選ぶ：予約の状態・行の形・休日。
// メモ・確認先のリンク・要対応・作業中・理由の文・担当の人の名前は出さない。memos に新しい種類を足しても、ここに書かなければ外には出ない
export function publicBook(book) {
  const memos = {}, blank = { ja: "", en: "", ko: "" };
  for (const [k, v] of Object.entries(book.memos || {})) {
    const kind = k.split("|")[0], s = String(v || "");
    if (kind === "skip") memos[k] = s.split(":")[0];
    else if (kind === "ok") memos[k] = s ? "owner:" + (s.match(/\d{4}-\d{2}-\d{2}$/) || [""])[0] : "";
    else if (kind === "post" || kind === "rowoff") memos[k] = s;
    else if (kind === "mat") memos[k] = s.replace(/^ai~/, "").split(":")[0];
  }
  const newSlots = Object.fromEntries(Object.entries(book.newSlots || {}).map(([k, v]) => [k, { ...Object.fromEntries(["date", "channel", "platform", "time", "label", "type", "scheduled", "reply", "skip"].filter((f) => v && f in v).map((f) => [f, v[f]])), owner: "", text: blank, note: blank, need: blank }]));
  const replies = Object.fromEntries(Object.entries(book.replies || {}).map(([k, v]) => [k, { st: (v && v.st) || "", memo: "" }]));
  return { holidays: book.holidays || {}, assignees: {}, slots: book.slots || {}, newSlots, telegram: book.telegram || {}, links: {}, labels: [], memos, replies, hideRows: book.hideRows || [], addRows: book.addRows || [] };
}
export const isSns = (name) => /^(x|ig|igs|fb|tt|yt|th|tg)-/.test(String(name || ""));
// /posts の文書のうち、付けた権限で読めるもの。投稿の企画・AI記録・いいねの記録が同じ口に入っているので、名前の頭で分ける
export function grantReads(granted, name) {
  const head = String(name || "").split("-")[0];
  if (isSns(name)) return granted.includes("posts");
  if (/^ai[a-z]*$/.test(head)) return granted.includes("ai");
  if (/^(likes|fcheck)$/.test(head)) return granted.includes("ai") || granted.includes("tasks");   // AI記録のページもこの2つを読む
  if (head === "lkrun") return granted.includes("tasks");
  return false;
}
