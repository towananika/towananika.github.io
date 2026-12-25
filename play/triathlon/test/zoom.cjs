// 寄る・引くの確かめ：node test/zoom.cjs [絵の置き場]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '../../..'), out = process.argv[2]; let bad = 0;
const ok = (n, v, x) => { if (!v) bad++; console.log(v ? 'OK' : 'NG', n, x === undefined ? '' : JSON.stringify(x)); };
(async () => {
  const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript' }, sv = http.createServer((q, s) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); }); await new Promise((r) => sv.listen(0, r));
  const br = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [n, o] of [['pc', { viewport: { width: 1280, height: 720 } }], ['sp', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]]) {
    const cx = await br.newContext({ locale: 'ja-JP', ...o }), p = await cx.newPage(), W = o.viewport.width, H = o.viewport.height; let errs = 0; p.on('pageerror', (e) => { errs++; console.log(e.message); });
    await p.goto(`http://localhost:${sv.address().port}/play/triathlon/index.html?still&title`); await p.waitForFunction('window.__tri', null, { timeout: 120000 });
    const step = (k = 40) => p.evaluate((k) => { for (let i = 0; i < k; i++) __tri.tick(1 / 60); __tri.draw(1 / 60); }, k), shot = async (k) => { await step(2); if (out) await p.screenshot({ path: `${out}/${n}-${k}.png` }); }, calm = () => p.waitForTimeout(1100);
    // 顔が、画面のどこにあるか（−1〜1）と、目までの距離
    const see = () => p.evaluate(() => { const T = __tri, h = T.V.cam.position.clone(), b = T.G.b, f = T.C.head, v = h.clone().set(b.x + f[0], T.C.y + f[1], b.z + f[2]), d = v.distanceTo(h); v.project(T.V.cam); return { x: +v.x.toFixed(2), y: +v.y.toFixed(2), d: +d.toFixed(2), z: +T.C.zoom.toFixed(3) }; });
    const cdp = o.hasTouch ? await cx.newCDPSession(p) : null, touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([id, x, y]) => ({ id, x, y })) });
    const move = async (dir, k, x = W * 0.7) => { if (!cdp) { await p.mouse.move(x, H / 2); for (let i = 0; i < k; i++) { await p.mouse.wheel(0, dir * 100); await p.waitForTimeout(60); } } else { const a = dir < 0 ? 40 : 40 + k * 14, b = dir < 0 ? 40 + k * 14 : 40; await touch('touchStart', [[1, W / 2, H * 0.4 - a / 2]]); await touch('touchStart', [[1, W / 2, H * 0.4 - a / 2], [2, W / 2, H * 0.4 + a / 2]]); for (let i = 1; i <= 12; i++) { const d = a + (b - a) * i / 12; await touch('touchMove', [[1, W / 2, H * 0.4 - d / 2], [2, W / 2, H * 0.4 + d / 2]]); } await touch('touchEnd', []); } await calm(); };
    const home = async () => { if (!(await p.getByText('もとの距離').isVisible())) await move(-1, 1); await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent === 'もとの距離').click()); }; // 遅い機械では、撮る間にボタンが消えるので
    // 題：文のスクロールは、ふつうに動く
    if (!cdp) { const z = await p.evaluate(() => __tri.C.zoom); await p.mouse.move(300, 400); await p.mouse.wheel(0, 300); await calm(); ok(n + ' 題では動かない', z === await p.evaluate(() => __tri.C.zoom)); }
    // 選ぶ画面
    await p.evaluate(() => __tri.pick()); await step(); await move(-1, 9); const chip = await p.getByText('もとの距離').isVisible(); await step(); await shot('pick-near'); ok(n + ' 選ぶ画面で寄れる', await p.evaluate(() => { const c = __tri.V.cam; return c.position.z < 3; }), await p.evaluate(() => +__tri.V.cam.position.z.toFixed(2)));
    ok(n + ' 戻すボタンが出る', chip); await home(); await calm(); await step(); await shot('pick-back'); if (!cdp) { const a = await p.evaluate(() => __tri.V.cam.position.z); await move(-1, 4, 200); await step(); ok(n + ' 文の上では動かない', Math.abs(a - await p.evaluate(() => __tri.V.cam.position.z)) < 0.001); }
    // 歩く
    await p.click('#pback'); await p.click('#tabs [data-v=free]'); await p.click('#worlds [data-v=tria]'); await p.click('#go'); if (await p.evaluate(() => __tri.mode === 'pick')) await p.click('#pgo'); await p.waitForFunction("__tri.mode==='play'", null, { timeout: 90000 }); await step(60); await shot('play-0'); const a = await see();
    await move(-1, 4); await step(60); await shot('play-mid'); const m = await see(); await move(-1, 14); await step(60); await shot('play-near'); const b = await see(); ok(n + ' 寄る', b.d < a.d * 0.45 && b.d > 1.05, [a, m, b]); ok(n + ' 寄ると顔がまん中', Math.abs(b.x) < 0.12 && Math.abs(b.y) < 0.2);
    await p.evaluate(() => { __tri.C.yaw = __tri.G.b.yaw + 2.7; __tri.C.free = 9; }); await step(40); await shot('play-face'); await p.evaluate(() => { __tri.C.look(0, -3); }); await step(40); const lo = await see(), low = await p.evaluate(() => __tri.V.cam.position.y - __tri.G.b.y); ok(n + ' 寄った時に下から見上げない', Math.abs(lo.y) < 0.2 && low > 0.7, [lo, +low.toFixed(2)]); await p.evaluate(() => { __tri.C.pitch = 0.17; });
    await move(1, 30); await move(1, 30); await step(60); const c = await see(); await shot('play-far'); ok(n + ' 引く', c.z <= 1.8 && c.z > 1.5 && c.d < 9.5, c);
    await home(); await calm(); ok(n + ' もとに戻る', (await see()).z === 1);
    if (cdp) { await touch('touchStart', [[1, 90, 600]]); await touch('touchMove', [[1, 90, 560]]); await p.waitForTimeout(400); await touch('touchStart', [[1, 90, 560], [2, 300, 500]]); const y0 = await p.evaluate(() => __tri.C.yaw); await touch('touchMove', [[1, 90, 555], [2, 340, 500]]); const r = await p.evaluate(() => [__tri.C.yaw, __tri.C.zoom, __tri.inp.read().y]); ok(n + ' 左で動き右で見まわす間は、寄り引きにならない', r[0] !== y0 && r[1] === 1 && r[2] > 0.5, r); await touch('touchEnd', []); }
    else { await p.keyboard.press('-'); await calm(); ok(n + ' キーで引く', (await see()).z > 1.1); await p.keyboard.press('0'); await calm(); ok(n + ' 0で戻る', (await see()).z === 1); }
    ok(n + ' エラー0', errs === 0); await cx.close();
  }
  await br.close(); sv.close(); console.log(bad ? 'NG ' + bad : 'ALL OK'); process.exit(bad ? 1 : 0);
})();
