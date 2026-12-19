// 個人ページの中身を暗号にして private/<name>.json に置く（2026-10-09）
// 使い方: node tools/seal.mjs <平文のJSON> <name>
//         node tools/seal.mjs <平文のJSON> <name> --add-ai   いまの本人用の箱はそのままにして、AI用の箱だけ足す・作り直す
// 平文はリポジトリに置かない（/mnt/project-files/hibiki/private/ に置く）。
// 箱は2つ（2026-12-19 ひびき「AIのモバイルでもアクセスできるように暗号化のシステムを改善したい」→ カードで「AI用のカギを足す」）:
//   ① 本人のカギ private/owner.pub.json → ログインした端末だけが開く（ページの sync.js が読む形。いままでと同じ）
//   ② AI用のカギ private/ai.pub.json → 秘密カギは共有フォルダ hibiki/private/ai-key.jwk。Claude は tools/unseal.mjs で開く
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { sealTo } from "./box.mjs";
const [src, name, flag] = process.argv.slice(2);
if (!src || !/^[a-z0-9-]+$/.test(name || "")) { console.error("usage: node tools/seal.mjs <plain.json> <name> [--add-ai]"); process.exit(1); }
const root = new URL("..", import.meta.url);
const read = (p) => JSON.parse(readFileSync(new URL(p, root), "utf8"));
const plain = JSON.stringify(JSON.parse(readFileSync(src, "utf8")));
const out = new URL(`private/${name}.json`, root);
let box;
if (flag === "--add-ai") {
  if (!existsSync(out)) { console.error(`private/${name}.json がありません`); process.exit(1); }
  const old = JSON.parse(readFileSync(out, "utf8"));
  box = { v: 1, epk: old.epk, iv: old.iv, ct: old.ct };
} else {
  box = { v: 1, ...(await sealTo(read("private/owner.pub.json"), plain)) };
}
box.ai = await sealTo(read("private/ai.pub.json"), plain);
writeFileSync(out, JSON.stringify(box) + "\n");
console.log(`sealed private/${name}.json` + (flag === "--add-ai" ? "（AI用の箱を足した）" : ""));
