// 記録の確かめ：サーバーは hibiki/worker/save.js をそのまま使い、ログインは仮。地図は読まない
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), root = path.join(__dirname, '../../..');
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2' };
(async () => {
  const { saveHandle } = await import(pathToFileURL(path.join(root, 'hibiki/worker/save.js')).href), boxes = {}, sent = []; let bad = 0;
  const box = (u) => { const m = boxes[u] = boxes[u] || new Map(); return { get: async (k) => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async (k) => m.delete(k) }; };
  const ck = (n, ok) => { if (!ok) bad++; console.log((ok ? '✓ ' : '✗ ') + n); };
  const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': (MIME[f.split('.').pop()] || 'application/octet-stream') + ';charset=utf-8' }); r.end(b); }); });
  await new Promise((r) => srv.listen(0, r)); const url = 'http://127.0.0.1:' + srv.address().port + '/play/triathlon/', br = await chromium.launch();
  const device = async () => {
    const c = await br.newContext(), p = await c.newPage(), d = { p, uid: null, down: false, err: [] }; p.on('pageerror', (e) => d.err.push(e.message));
    await c.route('**/triathlon-map/**', (r) => r.abort());
    await c.route('**/triathlon/login/auth.js*', (r) => r.fulfill({ contentType: 'text/javascript', body: d.uid ? `window.triToken=async()=>'x.'+btoa(JSON.stringify({sub:'${d.uid}'}))+'.x';document.dispatchEvent(new CustomEvent('tri-user',{detail:{name:'n'}}))` : `window.triToken=async()=>null;document.dispatchEvent(new CustomEvent('tri-user',{detail:null}))` }));
    await c.route('https://hibiki-sync.jaykim-can.workers.dev/save/*', async (r) => { if (d.down) return r.abort(); const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } }); sent.push(q.postData()); const o = await saveHandle(box(d.uid), q.url().split('/').pop(), JSON.parse(q.postData())); return r.fulfill({ status: o.error ? 400 : 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(o) }); });
    d.open = async (uid) => { if (uid !== undefined) d.uid = uid; await p.goto(url); await p.waitForTimeout(700); };
    d.town = () => p.evaluate(() => JSON.parse(localStorage.getItem('tri-town-v1')));
    d.say = async (...a) => { for (const t of a) { await p.fill('#say', t); await p.press('#say', 'Enter'); await p.waitForTimeout(100); } await p.waitForTimeout(3000); };
    return d;
  };
  const a = await device(), b = await device();
  await a.open(null); await a.p.click('#start'); await a.say('坂の途中にベンチがほしい', 'うん'); ck('ログインなしでは、何も送らない', !sent.length);
  await a.open('u1'); const ta = await a.town(); ck('ログインすると、端末の町がサーバーへ', boxes.u1.get('save:triathlon').built.length === 1);
  await b.open('u1'); ck('別の端末で「続きから」', await b.p.textContent('#start') === '続きから' && (await b.town()).born === ta.born);
  await b.p.click('#start'); await b.say('川べりに市場を作ろう', 'うん'); await a.p.click('#start'); await a.p.evaluate(() => dispatchEvent(new Event('visibilitychange'))); await a.p.waitForTimeout(500);
  ck('開いたままの端末にも、進んだ分がとどく', (await a.town()).built.length === 2); await a.say('高い所に家を建てよう', 'うん'); ck('続けて3つ目', boxes.u1.get('save:triathlon').built.length === 3);
  await a.p.click('#menu'); ck('記録の説明 ' + await a.p.textContent('#bs'), /ほかの端末でも/.test(await a.p.textContent('#bs')));
  const c = await device(); await c.open(null); await c.p.click('#start'); await c.p.waitForTimeout(300); await c.open('u1'); ck('始めたばかりの町が、前の町を消さない', (await c.town()).built.length === 3 && boxes.u1.get('save:triathlon').built.length === 3);
  await c.open('u2'); ck('別の人には、前の人の町を見せない', await c.town() === null && !boxes.u2.size && await c.p.textContent('#start') === '始める'); await c.p.click('#start'); await c.say('こんにちは'); ck('別の人は自分の町', boxes.u2.size === 1 && boxes.u1.get('save:triathlon').built.length === 3);
  // 時計：見ている間に進み、止まる所で止まる。はなれて帰ると「おかえり」と、いない間のこと
  const d = await device(); await d.open('u3'); await d.p.click('#start'); await d.p.waitForTimeout(4000); ck('手があいている間は止まる ' + await d.p.textContent('#hold'), /仕事がないので.*時間を進める/.test(await d.p.textContent('#hold')) && /^1年 4月1日$/.test(await d.p.textContent('#date')));
  await d.p.fill('#say', '高い所に家を建てよう'); await d.p.press('#say', 'Enter'); await d.p.waitForTimeout(3500); ck('相談の間は止まり、速さのボタンは出ない', await d.p.isHidden('#pace') && await d.p.isVisible('#ok') && /相談/.test(await d.p.textContent('#hold'))); await d.p.click('#ok'); await d.p.waitForTimeout(4500);
  await d.p.click('#pace [value=stop]'); const x1 = await d.p.textContent('#date'); await d.p.waitForTimeout(1500); ck('「止める」で止まる ' + x1, x1 === await d.p.textContent('#date') && x1 !== '1年 4月1日' && /あと\d+日/.test(await d.p.textContent('#works'))); await d.p.click('#pace [value=slow]'); ck('「ゆっくり」の時だけ時刻が出る ' + await d.p.textContent('#date'), /\d\d:\d\d$/.test(await d.p.textContent('#date'))); await d.p.click('#pace [value=fast]'); ck('「はやい」では出ない', !/:/.test(await d.p.textContent('#date')));
  await d.p.waitForFunction(() => !JSON.parse(localStorage.getItem('tri-town-v1')).built[0].wait, null, { timeout: 25000 }); await d.p.waitForTimeout(7000); const lg = await d.p.textContent('#log'); ck('柱、屋根と進み、できたら止まって聞く', /柱が立ちました/.test(lg) && /屋根がのりました/.test(lg) && /手があいています|願いの札|おねがい/.test(lg) && await d.p.isVisible('#go'));
  await d.p.evaluate(() => { window.__m = []; let was = ''; setInterval(() => { const h = document.getElementById('hold').textContent, x = document.getElementById('date').textContent; if (h !== was) { was = h; window.__m.push([Date.now(), h, x]); } }, 30); }); await d.p.click('#go'); await d.p.waitForFunction(() => /1年 6月([3-9]|1\d)日/.test(document.getElementById('date').textContent), null, { timeout: 90000 });
  const ms = await d.p.evaluate(() => window.__m), k5 = ms.findIndex((x) => x[1] === '5月になりました'), wait5 = ms[k5 + 1][0] - ms[k5][0]; ck('月が変わると3秒だけ休む ' + wait5 + ' ' + ms[k5][2], wait5 > 2700 && wait5 < 3600 && /5月1日/.test(ms[k5][2])); ck('季節の終わりでは止まらず、知らせだけ出る', /春が終わりました/.test(await d.p.textContent('#log')));
  await d.say('川べりに市場を作ろう', 'うん'); await d.p.goto(url.replace('/play/triathlon/', '/play/triathlon/img/')); await d.p.evaluate(() => { const k = 'tri-town-v1', s = JSON.parse(localStorage.getItem(k)); s.at -= 86400e3; s.built.push({ o: 'house', p: 'nishi', s: 1, d: s.day + 30, h: 2000, r: 2000, t: s.day, wait: 1 }); localStorage.setItem(k, JSON.stringify(s)); window.__d = s.day; }); const day0 = (await d.town()).day; boxes.u3.clear(); await d.open(); await d.p.click('#start'); await d.p.waitForTimeout(3500); const day1 = (await d.town()).day; ck('開いた時は「はやい」から', await d.p.getAttribute('#pace [value=fast]', 'aria-pressed') === 'true' && !/:/.test(await d.p.textContent('#date'))); ck('1日はなれても、進むのは30日まで ' + (day1 - day0).toFixed(1), day1 - day0 > 25 && day1 - day0 < 32); ck('帰ると、いない間のことを知らせる', /いない間のことです。/.test(await d.p.textContent('#log'))); ck('時計のエラーなし ' + d.err, !d.err.length);
  c.down = true; await c.say('坂の途中にベンチがほしい', 'うん'); ck('つながらない時も端末に残る', (await c.town()).built.length === 1 && boxes.u2.get('save:triathlon').built.length === 0); c.down = false; await c.open(); ck('次に開くと送られる', boxes.u2.get('save:triathlon').built.length === 1);
  await c.p.click('#start'); await c.p.click('#menu'); await c.p.click('#wipe'); await c.p.click('#wipe'); await c.p.waitForTimeout(1200); ck('はじめからにすると、サーバーの分も消える', !boxes.u2.size && await c.town() === null);
  ck('書いた言葉は送っていない', !sent.some((t) => /ほしい|こんにちは|作ろう|建てよう/.test(t))); ck('エラーなし ' + [a, b, c].flatMap((d) => d.err).join(' / '), ![a, b, c].some((d) => d.err.length));
  await br.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
