// 画素を変えずに PNG ↔ WebP（可逆）。くわしくは README.md。canvas を通さない（Brave が読み取りを少し変えるため）
import factory from './webp_enc_simd.js';
let enc;
const OPT = { quality: 90, target_size: 0, target_PSNR: 0, method: 4, sns_strength: 50, filter_strength: 60, filter_sharpness: 0, filter_type: 1, partitions: 0, segments: 4, pass: 1, show_compressed: 0, preprocessing: 0, autofilter: 0, partition_limit: 0, alpha_compression: 1, alpha_filtering: 1, alpha_quality: 100, lossless: 1, exact: 1, image_hint: 0, emulate_jpeg_size: 0, thread_level: 0, low_memory: 0, near_lossless: 100, use_delta_palette: 0, use_sharp_yuv: 0 };
async function pixels(buf, type) {
  const d = new ImageDecoder({ data: buf, type, colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const f = (await d.decode()).image, o = { format: 'RGBA' }, u = new Uint8Array(f.allocationSize(o)); await f.copyTo(u, o);
  const r = { w: f.codedWidth, h: f.codedHeight, u }; f.close(); d.close();
  if (u.length !== r.w * r.h * 4) throw new Error('layout');
  return r;
}
const opaque = (u) => { for (let i = 3; i < u.length; i += 4) if (u[i] !== 255) return false; return true; };
const same = (a, b) => { const x = new Uint32Array(a.u.buffer), y = new Uint32Array(b.u.buffer); if (a.w !== b.w || a.h !== b.h) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
function plainPng(buf) {  // 8bit で、色の特別な指定・動きのない PNG だけ
  const v = new DataView(buf), s = {}; if (v.byteLength < 33 || v.getUint32(0) !== 0x89504e47 || v.getUint8(24) > 8) return false;
  for (let i = 8; i + 8 <= v.byteLength;) { const t = String.fromCharCode(v.getUint8(i + 4), v.getUint8(i + 5), v.getUint8(i + 6), v.getUint8(i + 7)); if (t === 'IDAT') break; s[t] = 1; i += 12 + v.getUint32(i); }
  return !(s.iCCP || s.cICP || s.acTL || ((s.gAMA || s.cHRM) && !s.sRGB));
}
async function pack(buf) {
  if (!plainPng(buf)) return null;
  const a = await pixels(buf.slice(0), 'image/png'); if (!opaque(a.u)) return null;
  const m = await (enc ||= factory({ noInitialRun: true })), r = m.encode(a.u, a.w, a.h, OPT);
  if (!r || r.byteLength >= buf.byteLength) return null;
  const w = r.slice().buffer;
  return same(a, await pixels(w.slice(0), 'image/webp')) ? w : null;
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function chunk(type, data) {
  const o = new Uint8Array(12 + data.length), v = new DataView(o.buffer); v.setUint32(0, data.length); for (let i = 0; i < 4; i++) o[4 + i] = type.charCodeAt(i); o.set(data, 8);
  let c = 0xffffffff; for (let i = 4; i < 8 + data.length; i++) c = CRC[(c ^ o[i]) & 255] ^ (c >>> 8); v.setUint32(8 + data.length, (c ^ 0xffffffff) >>> 0); return o;
}
async function png(buf, type) {
  const a = await pixels(buf, type), op = opaque(a.u), n = op ? 3 : 4, len = a.w * n, raw = new Uint8Array((len + 1) * a.h); let prev = new Uint8Array(len), cur = new Uint8Array(len);
  const c = [new Uint8Array(len), new Uint8Array(len), new Uint8Array(len)], F = [1, 2, 4];  // Sub・Up・Paeth のうち、いちばん小さくなりそうなもの
  for (let y = 0; y < a.h; y++) {
    for (let x = 0, s = y * a.w * 4, d = 0; x < a.w; x++, s += 4) for (let k = 0; k < n; k++) cur[d++] = a.u[s + k];
    const sum = [0, 0, 0];
    for (let i = 0; i < len; i++) {
      const l = i < n ? 0 : cur[i - n], u = prev[i], q = i < n ? 0 : prev[i - n], p = l + u - q, pl = Math.abs(p - l), pu = Math.abs(p - u), pq = Math.abs(p - q), z = pl <= pu && pl <= pq ? l : pu <= pq ? u : q;
      const v0 = c[0][i] = cur[i] - l, v1 = c[1][i] = cur[i] - u, v2 = c[2][i] = cur[i] - z; sum[0] += Math.abs((v0 << 24) >> 24); sum[1] += Math.abs((v1 << 24) >> 24); sum[2] += Math.abs((v2 << 24) >> 24);
    }
    const b = sum[0] < sum[1] ? (sum[0] < sum[2] ? 0 : 2) : sum[1] < sum[2] ? 1 : 2, at = y * (len + 1); raw[at] = F[b]; raw.set(c[b], at + 1); [prev, cur] = [cur, prev];
  }
  const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()), h = new Uint8Array(13), v = new DataView(h.buffer);
  v.setUint32(0, a.w); v.setUint32(4, a.h); h[8] = 8; h[9] = op ? 2 : 6;
  return new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', z), chunk('IEND', new Uint8Array(0))]).arrayBuffer();
}
onmessage = async (e) => {
  const { id, op, buf, type } = e.data; let out = null;
  try { out = op === 'pack' ? await pack(buf) : await png(buf, type); } catch (x) { out = null; }
  postMessage({ id, buf: out }, out ? [out] : []);
};
