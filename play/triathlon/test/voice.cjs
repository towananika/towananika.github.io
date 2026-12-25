// 声が、せりふに合わせて鳴り、消せるか（スマホ幅）。使い方：node test/voice.cjs
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '../../..');
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); });
(async () => {
  await new Promise((r) => srv.listen(0, r)); const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await (await br.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(), err = []; let bad = 0;
  const ok = (n, v, x) => { console.log(v ? 'OK' : 'NG', n, x == null ? '' : x); if (!v) bad++; }; p.on('pageerror', (e) => err.push(e.message)); p.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) err.push(r.status() + ' ' + r.url()); });
  const talking = (ms) => p.waitForFunction(() => __tri.vo && __tri.vo.talking, null, { timeout: ms }).then(() => true, () => false), next = async () => { await p.waitForTimeout(230); await p.click('#talk'); }, text = () => p.innerText('#talk span');
  await p.goto(`http://127.0.0.1:${srv.address().port}/play/triathlon/index.html?still`); await p.waitForFunction('window.__tri', null, { timeout: 60000 });
  ok('題の画面に、声のボタンがある', (await p.innerText('#vo')) === '声あり'); await p.click('#go'); await p.click('#pgo'); ok('相手の行では、鳴らない', !(await talking(700)), await text());
  await next(); ok('主役の行で鳴る', await talking(8000), await text()); await next(); ok('次の行へ進むと止まる', !(await p.evaluate(() => __tri.vo.talking)), await text());
  for (let i = 0; i < 20 && await p.isVisible('#talk'); i++) await next(); await p.waitForFunction(() => { __tri.tick(1 / 60); return __tri.mode === 'play'; }); 
  const said = await p.evaluate(() => { const t = []; for (let i = 0; i < 1200; i++) { __tri.tick(1 / 60); const s = document.getElementById('say').textContent; if (t[t.length - 1] !== s) t.push(s); } return t; }); ok('ひとりごとの文に、音がある', said.some((s) => s) && await p.evaluate((t) => t.some((s) => __tri.vo.has('nagi', s)), said), said.join(' / '));
  await p.click('#back'); await p.click('#card button:has-text("声を消す")'); ok('行き先の札から、声だけ消せる', await p.evaluate(() => !__tri.vo.on && __tri.snd.on)); await p.click('#card button:has-text("声を出す")'); ok('もう一度押すと、もどる', await p.evaluate(() => __tri.vo.on)); await p.click('#card button.main');
  ok('音を消すと、声も消える', await p.evaluate(() => { document.getElementById('snd').click(); const a = !__tri.vo.on; document.getElementById('snd').click(); return a && __tri.vo.on; }));
  ok('エラー0', !err.length, err.slice(0, 3).join(' | ')); await br.close(); srv.close(); console.log(bad ? `NG ${bad}件` : '声は全部OK'); process.exit(bad ? 1 : 0);
})();
