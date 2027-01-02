// 画面の確かめ： node play/triathlon/test/page.cjs [撮った絵を置く所]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '../../..'), dir = process.argv[2] || '/tmp/tri';
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', json: 'application/json' };
(async () => {
  fs.mkdirSync(dir, { recursive: true }); const miss = [];
  const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { if (e) { miss.push(q.url); r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': (MIME[f.split('.').pop()] || 'application/octet-stream') + ';charset=utf-8' }); r.end(b); }); });
  await new Promise((r) => srv.listen(0, r)); const base = 'http://127.0.0.1:' + srv.address().port, br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let bad = 0;
  const ck = (n, ok) => { if (!ok) bad++; console.log((ok ? '✓ ' : '✗ ') + n); };
  await Promise.all([['m', 390, 844], ['pc', 1280, 800]].map(async ([name, w, h]) => {
    const p = await br.newPage({ viewport: { width: w, height: h } }), err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => { if (/warn|error/.test(m.type()) && /地図/.test(m.text())) err.push(m.text()); });
    await p.goto(base + '/play/triathlon/'); await p.waitForTimeout(800); await p.screenshot({ path: `${dir}/${name}-1.png` });
    await p.click('#start'); await p.waitForFunction('TRI_MAP.ready||TRI_MAP.fail', null, { timeout: 120000 }); ck(name + ' 地図が出る', await p.evaluate('TRI_MAP.ready')); await p.waitForTimeout(6000); await p.screenshot({ path: `${dir}/${name}-2.png` });
    const say = async (t) => { await p.fill('#say', t); await p.press('#say', 'Enter'); await p.waitForTimeout(500); };
    await say('テントから広場まで、まっすぐな道を作ろう'); await p.screenshot({ path: `${dir}/${name}-3.png` }); ck(name + ' 反対が出る', await p.locator('.con').count() === 1);
    await say('曲がる道にして'); await p.click('#ok'); await p.click('#pace [value=stop]'); await p.waitForTimeout(1500); await p.screenshot({ path: `${dir}/${name}-3b.png` }); await p.click('#pace [value=fast]'); await p.waitForTimeout(9000); await p.screenshot({ path: `${dir}/${name}-4.png` });
    await p.click('#pace [value=stop]'); for (const t of ['坂の途中にベンチがほしい', 'うん', '川べりに市場を作ろう', 'うん', '高い所に家を建てよう', 'うん']) await say(t); await p.waitForTimeout(6000); ck(name + ' 3つの仕事がならぶ', await p.locator('#works li:not(.axis)').count() === 3); await p.screenshot({ path: `${dir}/${name}-40.png` }); await say('進めて'); await say('進めて'); await p.waitForTimeout(6000); await p.click('#pace [value=fast]'); for (const i of [1, 2, 3]) { await p.waitForTimeout(3000); await p.screenshot({ path: `${dir}/${name}-4${i}.png` }); } await p.waitForTimeout(9000); await p.screenshot({ path: `${dir}/${name}-5.png` });
    const n = await p.evaluate(() => JSON.parse(localStorage.getItem('tri-town-v1')).built.length); ck(name + ' 4つできた ' + n, n === 4);
    await p.click('#menu'); await p.waitForTimeout(300); await p.screenshot({ path: `${dir}/${name}-6.png` }); await p.reload(); await p.waitForTimeout(600); ck(name + ' 続きから', await p.textContent('#start') === '続きから'); await p.click('#start'); ck(name + ' 会話が残る', await p.locator('#log li').count() > 5);
    ck(name + ' 横はみ出しなし', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); ck(name + ' エラーなし ' + err.join(' / '), !err.length); await p.close();
  }));
  const p = await br.newPage(); for (const [a, b] of [['who/en/?x=1#y', '/play/yoru/who/en/?x=1#y'], ['first.html', '/play/yoru/first.html'], ['about/', '/play/yoru/about/']]) { await p.goto(base + '/play/triathlon/' + a, { waitUntil: 'commit' }); await p.waitForURL(base + b, { waitUntil: 'commit' }); ck('前のリンク ' + a, true); }
  await p.goto(base + '/play/yoru/?still&title'); ck('よるの灯が動く', await p.waitForFunction('window.__tri', null, { timeout: 90000 }).then(() => true, () => false));
  ck('404なし ' + [...new Set(miss)].join(' '), !miss.filter((u) => !/favicon/.test(u)).length); await br.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
