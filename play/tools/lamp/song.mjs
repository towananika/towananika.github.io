// 9人で1曲。譜面（自分で書いた曲。引用なし）を9つの楽器に分けて鳴らし、play/light/lamp/song/0.mp3〜8.mp3 にする。
//   node play/tools/lamp/song.mjs <spessasynth_core の dist/index.js> <MuseScore_General.sf3> [確認用の mix.wav]
// 番号は lamp.js の RING の順。3/4・♩=88・16小節で輪になる（最後の小節の和音が、1小節めへもどる）。
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url';
const [core, bank, mixOut] = process.argv.slice(2), HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = path.join(HERE, '../../light/lamp/song');
const S = await import(pathToFileURL(core)), SR = 48000, BEAT = 60 / 88, BARS = 16, LEN = 64 * Math.round(BARS * 3 * BEAT * SR / 64) /* 音を出す刻み（64）の倍数にすると、輪のつなぎ目がぴったり合う */, PRE = 2400, POST = 9600, MARK = Math.round(0.45 * SR);
const K = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, m = (s) => { const [, a, x, o] = s.match(/^([A-G])([#b]?)(\d)$/); return K[a] + (x === '#' ? 1 : x === 'b' ? -1 : 0) + 12 * (+o + 1); };
let seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };
// 1小節ごと「音:長さ」。- は休み。音は + でかさねる
const read = (t, vel, gate = 0.96) => { const v = []; t.trim().split('|').forEach((bar, b) => { let x = 0; bar.trim().split(/\s+/).forEach((w) => { const [n, d] = w.split(':'); if (n !== '-') n.split('+').forEach((q) => v.push([b * 3 + x, +d * gate, m(q), vel * (x === 0 ? 1.05 : 0.95)])); x += +d; }); if (Math.abs(x - 3) > 1e-6) throw new Error('小節の長さ ' + b + ' ' + x); }); if (t.split('|').length !== BARS) throw new Error('小節の数 ' + t.split('|').length); return v; };
const CH = 'D3 A3 D4 F#4|B2 F#3 D4 A4|G2 D3 B3 G4|A2 E3 C#4 A4|F#2 C#3 A3 F#4|B2 F#3 D4 B4|E3 B3 D4 G4|A2 E3 G3 C#4|G2 D3 B3 G4|G2 E3 C#4 A4|F#2 C#3 E4 A4|B2 F#3 D4 A4|E3 B3 D4 G4|G2 D3 Bb3 E4|A2 A3 D4 F#4|A2 E3 D4 G4'.split('|').map((c) => c.split(' ').map(m));
const each = (f) => CH.flatMap((c, b) => f(c, b).map(([x, d, n, v]) => [b * 3 + x, d, n, v]));
const up = (n, lo) => { while (n < lo) n += 12; while (n >= lo + 12) n -= 12; return n; };
const PARTS = [
  // ソラ：オルゴール。分かれ道みたいに、上がり方が小節ごとに変わる
  { id: 'sora', prog: 10, db: -21, wet: 0.34, v: each((c, b) => { const t = [up(c[1], 69), up(c[2], 74), up(c[3], 78), up(c[2], 74) + 12]; const o = b % 2 ? [3, 1, 2, 0, 2, 1] : [0, 1, 2, 3, 2, 1]; return o.map((k, i) => [i / 2, 1.2, t[k], i === 0 ? 78 : 60 - (i % 2) * 6]); }) },
  // ココ：ギター。2拍めと3拍めで、みんなの席を作る
  { id: 'coco', prog: 24, db: -23, wet: 0.2, v: each((c, b) => [1, 2].flatMap((x) => [c[1], c[2], c[3]].map((n, k) => [x + k * 0.018, 0.8, up(n, 55), (x === 1 ? 66 : 56) - k * 3]))) },
  // スミ：弦。長くのばすだけ
  { id: 'sumi', prog: 49, db: -25, wet: 0.4, v: read('A3+D4+F#4:3|B3+D4+F#4:3|B3+D4+G4:3|A3+C#4+E4:3|A3+C#4+F#4:3|B3+D4+F#4:3|B3+E4+G4:3|A3+C#4+G4:3|B3+D4+G4:3|C#4+E4+A4:3|C#4+E4+A4:3|D4+F#4+A4:3|D4+E4+G4:3|Bb3+D4+E4:3|A3+D4+F#4:3|A3+D4+G4:3', 62, 1.02) },
  // ユナ：ピアノ。1拍めを置いて、あとは同じ間かくで
  { id: 'yuna', prog: 0, db: -23, wet: 0.24, v: each((c, b) => [[0, 2.9, c[0], 62], [0.5, 2.4, c[1], 48], [1, 1.9, c[2], 54], [1.5, 1.4, c[3], 52], [2, 0.9, c[2], 46], [2.5, 0.5, c[3], 48]]) },
  // メイ：チェロ。うしろで別の歌
  { id: 'mata', prog: 42, db: -23, wet: 0.3, v: read('F#3:2 A3:1|B3:3|D4:1.5 C#4:.5 B3:1|C#4:2 A3:1|F#3:2 A3:1|B3:1.5 C#4:.5 D4:1|G3:2 B3:1|E3:1 G3:1 A3:1|B3:3|C#4:3|E4:2 C#4:1|D4:1.5 C#4:.5 B3:1|G3:2 E3:1|G3:1.5 A3:.5 Bb3:1|A3:2 F#3:1|E3:2 G3:1', 74, 1.0) },
  // トキ：低い弦をはじく。1拍めだけ。ときどき次の小節へ半歩はやく
  { id: 'toki', prog: 32, db: -23, wet: 0.12, v: each((c, b) => { const lo = up(c[0], 31); const a = [[0, 1.8, lo, 84]]; if (b % 4 === 3) a.push([2.5, 0.45, up(c[1], 33), 62]); else if (b % 4 === 1) a.push([2, 0.8, up(c[1], 33), 60]); return a; }) },
  // カノ：フルート。みんなの音を聞いてから、すきまに
  { id: 'kagami', prog: 73, db: -24, wet: 0.36, v: read('-:3|-:1 F#5:.5 A5:.5 B5:1|D6:2 B5:1|C#6:2 -:1|-:3|-:1 B5:.5 C#6:.5 D6:1|B5:2 G5:1|E5:.5 G5:.5 A5:2|B5:2 -:1|A5:1 C#6:2|-:1 C#6:1 E6:1|D6:3|B5:3|Bb5:3|A5:3|A5:1.5 B5:.5 A5:1', 66, 0.98) },
  // ニコ：マリンバ。3拍子の上を、2つずつはねる
  { id: 'biri', prog: 12, db: -24, wet: 0.2, v: each((c, b) => [[0, c[3], 74], [0.75, c[2], 54], [1.5, c[3], 70], [2.25, c[1], 52]].concat(b % 4 === 3 ? [[2.5, c[2], 50], [2.75, c[3], 56]] : []).map(([x, n, v]) => [x, 0.5, up(n, 62), v])) },
  // リナ：クラリネット。最後に来る、いちばんまん中の歌
  { id: 'rina', prog: 71, db: -19.5, wet: 0.28, v: read('F#4:1.5 G4:.5 A4:1|D5:2 C#5:.5 B4:.5|B4:1.5 A4:.5 G4:1|A4:2 E4:1|A4:1.5 B4:.5 C#5:1|F#5:2 E5:.5 D5:.5|E5:1.5 D5:.5 B4:1|C#5:2 -:1|D5:1 B4:.5 D5:.5 G5:1|E5:2 C#5:.5 E5:.5|A5:1.5 E5:.5 C#5:1|D5:2 F#5:1|G5:1 F#5:.5 E5:.5 D5:1|E5:1.5 D5:.5 Bb4:1|A4:1 D5:1 F#5:1|E5:1.5 D5:.5 G4:1', 82, 1.0) },
];
await S.BasicSoundBank.ready; const buf = fs.readFileSync(bank), sf = S.SoundBankLoader.fromArrayBuffer(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
// くり返しの波：山が8小節と12小節めに来る、ゆるい強弱
const swell = (beat) => { const b = beat / 3; return 0.86 + 0.16 * Math.sin(Math.PI * Math.min(1, (b % 8) / 7)) + (b >= 8 && b < 13 ? 0.06 : 0); };
async function render(p) {
  const sy = new S.SpessaSynthProcessor(SR, { eventsEnabled: false }); sy.soundBankManager.addSoundBank(sf, 'main'); await sy.processorInitialized;
  sy.programChange(0, p.prog); sy.controllerChange(0, 91, 0); sy.controllerChange(0, 93, 0);
  const total = LEN * 2 + POST + SR, ev = []; for (let l = 0; l < 3; l++) p.v.forEach(([x, d, n, v], i) => { seed = 97 + i * 131 + p.prog * 17; R(); const at = Math.max(0, l * LEN + Math.round(x * BEAT * SR + R() * 0.014 * SR)), vel = Math.round(Math.max(1, Math.min(120, v * swell(x) + R() * 6))); ev.push([at, 1, n, vel], [at + Math.round(d * BEAT * SR), 0, n]); });
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const L = new Float32Array(total), Rr = new Float32Array(total); let k = 0;
  for (let i = 0; i < total; i += 64) { while (k < ev.length && ev[k][0] <= i) { const e = ev[k++]; if (e[1]) sy.noteOn(0, e[2], e[3]); else sy.noteOff(0, e[2]); } sy.process(L, Rr, i, Math.min(64, total - i)); }
  const x = new Float32Array(total); for (let i = 0; i < total; i++) x[i] = (L[i] + Rr[i]) / 2; return x;
}
// まるい部屋のひびき（8本のくし形と4つの全域通過）
function room(x, wet) { const y = new Float32Array(x.length), cs = [1687, 1601, 2053, 2251, 1789, 1867, 1951, 2137].map((n) => ({ b: new Float32Array(n), i: 0, z: 0 })), as = [605, 480, 371, 245].map((n) => ({ b: new Float32Array(n), i: 0 })); const pre = 900;
  for (let i = 0; i < x.length; i++) { const s = (i >= pre ? x[i - pre] : 0) * 0.12; let o = 0; for (const c of cs) { const r = c.b[c.i]; c.z = r * 0.62 + c.z * 0.38; c.b[c.i] = s + c.z * 0.86; c.i = (c.i + 1) % c.b.length; o += r; } for (const a of as) { const r = a.b[a.i], v = o + r * 0.5; a.b[a.i] = v; a.i = (a.i + 1) % a.b.length; o = r - v * 0.5; } y[i] = x[i] + o * wet * 1.6; } return y; }
// 38Hz より下の、聞こえないゆれを取る
const low = (x) => { for (let n = 0; n < 2; n++) { let a = 0, b = 0; const k = 1 / (1 + 2 * Math.PI * 38 / SR); for (let i = 0; i < x.length; i++) { const v = k * (b + x[i] - a); a = x[i]; b = v; x[i] = v; } } return x; };
const seam = (y) => { let a = 0, b = 0; for (let k = -PRE; k < POST; k++) { a += (y[LEN + k] - y[2 * LEN + k]) ** 2; b += y[LEN + k] ** 2; } return 10 * Math.log10(a / b + 1e-12); };
const rms = (x) => { let s = 0; for (const v of x) s += v * v; return 10 * Math.log10(s / x.length); };
fs.mkdirSync(OUT, { recursive: true }); const loops = []; const mix = new Float32Array(LEN);
for (const p of PARTS) { const y = room(low(await render(p)), p.wet), lp = y.subarray(LEN, LEN * 2), g = 10 ** ((p.db - rms(lp)) / 20); for (let i = 0; i < y.length; i++) y[i] *= g; for (let i = 0; i < LEN; i++) mix[i] += lp[i]; loops.push(y); }
let pk = 0; for (const v of mix) pk = Math.max(pk, Math.abs(v)); const G = 0.84 / pk; console.log('9つ重ねた時のいちばん大きい波', pk.toFixed(3), '→', (pk * G).toFixed(2));
loops.forEach((y, i) => { const o = new Float32Array(MARK + PRE + LEN + POST); for (let k = 0; k < 24; k++) o[1200 + k - 12] = 0.9 * Math.cos((k - 12) / 24 * Math.PI) ** 2; const at = 1200 + MARK - PRE; const seg = new Float32Array(at + PRE + LEN + POST); seg.set(o.subarray(0, 1300)); for (let k = 0; k < PRE + LEN + POST; k++) { const f = Math.min(1, k / 600, (PRE + LEN + POST - k) / 600); seg[at + k] = y[LEN - PRE + k] * G * f; }
  const f = path.join(OUT, i + '.mp3'); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', '-map_metadata', '-1', '-b:a', '56k', f], { input: Buffer.from(seg.buffer) }); let q = 0; for (let k = 0; k < LEN; k++) q = Math.max(q, Math.abs(y[LEN + k] * G)); console.log(PARTS[i].id, 'peak', q.toFixed(2), 'つなぎ目の前後0.2秒のちがい', seam(y).toFixed(1) + 'dB', (fs.statSync(f).size / 1024).toFixed(0) + 'KB'); });
if (mixOut) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', SR, '-ac', 1, '-i', '-', mixOut], { input: Buffer.from(mix.map((v) => v * G).buffer) });
console.log('1周', (LEN / SR).toFixed(4), '秒');
process.exit(0);
