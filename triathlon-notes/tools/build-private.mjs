// 合言葉のページの中身を暗号化して enc/ に書く。元の文章はリポジトリに置かない。
// 使い方: NOTES_PASS='…' node triathlon-notes/tools/build-private.mjs <非公開の元フォルダ> <BGMのページのフォルダ>
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { webcrypto as C } from 'node:crypto';
import { PAGES, docPage } from './lib.mjs';
const [src, bgm] = process.argv.slice(2), pass = (process.env.NOTES_PASS || '').toLowerCase().replace(/[^a-z0-9]/g, '');
if (!src || !bgm || pass.length < 20) { console.error('NOTES_PASS（20文字以上）と、フォルダ2つが要ります'); process.exit(2); }
const N = new URL('../', import.meta.url), E = new URL('enc/', N), te = new TextEncoder();
const S = new URL('salt.json', E); let conf;
if (existsSync(S)) conf = JSON.parse(readFileSync(S)); else conf = { salt: Buffer.from(C.getRandomValues(new Uint8Array(16))).toString('hex'), iter: 1000000 };
const base = await C.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
const key = await C.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(conf.salt, 'hex'), iterations: conf.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const old = existsSync(new URL('world.bin', E)) && readFileSync(new URL('world.bin', E));
if (old) await C.subtle.decrypt({ name: 'AES-GCM', iv: old.subarray(0, 12), additionalData: te.encode('world') }, key, old.subarray(12)).catch(() => { console.error('前と合言葉がちがいます。変える時は enc/ を消してから'); process.exit(2); });
rmSync(E, { recursive: true, force: true }); mkdirSync(E); writeFileSync(S, JSON.stringify(conf));
const seal = async (name, buf) => { const iv = C.getRandomValues(new Uint8Array(12)); writeFileSync(new URL(name + '.bin', E), Buffer.concat([iv, Buffer.from(await C.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(name) }, key, buf))])); };
const figs = Object.fromEntries(readdirSync(src).filter(f => f.endsWith('.svg')).map(f => [f, readFileSync(`${src}/${f}`, 'utf8').trim()]));
for (const p of PAGES.filter(p => p.lock)) {
  let html, files = {};
  if (p.id === 'bgm') {
    html = readFileSync(`${bgm}/index.html`, 'utf8').replace(/<meta name="claude:search"[^>]*>\n?/, '<meta name="robots" content="noindex">\n')
      .replace('<head>', '<head><script>window.__notes.hook()</script>').replace(/(<audio [^>]*?) src="/g, '$1 data-src="')
      .replace('<main>', '<main><p><a href="../" style="color:inherit">トライアスロンの資料へ</a></p>');
    let i = 0; for (const f of readdirSync(bgm, { recursive: true }).filter(f => /\.(mp3|json)$/.test(f) && html.includes(f.replace(/\.mp3$/, ''))).sort()) { files[f] = 'm' + ++i; await seal(files[f], readFileSync(`${bgm}/${f}`)); }
  } else {
    html = docPage(p, readFileSync(`${src}/${p.id}.md`, 'utf8'), figs)
      .replace(/<img src="([^"]+)"/g, (_, f) => `<img src="data:image/jpeg;base64,${readFileSync(`${src}/${f}`).toString('base64')}"`);
  }
  await seal(p.id, te.encode(JSON.stringify({ html, files })));
}
console.log('暗号化した: ' + readdirSync(E).length + 'ファイル');
