// Claude が暗号の記録を開く（2026-12-19）。AI用の箱（ai）を、共有フォルダの秘密カギで開いて平文の JSON を出す
// 使い方: node tools/unseal.mjs <name>            → private/<name>.json を開いて表示
//         node tools/unseal.mjs --all [出力フォルダ]  → AI用の箱がある記録をぜんぶ開き、フォルダに <name>.json で書く（なければ一覧だけ）
// カギ: 環境変数 HIBIKI_AI_KEY か /mnt/project-files/hibiki/private/ai-key.jwk。平文をリポジトリに書かない
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { openWith } from "./box.mjs";
const root = new URL("..", import.meta.url);
const keyPath = process.env.HIBIKI_AI_KEY || "/mnt/project-files/hibiki/private/ai-key.jwk";
const jwk = JSON.parse(readFileSync(keyPath, "utf8"));
const args = process.argv.slice(2);
async function open(name) {
  const box = JSON.parse(readFileSync(new URL(`private/${name}.json`, root), "utf8"));
  if (!box.ai) return null;
  return JSON.parse(await openWith(jwk, box.ai));
}
if (args[0] === "--all") {
  const names = readdirSync(new URL("private/", root)).filter((f) => f.endsWith(".json") && !f.endsWith(".pub.json")).map((f) => f.slice(0, -5));
  const dir = args[1];
  if (dir) mkdirSync(dir, { recursive: true });
  for (const n of names) {
    const v = await open(n).catch(() => undefined);
    console.log((v ? "✓ " : v === null ? "－ " : "✗ ") + n + (v === null ? "（AI用の箱なし）" : v === undefined ? "（開けない）" : ""));
    if (v && dir) writeFileSync(`${dir}/${n}.json`, JSON.stringify(v, null, 1) + "\n");
  }
} else if (args[0]) {
  const v = await open(args[0]);
  if (v === null) { console.error("AI用の箱がありません（node tools/seal.mjs <平文> <name> --add-ai で足す）"); process.exit(2); }
  console.log(JSON.stringify(v, null, 1));
} else { console.error("usage: node tools/unseal.mjs <name> | --all [dir]"); process.exit(1); }
