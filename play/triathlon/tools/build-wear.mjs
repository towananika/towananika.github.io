// 服と靴の形を作って wear.bin にまとめる：node tools/build-wear.mjs /tmp/b [名前,…]（meshoptimizer を入れたフォルダ）
// 大人の夏の服（resort.html）は別のファイル：OUT=resort.bin node tools/build-wear.mjs /tmp/b feet,arms,legs,ankles,chest,strappy,<resort.mjs の名前,…>
// 形は tools/wear/closet.mjs。色と柄は動かす時に src/wear/art.js が描くので、ここには入らない
import fs from 'node:fs'; import os from 'node:os'; import { Worker, isMainThread, parentPort } from 'node:worker_threads'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { setup } from './wear/make.mjs'; import { CLOSET, SHOES, SKIN } from './wear/closet.mjs'; import { HERO, HERO_SHOES } from './wear/hero.mjs'; import { RESORT, RESORT_SHOES } from './wear/resort.mjs'; import { ACTIVE, ACTIVE_SHOES } from './wear/active.mjs'; import { limbs } from './wear/limbs.mjs';
const here = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), nm = path.resolve(process.argv[2] || '/tmp/b'), only = process.argv[3] && process.argv[3].split(','), out = process.env.OUT || here + '/wear.bin';
const { MeshoptSimplifier: MS } = await import(pathToFileURL(nm + '/node_modules/meshoptimizer/meshopt_simplifier.js')); await MS.ready;
// 骨の重みの手本：いまの体（frame.bin）の肌と服
{ const z = zlib.gunzipSync(fs.readFileSync(here + '/frame.bin')), n = z.readUInt32LE(0), H = JSON.parse(z.subarray(4, 4 + n)), h = H.find((q) => q.id === 'nagi') || H[0], b = Uint8Array.from(z.subarray(4 + n + h.at, 4 + n + h.at + h.bin)).buffer; let at = 0; const take = (C, k) => { const a = new C(b, at, k); at += a.byteLength; return a; }; take(Uint16Array, h.ni); const p = take(Uint16Array, h.n * 3); take(Uint16Array, h.n * 2); take(Int8Array, h.n * 15); const sway = take(Uint8Array, h.n); take(Uint8Array, h.n * 6); const glow = take(Uint8Array, h.n), si = take(Uint8Array, h.n * 4), sw = take(Uint8Array, h.n * 4), P = [], SI = [], SW = []; for (let i = 0; i < h.n; i++) { const q = [0, 1, 2].map((d) => h.lo[d] + p[i * 3 + d] / 65535 * (h.hi[d] - h.lo[d])); if (sway[i] || glow[i] || q[1] > 1.36) continue; P.push(...q); for (let k = 0; k < 4; k++) { SI.push(si[i * 4 + k]); SW.push(sw[i * 4 + k] / 255); } } setup(MS, { n: P.length / 3, P, si: SI, sw: SW }); }
const LIMB = limbs(here + '/../light/run/chara/body.vrm');
const old = fs.existsSync(out) && only ? (() => { const z = zlib.gunzipSync(fs.readFileSync(out)), n = z.readUInt32LE(0), H = JSON.parse(z.subarray(4, 4 + n)); return H.map((h) => ({ h, bin: z.subarray(4 + n + h.at, 4 + n + h.at + h.bin) })); })() : [], list = [];

function one(kind, S, name) {
  const t0 = Date.now(), G = S[name](LIMB), { V, I } = G.bake(), n = V.p.length / 3; if (n > 65535) throw new Error(name + ' 点が多すぎる'); const lo = [9, 9, 9], hi = [-9, -9, -9]; V.p.forEach((v, i) => { lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v); });
  const u8 = (a) => Buffer.from(Uint8Array.from(a.map((v) => Math.round(clamp1(v) * 255)))), i8 = (a) => Buffer.from(Int8Array.from(a.map((v) => Math.round(v * 127))).buffer), u16 = (a) => Buffer.from(Uint16Array.from(a).buffer), bin = Buffer.concat([u16(I), u16(V.p.map((v, i) => Math.round((v - lo[i % 3]) / (hi[i % 3] - lo[i % 3]) * 65535))), u16(V.uv.map((v) => Math.round(clamp1(v) * 65535))), i8(V.n), Buffer.from(Uint8Array.from(V.si)), u8(V.sw), u8(V.ex.map((v, i) => (i % 3 === 2 ? v / 0.4 : v)))]);
  const R = (v) => Math.round(v * 1e5) / 1e5; const r = { h: { name, kind, n, ni: I.length, lo: lo.map(R), hi: hi.map(R), size: G.size.map(R), panels: Object.fromEntries(Object.entries(G.panels).map(([k, p]) => [k, [p.x, p.y, p.w, p.h, p.x0, p.y0].map(R)])), hide: G.hide, lift: G.lift || 0 }, bin }; console.log(name.padEnd(9), '三角形', String(I.length / 3).padStart(5), '点', n, G.over ? '型紙からはみ出し ' + G.over : '', Date.now() - t0 + 'ms');
  return r;
}
function clamp1(v) { return Math.max(0, Math.min(1, v)); }
// 1着ずつ、CPU の数だけ同時に作る
const ALL = [['wear', CLOSET], ['wear', HERO], ['wear', RESORT], ['wear', ACTIVE], ['shoe', SHOES], ['shoe', HERO_SHOES], ['shoe', RESORT_SHOES], ['shoe', ACTIVE_SHOES], ['skin', SKIN]].flatMap(([k, S]) => Object.keys(S).map((n) => [k, S, n]));
if (!isMainThread) { parentPort.on('message', (i) => { const [k, S, n] = ALL[i], q = one(k, S, n); parentPort.postMessage({ i, h: q.h, bin: q.bin }); }); }
else {
  const todo = ALL.map((_, i) => i).filter((i) => !only || only.includes(ALL[i][2])), got = []; await Promise.all(Array.from({ length: Math.min(todo.length, os.cpus().length) }, () => new Promise((ok, ng) => { const w = new Worker(fileURLToPath(import.meta.url), { argv: process.argv.slice(2), env: process.env }), next = () => { if (todo.length) w.postMessage(todo.shift()); else w.terminate().then(ok); }; w.on('message', (q) => { got[q.i] = { h: q.h, bin: Buffer.from(q.bin) }; next(); }); w.on('error', ng); next(); })));
  ALL.forEach(([, , n], i) => { const q = got[i] || old.find((o) => o.h.name === n); if (q) list.push(q); });
  let at = 0; const heads = list.map(({ h, bin }) => { const q = { ...h, at, bin: bin.length }; at += bin.length; return q; }), H = Buffer.from(JSON.stringify(heads)), L = Buffer.alloc(4); L.writeUInt32LE(H.length); const z = zlib.gzipSync(Buffer.concat([L, H, ...list.map((q) => q.bin)]), { level: 9 }); fs.writeFileSync(out, z); console.log('wear.bin', (z.length / 1024).toFixed(0) + 'KB', heads.length + '点');
}
