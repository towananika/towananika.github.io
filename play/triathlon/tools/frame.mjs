// 線で描くための、面の少ない体をまとめる → frame.bin（形は lite.bin と同じなので、lite-src.js でそのまま読める）
// もと：光の駅伝の9人（play/light/run/chara/lite.bin）と、アサ・新しいキャラ（hero.bin。tools/bake-hero.cjs が焼く）
// 使い方：node tools/frame.mjs /tmp/b（meshoptimizer を入れたフォルダ）
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), nm = path.resolve(process.argv[2] || '/tmp/b');
const { HEAD } = await import(pathToFileURL(here + '/src/motion/people-new.js')); // 頭の小さい人は、9人の大きさにもどした場所で、目のまわりかを見る
const { MeshoptSimplifier: MS } = await import(pathToFileURL(nm + '/node_modules/meshoptimizer/meshopt_simplifier.js')); await MS.ready;
const NINE = ['coco', 'sora', 'yuna', 'rina', 'toki', 'mata', 'kagami', 'biri', 'sumi'], ERR = 0.0042, files = [], heads = [];
const read = (f) => { const z = zlib.gunzipSync(fs.readFileSync(f)), n = z.readUInt32LE(0); return { heads: JSON.parse(z.subarray(4, 4 + n)), base: 4 + n, z }; };
function thin(src, h) {
  const buf = src.z.subarray(src.base + h.at, src.base + h.at + h.bin), b = Uint8Array.from(buf).buffer, n = h.n; let at = 0; const take = (C, k) => { const a = new C(b, at, k); at += a.byteLength; return a; };
  const I = take(Uint16Array, h.ni), pos = take(Uint16Array, n * 3), rest = [[take(Uint16Array, n * 2), 2], [take(Int8Array, n * 3), 3], [take(Int8Array, n * 12), 12], [take(Uint8Array, n), 1], [take(Uint8Array, n * 3), 3], [take(Uint8Array, n * 3), 3], [take(Uint8Array, n), 1], [take(Uint8Array, n * 4), 4], [take(Uint8Array, n * 4), 4]], P = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) P[i] = h.lo[i % 3] + pos[i] / 65535 * (h.hi[i % 3] - h.lo[i % 3]);
  // 目のまわりは、形をへらさない
  const lock = new Uint8Array(n); const q = 0.9 / (HEAD[h.id] || 0.9), J = h.joints.head; for (let i = 0; i < n; i++) { const x = Math.abs(P[i * 3]) * q, y = J[1] + (P[i * 3 + 1] - J[1]) * q, z = J[2] + (P[i * 3 + 2] - J[2]) * q; if (z > (HEAD[h.id] ? 0.036 : 0.055) && x > 0.008 && x < 0.08 && y > (HEAD[h.id] ? 1.392 : 1.41) && y < 1.476 && !rest[3][0][i]) lock[i] = 1; }
  const eye = [], other = []; for (let i = 0; i < I.length; i += 3) (lock[I[i]] && lock[I[i + 1]] && lock[I[i + 2]] ? eye : other).push(I[i], I[i + 1], I[i + 2]);
  const [out] = MS.simplify(new Uint32Array(other), P, 3, 0, ERR, ['ErrorAbsolute', 'Prune', 'LockBorder'].slice(0, 2)), ix = eye.concat(Array.from(out)), map = new Map(); for (const v of ix) if (!map.has(v)) map.set(v, map.size); const old = [...map.keys()], pick = (a, s) => { const o = new a.constructor(old.length * s); old.forEach((v, j) => { for (let k = 0; k < s; k++) o[j * s + k] = a[v * s + k]; }); return Buffer.from(o.buffer); };
  const bin = Buffer.concat([Buffer.from(Uint16Array.from(ix.map((v) => map.get(v))).buffer), pick(pos, 3), ...rest.map(([a, s]) => pick(a, s))]), img = src.z.subarray(src.base + h.at + h.bin, src.base + h.at + h.bin + h.img);
  heads.push({ ...h, at: files.reduce((s, f) => s + f.length, 0), bin: bin.length, img: img.length, n: old.length, ni: ix.length, nl: 0 }); files.push(bin, img); console.log(h.id, '三角形', I.length / 3, '→', ix.length / 3, '目', eye.length / 3);
}
const A = read(here + '/hero.bin'), B = read(path.join(here, '../light/run/chara/lite.bin')); for (const h of A.heads) thin(A, h); for (const id of NINE) thin(B, B.heads.find((h) => h.id === id));
const H = Buffer.from(JSON.stringify(heads)), len = Buffer.alloc(4); len.writeUInt32LE(H.length); const z = zlib.gzipSync(Buffer.concat([len, H, ...files]), { level: 9 }); fs.writeFileSync(here + '/frame.bin', z); console.log('frame.bin', (z.length / 1024).toFixed(0) + 'KB');
