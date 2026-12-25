// 肌の下の筋肉（2026-12-25 本人「キャラの筋肉がみえるようにより詳細化」）。首・うで・足の、服から出ている肌だけにかける。三角形はふやさず、筋肉の高さから作った面のかたむきの絵を1枚だけ使う（9人で共通）。
// 直す所：MUSCLE（1行が筋肉1つ）と GAIN。1人ずつの出方は people.js の body.mu。胸・腹・腰・しりの筋肉は作らない
// 筋肉1つ：[始まりの向き（度）, 始まりの場所（m）, 終わりの向き, 終わりの場所, 半分のはば（度）, いちばん太い所（0〜1）, 厚み（mm）]
// 向き：足と首は 0＝前・＋＝外・180＝後ろ。うでは（もとの形の、横にのばして手のひらが下の時）0＝前・90＝上・180＝後ろ
import * as T from 'three';
const MUSCLE = {
  leg: [
    [8, 0.86, 0, 0.555, 24, 0.45, 9], // 大腿直筋（ももの前）
    [62, 0.84, 28, 0.535, 34, 0.55, 9], // 外側広筋
    [-50, 0.74, -30, 0.522, 27, 0.66, 10], // 内側広筋（ひざの上の、しずくの形）
    [150, 0.86, 116, 0.485, 24, 0.45, 8], // 大腿二頭筋（ももの後ろの外）
    [-160, 0.86, -126, 0.475, 26, 0.45, 8], // 半腱様筋（ももの後ろの内）
    [-98, 0.86, -84, 0.50, 28, 0.4, 5.5], // 内転筋と縫工筋
    [0, 0.532, 0, 0.484, 21, 0.5, 5], [0, 0.488, 0, 0.440, 10, 0.5, 3], // ひざの皿と、その下のすじ
    [-152, 0.505, -138, 0.280, 36, 0.52, 10.5], // 腓腹筋の内（大きく、低い）
    [150, 0.505, 140, 0.315, 32, 0.52, 9], // 腓腹筋の外（小さく、高い）
    [112, 0.42, 138, 0.19, 24, 0.45, 3.2], [-108, 0.38, -134, 0.18, 22, 0.45, 2.8], // ヒラメ筋
    [180, 0.30, 180, 0.105, 16, 0.7, 4.5], // アキレスけん
    [32, 0.475, -2, 0.17, 25, 0.3, 6], [80, 0.46, 100, 0.17, 20, 0.35, 3], // 前脛骨筋・腓骨筋
    [-34, 0.46, -28, 0.14, 20, 0.4, 1.5], // すねの骨の内の面
  ],
  arm: [
    [90, 0.075, 50, 0.215, 55, 0.35, 8], // 三角筋
    [15, 0.13, 5, 0.322, 34, 0.56, 9], [62, 0.20, 40, 0.335, 14, 0.5, 4], // 上腕二頭筋・上腕筋
    [135, 0.13, 168, 0.295, 30, 0.45, 8], [-125, 0.11, -165, 0.285, 30, 0.45, 7], // 上腕三頭筋（外・長い頭）
    [-62, 0.13, -72, 0.322, 18, 0.5, 3], [180, 0.308, 180, 0.348, 15, 0.5, 4], // うでの内・ひじの骨
    [50, 0.272, 20, 0.500, 28, 0.33, 7.5], // 腕橈骨筋
    [108, 0.322, 84, 0.525, 32, 0.32, 6.5], [160, 0.33, 146, 0.525, 22, 0.35, 3], // 指と手首をのばす筋
    [-50, 0.310, -36, 0.530, 36, 0.32, 7], [-116, 0.320, -100, 0.530, 28, 0.32, 4], // 指と手首をまげる筋
    [-36, 0.455, -36, 0.550, 9, 0.6, 1.6], [-64, 0.465, -64, 0.550, 8, 0.6, 1], [130, 0.518, 130, 0.548, 14, 0.5, 2.5], // 手首のすじ・小指がわの骨
  ],
  neck: [
    [104, 1.390, 13, 1.300, 17, 0.5, 4], // 胸鎖乳突筋（耳の後ろから、のどの下へ）
    [152, 1.39, 122, 1.295, 30, 0.6, 3.5], [0, 1.372, 0, 1.335, 11, 0.5, 1.2], // 僧帽筋の上・のど
  ],
};
// 絵のたての場所：[はじまり, おわり（m）, 上の行, 行の数, 半径（m。かたむきの計算に使う）]
const W = 128, H = 288, BAND = { leg: [0.09, 0.87, 0, 156, (y) => y < 0.5 ? 0.034 + 0.022 * Math.exp(-(((y - 0.37) / 0.12) ** 2)) : 0.05 + 0.08 * (y - 0.5)], arm: [0.07, 0.56, 156, 100, (x) => x < 0.33 ? 0.036 : 0.036 - 0.055 * (x - 0.33)], neck: [1.285, 1.395, 256, 32, () => 0.045] };
const cl = (x) => Math.max(0, Math.min(1, x)), wrap = (d) => ((d + 540) % 360) - 180;
export function sheet() { const h = new Float32Array(W * H), out = new Uint8Array(W * H * 4);
  for (const k in BAND) { const [a, b, r0, n, rad] = BAND[k], M = MUSCLE[k], dl = (b - a) / (n - 1), at = (i, j) => h[(r0 + Math.max(0, Math.min(n - 1, j))) * W + (i + W) % W];
    for (let j = 0; j < n; j++) { const y = a + dl * j; for (let i = 0; i < W; i++) { const A = i / W * 360; let s = 0; for (const [a0, y0, a1, y1, w, c, mm] of M) { const t = (y - y0) / (y1 - y0); if (t <= 0 || t >= 1) continue; const f = t < c ? Math.sin(t / c * Math.PI / 2) : Math.cos((t - c) / (1 - c) * Math.PI / 2), g = Math.pow(f, 0.6), d = wrap(A - a0 - (a1 - a0) * t) / (w * (0.35 + 0.65 * g)); if (Math.abs(d) >= 1) continue; const v = mm * g * Math.pow(1 - d * d, 0.75); s += v ** 5; } h[(r0 + j) * W + i] = Math.pow(s, 0.2); } }
    const soft = (R, Q) => { const e = new Float32Array(W * n), o = new Float32Array(W * n); for (let j = 0; j < n; j++) for (let i = 0; i < W; i++) { let q = 0; for (let d = -R; d <= R; d++) q += at(i + d, j); e[j * W + i] = q / (2 * R + 1); } for (let j = 0; j < n; j++) for (let i = 0; i < W; i++) { let q = 0; for (let d = -Q; d <= Q; d++) q += e[Math.max(0, Math.min(n - 1, j + d)) * W + i]; o[j * W + i] = q / (2 * Q + 1); } return o; };
    for (let q = 0; q < 2; q++) h.set(soft(2, 1), r0 * W); const wide = soft(9, 5);
    for (let j = 0; j < n; j++) { const da = rad(a + dl * j) * 2 * Math.PI / W * 1000; for (let i = 0; i < W; i++) { const o = ((r0 + j) * W + i) * 4, v = (x) => Math.round(255 * cl(0.5 + x)); out[o] = v((at(i + 1, j) - at(i - 1, j)) / (2 * da) * 0.6); out[o + 1] = v((at(i, j + 1) - at(i, j - 1)) / (2 * dl * 1000) * 0.6); out[o + 2] = v((at(i, j) - wide[j * W + i]) / 7); out[o + 3] = 255; } } }
  const t = new T.DataTexture(out, W, H, T.RGBAFormat); t.wrapS = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearFilter; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; return t; }

// 点ごとの印 fl：x＝肌の強さ（0は使わない）、y＝場所（1 足・2 うで・3 首）、z＝左右
const SKIN = [255, 211, 202], bell = (t, c, r) => Math.max(0, 1 - ((t - c) / r) ** 2);
export function flesh(g, h, B) { const n = h.n, mu = g.attributes.mu.array, out = new Int8Array(n * 4), P = g.attributes.position.array, S = g.attributes.shade.array, X = g.attributes.sway.array; for (let i = 0; i < n; i++) { if (X[i] || S[i * 3] !== SKIN[0] || S[i * 3 + 1] !== SKIN[1] || S[i * 3 + 2] !== SKIN[2]) continue; const p = [0, 1, 2].map((d) => h.lo[d] + P[i * 3 + d] / 65535 * (h.hi[d] - h.lo[d])), x = Math.abs(p[0]), y = p[1], e = (a, b, v) => cl((v - a) / (b - a)); let k = 0, w = 0; if (y < 0.87) { k = 1; w = e(0.10, 0.15, y); } else if (y > 1.295 && x < 0.09) { k = 3; w = e(1.378, 1.352, y); } else if (x > 0.09) { k = 2; w = e(0.556, 0.525, x); } if (!k) continue; out[i * 4] = Math.round(w * 127); out[i * 4 + 1] = k; out[i * 4 + 2] = p[0] < 0 ? -1 : 1; if (k === 2) { mu[i * 4] = p[0] > 0 ? 3 : 7; mu[i * 4 + 1] = Math.round(127 * w * Math.max(bell(x, 0.23, 0.09), bell(x, 0.385, 0.075))); mu[i * 4 + 2] = 0; } /* 力こぶと前腕のふくらみ。張りは weight.js の4つ目 */ } g.setAttribute('fl', new B(out, 4, false)); }

// 絵の計算に足す文。VS は頂点、FS は点の色（n＝面の向きを直し、fr＝ふくらみ＋・くぼみ− を出す）
export const FLESH_V = `attribute vec4 fl;uniform float uFk,uFz;varying vec4 vFa;varying vec3 vFb;`, FLESH_VM = `{float k=fl.y,s=fl.z;vec3 a=k>1.5&&k<2.5?vec3(s,0.,0.):vec3(0.,1.,0.);vFb=vec3(uFl<0.?0.:fl.x/127.*uFk*smoothstep(16.,5.,distance(cameraPosition,p)*uFz),k,uLo.z+position.z*uSz.z);vFa=k>.5?vec4(normalize(bone(a,0.)),k>1.5&&k<2.5?-s:s):vec4(0.);vFa.y*=uFl;vFa.w*=uFl;}`;
const f = (x) => x.toFixed(5), row = (k) => `${f((BAND[k][2] + 0.5) / H)}+clamp((L-${f(BAND[k][0])})/${f(BAND[k][1] - BAND[k][0])},0.,1.)*${f((BAND[k][3] - 1) / H)}`;
export const FLESH_F = `uniform sampler2D uFm;varying vec4 vFa;varying vec3 vFb;
vec3 fleshAt(vec3 o){float L,A,v;if(vFb.y<1.5){L=o.y;float cz=o.y<.515?-.032+.025*(o.y-.101)/.414:-.007+.007*(o.y-.515)/.353;A=atan(abs(o.x)-.077,vFb.z-cz);v=${row('leg')};}else if(vFb.y<2.5){L=abs(o.x);A=atan(o.y-1.274,vFb.z+.0255);v=${row('arm')};}else{L=o.y;A=atan(abs(o.x),vFb.z+.028);v=${row('neck')};}return textureLod(uFm,vec2(A*.159155,v),0.).rgb*2.-1.;}`;
export const GAIN = { slope: 1.6, tense: 0.7, ridge: 1 };
export const FLESH_FM = `float fr=0.,fw=0.,fd=0.;if(vFb.x>.01&&vFb.y>.5){vec3 q=fleshAt(vO);fw=vFb.x*(1.+${f(GAIN.tense)}*vM);vec3 a=normalize(vFa.xyz),b=normalize(cross(a,n))*vFa.w,m=normalize(n-(b*q.x+a*q.y)*fw*${f(GAIN.slope)});fd=dot(m,uKey)-dot(n,uKey);n=m;fr=q.z*fw*${f(GAIN.ridge)};}`;
