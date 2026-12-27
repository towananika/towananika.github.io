// 合言葉のページの中身を暗号化して enc/ に書く。元の文章はリポジトリに置かない。
// 使い方: NOTES_PASS='…' node triathlon-notes/tools/build-private.mjs <非公開の元フォルダ> <BGMのページのフォルダ>
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { webcrypto as C } from 'node:crypto';
import { PAGES as OPEN, docPage, list } from './lib.mjs';
const [src, bgm] = process.argv.slice(2), pass = (process.env.NOTES_PASS || '').toLowerCase().replace(/[^a-z0-9]/g, '');
if (!src || !bgm || pass.length < 20) { console.error('NOTES_PASS（20文字以上）と、フォルダ2つが要ります'); process.exit(2); }
const LOCKED = JSON.parse(readFileSync(`${src}/pages.json`, 'utf8')), PAGES = [...OPEN, ...LOCKED];
const N = new URL('../', import.meta.url), E = new URL('enc/', N), te = new TextEncoder();
const S = new URL('salt.json', E); let conf;
if (existsSync(S)) conf = JSON.parse(readFileSync(S)); else conf = { salt: Buffer.from(C.getRandomValues(new Uint8Array(16))).toString('hex'), iter: 1000000 };
const base = await C.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveKey']);
const key = await C.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: Buffer.from(conf.salt, 'hex'), iterations: conf.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const old = existsSync(new URL('world.bin', E)) && readFileSync(new URL('world.bin', E));
if (old) await C.subtle.decrypt({ name: 'AES-GCM', iv: old.subarray(0, 12), additionalData: te.encode('world') }, key, old.subarray(12)).catch(() => { console.error('前と合言葉がちがいます。変える時は enc/ を消してから'); process.exit(2); });
mkdirSync(E, { recursive: true }); writeFileSync(S, JSON.stringify(conf));
// 中身が前と同じなら、前の暗号文をそのまま使う（作り直すたびに履歴が何十MBもふえるのを防ぐ）
const read = async name => { const f = new URL(name + '.bin', E); if (!existsSync(f)) return null; const b = readFileSync(f); return Buffer.from(await C.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(name) }, key, b.subarray(12))); };
const used = new Set(['salt.json']); let fresh = 0;
const seal = async (name, buf) => {
  used.add(name + '.bin'); if ((await read(name))?.equals(Buffer.from(buf))) return;
  const iv = C.getRandomValues(new Uint8Array(12)); fresh++;
  writeFileSync(new URL(name + '.bin', E), Buffer.concat([iv, Buffer.from(await C.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(name) }, key, buf))]));
};
const figs = Object.fromEntries(readdirSync(src).filter(f => f.endsWith('.svg')).map(f => [f, readFileSync(`${src}/${f}`, 'utf8').trim()]));
for (const p of LOCKED) {
  let html, files = {};
  if (p.id === 'bgm') {
    html = readFileSync(`${bgm}/index.html`, 'utf8').replace(/<meta name="claude:search"[^>]*>\n?/, '<meta name="robots" content="noindex">\n')
      .replace('<head>', '<head><script>window.__notes.hook()</script>').replace(/(<(?:audio|video) [^>]*?) src="/g, '$1 data-src="')
      .replace('<main>', '<main><p><a href="../" style="color:inherit">トライアスロンの資料へ</a></p>');
    const was = JSON.parse(await read('bgm') || '{}').files || {}, taken = new Set(Object.values(was)); let i = 0;
    const next = () => { while (taken.has('m' + ++i)); return 'm' + i; };
    for (const f of readdirSync(bgm, { recursive: true }).filter(f => /\.(mp3|mp4|json)$/.test(f) && html.includes(f.replace(/\.mp3$/, ''))).sort()) { files[f] = was[f] || next(); await seal(files[f], readFileSync(`${bgm}/${f}`)); }
  } else {
    html = docPage(p, readFileSync(`${src}/${p.id}.md`, 'utf8'), figs, PAGES)
      .replace(/<img src="([^"]+)"/g, (_, f) => `<img src="data:image/jpeg;base64,${readFileSync(`${src}/${f}`).toString('base64')}"`);
  }
  await seal(p.id, te.encode(JSON.stringify({ html, files })));
}
await seal('list', te.encode(list(LOCKED.map(p => ({ ...p, g: 'オーナーだけに見えるページ' })))));
for (const f of readdirSync(E)) if (!used.has(f)) rmSync(new URL(f, E));
console.log(`暗号化した: ${used.size}ファイル（新しくしたもの ${fresh}）`);
