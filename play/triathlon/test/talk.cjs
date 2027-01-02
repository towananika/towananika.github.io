// 記録の確かめ：サーバーは hibiki/worker/save.js をそのまま使い、ログインは仮。3Dマップの上で、会話から建つところまで
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), root = path.join(__dirname, '../../..');
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', json: 'application/json', svg: 'image/svg+xml', woff2: 'font/woff2' };
(async () => {
  const { saveHandle } = await import(pathToFileURL(path.join(root, 'hibiki/worker/save.js')).href), boxes = {}, sent = []; let bad = 0;
  const box = (u) => { const m = boxes[u] = boxes[u] || new Map(); return { get: async (k) => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async (k) => m.delete(k) }; };
  const ck = (n, ok) => { if (!ok) bad++; console.log((ok ? '✓ ' : '✗ ') + n); };
  const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'Content-Type': (MIME[f.split('.').pop()] || 'application/octet-stream') + ';charset=utf-8' }); r.end(b); }); });
  await new Promise((r) => srv.listen(0, r)); const url = 'http://127.0.0.1:' + srv.address().port + '/triathlon-map/', br = await chromium.launch();
  const device = async () => {
    const c = await br.newContext(), p = await c.newPage(), d = { p, uid: null, down: false, err: [] }; p.on('pageerror', (e) => d.err.push(e.message));
    await c.route('**/triathlon/login/auth.js*', (r) => r.fulfill({ contentType: 'text/javascript', body: d.uid ? `window.triToken=async()=>'x.'+btoa(JSON.stringify({sub:'${d.uid}'}))+'.x';document.dispatchEvent(new CustomEvent('tri-user',{detail:{name:'n'}}))` : `window.triToken=async()=>null;document.dispatchEvent(new CustomEvent('tri-user',{detail:null}))` }));
    await c.route('https://hibiki-sync.jaykim-can.workers.dev/save/*', async (r) => { if (d.down) return r.abort(); const q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } }); sent.push(q.postData()); const o = await saveHandle(box(d.uid), q.url().split('/').pop(), JSON.parse(q.postData())); return r.fulfill({ status: o.error ? 400 : 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(o) }); });
    d.open = async (uid) => { if (uid !== undefined) d.uid = uid; await p.goto(url); await p.waitForSelector('#tk', { state: 'attached', timeout: 40000 }); await p.waitForTimeout(900); };
    d.town = () => p.evaluate(() => JSON.parse(localStorage.getItem('tri-town-v1')));
    d.talk = async () => { if (await p.isVisible('#tk')) return; await p.click('#menu'); await p.click('#mlist button >> nth=0'); await p.click('#tbt'); }; d.say = async (...a) => { await d.talk(); for (const t of a) { await p.fill('#tks', t); await p.press('#tks', 'Enter'); await p.waitForTimeout(100); } await p.waitForTimeout(3000); };
    return d;
  };
  const key = 'tri-town-v1', parts = (d, k) => d.p.evaluate((k) => MAP.shown.filter((p) => p[0] === k).length, k);
  const a = await device(), b = await device();
  // 1人目：ログインなし → ログイン
  await a.open(null); ck('地図だけの時は、記録もログインも読まない', await a.town() === null && !(await a.p.evaluate(() => performance.getEntriesByType('resource').some((r) => /auth\.js/.test(r.name)))));
  ck('下に会話の欄を出さない', !(await a.p.isVisible('#tk'))); ck('話したい子の頭の上に、印が出る', await a.p.isVisible('#tkm')); await a.p.click('#tkm'); await a.p.waitForTimeout(2500); ck('印を押すと、会話が開く', await a.p.isVisible('#tk')); const kid = await a.p.evaluate(() => JSON.parse(localStorage.getItem('tri-town-v1')).id); await a.p.click('#tkx'); ck('閉じると、何も残らない', !(await a.p.isVisible('#tk')) && !(await a.p.isVisible('#tkm')));
  await a.p.waitForTimeout(1500); const q = await a.p.evaluate((k) => MAP.head && MAP.head(k), kid); if (q) { await a.p.mouse.click(q[0], q[1] + 30); await a.p.waitForTimeout(400); ck('その子を押すと、会話が開く（' + kid + '）', await a.p.isVisible('#tk')); await a.p.click('#tkx'); }
  const h0 = await parts(a, 'house'); await a.say('西の高い所に家を建てよう'); const d1 = await a.p.evaluate(() => MAP.clock.d); await a.p.waitForTimeout(1200); ck('相談の間も、町の時間は進む', d1 < await a.p.evaluate(() => MAP.clock.d) && await a.p.isVisible('#tkok'));
  await a.p.click('#tkok'); await a.p.waitForTimeout(2500); ck('たのむと進む', d1 < await a.p.evaluate(() => MAP.clock.d)); await a.p.waitForFunction(() => !JSON.parse(localStorage.getItem('tri-town-v1')).built[0].wait, null, { timeout: 40000 }); await a.p.waitForTimeout(1500);
  ck('公式の町の上に、家が1つふえる', await parts(a, 'house') === h0 + 1); ck('日付は地図と同じ年', /^2年 /.test(await a.p.evaluate(() => TRI.stamp(JSON.parse(localStorage.getItem('tri-town-v1')).day)))); await a.say('釣りをしたい'); ck('もうある物は、そう言う', /舟着き場は、もうあります/.test(await a.p.textContent('#tkl'))); ck('ログインなしでは、何も送らない', !sent.length);
  await a.open('u1'); await a.talk(); await a.p.waitForTimeout(1500); ck('ログインすると、サーバーへ', boxes.u1.get('save:triathlon').built.length === 1); ck('開き直しても、家がある', await parts(a, 'house') === h0 + 1);
  await b.open('u1'); await b.talk(); await b.p.waitForTimeout(1500); ck('別の端末でも、家がある', await parts(b, 'house') === h0 + 1);
  // 本人「オフラインでも時間が流れるように」：「できれば時間おなじにして」：15分前に閉じた記録を、別の端末で開く → 900日先
  if (await b.p.evaluate(() => !!MAP.clock.set)) { const r = JSON.parse(JSON.stringify(boxes.u1.get('save:triathlon'))); await a.p.goto('about:blank'); await b.p.goto('about:blank'); await new Promise((f) => setTimeout(f, 1500)); r.at = Date.now() - 9e5; boxes.u3 = new Map([['save:triathlon', r]]); const e = await device(); await e.open('u3'); await e.talk(); await e.p.waitForTimeout(2000); const g = (await e.town()).day - r.day; ck('別の端末でも、いない間の分が進む ' + g.toFixed(0) + '日', g > 899 && g < 940); await e.p.goto('about:blank'); await b.open('u1'); }
  await a.p.goto('about:blank'); const n0 = sent.length; await b.p.waitForTimeout(7000); ck('見ているだけでは、送らない', sent.length === n0);
  await b.open('u2'); await b.p.waitForTimeout(1500); ck('別の人には、前の人の町を見せない', (await b.town()) === null || (await b.town()).built.length === 0);
  // 前のゲーム（1年目4月）の記録から
  const c = await device(); await c.open(null); await c.p.evaluate((k) => localStorage.setItem(k, JSON.stringify({ v: 1, born: 5, id: 'mio', day: 20.5, n: 3, near: 0, stress: 0, done: [], log: [{ d: 9, x: '坂の途中の長いいすと台ができました' }], built: [{ o: 'bench', p: 'saka', s: 0, d: 9 }, { o: 'house', p: 'nishi', s: 0, d: 27, b: 15, h: 320, r: 170, t: 20.5, wait: 1 }], at: Date.now() - 9e5, now: 1 })), key);
  const t0 = await parts(c, 'table'), hc = await parts(c, 'house'); await c.open(); await c.p.waitForTimeout(600); const o = await c.p.evaluate(() => TRI.works(JSON.parse(localStorage.getItem('tri-town-v1')))[0]); ck('前の記録のいすも、地図に出る', await parts(c, 'table') === t0 + 1); ck('途中だった家は、残りから続く ' + (o && o.f.toFixed(2)), !o || o.f > .4); await c.p.waitForFunction(() => !JSON.parse(localStorage.getItem('tri-town-v1')).built[1].wait, null, { timeout: 30000 }); await c.p.waitForTimeout(800); ck('続きの家が建つ', await parts(c, 'house') === hc + 1);
  await c.p.click('#menu'); await c.p.click('#mlist button >> nth=0'); ck('町の記録が開く', /できました/.test(await c.p.textContent('#tb3'))); await c.p.click('#tbw'); await c.p.click('#tbw'); await c.p.waitForTimeout(1500); ck('消すと、たのんだ物だけ消える', await c.town() === null);
  ck('書いた言葉は送っていない', !sent.some((t) => /ほしい|釣り|建てよう/.test(t))); ck('エラーなし ' + [a, b, c].flatMap((d) => d.err).join(' / '), ![a, b, c].some((d) => d.err.length));
  await br.close(); srv.close(); process.exit(bad ? 1 : 0);
})();
