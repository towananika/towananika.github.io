// 科目の「中身の質」を測る（2026-12-16、自由七科の質をさらに上げる企画。物差し quality.js は「あるか」を数えるので95%で止まる。こちらは中身を数える）。
//   ひびき「昔から考えた本質のことであって…現在と現代に例えるとか、身近に感じられるように教養を学べる科目があればいいな」→ カード「両方やる」。
//   企画書 https://claude.ai/artifact/81e99qis1xwu1cStHQLqmd 。次の版（data/ed/）も入れて測る（quality.js --next と同じ）。
// 使い方：univ フォルダで  node tools/substance.js            … 自由七科7科目
//                          node tools/substance.js las190     … その科目（id）。くわしく
//                          --links をつけると、課題のリンクを開いて確かめる（約1分）
// 6つの点（各 0〜100、平均が「中身の質」）：
//   公平   … 選択肢で正解がいちばん長い問いの割合 L から (100−L)/75（でたらめで25%、L が25%以下で100）。講の問い・期末だけの問い、英語と日本語
//   今     … 「今につなぐ」（LA_FMT.now）がある講、または本文に今の暮らしの物（スマホ・AI・GPS…）が出る講の割合
//   七科   … ほかの自由七科に触れる講が4つ以上で100
//   原典   … 講の課題の読む時間のうち原典（'src'）が50%以上で100
//   リンク … 課題のリンクが開く割合（--links のときだけ。ないときは数えない）
//   長文   … 科目のレポート（LA_FMT.pp、見本3段階以上）があれば100
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), LINKS = process.argv.includes('--links'), ARGS = process.argv.slice(2).filter(a => !a.startsWith('--'));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ctx = vm.createContext({ console }); ctx.window = ctx; ctx.self = ctx;
[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]).forEach(s => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), ctx, { filename: s }); } catch (e) { console.error('読めない', s, e.message); } });
const W = ctx.window, F = W.LA_FMT || {}, J = W.LA_JA || {};
const LIB7 = ['las170', 'las160', 'las180', 'las140', 'las190', 'las290', 'las210'];
const NAMES = { las170: ['LAS 170', 'grammar', '文法学'], las160: ['LAS 160', 'logic', '論理学'], las180: ['LAS 180', 'number theory', '数論'], las140: ['LAS 140', 'rhetoric', '修辞学'], las190: ['LAS 190', 'geometry', '幾何学'], las290: ['LAS 290', 'sound and number', '音と数'], las210: ['LAS 210', 'astronomy', '天文学'] };
const MOD = /\b(phone|smartphone|apps?|online|internet|website|AI|chatbot|computer|software|GPS|social media|YouTube|video|game|machine translation|password|credit card|bank|barcode|QR|ISBN|streaming|MP3|digital|satellite|email|text message|advert|news|election|algorithm|data|startup|subway|exam|job|interview|presentation|19[89]\d|20[0-2]\d)\b/i;
const all = []; Object.values(W.LANG_PACKS || {}).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => { if (s && s.units && !all.some(x => x.id === s.id)) all.push(s); })));
const longest = (a, bad) => { const b = Array.isArray(bad) ? bad : [bad]; if (!b.length) return null; const L = [a, ...b].map(s => String(s).length); return L[0] > Math.max(...L.slice(1)); };

function measure(sj) {
  const us = sj.units.filter(u => u.kind === 'read' && u.text), n = us.length; if (n < 10) return null;
  let qn = 0, ql = 0; const urls = []; let rd = 0, src = 0, now = 0, nowF = 0, xr = 0, pp = 0;
  const other = LIB7.filter(x => x !== sj.id).map(x => NAMES[x]);
  for (const u of us) {
    const j = J[u.id] || {}, f = F[u.id] || {};
    (u.qs || []).concat(u.fx || []).forEach(x => { const r = longest(x.a, x.bad); if (r !== null) { qn++; if (r) ql++; } });
    (j.q || []).concat(j.fx || []).forEach(x => { if (!x) return; const r = longest(x[1], x[2]); if (r !== null) { qn++; if (r) ql++; } });
    if (f.now || f.nowj) { now++; nowF++; } else if (MOD.test(u.text)) now++;
    const txt = [u.text, j.x, ...(f.now || []), ...(f.nowj || []), ...((f.hw || {}).rd || []).map(r => r[3]), ...((f.hw || {}).px || []).map(p => p[0])].filter(Boolean).join(' ');
    if (other.some(([c, en, ja]) => txt.includes(c) || txt.toLowerCase().includes(en) || txt.includes(ja))) xr++;
    ((f.hw || {}).rd || []).forEach(r => { rd += +r[2] || 0; if (r[4] === 'src') src += +r[2] || 0; urls.push(r[1]); });
    if ((f.pp && (f.pp.a || []).length >= 3) || (f.ppj && (f.ppj.a || []).length >= 3)) pp = 1;
  }
  const L = qn ? 100 * ql / qn : 0;
  const parts = { 公平: Math.max(0, Math.min(100, (100 - L) / 75 * 100)), 今: 100 * now / n, 七科: Math.min(100, xr / 4 * 100), 原典: rd ? Math.min(100, 100 * src / rd / 0.5) : 0, 長文: pp * 100 };
  return { sj, n, parts, L, nowF, xr, srcPct: rd ? 100 * src / rd : 0, urls: [...new Set(urls)] };
}
async function linkOk(urls) {
  const ok = {}; let i = 0;
  const one = async u => { try { const r = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Mozilla/5.0' } }); ok[u] = r.status; } catch (e) { ok[u] = 0; } };
  const run = async () => { while (i < urls.length) await one(urls[i++]); };
  await Promise.all(Array.from({ length: 12 }, run)); return ok;
}
(async () => {
  const ids = ARGS.length ? ARGS : LIB7;
  const rs = ids.map(id => all.find(s => s.id === id || s.code === id)).filter(Boolean).map(measure).filter(Boolean);
  if (LINKS) { const st = await linkOk([...new Set(rs.flatMap(r => r.urls))]); rs.forEach(r => { r.parts.リンク = 100 * r.urls.filter(u => st[u] === 200).length / (r.urls.length || 1); r.bad = r.urls.filter(u => st[u] !== 200).map(u => st[u] + ' ' + u); }); }
  const avg = o => Object.values(o).reduce((a, b) => a + b, 0) / Object.keys(o).length;
  rs.forEach(r => {
    const p = r.parts, f = x => String(Math.round(x)).padStart(3);
    console.log(`${r.sj.code} ${r.sj.title}  中身の質 ${Math.round(avg(p))}%  （${Object.entries(p).map(([k, v]) => k + f(v)).join('  ')}）`);
    if (ids.length === 1 || ARGS.length) console.log(`  正解がいちばん長い ${Math.round(r.L)}%・今につなぐ ${r.nowF}/${r.n}講・七科にふれる ${r.xr}講・原典 ${Math.round(r.srcPct)}%`);
    (r.bad || []).forEach(b => console.log('  開かない', b));
  });
  if (rs.length > 1) console.log(`平均 ${Math.round(rs.reduce((a, r) => a + avg(r.parts), 0) / rs.length)}%`);
})();
