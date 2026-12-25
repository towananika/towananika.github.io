// ファイル（PDF・写真・文書）をまとめて暗号にして private/ に置く（2026-12-25）
// 使い方: node tools/seal-files.mjs <平文のフォルダ> <name> [見出しのJSON]     → private/<name>.json（目次）と private/<name>/000.bin …（中身）
//         node tools/seal-files.mjs --open <name> <出力フォルダ>               → AI用のカギで開いて書き出す（カギの場所は unseal.mjs と同じ）
// しくみ: 全部のファイルを1本につなぎ、2MiB ごとに切って、その回だけのカギ（AES-GCM 256）で暗号にする。最後の1つは 0 で埋めて同じ大きさにする。
//   ファイル名・大きさ・その回だけのカギは、目次に入れて box.mjs の箱（本人用＋AI用）で暗号にする。外から見えるのは、同じ大きさの .bin の数だけ。
//   .bin の形: iv 12バイト + 暗号文 + 確認用16バイト。何番目かを AAD に入れるので、入れかえると開かない。
// 平文のフォルダはリポジトリの外に置く。書いたあと、置いた .bin を読み直して全ファイルの SHA-256 を平文とくらべ、合わなければ失敗にする。
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join, relative, resolve, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { sealTo, openWith } from "./box.mjs";

const SIZE = 2 * 1024 * 1024;
const root = fileURLToPath(new URL("..", import.meta.url));
const { subtle } = globalThis.crypto;
const sha = (b) => createHash("sha256").update(b).digest("hex");
const aad = (name, i) => new TextEncoder().encode(`${name}/${i}`);
const binPath = (name, i) => join(root, "private", name, String(i).padStart(3, "0") + ".bin");

async function readAll(name, index) {
  const key = await subtle.importKey("raw", Buffer.from(index.key, "base64"), "AES-GCM", false, ["decrypt"]);
  const parts = [];
  for (let i = 0; i < index.chunks; i++) {
    const b = readFileSync(binPath(name, i));
    parts.push(Buffer.from(await subtle.decrypt({ name: "AES-GCM", iv: b.subarray(0, 12), additionalData: aad(name, i) }, key, b.subarray(12))));
  }
  return Buffer.concat(parts);
}

const args = process.argv.slice(2);
if (args[0] === "--open") {
  const [, name, out] = args;
  if (!name || !out) { console.error("usage: node tools/seal-files.mjs --open <name> <dir>"); process.exit(1); }
  const jwk = JSON.parse(readFileSync(process.env.HIBIKI_AI_KEY || "/mnt/project-files/hibiki/private/ai-key.jwk", "utf8"));
  const index = JSON.parse(await openWith(jwk, JSON.parse(readFileSync(join(root, "private", name + ".json"), "utf8")).ai));
  const all = await readAll(name, index), base = resolve(out);
  for (const f of index.files) {
    const to = resolve(base, f.path);
    if (!to.startsWith(base + sep)) throw new Error("出力フォルダの外を指しています");
    const b = all.subarray(f.at, f.at + f.size);
    if (sha(b) !== f.sha256) throw new Error("中身が合いません");
    mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, b);
  }
  console.log(`開いた: ${index.files.length} 件`);
  process.exit(0);
}

const [src, name, metaPath] = args;
if (!src || !/^[a-z0-9-]+$/.test(name || "")) { console.error("usage: node tools/seal-files.mjs <folder> <name> [meta.json]"); process.exit(1); }
const srcDir = resolve(src);
if (!relative(resolve(root, ".."), srcDir).startsWith("..")) { console.error("平文のフォルダがリポジトリの中にあります。外に置いてください"); process.exit(1); }

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : e.isFile() ? [join(d, e.name)] : []);
const files = [], parts = [], seen = new Map();
let at = 0;
for (const p of walk(srcDir).sort()) {
  const b = readFileSync(p), h = sha(b);
  if (!seen.has(h)) { seen.set(h, at); parts.push(b); at += b.length; }   // 同じ中身は1回だけ入れる
  files.push({ path: relative(srcDir, p).split(sep).join("/"), size: b.length, at: seen.get(h), sha256: h });
}
const plain = Buffer.concat([...parts, Buffer.alloc((SIZE - (at % SIZE)) % SIZE)]);
const raw = crypto.getRandomValues(new Uint8Array(32));
const index = { ...(metaPath ? JSON.parse(readFileSync(metaPath, "utf8")) : {}), v: 1, chunk: SIZE, chunks: plain.length / SIZE, key: Buffer.from(raw).toString("base64"), files };

const dir = join(root, "private", name);
if (existsSync(dir)) rmSync(dir, { recursive: true });
mkdirSync(dir, { recursive: true });
const key = await subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
for (let i = 0; i < index.chunks; i++) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad(name, i) }, key, plain.subarray(i * SIZE, (i + 1) * SIZE));
  writeFileSync(binPath(name, i), Buffer.concat([iv, Buffer.from(ct)]));
}
const pub = (f) => JSON.parse(readFileSync(join(root, "private", f), "utf8"));
const text = JSON.stringify(index);
writeFileSync(join(root, "private", name + ".json"), JSON.stringify({ v: 1, ...(await sealTo(pub("owner.pub.json"), text)), ai: await sealTo(pub("ai.pub.json"), text) }) + "\n");

const back = await readAll(name, index);
for (const f of files) if (sha(back.subarray(f.at, f.at + f.size)) !== f.sha256) { console.error("読み直したら中身が合いません"); process.exit(1); }
console.log(`sealed private/${name}: ${files.length} 件（中身のちがうもの ${seen.size} 件）、.bin ${index.chunks} 個。読み直して全件一致`);
