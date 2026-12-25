// 体と服のファイルを、中身を減らさずに小さくする → .pk.bin。読む側は src/pack.js
// 使い方：node tools/pack.mjs /tmp/b（meshoptimizer を入れたフォルダ）。frame.bin か wear-hero.bin を作り直したら、これも回して、読む所の ?v= を上げる
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { MAGIC, unpack } from '../src/pack.js';
const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), nm = path.resolve(process.argv[2] || '/tmp/b');
const { MeshoptEncoder: ME } = await import(pathToFileURL(nm + '/node_modules/meshoptimizer/meshopt_encoder.js')); await ME.ready;
const BODY = [[2, 3], [2, 2], [1, 3], [1, 12], [1, 1], [1, 3], [1, 3], [1, 1], [1, 4], [1, 4]], WEAR = [[2, 3], [2, 2], [1, 3], [1, 4], [1, 4], [1, 3]]; // [1つの数のバイト, 1頂点の数]。ならびは lite-src.js と wear/dress.js の読み方と同じ
const u16 = (b) => new Uint16Array(Uint8Array.from(b).buffer);
function enc(a, n, w, s) { const o = Buffer.alloc(n * w * s), M = w === 2 ? 65535 : 255, top = (M + 1) / 2; for (let c = 0; c < s; c++) { let p = 0; const at = c * n * w; for (let i = 0; i < n; i++) { const v = a[i * s + c]; let d = (v - p) & M; p = v; d = ((d << 1) ^ (d >= top ? M : 0)) & M; o[at + i] = d & 255; if (w === 2) o[at + n + i] = d >> 8; } } return o; }
function pack(from, to, lay, ids, sort) {
  const z = zlib.gunzipSync(fs.readFileSync(path.join(here, from))), n0 = z.readUInt32LE(0), H = JSON.parse(z.subarray(4, 4 + n0)), files = [], plain = [], heads = []; let at = 0;
  for (const h of H.filter((q) => !ids || ids.includes(q.id))) {
    const b = z.subarray(4 + n0 + h.at, 4 + n0 + h.at + h.bin), rest = z.subarray(4 + n0 + h.at + h.bin, 4 + n0 + h.at + h.bin + (h.img || 0)), n = h.n; let ix = Uint32Array.from(u16(b.subarray(0, h.ni * 2))), inv = null, p = h.ni * 2;
    // 三角形と頂点を、となりどうしが近くなる順にならべかえる。はじめの nl の分は輪かくの線に使うので、その前と後ろを混ぜない
    if (sort) { const part = (q) => { if (!q.length) return []; const o = Uint32Array.from(q), [re] = ME.reorderMesh(o, true, true), old = []; re.forEach((v, i) => { if (v !== 0xffffffff) old[v] = i; }); return Array.from(o, (v) => old[v]); }, all = [...part(ix.slice(0, h.nl)), ...part(ix.slice(h.nl))], no = new Map(); for (const v of all) if (!no.has(v)) no.set(v, no.size); if (no.size !== n) throw new Error(h.id + '：使っていない頂点がある'); inv = Uint32Array.from(no.keys()); ix = Uint32Array.from(all, (v) => no.get(v)); }
    const I = Uint16Array.from(ix), E = [enc(I, h.ni, 2, 1)], O = [Buffer.from(I.buffer)];
    for (const [w, s] of lay) { const src = b.subarray(p, p + n * w * s), a = w === 2 ? u16(src) : Uint8Array.from(src), q = new a.constructor(n * s); p += n * w * s; for (let i = 0; i < n; i++) for (let c = 0; c < s; c++) q[i * s + c] = a[(inv ? inv[i] : i) * s + c]; E.push(enc(q, n, w, s)); O.push(Buffer.from(q.buffer)); }
    if (p !== h.bin) throw new Error((h.id || h.name) + '：大きさが合わない ' + p + ' ' + h.bin); files.push(...E, rest); plain.push(...O, rest); heads.push({ ...h, at }); at += h.bin + (h.img || 0);
  }
  const J = Buffer.from(JSON.stringify({ lay, heads })), top = Buffer.alloc(8); top.writeUInt32LE(MAGIC, 0); top.writeUInt32LE(J.length, 4); const body = Buffer.concat([top, J, ...files]), out = zlib.gzipSync(body, { level: 9 });
  const back = Buffer.from(unpack(new Uint8Array(body))), hj = Buffer.from(JSON.stringify(heads)), hl = Buffer.alloc(4); hl.writeUInt32LE(hj.length); if (!back.equals(Buffer.concat([hl, hj, ...plain]))) throw new Error(to + '：もどした物が、もとと同じにならない');
  fs.writeFileSync(path.join(here, to), out); console.log(to, (out.length / 1024).toFixed(0) + 'KB', heads.map((h) => (h.id || h.name) + ' ' + h.ni / 3).join('、'));
}
pack('frame.bin', 'cast.pk.bin', BODY, ['nagi', 'ren', 'kaya'], true); // 見本のページ用
// 1人ずつ：ゲームは、その場に出る人だけを読む
{ const z = zlib.gunzipSync(fs.readFileSync(path.join(here, 'frame.bin'))), ids = JSON.parse(z.subarray(4, 4 + z.readUInt32LE(0))).map((h) => h.id), dir = path.join(here, 'body'); fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (!ids.includes(f.replace('.pk.bin', ''))) fs.unlinkSync(path.join(dir, f)); for (const id of ids) pack('frame.bin', `body/${id}.pk.bin`, BODY, [id], true); }
pack('wear-hero.bin', 'wear-hero.pk.bin', WEAR, null, false); // 主役の服
