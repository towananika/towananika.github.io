// ページを開いて、スクリーンショットとエラーを確かめる。
// 使い方（リポジトリのルートで）: node .claude/skills/check-page/shot.mjs <パス> [--wide] [--full] [--nosync] [--out=/tmp/x.png]
//   <パス> 例: hibiki/invest/ 、univ/index.html#courses
//   --wide   PC幅（1280px）。ない時はスマホ幅（390px）
//   --full   ページ全体を撮る
//   --nosync sync.js を空にする（hibiki のログインなしで中身を見る）
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }

const args = process.argv.slice(2);
const target = (args.find(a => !a.startsWith('--')) || '').replace(/^\//, '');
if (!target) { console.error('パスを指定してください（例: hibiki/invest/）'); process.exit(2); }
const wide = args.includes('--wide'), full = args.includes('--full'), nosync = args.includes('--nosync');
const out = (args.find(a => a.startsWith('--out=')) || '').slice(6) || `/tmp/check-${target.replace(/[^\w.-]+/g, '_') || 'top'}${wide ? '-wide' : ''}.png`;

const root = resolve('.');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch {}
  try { const b = await readFile(f); res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: wide ? { width: 1280, height: 800 } : { width: 390, height: 844 }, deviceScaleFactor: 1 });
const problems = [];
page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
page.on('pageerror', e => problems.push('JSエラー: ' + e.message));
page.on('response', r => { const u = r.url(); if (r.status() >= 400 && u.startsWith(base)) problems.push(`${r.status()}: /${u.slice(base.length)}`); });
if (nosync) await page.route('**/sync.js', r => r.fulfill({ contentType: 'text/javascript', body: 'window.HB_PUBLIC=true;' }));
// 外のサイト（CDN・API）は待たない
await page.route(u => !u.href.startsWith(base) && !u.href.startsWith('data:'), r => r.abort());

await page.goto(base + target, { waitUntil: 'load', timeout: 20000 }).catch(e => problems.push('開けない: ' + e.message));
await page.waitForTimeout(800);
const info = await page.evaluate(() => ({ title: document.title, h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, vw: innerWidth, text: (document.body?.innerText || '').trim().slice(0, 200) }));
await page.screenshot({ path: out, fullPage: full });
await browser.close(); server.close();

console.log(`ページ: /${target}\nタイトル: ${info.title}\n高さ: ${info.h}px` + (info.w > info.vw ? `\n⚠ 横にはみ出し: 幅 ${info.w}px（画面 ${info.vw}px）` : ''));
console.log(`はじめの文字: ${info.text.replace(/\s+/g, ' ')}`);
const real = [...new Set(problems)].filter(p => !/ERR_FAILED|ERR_ABORTED|net::/.test(p));
console.log(real.length ? `⚠ 問題 ${real.length} 件:\n- ` + real.join('\n- ') : '問題なし（外のサイトへの通信は止めて確かめている）');
console.log(`スクリーンショット: ${out}`);
