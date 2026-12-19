// 暗号の箱（ECDH P-256 → AES-GCM 256）。seal.mjs と unseal.mjs が使う（2026-12-19）
// 箱の形: { v:1, epk, iv, ct }（本人のカギで開く。ページの sync.js が開く形）＋ ai: { epk, iv, ct }（AI用のカギで開く）
const { subtle } = globalThis.crypto;
const b64 = (b) => Buffer.from(b).toString("base64");
const unb64 = (s) => new Uint8Array(Buffer.from(s, "base64"));

// pub = { x, y }。平文の文字列を、その公開カギだけが開ける箱にする
export async function sealTo(pub, text) {
  const to = await subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: pub.x, y: pub.y }, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const eph = await subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]);
  const key = await subtle.deriveKey({ name: "ECDH", public: to }, eph.privateKey, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text));
  const epk = await subtle.exportKey("jwk", eph.publicKey);
  return { epk: { kty: "EC", crv: "P-256", x: epk.x, y: epk.y }, iv: b64(iv), ct: b64(ct) };
}

// jwk = 秘密カギ { kty, crv, x, y, d }。box = { epk, iv, ct } → 平文の文字列
export async function openWith(jwk, box) {
  const me = await subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: jwk.x, y: jwk.y, d: jwk.d }, { name: "ECDH", namedCurve: "P-256" }, false, ["deriveKey"]);
  const from = await subtle.importKey("jwk", box.epk, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const key = await subtle.deriveKey({ name: "ECDH", public: from }, me, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const pt = await subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv) }, key, unb64(box.ct));
  return new TextDecoder().decode(pt);
}
