// 読み込み中の骨組み（/skeleton.js）の「主な画面の形」を作りなおす（2026-12-11）。この端末でまだ開いていない画面に使う。
// 使い方（リポジトリのルートで）: node .claude/skills/check-page/skel-defaults.mjs [univ|remitech]
// スマホ幅 390px と PC幅 1280px で開き、TwSkel.measure() の結果を <サイト>/skel/<画面>@m.json・@w.json に書く。
// 外のサイトは止める。サーバー（予約・タスク）は空の答えにする（本物のデータは使わない・書かない）
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = await import('playwright')); }
const root = resolve('.');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/json' };
const server = createServer(async (req, res) => { let f = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!f.startsWith(root)) { res.writeHead(403); return res.end(); } try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch {} try { const b = await readFile(f); res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' }); res.end(b); } catch { res.writeHead(404); res.end(); } });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const STUDENT = { lang: 'la', grade: { la: 1 } };   // とわな大学：1年1学期の学生（科目を確定してから撮る）
const SITES = {
  univ: {
    slug: k => k.replace(/^\/univ\//, '').replace(/[^a-z0-9@]+/gi, '_').replace(/^@/, 'top@'),
    pages: [
      ['/univ/', '/univ/'], ['/univ/about/', '/univ/about/'], ['/univ/academics/', '/univ/academics/'], ['/univ/admissions/', '/univ/admissions/'],
      ['/univ/students/', '/univ/students/'], ['/univ/news/', '/univ/news/'],
      ['/univ/learn/#home', '/univ/learn/#home', 1], ['/univ/learn/#register', '/univ/learn/#register', 1], ['/univ/learn/#transcript', '/univ/learn/#transcript', 1],
      ['/univ/learn/#mypage', '/univ/learn/#mypage', 1]
    ]
  },
  remitech: {
    slug: k => k.replace(/^\/remitech\//, '').replace(/[^a-z0-9@]+/gi, '_').replace(/^@/, 'top@'),
    pages: [['/remitech/', '/remitech/'], ['/remitech/owner/board/', '/remitech/owner/board/'], ['/remitech/owner/followers/', '/remitech/owner/followers/']]
  }
};
const want = process.argv[2];
const browser = await chromium.launch();
let student = null;
for (const [site, S] of Object.entries(SITES)) {
  if (want && want !== site) continue;
  await mkdir(join(root, site, 'skel'), { recursive: true });
  for (const [path, key, enrolled] of S.pages) for (const W of [390, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: W, height: W < 700 ? 844 : 800 } });
    await ctx.route(u => !u.href.startsWith(base), r => {
      const u = r.request().url();
      if (/workers\.dev\/(book|chores)/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ slots: {}, memos: {}, done: {} }) });
      return r.abort();
    });
    if (enrolled) {
      if (!student) {   // 科目を確定した学生の記録を1回だけ作る
        const p = await ctx.newPage();
        await p.addInitScript(s => { if (!localStorage.getItem('towana-lang-v1')) localStorage.setItem('towana-lang-v1', s); }, JSON.stringify(STUDENT));
        await p.goto(base + '/univ/learn/#register', { waitUntil: 'load' }); await p.waitForTimeout(2500);
        const b = p.locator('button', { hasText: /^(Confirm|確定)/ }).last(); if (await b.count()) { await b.click(); await p.waitForTimeout(800); }
        const ok = p.locator('button', { hasText: /^(Confirm|確定|OK|はい|Yes)/ }); if (await ok.count()) { await ok.last().click().catch(() => {}); await p.waitForTimeout(800); }
        student = await p.evaluate(() => localStorage.getItem('towana-lang-v1'));
        await p.close();
      }
      await ctx.addInitScript(s => { localStorage.setItem('towana-lang-v1', s); }, student);
    }
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(3000);
    const d = await page.evaluate(() => { const x = document.getElementById('tw-skel'); if (x) x.remove(); return window.TwSkel ? TwSkel.measure(false) : null; });
    const k = key + (W < 700 ? '@m' : '@w'), at = new URL(page.url());
    if (at.pathname + at.hash !== key) { console.log('×', k, '（別の画面へ移った：' + at.pathname + at.hash + '）'); await ctx.close(); continue; }
    if (!d) { console.log('×', k, '（TwSkel なし）'); await ctx.close(); continue; }
    await writeFile(join(root, site, 'skel', S.slug(k) + '.json'), JSON.stringify(d));
    console.log('✓', k, d.b.length + '個', JSON.stringify(d).length + 'B', new URL(page.url()).pathname + new URL(page.url()).hash);
    await ctx.close();
  }
}
await browser.close(); server.close();
