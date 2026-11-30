// 月の下書き md（게시물_드래프트_YYYY-MM_vX.Y.md）から投稿の部分だけを取り出し、admin/data/YYYY-MM.md に書く。
// 使い方（yuyu/ で）: node tools/import-draft.cjs <下書き.md のパス>  → そのあと python3 tools/build.py
// 下書きの全文はリポジトリに入れない（ログイン情報や運用メモが入っているため）。ここを通すと投稿日・画像の行・文・絵のプロンプトだけが残る。
const fs = require('node:fs'), path = require('node:path');
const P = require('../admin/posts.js');
const src = process.argv[2];
if (!src) { console.error('使い方: node tools/import-draft.cjs <下書き.md>'); process.exit(1); }
const d = P.parsePosts(fs.readFileSync(src, 'utf8'));
if (!d.posts.length) { console.error('「## 📋 ○월 게시 목록」が見つかりません'); process.exit(1); }
const out = path.join(__dirname, '..', 'admin', 'data', `${d.year}-${String(d.month).padStart(2, '0')}.md`);
fs.writeFileSync(out, P.toMd(d) + '\n');
console.log(`${path.relative(process.cwd(), out)}: ${d.posts.length}本（絵のプロンプト ${d.posts.filter(p => p.prompt).length}）`);
