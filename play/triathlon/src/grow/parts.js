// ますにはまる部品。横は1m、高さは0.5m（壁は半分の細かさ）。どれも角を少し丸めた自前の形で、同じ部品は何個あっても1回で描く
// 使い方：const K = parts(uniforms); K.begin(); K.put('wall', x, y, z, yaw, 色, { lean, s: [横, 高さ, 奥行] }); K.end()
'use strict';
import * as T from 'three';
import { LIGHT } from '../draw.js';
import { NOISE } from '../map/turf.js';
import { AIR } from './weather.js';

const TAU = Math.PI * 2, HOT = 2; // 色に 2 を足した面は、夜に自分で光る（窓・灯）
export const shape = () => { const p = [], c = []; return { p, c, tri(A, B, C, k) { p.push(...A, ...B, ...C); c.push(...k, ...k, ...k); }, fan(q, k) { for (let i = 1; i < q.length - 1; i++) this.tri(q[0], q[i], q[i + 1], k); } }; };
// 角を丸めた箱。下のまん中が (x, y, z)
export function slab(F, x, y, z, w, h, d, k, r = 0.04) {
  const X = w / 2, Y = h / 2, Z = d / 2, a = X - r, b = Y - r, e = Z - r, P = (i, j, l) => [x + i, y + Y + j, z + l], S = [1, -1];
  for (const s of S) { F.fan([P(s * X, -b, -e), P(s * X, b, -e), P(s * X, b, e), P(s * X, -b, e)], k); F.fan([P(-a, s * Y, -e), P(a, s * Y, -e), P(a, s * Y, e), P(-a, s * Y, e)], k); F.fan([P(-a, -b, s * Z), P(a, -b, s * Z), P(a, b, s * Z), P(-a, b, s * Z)], k);
    for (const t of S) { F.fan([P(s * X, t * b, -e), P(s * X, t * b, e), P(s * a, t * Y, e), P(s * a, t * Y, -e)], k); F.fan([P(s * X, -b, t * e), P(s * X, b, t * e), P(s * a, b, t * Z), P(s * a, -b, t * Z)], k); F.fan([P(-a, s * Y, t * e), P(a, s * Y, t * e), P(a, s * b, t * Z), P(-a, s * b, t * Z)], k); for (const u of S) F.tri(P(s * X, t * b, u * e), P(s * a, t * Y, u * e), P(s * a, t * b, u * Z), k); } }
}
// まわして作る形：rows＝[[高さ, 半径], …]
export function lathe(F, x, z, rows, n, k, sz = 1) { const at = (i, j) => { const a = i / n * TAU, [y, r] = rows[j]; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r * sz]; }; for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < n; i++) F.fan([at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], k); }

const W1 = [1, 1, 1], WOOD = [0.6, 0.45, 0.32], GLASS = [1 + HOT, 0.82 + HOT, 0.52 + HOT];
const KIND = { base: 3, block: 3, chunk: 3, wall: 2, gable: 2, beam: 1, roof: 4 };
const MAKE = {
  block: [120, (F) => slab(F, 0, 0, 0, 0.98, 0.49, 0.26, W1, 0.05)], // 古い石の壁
  base: [260, (F) => slab(F, 0, 0, 0, 0.995, 0.5, 0.995, W1, 0.02)], // 土台・石
  wall: [420, (F) => slab(F, 0, 0, 0, 1, 0.5, 0.2, W1, 0.006)], // 壁：横1m、高さ0.5m
  gable: [8, (F) => { const q = [[-3, 0], [3, 0], [0, 1.65]]; for (const z of [-0.09, 0.09]) F.fan(q.map(([x, y]) => [x, y, z]), W1); }], // 妻の壁（三角）
  beam: [160, (F) => slab(F, 0, 0, 0, 1, 0.16, 0.16, W1, 0.03)], // 柱（立てる）・はり
  roof: [200, (F) => slab(F, 0, 0, 0, 1.0, 0.1, 1.16, W1, 0.012)], // 屋根板。かたむけて使う
  window: [40, (F) => { slab(F, 0, 0, 0, 0.98, 0.99, 0.22, WOOD, 0.03); slab(F, 0, 0.12, 0, 0.74, 0.76, 0.25, GLASS, 0.02); slab(F, 0, 0.47, 0, 0.76, 0.05, 0.27, WOOD, 0.01); }],
  door: [8, (F) => { slab(F, 0, 0, 0, 0.98, 2, 0.2, WOOD, 0.03); slab(F, 0, 0.06, 0.03, 0.8, 1.84, 0.2, [0.36, 0.55, 0.55], 0.03); slab(F, 0, 1.3, 0.05, 0.34, 0.34, 0.2, GLASS, 0.02); }],
  chunk: [260, (F) => { const q = [[-0.5, -0.36], [0.1, -0.48], [0.52, -0.1], [0.36, 0.42], [-0.3, 0.46]], b = q.map(([x, z]) => [x, 0, z]), m = q.map(([x, z], i) => [x * 0.96, 0.3 + (i % 2) * 0.08, z * 0.96]), t = q.map(([x, z], i) => [x * 0.66, 0.44 + (i % 3) * 0.05, z * 0.66]); for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; F.fan([b[i], b[j], m[j], m[i]], W1); F.fan([m[i], m[j], t[j], t[i]], W1); } F.fan(t, W1); }], // がれき
  glass: [30, (F) => { slab(F, 0, 0, 0, 0.98, 0.99, 0.05, [0.66, 0.84, 0.84], 0.02); }],
  lamp: [8, (F) => { slab(F, 0, 0, 0, 0.12, 2.6, 0.12, WOOD, 0.03); lathe(F, 0, 0, [[2.6, 0.06], [2.7, 0.2], [3.0, 0.2], [3.12, 0.02]], 7, GLASS); }],
  light: [12, (F) => { lathe(F, 0, 0, [[0, 0.09], [0.03, 0.09]], 7, WOOD); lathe(F, 0, 0, [[0.03, 0.07], [0.1, 0.095], [0.2, 0.08], [0.24, 0.03]], 7, GLASS); lathe(F, 0, 0, [[0.23, 0.09], [0.29, 0.02]], 7, WOOD); }], // 手さげの灯
  tree: [420, (F) => { lathe(F, 0, 0, [[-0.03, 0.035], [0.4, 0.022]], 5, [0.42, 0.33, 0.27]); for (const [y, r, h, x, z, k] of [[0.26, 0.27, 0.4, 0, 0, 1], [0.44, 0.2, 0.36, 0.1, 0.05, 1.08], [0.4, 0.18, 0.3, -0.13, -0.04, 0.95]]) lathe(F, x, z, [[y, 0.02], [y + h * 0.25, r], [y + h * 0.62, r * 0.92], [y + h * 0.9, r * 0.5], [y + h, 0.01]], 7, W1.map((v) => v * k)); }],
  far: [1700, (F) => lathe(F, 0, 0, [[0.1, 0.1], [0.4, 0.33], [0.75, 0.25], [1, 0.02]], 5, W1)],
  bloom: [160, (F) => { for (const [x, z] of [[0, 0.1], [0.24, -0.1], [-0.2, -0.16]]) lathe(F, x, z, [[0.36, 0.01], [0.42, 0.075], [0.46, 0.01]], 5, W1); }],
  person: [16, (F) => { const skin = [-1, 0, 0]; for (const x of [-0.085, 0.085]) lathe(F, x, 0, [[0, 0.075], [0.45, 0.075], [0.8, 0.095]], 6, [0.3, 0.34, 0.42]); lathe(F, 0, 0, [[0.74, 0.17], [1.0, 0.165], [1.32, 0.2], [1.42, 0.08]], 8, W1, 0.66); for (const x of [-0.235, 0.235]) lathe(F, x, 0.02, [[0.78, 0.045], [1.34, 0.055], [1.38, 0.01]], 5, W1); lathe(F, 0, 0, [[1.38, 0.05], [1.46, 0.1], [1.58, 0.115], [1.64, 0.1]], 8, skin); lathe(F, 0, -0.012, [[1.56, 0.126], [1.66, 0.125], [1.73, 0.07], [1.75, 0.01]], 8, [0.2, 0.15, 0.13]); }], // 仮の人
  cat: [2, (F) => { lathe(F, 0, -0.04, [[0, 0.1], [0.1, 0.12], [0.24, 0.075], [0.28, 0.05]], 7, W1, 1.25); lathe(F, 0, 0.05, [[0.25, 0.04], [0.31, 0.088], [0.38, 0.085], [0.43, 0.02]], 7, W1); for (const e of [-1, 1]) F.fan([[e * 0.075, 0.38, 0.05], [e * 0.02, 0.4, 0.05], [e * 0.065, 0.48, 0.045]], W1); lathe(F, 0, 0.115, [[0.27, 0.01], [0.3, 0.035], [0.34, 0.01]], 5, [1.15, 1.18, 1.2]); for (let i = 0; i < 5; i++) slab(F, Math.sin(i * 0.5) * 0.14, 0, -0.16 + i * 0.06, 0.05, 0.05, 0.08, W1, 0.015); }]
};

// 質感（kind）：0 なし、1 木目、2 板張りの壁、3 石、4 かわら。土の面は many なし
export const material = (uni, many, kind = 0) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { ...uni, ...AIR, uKind: { value: kind } },
  vertexShader: `attribute vec3 fc;varying vec3 vP,vF,vQ,vN;varying float vL;void main(){vF=fc;vL=1.;vec4 p=vec4(position,1.);vQ=position;vN=vec3(0.);${many ? 'vec3 k=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vQ*=k;vN=instanceMatrix[3].xyz;p=instanceMatrix*p;if(fc.x<1.5)vF=fc.x<0.?vec3(.88,.7,.58):fc*instanceColor;else vL=step(.95,instanceColor.b);' : ''}vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader: `${LIGHT}
uniform vec3 uTop;uniform float uNight,uWet,uKind,uT;uniform vec4 uWay[6],uDig;uniform float uWorn[6];varying vec3 vP,vF,vQ,vN;varying float vL;${NOISE}
vec3 gloss(vec3 c,vec3 n,float k){vec3 v=normalize(vP-cameraPosition),r=reflect(v,n);float f=.04+.8*pow(1.-max(dot(-v,n),0.),5.);return mix(c,fogged(mix(uBg,uTop,clamp(r.y*1.4,0.,1.)),vP),clamp(f*k,0.,1.));}
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;if(vF.x>1.5){vec3 g=gloss(shade(vec3(.22,.28,.32),n,vP),n,4.);gl_FragColor=vec4(mix(g,fogged(vF-2.,vP),uNight*vL),1.);return;}
vec3 b=vF;float r=distance(cameraPosition,vP),near=exp(-r*.022),s=0.;${many ? `
if(uKind>.5){float id=h2(floor(vN.xz*7.)+floor(vN.y*9.));if(uKind<1.5){float g=ns(vec2(vQ.x*2.+id*40.,(vQ.y+vQ.z)*34.));b*=1.+(g-.5)*.42*near;}
else if(uKind<2.5){float y=vQ.y*6.,e=abs(fract(y)-.5)*2.,g=ns(vec2(vQ.x*2.2+id*50.,vQ.y*60.));b*=1.+((g-.5)*.26+(h2(vec2(floor(y)+floor(vN.y*2.)*3.,id*31.))-.5)*.12-smoothstep(.82,.98,e)*.34)*near;}
else if(uKind<3.5){float g=ns(vP.xz*3.1+vP.y*5.),h=ns(vP.zy*13.+vP.x*9.);b*=1.+((g-.5)*.34+(h-.5)*.3)*near;b=mix(b,b*vec3(.74,.86,.6),smoothstep(.55,.8,g)*.6);}
else{float x=fract(vQ.x*4.),z=fract(vQ.z*3.45);b*=1.+(sin(x*6.283)*.16-smoothstep(.8,1.,z)*.3+(ns(vP.xz*2.)-.5)*.3)*near;}
s=uWet*(.35+.65*max(n.y,0.));b*=1.-.34*s;}` : `
if(vP.y<.02&&b.b>.7){float w=ns(vP.xz*.21+uT*.16)+ns(vP.xz*.5-uT*.2)-1.;vec3 m=normalize(vec3(w*.16*exp(-r*.004),1.,(ns(vP.zx*.4+uT*.18)-.5)*.2*exp(-r*.004)));gl_FragColor=vec4(gloss(shade(b*vec3(.42,.6,.7),m,vP),m,.8),1.);return;}
float g=ns(vP.xz*.16),h=ns(vP.xz*1.3),f=ns(vP.xz*9.),grass=smoothstep(.02,.1,b.g-b.r*.98);vec2 q=vP.xz+(vec2(h,ns(vP.zx*1.1))-.5)*1.1;
b*=1.+(g-.5)*.3+((h-.5)*.24+(f-.5)*.34)*near;b=mix(b,b*vec3(1.05,1.,.8),smoothstep(.5,.8,ns(vP.xz*.09+5.))*grass);
float worn=0.;for(int i=0;i<6;i++){vec2 a=uWay[i].xy,d=uWay[i].zw-a;float l=distance(q,a+d*clamp(dot(q-a,d)/max(dot(d,d),.01),0.,1.));worn=max(worn,uWorn[i]*smoothstep(1.5,.35,l));}
float dig=uDig.w*smoothstep(uDig.z,uDig.z-1.6,distance(q,uDig.xy)),bare=max(max(worn,dig),smoothstep(.66,.78,h*.55+g*.45)*.5*grass);vec3 earth=mix(vec3(.62,.5,.36),vec3(.5,.36,.25),dig)*(1.+(f-.5)*.5*near+(h-.5)*.25);b=mix(b,earth,bare);
s=uWet*mix(.4,1.,max(bare,1.-grass));b*=1.-.42*s;float pool=uWet*smoothstep(.4,.33,h*.7+g*.3)*max(worn,dig*.8);n=normalize(mix(n,vec3(0.,1.,0.),pool));s=max(s*.35,pool*3.);`}
gl_FragColor=vec4(gloss(shade(b,n,vP),n,s*1.2),1.);}` });
export const mesh = (F, m, fixed) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(F.p, 3)); g.setAttribute('fc', new T.Float32BufferAttribute(F.c, 3)); const o = new T.Mesh(g, m); o.frustumCulled = false; if (fixed) o.layers.enable(3); return o; };

export function parts(uni, names, fixed) {
  const G = new T.Group(), K = {}, m4 = new T.Matrix4(), e = new T.Euler(), q = new T.Quaternion(), v = new T.Vector3(), s = new T.Vector3(), c = new T.Color();
  for (const n of names) { const [max, make] = MAKE[n], F = shape(); make(F); const M = material(uni, 1, KIND[n] || 0), o = new T.InstancedMesh(mesh(F, M).geometry, M, max); o.setColorAt(0, c); o.count = 0; o.frustumCulled = false; if (fixed) o.layers.enable(3); G.add(o); K[n] = { o, max }; }
  return { G, begin() { for (const n in K) K[n].o.count = 0; },
    put(n, x, y, z, yaw, col, o = {}) { const { o: I, max } = K[n]; if (I.count >= max) return; const k = o.s || W1; I.setMatrixAt(I.count, m4.compose(v.set(x, y, z), q.setFromEuler(e.set(o.lean || 0, yaw || 0, o.roll || 0, 'YXZ')), s.set(k[0], k[1], k[2]))); I.setColorAt(I.count++, c.setRGB(col[0], col[1], col[2], T.LinearSRGBColorSpace)); },
    end() { for (const n in K) { const { o } = K[n]; o.instanceMatrix.needsUpdate = o.instanceColor.needsUpdate = true; } } };
}
