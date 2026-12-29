// 内側のページを暗号化して、入れ物（中身のないHTML）に替える。元は共有フォルダにだけ置き、このリポジトリには置かない。
// 使い方: node lock/build.mjs <元のフォルダ> <サイト>
//   <元のフォルダ>/<サイト>/…      リポジトリと同じ形のフォルダ。.html は1枚ずつ入れ物になる。同じフォルダの html 以外のファイルは、そのページのデータとして暗号化する
//   <元のフォルダ>/keys.json       { サイト: { member, admin } }（64けた。オーナーの鍵から作ったもの）
//   <元のフォルダ>/levels.json     { サイト: { "管理者だけのフォルダ/": "admin" } } なければ関係者以上
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from 'node:fs';
import { webcrypto as C, createHmac } from 'node:crypto';
import { posix as path } from 'node:path';
const [SRC, site] = process.argv.slice(2); if (!SRC || !/^[a-z][a-z0-9-]+$/.test(site || '')) { console.error('元のフォルダと、サイトの名前が要ります'); process.exit(2); }
const json = f => JSON.parse(readFileSync(f, 'utf8')), K = json(`${SRC}/keys.json`)[site], LV = existsSync(`${SRC}/levels.json`) ? json(`${SRC}/levels.json`)[site] || {} : {};
const S = `${SRC}/${site}`, R = new URL(`../${site}/`, import.meta.url).pathname, E = `${R}enc`, te = new TextEncoder(); mkdirSync(E, { recursive: true });
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
const all = walk(S).map(f => f.slice(S.length + 1)).sort(), used = new Set(); let fresh = 0;
const levelOf = f => LV[Object.keys(LV).filter(p => f.startsWith(p)).sort((a, b) => b.length - a.length)[0]] || 'member';
const seal = async (lv, f, data) => {
  const n = createHmac('sha256', K[lv]).update(f).digest('hex').slice(0, 20), at = `${E}/${n}.bin`, key = await C.subtle.importKey('raw', Buffer.from(K[lv], 'hex'), 'AES-GCM', false, ['encrypt', 'decrypt']), extra = { name: 'AES-GCM', additionalData: te.encode(n) };
  used.add(n + '.bin');
  // 中身が同じなら、前の暗号文をそのまま使う（履歴をふやさない）
  if (existsSync(at)) { const b = readFileSync(at); try { if (Buffer.from(await C.subtle.decrypt({ ...extra, iv: b.subarray(0, 12) }, key, b.subarray(12))).equals(Buffer.from(data))) return n; } catch (e) {} }
  const iv = C.getRandomValues(new Uint8Array(12)); fresh++; writeFileSync(at, Buffer.concat([iv, Buffer.from(await C.subtle.encrypt({ ...extra, iv }, key, Buffer.from(data)))])); return n;
};
let pages = 0;
for (const f of all.filter(f => f.endsWith('.html'))) {
  const lv = levelOf(f), here = path.dirname(f), files = {};
  for (const d of all) if (path.dirname(d) === here && !d.endsWith('.html')) files[path.basename(d)] = await seal(lv, d, readFileSync(`${S}/${d}`));
  const n = await seal(lv, f, JSON.stringify({ html: readFileSync(`${S}/${f}`, 'utf8'), files })); pages++;
  mkdirSync(path.dirname(R + f), { recursive: true });
  writeFileSync(R + f, `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>とわなにか</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="stylesheet" href="/lock/lock.css?v=1"><link rel="preconnect" href="https://hibiki-sync.jaykim-can.workers.dev" crossorigin></head>
<body><main><div data-tri-account></div><h1>読みこんでいます</h1><p id="s" role="status"></p><noscript><p>JavaScriptを使える設定にしてください。</p></noscript></main><script src="/lock/lock.js?v=1" data-site="${site}" data-n="${n}"></script></body></html>
`);
}
for (const f of all) if (!f.endsWith('.html') && existsSync(R + f)) { rmSync(R + f); console.log('平文を消した: ' + f); }
for (const f of readdirSync(E)) if (!used.has(f)) rmSync(`${E}/${f}`);
console.log(`${site}: ページ ${pages}、暗号文 ${used.size}（新しくしたもの ${fresh}）`);
