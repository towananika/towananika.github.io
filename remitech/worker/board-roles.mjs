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
// - 未ログインの人はボードからは書けない（ハブの予約タブは今までどおり編集用パスワードで書く。codeOff:true でそれも止める）

export const OWNER_UID = "3wzoIaBNjLf9x0BW3HRUcqOHCAG2";
export const FIREBASE_PROJECT = "triathlon-dcb18";
const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const MAX_ROLES = 20, MAX_EMAILS = 5, MAX_ACCOUNTS = 60;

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
  })).filter((r) => r.name);
  return { roles, codeOff: !!src.codeOff, baseAll: !!src.baseAll };
}

// トークンの中身から「誰か」を決める：{ owner, role } か null（役割なし）
export function whoIs(claims, config) {
  if (!claims) return null;
  if (claims.sub === OWNER_UID && claims.email_verified === true) return { owner: true, role: null };
  if (claims.email_verified !== true) return null;
  const mail = normEmail(claims.email);
  const role = mail && (config.roles || []).find((r) => r.emails.includes(mail));
  if (!role) return null;
  return { owner: false, role: config.baseAll ? { ...role, accounts: ["*"] } : role };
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
    const m = /^(skip|ok|own)\|(.+)$/.exec(String(key || ""));
    if (!m) return false;
    if (m[1] === "own") return false;                    // 担当の付け外しはオーナーだけ
    if (m[1] === "ok" && !who.role.green) return false;  // 確定（緑）は green の人だけ
    return covers(who.role, accountOfSlot(m[2]));
  }
  return false;
}

// 画面に返す自分の情報（ほかの人のメールは出さない）
export function meOf(who) {
  if (!who) return { owner: false, role: null };
  if (who.owner) return { owner: true, role: null };
  return { owner: false, role: { name: who.role.name, accounts: who.role.accounts, green: who.role.green } };
}
