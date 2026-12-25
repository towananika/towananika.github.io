// 小さくまとめた体と服（tools/pack.mjs が作る .pk.bin）を、もとの frame.bin・wear.bin と同じ形にもどす。中身は1つも減らしていない
// しくみ：頂点の数字を種類ごとに1列にならべ、となりとの差だけにしてから gzip する。似た数字が続くので、よくちぢむ（2026-12-25 本人「ロードが長すぎ」）
export const MAGIC = 0x314b5054; // 'TPK1'
export async function open(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); let raw = new Uint8Array(await r.arrayBuffer());
  if (raw[0] === 31 && raw[1] === 139) raw = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); return unpack(raw);
}
// 1列をもどす：差は、小さい＋と−が小さい数になるように入れてある。2バイトの数は、下のけたの列、上のけたの列の順
function col(src, at, n, w, out, o, s) {
  let p = 0; if (w === 1) for (let i = 0; i < n; i++) { const d = src[at + i]; p = (p + ((d >> 1) ^ -(d & 1))) & 255; out[o + i * s] = p; }
  else for (let i = 0; i < n; i++) { const d = src[at + i] | src[at + n + i] << 8, k = (o + i * s) * 2; p = (p + ((d >> 1) ^ -(d & 1))) & 65535; out[k] = p & 255; out[k + 1] = p >> 8; }
}
export function unpack(raw) {
  const dv = new DataView(raw.buffer, raw.byteOffset); if (dv.getUint32(0, true) !== MAGIC) return raw; // もとの形のファイルは、そのまま
  const hl = dv.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(raw.subarray(8, 8 + hl))), head = new TextEncoder().encode(JSON.stringify(H.heads)), out = new Uint8Array(4 + head.length + raw.length - 8 - hl), a0 = 8 + hl, b0 = 4 + head.length;
  new DataView(out.buffer).setUint32(0, head.length, true); out.set(head, 4); out.set(raw.subarray(a0), b0);
  for (const h of H.heads) { const box = out.subarray(b0 + h.at, b0 + h.at + h.bin); let at = a0 + h.at, to = 0; col(raw, at, h.ni, 2, box, 0, 1); at += h.ni * 2; to = h.ni * 2;
    for (const [w, s] of H.lay) { const part = box.subarray(to, to + h.n * w * s); for (let c = 0; c < s; c++) { col(raw, at, h.n, w, part, c, s); at += h.n * w; } to += h.n * w * s; } }
  return out;
}
