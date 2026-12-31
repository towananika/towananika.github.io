#!/usr/bin/env node
/* 現来書院の通しテスト（2026-12-13、生涯学習基盤の計画 07「必要な時に動かせる軽いテスト」）。
   使い方：リポジトリのどこからでも `node univ/tools/e2e.js`（約1分。Playwright と Chromium が要る。外のサーバーにはつながない）。
   たしかめること：ページ遷移（JS エラーなし）・入学→講→問題に答える→記録の保存・再読み込みで残る・自動バックアップと復元・壊れた記録の保全・
   クラウドと合わせる（LANG_STATE.merge）・科目の版（まだの月の版は読まない／その月には読む）・オフラインで開く。
   失敗が1つでもあれば終了コード 1。学習記録はこのテスト用のブラウザの中だけ（本物の記録にはさわらない）。 */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
let fails = 0;
const ok = (c, name, info) => { console.log((c ? '✓ ' : '✗ ') + name + (info ? '  ' + info : '')); if (!c) fails++; };
// app.js の中（閉じた関数の中）を外から触れるように、最後の route(); の前に window.__T を差しこむ（テストの時だけ）
const hook = ctx => ctx.route('**/univ/app.js', r => {
  const s = fs.readFileSync(path.join(ROOT, 'univ/app.js'), 'utf8').replace(/\n {2}route\(\);\n(?![\s\S]*\n {2}route\(\);\n)/, '\n  window.__T = { S, get R() { return R; }, quickStart, PACKS, regOf, startUnit, nextUnit, sjInfo, begin, finalQs, showQ, earned, runOf, runSync, weekTodo, lateF, autoEnd, edSync, lecSt, infoOf, sjState, contUnit };\n  route();\n');
  return r.fulfill({ body: s, contentType: 'application/javascript' });
});
const ready = p => p.waitForFunction(() => window.LANG_STATE && document.getElementById('app') && !document.querySelector('#app > .sk'), null, { timeout: 60000 });

(async () => {
  await new Promise(r => server.listen(0, r)); const B = 'http://localhost:' + server.address().port + '/';
  const b = await chromium.launch();
  try {
    // 1. ページ遷移：大学の主なページが JS エラーなしで出る（骨組みの写し skel/*.json の 404 は数えない）
    for (const u of ['univ/', 'univ/learn/', 'univ/dept/', 'univ/about/', 'univ/admissions/', 'univ/academics/gen/', 'univ/students/', 'univ/catalog/', 'univ/review/eco310/', 'lang/']) {
      const ctx = await b.newContext({ serviceWorkers: 'block' }), p = await ctx.newPage(), errs = [];
      p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400 && !/\/skel\/.*\.json/.test(r.url())) errs.push(r.status() + ' ' + r.url().replace(B, '')); });
      await p.goto(B + u); await p.waitForTimeout(1800);
      ok(!errs.length, 'ページ ' + u, errs.slice(0, 2).join(' | ')); await ctx.close();
    }
    // 2〜6. 入学 → 講 → 記録 → バックアップ → 復元 → 壊れた記録 → クラウドと合わせる
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); window.__T.S.lang = 'la'; window.__T.quickStart(window.__T.PACKS.la); });
      let uid = null;
      for (let s = 0; s < 60; s++) {
        const st = await p.evaluate(() => {
          const R = window.__T.R; if (!R) return { end: true }; const q = R.qs && R.qs[R.i], opts = [...document.querySelectorAll('#app button.opt')];
          if (q && opts.length && !R.done) { const x = opts.find(b => b.textContent.replace(/^\d/, '').trim() === String(q.answer).trim()); if (!x) return { stuck: String(q.answer) }; x.click(); return { u: R.unit && R.unit.id }; }
          const nb = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && !['quit', 'aprepb', 'apsend'].includes(b.id) && !b.classList.contains('fchip') && !b.classList.contains('opt'));
          if (!nb.length) return { none: true }; nb[nb.length - 1].click(); return { u: R.unit && R.unit.id };
        });
        if (st.u) uid = st.u; if (st.end || st.none || st.stuck) { if (st.stuck) ok(false, '問題に答える', '正解のボタンが見つからない：' + st.stuck); break; }
        await p.waitForTimeout(120);
      }
      // ダッシュボード（計画 08〜15）：出て、合格した講・履修中の科目が見える。わざとまちがえると誤答ノートに入る
      await p.goto(B + 'univ/learn/#dash'); await p.reload(); await ready(p);
      const ds = await p.evaluate(() => ({ url: location.pathname + location.hash, h: !!document.querySelector('.dash'), rows: document.querySelectorAll('.dscrs tr').length, go: !!document.getElementById('dsGo') }));
      ok(ds.h && ds.rows >= 2 && ds.go, 'ダッシュボードが出る（履修・次の学習）', JSON.stringify(ds));
      // 誤答ノート（計画 11）：つづきからの講で、1問目を2回まちがえる → S.miss に自分の答えと正解。（自己評価の欄は 2026-12-20 に外した）
      await p.evaluate(() => { window.__T.regOf(window.__T.PACKS.la).pledge = { d: '2026-12-13' }; }); await p.click('#dsGo'); let wrong = 0;   // 2回目の講は入学の署名のあと（テストでは署名ずみにする）
      for (let s = 0; s < 60; s++) {
        const st = await p.evaluate(w => {
          const R = window.__T.R; if (!R) return { end: true }; const q = R.qs && R.qs[R.i], opts = [...document.querySelectorAll('#app button.opt:not([disabled])')];
          if (q && opts.length && !R.done) { const good = b => b.textContent.replace(/^\d/, '').trim() === String(q.answer).trim(); const x = w < 2 ? opts.find(b => !good(b)) : opts.find(good); if (!x) return { stuck: 1 }; x.click(); return { w: w < 2 ? 1 : 0 }; }
          const nb = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && !['quit', 'aprepb', 'apsend'].includes(b.id) && !b.classList.contains('fchip') && !b.classList.contains('opt'));
          if (!nb.length) return { none: true }; nb[nb.length - 1].click(); return {};
        }, wrong);
        if (st.w) wrong++; if (st.end || st.none || st.stuck) break;
        await p.waitForTimeout(120);
      }
      const ml = await p.evaluate(() => { const m = Object.values(window.__T.S.miss || {}); return { n: m.length, has: m.length && !!(m[0].q && m[0].a && m[0].m && m[0].m !== m[0].a) }; });
      ok(ml.n === 1 && ml.has, '誤答ノート：まちがえた問い・自分の答え・正解が残る', JSON.stringify(ml));
      await p.goto(B + 'univ/learn/#dash'); await p.reload(); await ready(p);
      ok(await p.$$eval('.dsmiss', a => a.length) === 1, 'ダッシュボードに誤答ノートが出る');
      if (process.env.SHOT) { await p.setViewportSize({ width: 390, height: 844 }); await p.screenshot({ path: process.env.SHOT, fullPage: true }); }   // SHOT=ファイル名 で、スマホ幅のダッシュボードを撮る
      // ライブラリ（計画 16〜20）：横断検索 → 本文を読む → ノートを書く → ノート一覧。知識図鑑に合格した講の語。前提知識の箱
      await p.goto(B + 'univ/learn/#know/find'); await p.reload(); await ready(p);
      await p.fill('#kwQ', 'loneliness'); await p.waitForTimeout(900);
      const nres = await p.$$eval('.kwr', a => a.length); ok(nres >= 3, '横断検索（loneliness）', nres + ' 件');
      const j0 = await p.$eval('[data-read]', b => b.dataset.read); await p.click('[data-read]'); await p.waitForTimeout(300);
      const rd = await p.evaluate(j => { const el = document.getElementById('kwr' + j); return { txt: el && el.innerText.length, ta: !!(el && el.querySelector('textarea')) }; }, j0);
      if (rd.ta) { await p.evaluate(j => { document.querySelector('#kwr' + j + ' details').open = true; }, j0); await p.fill('#kwr' + j0 + ' textarea[data-f="e"]', 'テスト：自分の言葉の説明'); await p.waitForTimeout(900); }
      const nt = await p.evaluate(() => Object.values(window.__T.S.note || {}).map(n => n.e));
      ok(rd.txt > 200 && nt.includes('テスト：自分の言葉の説明'), '本文を読む（講を始めずに）・ノートが保存される');
      await p.click('[data-ktab="note"]'); await p.waitForTimeout(300); ok(await p.$$eval('.kn', a => a.length) === 1, 'ノートの一覧');
      await p.click('[data-ktab="dict"]'); await p.waitForTimeout(300); const nd = await p.$$eval('.kd', a => a.length); ok(nd >= 1, '知識図鑑に合格した講の語がたまる', nd + ' 語');
      await p.click('[data-ktab="map"]'); await p.waitForTimeout(300); await p.click('[data-map="all"]'); await p.waitForTimeout(500); const nm2 = await p.$$eval('.kmap', a => a.length); ok(nm2 >= 1, 'つながり（分野をまたぐ語）', nm2 + ' 語');
      await p.goto(B + 'univ/learn/#course/eco310'); await p.reload(); await ready(p); ok(!!(await p.$('.kpre')), '前提知識の箱（ECO 310）');
      // 使いやすさ（計画 22・23）：表示の設定（文字の大きさ・暗い画面）と、講を読む画面の読書モード
      for (const h of ['mypage', 'mypage/set']) { await p.goto(B + 'univ/learn/#' + h); await p.reload(); await ready(p); if (await p.$('[data-ux="th"][data-v="dark"]')) break; }
      if (await p.$('[data-ux="th"][data-v="dark"]')) {
        await p.click('[data-ux="th"][data-v="dark"]'); await p.click('[data-ux="fs"][data-v="115"]'); await p.waitForTimeout(200);
        const ux = await p.evaluate(() => ({ th: document.documentElement.dataset.th, z: document.getElementById('app').style.zoom, bg: getComputedStyle(document.body).backgroundColor }));
        const dk = (ux.bg.match(/\d+/g) || [255]).slice(0, 3).reduce((a, b) => a + +b, 0) < 200;
        ok(ux.th === 'dark' && String(ux.z) === '1.15' && dk, '表示の設定：暗い画面・文字の大きさ', JSON.stringify(ux));
        await p.click('[data-ux="th"][data-v="auto"]'); await p.click('[data-ux="fs"][data-v="100"]');
      } else ok(false, '表示の設定がマイページにない');
      await p.goto(B + 'univ/learn/#dash'); await p.reload(); await ready(p); await p.evaluate(() => { window.__T.S.rt = {}; }); await p.click('#dsGo'); await p.waitForTimeout(500);   // 前のまちがい直しの残りを消して、本文の画面から
      if (await p.$('#rdTog')) { await p.click('#rdTog'); const on = await p.evaluate(() => document.body.classList.contains('rdmode') && getComputedStyle(document.querySelector('header.top')).display === 'none' && !!document.getElementById('rdbar'));
        await p.click('#toQ'); await p.waitForTimeout(300); const off = await p.evaluate(() => !document.body.classList.contains('rdmode'));
        ok(on && off, '読書モード（入る・問題へ進むと戻る）'); } else ok(false, '読書モードのボタンがない');
      await p.goto(B + 'univ/learn/#home'); await p.reload(); await ready(p);   // 講の途中は画面を移れないので、読みなおして出る
      // 研究・実践（計画 25〜32）：シミュレーター6つ・研究ノート・参考文献・実践課題・ポートフォリオ・CSV/AIL 出力・AI まとめ・響との共有・同期の合わせ方
      await p.goto(B + 'univ/learn/#lab/sim'); await p.reload(); await ready(p);
      let simOk = 0; for (const id of ['cmp', 'sd', 'inf', 'prob', 'dec', 'pop']) { await p.click(`[data-sim="${id}"]`); await p.waitForTimeout(150); const a = await p.$eval('#simOut', e => e.innerHTML.length); await p.$eval('[data-sv]', i => { i.value = +i.max; i.dispatchEvent(new Event('input')); }); const b2 = await p.$eval('#simOut', e => e.innerHTML); if (a > 100 && !/NaN|Infinity/.test(b2)) simOk++; }
      ok(simOk === 6, 'シミュレーター6つ（動かしても NaN なし）', simOk + '/6');
      await p.click('[data-ltab="refs"]'); await p.waitForTimeout(200); await p.fill('#rfTitle', 'Thinking, Fast and Slow'); await p.fill('#rfAuth', 'Kahneman'); await p.click('#rfAdd'); await p.waitForTimeout(200);
      await p.click('[data-ltab="rs"]'); await p.waitForTimeout(200); await p.click('#rsNew'); await p.waitForTimeout(200); await p.fill('textarea[data-rk="theme"]', 'テスト研究'); await p.fill('textarea[data-rk="con"]', 'テスト結論'); await p.check('[data-rref]'); await p.waitForTimeout(900);
      await p.click('[data-ltab="pr"]'); await p.waitForTimeout(200); await p.fill('#prT', '固定費を見直す'); await p.click('#prAdd'); await p.waitForTimeout(200); await p.fill('textarea[data-pk="res"]', '月1万円へった'); await p.check('input[data-pk="done"]'); await p.waitForTimeout(900);
      const lb = await p.evaluate(() => { const S = window.__T.S; return { refs: (S.refs || []).length, rs: (S.rs || []).map(r => [r.theme, r.con, (r.refs || []).length]), pr: (S.pr || []).map(x => [x.res, x.done]) }; });
      ok(lb.refs === 1 && lb.rs[0] && lb.rs[0][0] === 'テスト研究' && lb.rs[0][2] === 1 && lb.pr[0] && lb.pr[0][1] === true, '参考文献・研究ノート（文献と結ぶ）・実践課題が保存される', JSON.stringify(lb));
      await p.click('[data-ltab="pf"]'); await p.waitForTimeout(200); ok(await p.evaluate(() => document.querySelector('.lab').innerText.includes('テスト結論')), 'ポートフォリオに研究成果が出る');
      await p.click('[data-ltab="out"]'); await p.waitForTimeout(200);
      const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-out="csv"]')]); const csvTxt = fs.readFileSync(await dl.path(), 'utf8');
      const ai = await p.$eval('#aiTxt', e => e.value); await p.click('[data-ai="1"]'); const ail = await p.$eval('#aiTxt', e => e.value);
      ok(csvTxt.includes('code,course') && csvTxt.split('\n').length >= 2 && ai.includes('修得単位') && ail.startsWith('ail@0.4'), 'CSV・AI まとめ（ふつう・AIL）');
      await p.click('[data-hb="1"]'); await p.waitForTimeout(200); const hb = await p.evaluate(() => localStorage.getItem('hibiki-from-towana'));
      await p.click('[data-hb="0"]'); await p.waitForTimeout(200); const hb0 = await p.evaluate(() => localStorage.getItem('hibiki-from-towana'));
      ok(hb && JSON.parse(hb).practice.length === 1 && !/テスト研究|月1万円|first/.test(hb) && hb0 === null, '響との共有（必要な分だけ・やめると消える）');
      const mg2 = await p.evaluate(() => { const S = window.__T.S, id0 = S.rs[0].id; window.LANG_STATE.merge({ rs: [{ id: 'cloud1', theme: 'クラウドの研究', at: Date.now() }], del: { [id0]: Date.now() }, at: Date.now() }, {}); return S.rs.map(r => r.theme); });
      ok(mg2.length === 1 && mg2[0] === 'クラウドの研究', '研究ノートの同期（足す・消したものは消す）', JSON.stringify(mg2));
      const k = 'la|' + uid, rec = await p.evaluate(k => ({ mem: window.__T.S.units[k], saved: ((JSON.parse(localStorage.getItem('towana-lang-v1') || '{}')).units || {})[k] }), k);
      ok(uid && rec.mem >= 2 && rec.saved === rec.mem, '入学 → 講 → 全問正解で合格が記録・保存される', k + ' ★' + rec.mem);
      await p.goto(B + 'univ/learn/#home'); await ready(p);
      const after = await p.evaluate(k => ({ u: window.__T.S.units[k], bk: Object.keys(localStorage).filter(x => x.startsWith('towana-langbk-')) }), k);
      ok(after.u === rec.mem, '読みなおしても記録が残る'); ok(after.bk.length >= 1, 'その日の自動バックアップができる', after.bk.join(','));
      // 復元：古いバックアップ（xp 5）にもどす → 今の記録は pre- に残る
      await p.evaluate(() => localStorage.setItem('towana-langbk-2000-01-01', JSON.stringify({ xp: 5, lang: 'la' })));
      await p.goto(B + 'univ/learn/#mypage/data'); await ready(p);
      await p.click('[data-bk="towana-langbk-2000-01-01"]'); await p.click('#impGo'); await p.click('#impGo'); await p.waitForTimeout(2500);
      const rs = await p.evaluate(() => ({ xp: JSON.parse(localStorage.getItem('towana-lang-v1')).xp, pre: Object.keys(localStorage).some(k => k.startsWith('towana-langbk-pre-')) }));
      ok(rs.xp === 5 && rs.pre, 'バックアップから復元でき、前の記録も残る');
      // 壊れた記録：空として読んでも、壊れたままの文字は bad- に残る
      await p.evaluate(() => localStorage.setItem('towana-lang-v1', '{"xp": 9, broken'));
      await p.goto(B + 'univ/learn/#mypage/data'); await p.waitForTimeout(2500);
      ok(await p.evaluate(() => Object.keys(localStorage).some(k => k.startsWith('towana-langbk-bad-') && localStorage.getItem(k).includes('broken'))), '壊れた記録を上書きで失わない');
      // クラウドと合わせる：XP・合格は多いほう、この端末にない講はクラウドから
      const mg = await p.evaluate(() => { const S = window.__T.S, x0 = S.xp || 0; window.LANG_STATE.merge({ xp: x0 + 100, units: { 'la|zz-test': 2 }, at: Date.now() }, {}); return { xp: S.xp - x0, u: S.units['la|zz-test'] }; });
      ok(mg.xp === 100 && mg.u === 2, 'クラウドの記録と合わせる（多いほう・ないものを足す）', JSON.stringify(mg));
      ok(!errs.length, '学習の流れで JS エラーなし', errs.slice(0, 2).join(' | ')); await ctx.close();
    }
    // 7. 科目の版：まだの月の版（data/ed/*-YYYY-MM.js）は読まない。その月が来たら読む
    for (const [day, want] of [['2026-12-20T10:00:00', 'none'], ['2027-05-20T10:00:00', 'all']]) {
      const ctx = await b.newContext({ serviceWorkers: 'block' }), p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      const seen = new Set(); p.on('request', q => { const m = /\/univ\/(data\/ed\/.+-\d{4}-\d{2}\.js)/.exec(q.url()); if (m) seen.add(m[1]); });
      await p.clock.setFixedTime(new Date(day)); await p.goto(B + 'univ/'); await ready(p);
      const all = await p.evaluate(() => [...document.getElementById('tw-js').content.querySelectorAll('script')].map(s => s.getAttribute('src')).filter(s => /^data\/ed\/.+-\d{4}-\d{2}\.js$/.test(s)).length), r = { all, got: seen.size };
      ok((want === 'none' ? r.got === 0 : r.got === r.all) && !errs.length, '科目の版 ' + day.slice(0, 7) + '：読んだ版 ' + r.got + '/' + r.all, errs.slice(0, 1).join('')); await ctx.close();
    }
    // 7b. 新しい版を先に学ぶ（2026-12-19）：科目のページで選ぶ → その版のファイルを読む → もどせる。ほかの端末で選んだ記録が来ても、その版になる
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.clock.setFixedTime(new Date('2026-12-20T10:00:00'));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); const r = T.regOf(T.PACKS.la), cur = r.terms[r.term]; if (!cur.includes('las101')) cur[0] = 'las101'; localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); });
      const st = () => p.evaluate(() => { let sj; Object.values(window.LANG_PACKS).forEach(pk => (pk.levels || []).forEach(l => l.subjects.forEach(x => { if (x.id === 'las101' && x.units) sj = x; }))); return (sj.ed || '-') + ' ' + sj.units[0].qs.length + '問'; });
      await p.goto(B + 'univ/learn/#course/las101'); await ready(p); await p.waitForSelector('#edPre'); const a = await st();
      // 科目のページの形（2026-12-23）：講の一覧が、学習目標と「新しい版で学ぶ」より上にある
      const ord = await p.evaluate(() => { const y = q => { const e = document.querySelector('section.course ' + q); return e ? e.getBoundingClientRect().top : NaN; }; return y('.lecs') < y('.cgd') && y('.cgd') < y('#edPre'); });
      ok(ord, '科目のページ：講 → 学習目標 → 新しい版 の順');
      await p.click('#edPre'); await p.waitForLoadState('load'); await ready(p); await p.waitForSelector('#edBack'); const b2 = await st();
      await p.click('#edBack'); await p.waitForLoadState('load'); await ready(p); await p.waitForSelector('#edPre'); const c = await st();
      await p.evaluate(() => { const S = JSON.parse(localStorage.getItem('towana-lang-v1')), r = S.reg.la; r.pre = { las101: r.eds.las101 }; r.eds.las101 = '2027-04'; localStorage.setItem('towana-lang-v1', JSON.stringify(S)); localStorage.removeItem('towana-pre'); sessionStorage.clear(); });
      await p.reload(); await p.waitForTimeout(1500); await ready(p); await p.waitForSelector('#edBack'); const d = await st();
      ok(a === '- 3問' && b2 === '2027-04 5問' && c === '- 3問' && d === '2027-04 5問' && !errs.length, '新しい版を先に学ぶ（選ぶ・もどす・ほかの端末）', [a, b2, c, d].join(' → ') + (errs[0] ? ' ' + errs[0] : '')); await ctx.close();
    }
    // 7c. 履修済みは6科目・単位の上限に数えない、かくせる（2026-12-23）：2科目を終える → 4 / 6 科目 → 2つ足せて、どちらも単位の科目 → 3つ目は足せない → かくす・残る
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); const r = T.regOf(T.PACKS.la), cur = r.terms[r.term]; r.pledge = { d: '2026-12-23' }; T.S.done = {}; cur.slice(0, 2).forEach(id => { T.S.done['la|' + id] = { d: '2026-12-22', pct: 90, n: 14 }; }); localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); });
      const reg = () => p.evaluate(() => { const S = JSON.parse(localStorage.getItem('towana-lang-v1')), r = S.reg.la; return { cr: r.terms[r.term].length, au: ((r.audit || {})[r.term] || []).length }; });
      const bar = () => p.evaluate(() => (document.querySelector('.regbar b') || {}).textContent), n0 = await reg();
      await p.goto(B + 'univ/learn/?c#register'); await ready(p); await p.waitForSelector('.regbar'); const b0 = await bar();
      const add = () => p.evaluate(() => { const x = document.querySelector('.drow3:not(.on) .dtk'); x.click(); });
      await add(); await add(); const b1 = await bar(); await add(); const b3 = await bar(), warn = await p.evaluate(() => !!document.querySelector('.regbar .warn[role=status]'));
      await p.click('#doReg'); const n1 = await reg();
      await p.goto(B + 'univ/learn/?d'); await ready(p); await p.waitForSelector('#doneTg');
      const see = () => p.evaluate(() => [document.querySelectorAll('.shelf:not(#doneShelf) .srow').length, [...document.querySelectorAll('#doneShelf .srow')].filter(x => x.offsetHeight).length].join('+'));
      const cont = await p.evaluate(() => { const S = JSON.parse(localStorage.getItem('towana-lang-v1')), u = document.querySelector('.contc').dataset.tu; return Object.keys(S.done).some(k => window.__T.sjInfo(window.__T.PACKS.la).find(x => 'la|' + x.sj.id === k).sj.units.some(y => y.id === u)); });
      ok(!cont, '「つづきから」に履修済みの科目は出ない');
      const s0 = await see(); await p.click('#doneTg'); const s1 = await see(); await p.reload(); await ready(p); await p.waitForSelector('#doneTg'); const s2 = await see(); await p.click('#doneTg'); const s3 = await see();
      ok(n0.cr === 6 && /^4 \/ 6/.test(b0) && /^6 \/ 6/.test(b1) && /^6 \/ 6/.test(b3) && warn && n1.cr === 8 && n1.au === 0, '履修済みは6科目・単位の上限に数えない', JSON.stringify({ n0, b0, b1, b3, warn, n1 }));
      ok(s0 === '6+2' && s1 === '6+0' && s2 === '6+0' && s3 === '6+2' && !errs.length, '履修済みをかくす・出す（読みなおしても残る）', [s0, s1, s2, s3].join(' → ') + (errs[0] ? ' ' + errs[0] : '')); await ctx.close();
    }
    // 7d. 週・章・節（2026-12-23、js/week.js）：論理学入門の新しい版に「第1週」が出る → 章を最後まで進める → 済みの印。単位は準備中（合計0、成績は残る）
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.setDefaultTimeout(15000);
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.S.clang = 'ja'; T.quickStart(T.PACKS.la); const r = T.regOf(T.PACKS.la); r.terms[r.term] = ['las160', 'las101']; r.pledge = { d: '2026-12-23' }; T.S.done = { 'la|las101': { d: '2026-12-22', pct: 95, n: 14 } };
        r.eds = Object.assign(r.eds || {}, { las160: '2027-03' }); r.pre = { las160: '2026-12' }; localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); localStorage.setItem('towana-pre', '{"las160":"2027-03"}'); });
      await p.goto(B + 'univ/learn/?w#course/las160'); await ready(p); await p.waitForSelector('.wkl [data-w="0"]'); const n = await p.$$eval('.wkl li', a => a.length);
      await p.click('.wkl [data-w="0"]'); let sc = 0;
      for (; sc < 40; sc++) {
        const end = await p.evaluate(() => { if (document.querySelector('.chn').textContent === '✓') return true; const q = document.querySelector('.warmb[data-ok="1"]'), k = document.getElementById('chK'), a = document.querySelector('.chans'); if (q) q.click(); if (k) { k.click(); return false; } for (let i = 0; a && a.hidden && i < 12; i++) document.getElementById('chN').click(); document.getElementById('chN').click(); return false; });
        if (end) break;
      }
      await p.click('#chK'); const done = await p.$eval('.wkl [data-w="0"]', x => x.classList.contains('ok'));
      ok(n === 7 && sc > 10 && done && !errs.length, '週の章：一覧・最後まで進む・済みの印', JSON.stringify({ n, sc, done }) + (errs[0] || ''));
      const cr = await p.evaluate(() => { const T = window.__T, e = T.earned(T.PACKS.la); return { total: e.total, H: e.H, gpa: e.gpa }; });
      ok(cr.total === 0 && cr.H === 3 && cr.gpa === 4, '単位は準備中：合計0・成績（GPA）は残る', JSON.stringify(cr)); await ctx.close();
    }
    // 7e. 週と期限は科目ごと（2026-12-30、runOf）：途中で足した科目は1週目から・遅れにならない → 外して足すと続きの週 → 期限を過ぎた科目だけ F → 学期が変わっても途中の科目は続く → 前の決まりの記録・ほかの端末
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      const at = async (d, q) => { await p.clock.setFixedTime(new Date(d + 'T10:00:00')); await p.goto(B + 'univ/learn/?' + q + '#home'); await ready(p); await p.waitForFunction(() => window.__T); };
      const look = () => p.evaluate(() => { const T = window.__T, P = T.PACKS.la, r = T.regOf(P), o = { term: r.term, now: (r.terms[r.term] || []).join(), F: r.fails }; ['las160', 'las101'].forEach(id => { const x = T.runOf(r, id); o[id] = x && x.w; o[id + 'end'] = x && x.end; }); const w = T.weekTodo(P, r); o.left = w.left; o.late = w.late; o.by = Object.fromEntries(Object.entries(w.by).map(([k, v]) => [k, v.left])); return o; });
      const setCur = ids => p.evaluate(ids => { const T = window.__T, P = T.PACKS.la, r = T.regOf(P); r.terms[r.term] = ids; T.edSync(P); localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); }, ids);
      await p.clock.setFixedTime(new Date('2027-01-06T10:00:00')); await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.S.clang = 'ja'; T.quickStart(T.PACKS.la); T.regOf(T.PACKS.la).pledge = { d: '2027-01-06' }; }); await setCur(['las160']);
      await at('2027-02-03', 'a'); await setCur(['las160', 'las101']); const a = await look();
      ok(a.las160 === 5 && a.las101 === 1 && a.by.las160 === 5 && a.by.las101 === 1 && a.late === 4 && a.las160end === '2027-05-16', '途中で足した科目は1週目から（前の科目は5週目のまま）', JSON.stringify(a));
      const hm = await (async () => { await at('2027-02-03', 'a2'); return p.evaluate(() => ({ card: (document.querySelector('.wkc') || {}).innerText, n: document.querySelectorAll('.wkc').length, rows: [...document.querySelectorAll('.srow .scnt b')].map(x => x.textContent) })); })();
      ok(hm.n === 1 && /あと 6 講/.test(hm.card) && hm.rows.join() === '5週目,1週目', 'ホームの「今週やること」は1つ', JSON.stringify(hm));
      await p.evaluate(() => { const T = window.__T, u = T.infoOf(T.PACKS.la, 'las101').sj.units[0], k = 'la|' + u.id; T.S.units[k] = 3; (T.S.passOn = T.S.passOn || {})[k] = '2027-02-03'; (T.S.lp = T.S.lp || {})[k] = '2027-02-03'; localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); });
      const cu = await p.evaluate(() => { const T = window.__T, P = T.PACKS.la; T.S.cont = { u: T.infoOf(P, 'las101').sj.units[1].id, d: '2027-02-03' }; const u = T.contUnit(P); return T.infoOf(P, 'las160').sj.units.some(x => x.id === u.id); });
      ok(cu, '「つづきから」は、今週の分がのこっている科目を先に');
      await at('2027-02-10', 'b'); const b1 = await look(); await setCur(['las160']); await at('2027-03-10', 'c'); await setCur(['las160', 'las101']); const b2 = await look();
      const kept = await p.evaluate(() => { const T = window.__T, P = T.PACKS.la, sj = T.infoOf(P, 'las101').sj; return T.S.units['la|' + sj.units[0].id] >= 2 && T.lecSt(P, sj, sj.units[0]).st; });
      ok(b1.las101 === 2 && b2.las101 === 2 && b2.las160 === 10 && kept === 'took', '外して4週間後に足すと、続きの週から。終えた講はそのまま', JSON.stringify([b1.las101, b2.las101, b2.las101end, kept]));
      await at('2027-05-16', 'd'); const c0 = await look(); await at('2027-05-17', 'e'); const c1 = await look(), st = await p.evaluate(() => window.__T.sjState(window.__T.PACKS.la, window.__T.infoOf(window.__T.PACKS.la, 'las160').sj));
      ok(!(c0.F[1] || []).length && c1.F[1].join() === 'las160' && c1.term === 1 && c1.las101 === 12 && st === 'F', '期限を過ぎた科目だけ F（ほかの科目は続く）', JSON.stringify([c0.F, c1.F, c1.las101, st]));
      const slost = await p.evaluate(() => (document.querySelector('.slost') || {}).textContent);
      await at('2027-06-13', 'f'); const d1 = await look(), k2 = await p.evaluate(() => { const T = window.__T, P = T.PACKS.la, sj = T.infoOf(P, 'las101').sj; return [T.lecSt(P, sj, sj.units[0]).st, T.regOf(P).terms[1].join()]; });
      ok(slost && d1.term === 2 && d1.now === 'las101' && d1.F[1].join() === 'las160' && !(d1.F[2] || []).length && d1.las101 === 15 && d1.las101end === c1.las101end && k2[0] === 'took' && k2[1] === 'las160', '学期が変わっても、途中の科目は週も期限もそのまま続く', JSON.stringify([d1, k2]));
      // 前の決まりの記録（r.run がない）：合格した日から数え、期限は前より早くしない。合わせる時は、あとで変えたほう
      const mg = await p.evaluate(() => { const T = window.__T, P = T.PACKS.la, r = T.regOf(P); delete r.run; r.dates[2] = { s: '2027-03-30', e: '2027-08-22' }; const k = 'la|' + T.infoOf(P, 'las101').sj.units[0].id; T.S.passOn[k] = '2027-06-01'; T.runSync(P, r); const o = Object.assign({}, r.run.las101), e = T.runOf(r, 'las101').end;
        r.run.las101 = { s: '2027-06-01', at: 5 }; const v = JSON.parse(JSON.stringify(r)); v.run.las101 = { s: '2027-04-01', at: 9 }; window.LANG_STATE.merge({ reg: { la: v }, at: 1 }, {}); const n = T.regOf(P).run.las101.s; v.run.las101 = { s: '2027-02-01', at: 2 }; window.LANG_STATE.merge({ reg: { la: v }, at: 1 }, {}); return { o, e, n, n2: T.regOf(P).run.las101.s }; });
      ok(mg.o.s === '2027-06-01' && mg.e >= '2027-08-22' && mg.n === '2027-04-01' && mg.n2 === '2027-04-01', '前の記録の移しかえ・ほかの端末と合わせる', JSON.stringify(mg));
      ok(!errs.length, '科目ごとの週：JS エラーなし', errs.slice(0, 2).join(' | ')); await ctx.close();
    }
    // 8. オフライン：サービスワーカーが入れば、ネットなしでも開く（app.js は自動操作のブラウザでは登録しないので、その印を消す）
    {
      const ctx = await b.newContext(); await ctx.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
      const p = await ctx.newPage(); await p.goto(B + 'univ/'); await ready(p);
      await p.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 30000 }).catch(() => {});
      if (!(await p.evaluate(() => !!navigator.serviceWorker.controller))) { await p.reload(); await ready(p); }
      await ctx.setOffline(true); let good = true; await p.reload().catch(() => { good = false; }); if (good) await ready(p).catch(() => { good = false; });
      ok(good, 'オフラインでも /univ/ が開く'); await ctx.close();
    }
    // 9. まちがい直し（2026-12-23、js/retry.js）：講の小テストを全部まちがえる → 点は出ず「あと◯問」・最初の点は S.first に →
    //    講を開きなおしても残りの問いから → またまちがえると、その問いだけ → 全部正解で合格・S.rt が消える・復習は次の日
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      const uid = await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); if (T.R) T.R.qs = []; return null; });
      await p.goto(B + 'univ/learn/#home'); await p.reload(); await ready(p);
      const u0 = await p.evaluate(() => { const T = window.__T; T.regOf(T.PACKS.la).pledge = { d: '2026-12-13' }; const u = T.nextUnit(T.PACKS.la); T.startUnit(u.id); return u.id; });
      const play = async (right) => { for (let s = 0; s < 80; s++) {
        if (await p.evaluate(() => !!document.querySelector('#app .result'))) return { result: true };
        const st = await p.evaluate(rt => {
          const R = window.__T.R; if (!R) return { end: true }; const q = R.qs && R.qs[R.i], opts = [...document.querySelectorAll('#app button.opt:not([disabled])')];
          if (q && opts.length && !R.done) { const good = b => b.textContent.replace(/^\d/, '').trim() === String(q.answer).trim(); const x = rt ? opts.find(good) : opts.find(b => !good(b)); if (!x) return { stuck: 1 }; x.click(); return {}; }
          const nb = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && !['quit', 'aprepb', 'apsend'].includes(b.id) && !b.classList.contains('fchip') && !b.classList.contains('opt'));
          if (!nb.length) return { none: true }; nb[nb.length - 1].click(); return {};
        }, right);
        if (st.end || st.none || st.stuck) return st; await p.waitForTimeout(100);
      } return {}; };
      const k = 'la|' + u0, look = () => p.evaluate(k => { const T = window.__T, r = document.querySelector('#app .result'); return { rt: (T.S.rt || {})[k] || null, u: T.S.units[k] || 0, first: (T.S.first || {})[k], pct: /[0-9]+ *(%|点|\/)/.test(r ? r.querySelector('.pass').textContent + (r.querySelector('.nums') || { textContent: '' }).textContent : ''), li: document.querySelectorAll('.rtl li').length, qt: Object.values(T.S.qt || {}).reduce((a, x) => a + x[1], 0) }; }, k);
      await play(false);
      const r1 = await look(), n0 = r1.rt ? r1.rt.ks.length : 0;
      ok(n0 >= 3 && r1.u < 2 && r1.first === 0 && !r1.pct && r1.li === n0, 'まちがい直し：点は出さず、まちがえた問いが残る（最初の点は記録だけ）', JSON.stringify(Object.assign({}, r1, { rt: n0 })));
      await p.evaluate(u => window.__T.startUnit(u), u0);
      const inFix = () => p.waitForFunction(() => window.__T.R && window.__T.R.retry && !document.querySelector('#app .result'), null, { timeout: 10000 }).catch(() => null);
      await inFix();
      const r2 = await p.evaluate(() => { const R = window.__T.R, V = new Set(Object.values(window.TW_RQJ || {}).map(v => v[0]).concat(Object.values(window.TW_RQ || {}).map(v => v[0]))); return R ? { retry: !!R.retry, n: R.qs.length, psg: !!R.passage, rv: R.qs.filter(q => q.it && q.it.rv && V.has(q.prompt || q.q || (q.it.vj ? q.it.vj[0] : q.it.q))).length } : null; });
      ok(r2 && r2.retry && r2.n === n0 && !r2.psg && r2.rv > 0, 'まちがい直し：待たずに、まちがえた問いだけを別の問いで', JSON.stringify(r2));
      // 1問だけまちがえる → その1問だけが残る
      await p.evaluate(() => { const T = window.__T, bad = () => [...document.querySelectorAll('#app button.opt:not([disabled])')].find(b => b.textContent.replace(/^\d/, '').trim() !== String(T.R.qs[T.R.i].answer).trim()); bad().click(); if (!T.R.done) bad().click(); }); await play(true);
      const r3 = await look(); ok(r3.rt && r3.rt.ks.length === 1 && r3.rt.r === 1 && r3.u < 2 && r3.first === 0, 'まちがい直し：またまちがえた1問だけが残る', JSON.stringify(r3));
      await p.click('#again'); await inFix(); await play(true);
      const r4 = await look(), box = await p.evaluate(ks => ks.map(x => (window.__T.S.items[x] || {}).box), r1.rt ? r1.rt.ks : []);
      ok(!r4.rt && r4.u >= 2 && r4.first === 0 && r4.qt === r1.qt && box.length && box.every(x => x === 1) && !errs.length, 'まちがい直し：全部正解で合格、復習は次の日・分析は最初の答えだけ', JSON.stringify(Object.assign(r4, { box })) + errs.slice(0, 1).join('')); await ctx.close();
    }
    // 10. 期末の本文つきの問い（2026-12-22 ひびき「問いと本文がUIサイズによって重なって見えなくなっていた」）：画面と文字の大きさを変えても、問い・本文・選択肢が重ならず、カードからはみ出さない
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), bad = []; let n = 0;
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); });
      await p.goto(B + 'univ/learn/#home'); await p.reload(); await ready(p);
      await p.evaluate(() => { const T = window.__T, P = T.PACKS.la; T.regOf(P).pledge = { d: '2026-12-13' }; const sj = T.sjInfo(P).map(x => x.sj).find(s => s.goals && s.units && s.units.length);
        T.begin({ mode: 'final', sj, oath: true, qs: T.finalQs(P, sj) }); const len = q => q.psgU && q.opts ? q.prompt.length + q.opts.join('').length : -1; T.R.i = T.R.qs.indexOf(T.R.qs.slice().sort((a, b) => len(b) - len(a))[0]); });
      for (const z of [100, 130]) for (const [w, h] of [[320, 568], [390, 844], [844, 390], [1024, 600], [1280, 720], [1440, 900]]) for (const ans of [false, true]) {
        await p.setViewportSize({ width: w, height: h }); n++;
        const x = await p.evaluate(([z, ans]) => { window.TW_UX.get().fs = z; window.TW_UX.apply(); window.__T.showQ(); if (ans) document.querySelector('#app .opt').click();
          const r = s => document.querySelector('#app ' + s).getBoundingClientRect(), a = r('.prompt'), b = r('.psgbox'), c = r('.opts'), d = r('.qcard'), hit = (m, k) => Math.min(m.right, k.right) - Math.max(m.left, k.left) > 1 && Math.min(m.bottom, k.bottom) - Math.max(m.top, k.top) > 1;
          return hit(a, b) || hit(a, c) || hit(b, c) || Math.max(b.bottom, c.bottom) > d.bottom + 1 || c.top < d.top - 1; }, [z, ans]);
        if (x) bad.push(`${w}x${h}/${z}%${ans ? '/答えた後' : ''}`);
      }
      ok(!bad.length, `期末：問い・本文・選択肢が重ならない（${n}通り）`, bad.join(' ')); await ctx.close();
    }
    // 11. まちがい方（2026-12-22、js/miss.js）：まちがい→もう一度で正解、正解 が記録され、自己分析に出る。前の「なんとなくだった」の記録（S.gt.g・S.gs）があっても、1回で正解に入って出る（ボタンは 2026-12-23 に外した）
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); if (T.R) T.R.qs = []; });
      await p.goto(B + 'univ/learn/#home'); await p.reload(); await ready(p);
      await p.evaluate(() => { const T = window.__T; T.regOf(T.PACKS.la).pledge = { d: '2026-12-13' }; T.startUnit(T.nextUnit(T.PACKS.la).id); });
      let n = 0, gut = false;
      for (let s = 0; s < 80 && n < 2; s++) {
        const did = await p.evaluate(n => {
          const R = window.__T.R; if (!R) return -1; const q = R.qs && R.qs[R.i], opts = [...document.querySelectorAll('#app button.opt[data-i]:not([disabled])')];
          if (q && q.it && q.it.kind === 'c' && opts.length && !R.done) { const at = b => q.opts[+b.dataset.i] === q.answer; if (n === 0 && !R.retried) { opts.find(b => !at(b)).click(); return 0; } opts.find(at).click(); return 0; }
          const nb = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && !['quit', 'aprepb', 'apsend'].includes(b.id) && !b.classList.contains('fchip') && !b.classList.contains('opt')); if (!nb.length) return -1;
          const was = R.done && q && q.it && q.it.kind === 'c'; nb[nb.length - 1].click(); return was ? 1 : 0;
        }, n);
        if (did === -1) break; if (did) n++; gut = gut || await p.evaluate(() => /なんとなくだった|Just a hunch/.test(document.getElementById('app').innerText)); await p.waitForTimeout(100);
      }
      const r = await p.evaluate(() => { const S = window.__T.S, m = Object.values(S.miss || {})[0] || {}; return { gt: S.gt, t: m.t, o: (m.o || []).length, inO: (m.o || []).includes(m.m), gs: Object.keys(S.gs || {}).length }; });
      ok(r.gt && r.gt.s === 1 && r.gt.c === 1 && r.t && r.t[0] === 1 && r.o >= 2 && r.inO && r.gs === 0 && !gut, 'まちがい方：最初に選んだ答え・もう一度で正解を記録する（「なんとなくだった」は出ない）', JSON.stringify(r));
      await p.evaluate(() => { const S = window.__T.S; S.gt = { c: 8, g: 3, s: 2, w: 4 }; const k = Object.keys(S.items)[0]; S.gs = { [k]: { n: 1, d: '2026-12-22', u: 'x' } }; localStorage.setItem('towana-lang-v1', JSON.stringify(S)); });
      await p.goto(B + 'univ/learn/?t#transcript/me'); await p.waitForSelector('.msbar', { timeout: 10000 }).catch(() => null);
      ok(await p.evaluate(() => /65%/.test((document.querySelector('.msleg') || {}).textContent || '')) && !errs.length, 'まちがい方：自己分析に、わかり方の割合が出る', errs[0] || await p.evaluate(() => location.href + ' ' + document.getElementById('app').innerText.slice(0, 200).replace(/\n/g, ' '))); await ctx.close();
    }
    // 12. ログイン中の結果画面（2026-12-31 本人「講義の後のテスト結果がすぐ閉じられる」）：終わった直後のクラウド保存（sync.js）で記録が合わさっても、結果は自分で押すまで閉じない。
    //     Firebase と hibiki-sync は、にせものに差しかえる（外にはつながない）。結果の画面でなければ、今までどおり描き直す
    {
      const ctx = await b.newContext({ serviceWorkers: 'block' }); await hook(ctx); const cloud = { s: null, x: {}, puts: 0 };
      const fake = { app: 'export const initializeApp = () => ({});', firestore: 'const no = () => Promise.reject(new Error("off")); export const getFirestore = () => ({}), doc = () => ({}), getDoc = no, setDoc = no, deleteDoc = no, serverTimestamp = () => 0;',
        auth: 'const u = { uid: "t", displayName: "Test", email: "", getIdToken: async () => "t" }, a = { currentUser: u }, f = async () => {}; export const getAuth = () => a, onAuthStateChanged = (_, cb) => { setTimeout(() => cb(u), 0); }, deleteUser = f, signInWithPopup = f, signInWithRedirect = f, signOut = f, signInWithEmailAndPassword = f, createUserWithEmailAndPassword = f, sendPasswordResetEmail = f; export class GoogleAuthProvider { setCustomParameters() {} }' };
      await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ contentType: 'application/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: fake[/firebase-(\w+)\.js/.exec(r.request().url())[1]] }));
      await ctx.route('https://hibiki-sync.jaykim-can.workers.dev/**', async r => {
        const h = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }, q = r.request(); if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
        if (/\/put$/.test(q.url())) { const o = q.postDataJSON(); cloud.s = o.s; cloud.x = o.x; cloud.puts++; }
        return r.fulfill({ headers: h, contentType: 'application/json', body: JSON.stringify(/\/get$/.test(q.url()) ? { s: cloud.s, x: cloud.x } : { ok: true }) });
      });
      const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(B + 'univ/admissions/'); await p.waitForFunction(() => window.__T, null, { timeout: 60000 });
      await p.evaluate(() => { localStorage.clear(); const T = window.__T; T.S.lang = 'la'; T.quickStart(T.PACKS.la); T.regOf(T.PACKS.la).pledge = { d: '2026-12-13' }; if (T.R) T.R.qs = []; localStorage.setItem('towana-lang-v1', JSON.stringify(T.S)); });
      const synced = async n => { for (let i = 0; i < 100 && cloud.puts <= n; i++) await p.waitForTimeout(100); await p.waitForTimeout(400); return cloud.puts > n; };
      await p.goto(B + 'univ/learn/#home'); await p.reload(); await ready(p); const s0 = await synced(0);
      const play = async right => { for (let s = 0; s < 120; s++) {
        if (await p.evaluate(() => !window.__T.R)) return;
        await p.evaluate(rt => {
          const R = window.__T.R, q = R.qs && R.qs[R.i], opts = [...document.querySelectorAll('#app button.opt:not([disabled])')];
          if (q && opts.length && !R.done) { const good = b => b.textContent.replace(/^\d/, '').trim() === String(q.answer).trim(); opts.find(b => good(b) === rt).click(); return; }
          const nb = [...document.querySelectorAll('#app button')].filter(b => !b.disabled && !['quit', 'aprepb', 'apsend'].includes(b.id) && !b.classList.contains('fchip') && !b.classList.contains('opt'));
          if (nb.length) nb[nb.length - 1].click();
        }, right); await p.waitForTimeout(80);
      } };
      const shown = () => p.evaluate(() => !!document.querySelector('#app .result #again')), out = [];
      for (const [name, right, other, same] of [['合格', true, false], ['不合格', false, false], ['同じ講をまちがえる', false, false, true], ['ほかの端末の記録', true, true]]) {
        await p.evaluate(same => { const T = window.__T, k = Object.keys(T.S.units).find(x => T.S.units[x] >= 2); T.startUnit(same ? k.slice(3) : T.nextUnit(T.PACKS.la).id); }, !!same); await p.waitForFunction(() => window.__T.R, null, { timeout: 10000 });   // まちがい直しは、少しおいて始まる
        if (other) { const o = JSON.parse(cloud.s); o.units = Object.assign({}, o.units, { 'la|zz-test': 2 }); cloud.s = JSON.stringify(o); }
        await play(right); const n = cloud.puts, a = await shown(), sy = await synced(n - 1), c = await shown(); out.push([name, a, sy, c].join(':'));
        if (c) { await p.click('#again'); await p.waitForTimeout(300); if (await p.evaluate(() => window.__T.R)) { await p.goto(B + 'univ/learn/?' + out.length + '#home'); await ready(p); await synced(cloud.puts); } }
      }
      const got = await p.evaluate(() => window.__T.S.units['la|zz-test']);
      await p.goto(B + 'univ/learn/?h#home'); await ready(p); await synced(cloud.puts); await p.evaluate(() => { document.getElementById('app').firstElementChild.id = 'old12'; window.LANG_STATE.merge({ units: { 'la|zz-test2': 2 } }, {}); });
      const redraw = await p.evaluate(() => !document.getElementById('old12'));
      ok(s0 && got === 2 && redraw && out.every(x => /:true:true:true$/.test(x)) && !errs.length, 'ログイン中：同期のあとも結果の画面が閉じない（ホームは描き直す）', JSON.stringify({ out, got, redraw }) + (errs[0] || ''));
      if (process.env.SHOT12) await p.screenshot({ path: process.env.SHOT12 });
      await ctx.close();
    }
  } catch (e) { ok(false, 'テストの途中で止まった', e.message.split('\n')[0]); }
  await b.close(); server.close();
  console.log(fails ? `\n${fails} 件の失敗` : '\nすべて通りました'); process.exit(fails ? 1 : 0);
})();
