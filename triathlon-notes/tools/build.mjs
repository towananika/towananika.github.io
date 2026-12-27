// 資料のページを作り、中身を暗号化して enc/ に書き、公開する入れ物（中身のないHTML）を作る。元の文章と絵は、このリポジトリに置かない。
// 使い方: NOTES_PASS='合言葉' node triathlon-notes/tools/build.mjs <資料のフォルダ> <BGMのページのフォルダ> [--no-render]
//   <資料のフォルダ>/admin/    管理者以上が見るもの。pages.json、src/*.md、notes/index.html（入口）、notes/<名前>/index.html と絵
//   <資料のフォルダ>/private/  オーナーだけが見るもの。pages.json、*.md、*.svg
//   --no-render  admin/src の md から HTML を作り直さず、admin/notes にあるHTMLをそのまま使う
// 鍵は2つ。オーナーの鍵は合言葉から作る。管理者の鍵はでたらめな32バイトで、オーナーの鍵で暗号化して enc/k.bin に置く（オーナーが開いた時に、画面がサーバーへ渡す）。
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { webcrypto as C, createHmac } from 'node:crypto';
import { posix as path } from 'node:path';
import { docPage, head, list, account, accountJs } from './lib.mjs';
const [dir, bgm, flag] = process.argv.slice(2), pass = (process.env.NOTES_PASS || '').toLowerCase().replace(/[^a-z0-9]/g, '');
if (!dir || !bgm || pass.length < 20) { console.error('NOTES_PASS（20文字以上）と、フォルダ2つが要ります'); process.exit(2); }
const adm = `${dir}/admin`, own = `${dir}/private`, N = new URL('../', import.meta.url), E = new URL('enc/', N), te = new TextEncoder();
const text = f => readFileSync(f, 'utf8'), json = f => JSON.parse(text(f)), svgs = d => Object.fromEntries(readdirSync(d).filter(f => f.endsWith('.svg')).map(f => [f, text(`${d}/${f}`).trim()]));
const ADMIN = json(`${adm}/pages.json`), OWNER = json(`${own}/pages.json`);

// 1. 管理者以上のページのHTML
if (flag !== '--no-render') {
  const put = (id, h) => { mkdirSync(`${adm}/notes/${id}`, { recursive: true }); writeFileSync(`${adm}/notes/${id}/index.html`, h); }, figs = svgs(`${adm}/src`);
  for (const p of ADMIN) if (!p.own) put(p.id, docPage(p, text(`${adm}/src/${p.id}.md`), figs, ADMIN));
  put('.', `${head('トライアスロンの資料', '')}</head><body><main class="top">${account}<h1>トライアスロンの資料</h1>
<p>作っているゲーム「トライアスロン」の研究と案です。案は、まだ決まった設定ではありません。</p>
<div id="more"></div>
${list(ADMIN)}
</main>${accountJs('')}</body></html>
`);
}

// 2. 鍵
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
const adminRaw = await read(ownerKey, 'k') || Buffer.from(C.getRandomValues(new Uint8Array(32))), adminKey = await aes(adminRaw);
await seal(ownerKey, 'k', adminRaw);

// 3. 暗号化
const hook = html => html.replace('<head>', '<head><script>window.__notes.hook()</script>').replace(/(<(?:img|audio|video)\b[^>]*?) src="(?!data:|https?:)/g, '$1 data-src="');
const MEDIA = /\.(jpe?g|png|webp|gif|mp3|mp4|json)$/;
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
const nameOf = f => f === 'index.html' ? 'home' : f.replace(/\/index\.html$/, '').replaceAll('/', '--');
const root = `${adm}/notes`, all = walk(root).map(f => f.slice(root.length + 1)), stubs = {};
for (const f of all.filter(f => /(^|\/)index\.html$/.test(f))) {
  const html = text(`${root}/${f}`), files = {}, here = path.dirname(f), name = nameOf(f);
  for (const m of all.filter(m => MEDIA.test(m))) {
    const rel = path.relative(here, m), stem = path.basename(m).replace(MEDIA, '');
    // 同じフォルダの絵は名前だけ（スクリプトが .jpg を足す時がある）、ほかのフォルダの絵はアドレス全部が、ページの中にあるものを入れる
    if (!(path.dirname(m) === here ? html.includes(stem) : html.includes(rel))) continue;
    const buf = readFileSync(`${root}/${m}`); files[rel] = 'a' + createHmac('sha256', adminRaw).update(buf).digest('hex').slice(0, 20); await seal(adminKey, files[rel], buf);
  }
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
    html = docPage(p, text(`${own}/${p.id}.md`), figs, [...ADMIN, ...OWNER])
      .replace(/<img src="([^"]+)"/g, (_, f) => `<img src="data:image/jpeg;base64,${readFileSync(`${own}/${f}`).toString('base64')}"`);
  }
  await seal(ownerKey, p.id, JSON.stringify({ html, files })); stubs[p.id + '/index.html'] = p.id;
}
await seal(ownerKey, 'list', list(OWNER.map(p => ({ ...p, g: 'オーナーだけに見えるページ' }))));
for (const f of readdirSync(E)) if (!used.has(f)) rmSync(new URL(f, E));

// 4. 入れ物。どのページも同じ形で、題名も、だれが見られるかも書かない
for (const [f, name] of Object.entries(stubs)) {
  const up = '../'.repeat(f.split('/').length - 1), at = new URL(f, N); mkdirSync(new URL('.', at), { recursive: true });
  writeFileSync(at, `${head('トライアスロンの資料', up)}</head><body><main class="lock">${account}
<h1>読みこんでいます</h1><p id="s" role="status"></p><noscript><p>JavaScriptを使える設定にしてください。</p></noscript></main>
<script src="${up}lock.js?v=5" data-page="${name}"></script></body></html>
`);
}
for (const f of walk(N.pathname.replace(/\/$/, '')).map(f => f.slice(N.pathname.length))) if (/(^|\/)index\.html$/.test(f) && !stubs[f]) rmSync(new URL(f, N)); // 元がなくなったページ
console.log(`暗号化した: ${used.size}ファイル（新しくしたもの ${fresh}）、ページ ${Object.keys(stubs).length}`);
