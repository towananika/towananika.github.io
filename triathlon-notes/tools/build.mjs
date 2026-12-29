// 資料のページを暗号化して enc/ に書き、公開する入れ物（中身のないHTML）を作る。元の文章と絵は、このリポジトリに置かない。
// 使い方: NOTES_PASS='合言葉' node triathlon-notes/tools/build.mjs <資料のフォルダ> <BGMのページのフォルダ>
//   <資料のフォルダ>/admin/    管理者以上が見るもの。notes/index.html（入口）、notes/<名前>/index.html と絵。先に design/build.mjs で作っておく
//     admin/staff.json  関係者に見せるページと、そこから外す言葉
//   <資料のフォルダ>/private/  オーナーだけが見るもの。pages.json、*.md、*.svg
// 鍵は3つ。オーナーの鍵は合言葉から作る。管理者と関係者の鍵はでたらめな32バイトで、オーナーの鍵で暗号化して enc/k.bin と enc/k2.bin に置く（オーナーが開いた時に、画面がサーバーへ渡す）。
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { webcrypto as C, createHmac, createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { posix as path } from 'node:path';
const [dir, bgm] = process.argv.slice(2), pass = (process.env.NOTES_PASS || '').toLowerCase().replace(/[^a-z0-9]/g, '');
if (!dir || !bgm || pass.length < 20) { console.error('NOTES_PASS（20文字以上）と、フォルダ2つが要ります'); process.exit(2); }
const adm = `${dir}/admin`, own = `${dir}/private`, N = new URL('../', import.meta.url), E = new URL('enc/', N), te = new TextEncoder();
const text = f => readFileSync(f, 'utf8'), json = f => JSON.parse(text(f)), svgs = d => Object.fromEntries(readdirSync(d).filter(f => f.endsWith('.svg')).map(f => [f, text(`${d}/${f}`).trim()]));
const OWNER = json(`${own}/pages.json`);
const { docPage, toHtml, list, PAGES: ADMIN } = await import(`${adm}/design/lib.mjs`); // 見た目は、管理者のページと同じ部品

// 1. 鍵
mkdirSync(E, { recursive: true });
const S = new URL('salt.json', E), conf = existsSync(S) ? json(S) : { salt: Buffer.from(C.getRandomValues(new Uint8Array(16))).toString('hex'), iter: 1000000 };
writeFileSync(S, JSON.stringify(conf));
const aes = raw => C.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
const base = await C.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
const ownerKey = await C.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(conf.salt, 'hex'), iterations: conf.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const read = async (key, name) => {
  const f = new URL(name + '.bin', E); if (!existsSync(f)) return null; const b = readFileSync(f);
  return Buffer.from(await C.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(name) }, key, b.subarray(12)));
};
await read(ownerKey, 'world').catch(() => { console.error('前と合言葉がちがいます。変える時は enc/ を消してから'); process.exit(2); });
const used = new Set(['salt.json']); let fresh = 0;
// 中身が前と同じなら、前の暗号文をそのまま使う（作り直すたびに履歴が何十MBもふえるのを防ぐ）
const seal = async (key, name, data) => {
  const buf = Buffer.from(data); if (used.has(name + '.bin')) return; used.add(name + '.bin');
  if ((await read(key, name).catch(() => null))?.equals(buf)) return;
  const iv = C.getRandomValues(new Uint8Array(12)); fresh++;
  writeFileSync(new URL(name + '.bin', E), Buffer.concat([iv, Buffer.from(await C.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(name) }, key, buf))]));
};
const spare = async name => { const raw = await read(ownerKey, name) || Buffer.from(C.getRandomValues(new Uint8Array(32))); await seal(ownerKey, name, raw); return raw; };
const adminRaw = await spare('k'), adminKey = await aes(adminRaw), staffRaw = await spare('k2'), staffKey = await aes(staffRaw);

// 2. 暗号化
const hook = html => { if (!html.includes('<head>')) throw Error('<head> がないページは、絵が出ない'); return html.replace('<head>', '<head><script>window.__notes.hook()</script>').replace(/(<(?:img|audio|video)\b[^>]*?) src="(?!data:|https?:|\/)/g, '$1 data-src="'); };
const MEDIA = /\.(jpe?g|png|webp|gif|mp3|mp4|json)$/;
// 絵は軽い WebP にしてから暗号化する。変えた絵は <資料のフォルダ>/webp/ に取っておく（同じ絵なら、いつも同じ中身になる）。
// ふつうの絵は幅1600まで、札の絵（ul.tiles と .mosaic の中、data-small を付けた img）は幅720まで。元より重くなる時は、元のまま使う
const SMALL = '#s', PIC = /\.(jpe?g|png)$/, W = `${dir}/webp`; mkdirSync(W, { recursive: true });
const webps = (list, w) => { const todo = []; const out = list.map(([buf, src]) => { const o = `${W}/${createHash('sha256').update(buf).digest('hex').slice(0, 24)}-${w}.webp`; if (!existsSync(o)) todo.push({ src, out: o, w }); return o; }); if (todo.length) execFileSync('python3', [new URL('webp.py', import.meta.url).pathname], { input: JSON.stringify(todo) }); return out; };
const lite = new Map(); // `絵の場所|幅` → 中身
const pic = (m, w) => { const k = `${m}|${w}`; if (!lite.has(k)) { const f = `${root}/${m}`, buf = readFileSync(f); let b = buf; if (PIC.test(m)) { b = readFileSync(webps([[buf, f]], w)[0]); if (b.length > buf.length) b = buf; } lite.set(k, b); } return lite.get(k); };
const small = html => html.replace(/<(ul|div|section) class="(?:tiles|mosaic)"[\s\S]*?<\/\1>/g, b => b.replace(/(<img\b[^>]*? src=")([^":]+\.(?:jpe?g|png))"/g, `$1$2${SMALL}"`))
  .replace(/<img\b(?=[^>]* data-small[ =>])[^>]*>/g, t => t.replace(/( src=")([^"#:]+\.(?:jpe?g|png))"/, `$1$2${SMALL}"`));
// ページの中に直接入っている絵（data:）も軽くする
const inline = html => { const hit = [...new Set(html.match(/data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]{8000,}/g) || [])]; if (!hit.length) return html;
  const bufs = hit.map(u => { const b = Buffer.from(u.split(',')[1], 'base64'), f = `${W}/src-${createHash('sha256').update(b).digest('hex').slice(0, 24)}`; return [b, f]; });
  for (const [b, f] of bufs) writeFileSync(f, b);
  const out = new Map(webps(bufs, 1600).map((o, i) => { const w = readFileSync(o); return [hit[i], w.length < bufs[i][0].length ? 'data:image/webp;base64,' + w.toString('base64') : hit[i]]; }));
  for (const [, f] of bufs) rmSync(f, { force: true });
  return html.replace(/data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]{8000,}/g, u => out.get(u)); };
const lighten = html => small(inline(html));
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
const nameOf = f => f === 'index.html' ? 'home' : f.replace(/\/index\.html$/, '').replaceAll('/', '--');
const root = `${adm}/notes`, all = walk(root).map(f => f.slice(root.length + 1)), stubs = {};
webps(all.filter(m => PIC.test(m)).map(m => [readFileSync(`${root}/${m}`), `${root}/${m}`]), 1600); // まとめて先に作る
// ページが使う絵などを暗号化する。関係者も見る絵は関係者の鍵（名前が s で始まる）、ほかは管理者の鍵（a で始まる）。here はページのフォルダ
const STAFF = json(`${adm}/staff.json`), shared = new Set();
const uses = (html, here, m) => path.dirname(m) === here ? html.includes(path.basename(m).replace(MEDIA, '')) : html.includes(`"${path.relative(here, m)}"`) || html.includes(`"${path.relative(here, m)}${SMALL}"`);
const assets = async (html, here) => {
  const files = {};
  for (const m of all.filter(m => MEDIA.test(m))) {
    const rel = path.relative(here, m);
    // 同じフォルダの絵は名前だけ（スクリプトが .jpg を足す時がある）、ほかのフォルダの絵はアドレス全部が、ページの中にあるものを入れる
    const put = async (n, w) => { const buf = pic(m, w), [a, raw, key] = shared.has(m) ? ['s', staffRaw, staffKey] : ['a', adminRaw, adminKey]; files[n] = a + createHmac('sha256', raw).update(buf).digest('hex').slice(0, 20); await seal(key, files[n], buf); };
    if (html.includes(`"${rel}${SMALL}"`)) await put(rel + SMALL, 720);
    if (uses(html, here, m)) await put(rel, 1600);
  }
  for (const [, f] of hook(html).matchAll(/<(?:img|audio|video)\b[^>]*? data-src="([^"$]+)"/g)) if (!files[f]) throw Error(`絵がない: ${here} の ${f}`);
  return files;
};
// 関係者用の版：メニューを関係者のものに替え、見られないページへのリンクと、記録（AIL）、オーナーの一覧の場所を外す
const menu = (now, items = STAFF.menu) => `<nav class="rail" aria-label="ページ"><div>${items.map(([id, t]) => `<a href="/triathlon-notes/${id}/"${id === now ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div></nav>`;
const forStaff = (html, id) => {
  const ok = u => { const m = u.match(/^(?:\/triathlon-notes\/|(?:\.\.\/)+)([^#?]*?)\/?(?:[#?].*)?$/); return !m || !m[1] || STAFF.pages.includes(m[1]); };
  html = html.replace(/<nav class="rail"[\s\S]*?<\/nav>/, menu(id)).replace(/<aside class="near">[\s\S]*?<\/aside>/, '').replace(/<details class="ail">[\s\S]*?<\/details>/g, '').replace(/<div id="more"[^>]*><\/div>/, '')
    .replace(/<li data-dept="[^"]*"><a href="([^"]*)">[\s\S]*?<\/a><\/li>/g, (a, u) => ok(u) ? a : '')
    .replace(/<a\b[^>]*? ?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (a, u, t) => ok(u) ? a : t);
  for (const [a, b] of STAFF.cut) html = html.replace(new RegExp(a, 'g'), b);
  const seen = html.replace(/<style>[\s\S]*?<\/style>/g, ''), bad = STAFF.stop.map(w => seen.match(new RegExp(`.{0,20}${w}.{0,20}`))?.[0]).filter(Boolean);
  if (bad.length) throw Error(`関係者用の ${id} に、見せない言葉がある: ${bad.join(' / ')}`);
  return html;
};
const staff = STAFF.pages.map(id => [id, lighten(forStaff(text(`${root}/${id}/index.html`), id))]);
for (const [id, html] of staff) for (const m of all) if (MEDIA.test(m) && uses(html, id, m)) shared.add(m);
for (const [id, html] of staff) {
  const data = JSON.stringify({ html: hook(html), files: await assets(html, id) });
  await seal(staffKey, 's--' + id.replaceAll('/', '--'), data); if (id === STAFF.home) await seal(staffKey, 's--home', data);
}
for (const f of all.filter(f => /(^|\/)index\.html$/.test(f))) {
  const html = lighten(text(`${root}/${f}`)), files = await assets(html, path.dirname(f)), name = nameOf(f);
  await seal(adminKey, name, JSON.stringify({ html: hook(html), files })); stubs[f] = name;
}
for (const p of ADMIN) if (!stubs[p.id + '/index.html']) throw Error('ページがない: ' + p.id);
const figs = svgs(own);
for (const p of OWNER) {
  let html, files = {};
  if (stubs[p.id + '/index.html']) throw Error('同じ名前のページ: ' + p.id);
  if (p.id === 'bgm') {
    html = hook(text(`${bgm}/index.html`).replace(/<meta name="claude:search"[^>]*>\n?/, '<meta name="robots" content="noindex">\n').replace('<main>', '<main><p><a href="../" style="color:inherit">トライアスロンの資料へ</a></p>'));
    const was = JSON.parse(await read(ownerKey, 'bgm') || '{}').files || {}, taken = new Set(Object.values(was)); let i = 0;
    const next = () => { while (taken.has('m' + ++i)); return 'm' + i; };
    for (const f of readdirSync(bgm, { recursive: true }).filter(f => /\.(mp3|mp4|json)$/.test(f) && html.includes(f.replace(/\.mp3$/, ''))).sort()) { files[f] = was[f] || next(); await seal(ownerKey, files[f], readFileSync(`${bgm}/${f}`)); }
  } else {
    html = docPage(p, text(`${own}/${p.id}.md`), figs, [...ADMIN, ...OWNER]).replace(/<img src="([^"/:]+)"/g, (_, f) => `<img src="data:image/jpeg;base64,${readFileSync(`${own}/${f}`).toString('base64')}"`); html = lighten(html);
    files = await assets(html, p.id); html = hook(html);
  }
  await seal(ownerKey, p.id, JSON.stringify({ html, files })); stubs[p.id + '/index.html'] = p.id;
}
// 保管庫（/artifacts/）。元は <資料のフォルダ>/hokan/。1枚のページで、選んだ資料だけを復号して見せる。オーナーだけ
{ const H = `${dir}/hokan`, files = {}, groups = {}, title = f => (/\.html$/.test(f) ? text(`${H}/${f}`).match(/<title>([^<]*)/)?.[1] : text(`${H}/${f}`).match(/^#\s+(.+)$/m)?.[1])?.trim() || path.basename(f).replace(/\.\w+$/, '');
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), names = walk(H).map(f => f.slice(H.length + 1)).sort((a, b) => a.localeCompare(b, 'ja'));
  const own32 = Buffer.from(await C.subtle.exportKey('raw', await C.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(conf.salt, 'hex'), iterations: conf.iter }, base, { name: 'AES-GCM', length: 256 }, true, ['encrypt'])));
  for (const f of names) {
    let body = text(`${H}/${f}`); if (/\.md$/.test(f)) { try { body = toHtml(body); } catch (e) { body = `<pre>${esc(body)}</pre>`; } }
    files[f] = 'h' + createHmac('sha256', own32).update(f + '\n' + body).digest('hex').slice(0, 20); await seal(ownerKey, files[f], body);
    if (!/(^|\/)README\.md$|^CLAUDE\.md$/.test(f)) (groups[f.split('/')[0]] ||= []).push(f);
  }
  const heads = Object.fromEntries(Object.keys(groups).map(g => [g, title(`${g}/README.md`).replace(/ の保管資料.*/, '')]));
  const html = docPage({ id: 'hokan', t: '保管庫', d: '' }, '# 保管庫\n\n前に作った資料です。題名を押すと、下に開きます。', {}, []).replace('</main>', `<p><label for="q">さがす</label> <input id="q" type="search" style="font:inherit;min-height:44px;width:min(100%,22em)"></p><p id="st" role="status"></p><article id="v" tabindex="-1"></article>${Object.entries(groups).map(([g, l]) => `<section class="hg"><h2>${esc(heads[g])}</h2><ul>${l.map(f => `<li><a href="#${encodeURIComponent(f)}" data-f="${esc(f)}">${esc(title(f))}</a>${/\.html$/.test(f) ? '（動く版）' : ''}</li>`).join('')}</ul></section>`).join('')}</main>`)
    .replace('</body>', () => `<script>{const v=document.getElementById('v'),st=document.getElementById('st'),as=[...document.querySelectorAll('[data-f]')];
const go=async f=>{const a=as.find(x=>x.dataset.f===f);if(!a)return;st.textContent='開いています';try{const t=await(await fetch(f)).text();v.replaceChildren();if(/\\.html$/.test(f)){const i=document.createElement('iframe');i.sandbox='allow-scripts allow-popups allow-forms allow-modals';i.title=a.textContent;i.style.cssText='width:100%;height:85vh;border:1px solid #b9d8ee;background:#fff';i.srcdoc=t;v.append(i)}else v.innerHTML=t;st.textContent=a.textContent;v.scrollIntoView();v.focus({preventScroll:true})}catch(e){st.textContent='開けませんでした。もう一度押してください。'}};
for(const a of as)a.onclick=e=>{e.preventDefault();history.replaceState(null,'','#'+encodeURIComponent(a.dataset.f));go(a.dataset.f)};
document.getElementById('q').oninput=e=>{const w=e.target.value.trim().toLowerCase();for(const a of as)a.parentElement.hidden=!!w&&!(a.textContent+a.dataset.f).toLowerCase().includes(w);for(const s of document.querySelectorAll('.hg'))s.hidden=![...s.querySelectorAll('li')].some(l=>!l.hidden)};
if(location.hash)go(decodeURIComponent(location.hash.slice(1)))}</script></body>`);
  await seal(ownerKey, 'hokan', JSON.stringify({ html: hook(html), files })); stubs['../artifacts/index.html'] = 'hokan'; }
await seal(ownerKey, 'list', list(OWNER));
// 合言葉ごとの箱（q0、q1…）。合言葉から作った鍵で、その合言葉で開く版の鍵を入れておく。版の中身と合言葉は、資料のフォルダの omote/ に置く
{ const O = `${dir}/omote`, V = json(`${O}/pages.json`), raw = await spare('k3'), key = await aes(raw), seen = {};
  for (const p of V.pages) seen[p.id] = JSON.stringify({ html: hook(lighten(docPage(p, text(`${O}/${p.id}.md`), {}, []).replace(/<nav class="rail"[\s\S]*?<\/nav>/, menu(p.id, V.menu)))), files: {} });
  for (const name of Object.values(stubs)) await seal(key, 't--' + name, seen[name] || seen[V.home]);
  for (const [i, w] of json(`${O}/pass.json`).entries()) {
    const b = await C.subtle.importKey('raw', te.encode(w), 'PBKDF2', false, ['deriveKey']);
    await seal(await C.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(conf.salt, 'hex'), iterations: conf.iter }, b, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']), 'q' + i, raw);
  }
  conf.q = json(`${O}/pass.json`).length; writeFileSync(S, JSON.stringify(conf)); }
for (const f of readdirSync(E)) if (!used.has(f)) rmSync(new URL(f, E));

// 3. 入れ物。どのページも同じ形で、題名も、だれが見られるかも書かない
// 待ち時間をへらす：あとで要る物（ログイン、字）を、先に取り始める
const OWNFONT = (text(`${root}/index.html`).match(/<link rel="preload" as="font"[^>]+>/g) || []).join('');
const FONT = text(`${root}/index.html`).match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)?.[0], FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const AHEAD = up => `
<link rel="preconnect" href="https://hibiki-sync.jaykim-can.workers.dev" crossorigin><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="modulepreload" href="${up}account.js?v=2"><link rel="modulepreload" href="/triathlon/login/auth.js?v=0.29"><link rel="modulepreload" href="${FB}firebase-app.js"><link rel="modulepreload" href="${FB}firebase-auth.js">${FONT ? `
<link rel="preload" as="style" href="${FONT}">` : ''}${OWNFONT}`;
for (const [f, name] of Object.entries(stubs)) {
  const up = f.startsWith('../') ? '/triathlon-notes/' : '../'.repeat(f.split('/').length - 1), at = new URL(f, N); mkdirSync(new URL('.', at), { recursive: true });
  writeFileSync(at, `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${f.startsWith('../') ? 'とわなにかの資料' : 'トライアスロンの資料'}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="stylesheet" href="/triathlon-game/brand.css?v=1"><link rel="stylesheet" href="${up}notes.css?v=6">${AHEAD(up)}</head><body><main class="lock"><div data-tri-account></div>
<h1>読みこんでいます</h1><p id="s" role="status"></p><noscript><p>JavaScriptを使える設定にしてください。</p></noscript></main>
<script src="${up}lock.js?v=11" data-page="${name}"></script></body></html>
`);
}
for (const f of walk(N.pathname.replace(/\/$/, '')).map(f => f.slice(N.pathname.length))) if (/(^|\/)index\.html$/.test(f) && !stubs[f]) rmSync(new URL(f, N)); // 元がなくなったページ
console.log(`暗号化した: ${used.size}ファイル（新しくしたもの ${fresh}）、ページ ${Object.keys(stubs).length}`);
