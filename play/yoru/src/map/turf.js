// 地面と草：土・草地・道ばたの色のむらと、見る人のまわりにだけ生える草と稲。形は表（高さ・色・道や建物のおおい）から、描く時に計算する
// 使い方：const t = turf(w.soil, pal)。t.mat＝地面の材料、t.uni＝表（田の水の材料でも使う）、t.G＝草と稲、t.foot＝足元のうすい影
import * as T from 'three';
import { uniforms as U, LIGHT } from '../draw.js';
import { picture } from './leaf.js';

const PX = 2; // おおいの絵：1m に何点か
// むら：なめらかな乱数を1枚の小さな絵に焼いておき、読むだけにする（その場で計算するより、ずっと軽い）
const CELLS = 64, FINE = 4, noise = (() => { const n = CELLS * FINE, r = new Float32Array(CELLS * CELLS), d = new Uint8Array(n * n * 4), f = (t) => t * t * (3 - 2 * t); let a = 7; // 4つの色に、別々のむら
  for (let c = 0; c < 4; c++) { for (let i = 0; i < r.length; i++) { a = (a * 16807) % 2147483647; r[i] = a / 2147483647; } const at = (x, z) => r[(z % CELLS) * CELLS + x % CELLS]; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / FINE | 0, z = j / FINE | 0, u = f(i / FINE - x), A = at(x, z), B = at(x, z + 1), p = A + (at(x + 1, z) - A) * u, q = B + (at(x + 1, z + 1) - B) * u; d[(j * n + i) * 4 + c] = 255 * (p + (q - p) * f(j / FINE - z)); } }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; return t; })();
export const GRAIN = { uNoise: { value: noise } };
export const NOISE = `uniform sampler2D uNoise;float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec4 n4(vec2 p){return texture2D(uNoise,p/64.+.002);}float ns(vec2 p){return n4(p).r;}`;

// 道・建物・田の絵。赤＝草のはえない所（道、建物）とそのふち、緑＝稲、青＝建物のきわのかげ
function cover(s) {
  const { land, roads, built, paths, polys, ridges, banks } = s, W = (land.nx - 1) * land.step, H = (land.nz - 1) * land.step, cv = document.createElement('canvas'); cv.width = W * PX; cv.height = H * PX; const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); c.setTransform(PX, 0, 0, PX, -land.x0 * PX, -land.z0 * PX); c.globalCompositeOperation = 'lighter'; c.lineJoin = c.lineCap = 'round';
  const trace = (l) => { c.beginPath(); for (const r of l) { r.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); } };
  c.fillStyle = 'rgb(0,255,0)'; trace(polys); c.fill('nonzero'); c.strokeStyle = 'rgb(0,255,0)'; c.lineWidth = 0.3; c.stroke();
  // あぜと土手は 128：稲は植えず、草は土手の高さに立てる
  c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgb(0,128,0)'; for (const [l, w] of [[ridges, 0.7], [banks, 0.8]]) { c.lineWidth = w; c.beginPath(); for (const [a, b] of l) { c.moveTo(...a); c.lineTo(...b); } c.stroke(); } c.globalCompositeOperation = 'lighter';
  for (const [w, v] of [[3.6, 34], [2.4, 40], [1.3, 46]]) { c.strokeStyle = `rgb(${v},0,0)`; c.lineWidth = w; for (const r of roads) { trace(r); c.stroke(); } }
  for (const [w, v] of [[3.4, 40], [2.2, 48], [1.2, 56], [0.5, 60]]) { c.strokeStyle = `rgb(${w < 2 ? 30 : 0},0,${v})`; c.lineWidth = w; trace(built); c.stroke(); }
  c.fillStyle = 'rgb(255,0,0)'; for (const r of roads) { trace(r); c.fill('evenodd'); } trace(built); c.fill('nonzero'); c.strokeStyle = 'rgb(200,0,0)'; for (const { pts, w } of paths) { c.lineWidth = w * 2; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); }
  const t = new T.CanvasTexture(cv); t.flipY = false; t.colorSpace = T.NoColorSpace; t.anisotropy = 4; return t;
}

const TABLE = `uniform sampler2D uLand,uMask;uniform highp sampler2D uHigh;uniform vec4 uBox;uniform vec2 uNum;
vec2 uvL(vec2 p){return ((p-uBox.xy)/uBox.z+.5)/uNum;}vec2 uvM(vec2 p){return (p-uBox.xy)/((uNum-1.)*uBox.z);}`;

const SOIL = `${LIGHT}
${NOISE}
${TABLE}
uniform vec3 uWeed,uDry,uRoad;varying vec3 vP,vF;
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.y<0.)n=-n;vec2 p=vP.xz;float r=distance(cameraPosition,vP),near=exp(-r*.045),fine=.5,hair=.5,grit=0.;vec4 A=n4(p*.055),B=n4(p*.31+9.),K=n4(p*1.15+3.);float a=A.r,b=B.r,c=K.r,d=ns(p*4.3);
if(r<70.){vec4 f=n4(p*10.);fine=mix(.5,f.r,near);grit=smoothstep(.8,.86,f.g)*near;}if(r<24.){float k=exp(-r*.16);hair=mix(.5,(ns(vec2(p.x*46.+c*9.,p.y*9.))+ns(vec2(p.x*11.,p.y*52.+b*9.)))*.5,k);}
vec4 m=texture2D(uMask,uvM(p+(vec2(c,d)-.5)*.5));vec2 q=p+(B.gb-.5)*7.+(K.gb-.5)*2.2;vec4 L=texture2D(uLand,uvL(q));
vec3 s=vF.x<0.?L.rgb:vF;float w=vF.x<0.?L.a:0.,edge=smoothstep(.06,.34,m.r)*(1.-smoothstep(.62,.8,m.r));
s*=.86+.2*a+.16*(b-.5)+.12*(c-.5);s=mix(s,s*.82,smoothstep(.55,.8,b*.6+c*.4)*(1.-w)*.7); // 土のしめりのむら
s*=1.+(fine-.5)*.34*(1.-w*.4);s=mix(s,s*1.28,grit*(1.-w)); // つぶと小石
float g=clamp(w*1.15-.1,0.,1.)*(.55+.45*smoothstep(.25,.6,b*.5+c*.5)),t=smoothstep(.6-.34*edge-.22*w,.7-.3*edge-.1*w,a*.25+b*.45+c*.3);g=max(g,t*(.75*step(.02,w)));if(vF.x>=0.)g=.8*smoothstep(.56,.66,b*.45+c*.35+d*.2); // こわれた床や小道にも、すき間から草がもどる
vec3 y=mix(uWeed,uDry,smoothstep(.42,.78,ns(p*.12+31.)*.6+c*.4))*(.62+.3*b+.26*(d-.5))*(1.+(fine-.5)*.4)*(.55+.9*hair);s=mix(s,y,g*.82); // 草の生えた所：青い草と、かれた草
s=mix(s,uRoad*(.9+.2*c),smoothstep(.8,.88,texture2D(uMask,uvM(p)).r)); // 道と道のすき間は、道の色でうめる
s*=1.-.42*smoothstep(0.,.75,m.b)*step(-1.5,vF.x);gl_FragColor=vec4(shade(s,n,vP),1.);}`;

// 草と稲：見る人の前に、マス目で札をならべる。1マスに1枚、場所と大きさは、そのマスの数から決まる（歩いても動かない）
const BLADE = `${LIGHT}
${NOISE}
${TABLE}
uniform float uT;uniform vec2 uSp,uN;uniform vec4 uSize;uniform vec2 uKind;uniform vec3 uWeed,uDry,uRice,uRice2;varying vec2 vU;varying vec3 vC;
float hh(vec2 p){vec2 g=clamp((p-uBox.xy)/uBox.z,vec2(0.),uNum-1.001);ivec2 i=ivec2(floor(g));vec2 f=g-vec2(i);float A=texelFetch(uHigh,i,0).r,B=texelFetch(uHigh,i+ivec2(1,0),0).r,C=texelFetch(uHigh,i+ivec2(0,1),0).r,D=texelFetch(uHigh,i+ivec2(1,1),0).r;return f.x+f.y<1.?A+(B-A)*f.x+(C-A)*f.y:D+(C-D)*(1.-f.x)+(B-D)*(1.-f.y);}
void main(){float id=float(gl_InstanceID);vec2 R=uN*uSp*.5,fw=-vec2(viewMatrix[0][2],viewMatrix[2][2]);fw/=max(length(fw),.001);vec2 mid=cameraPosition.xz+fw*R*.74,cell=floor(mid/uSp)-floor(uN*.5)+vec2(mod(id,uN.x),floor(id/uN.x));
vec2 h=vec2(h2(cell+.5),h2(cell.yx+71.5)),k=vec2(h2(cell+133.),h2(cell.yx+211.)),p=(cell+.5+(h-.5)*uSize.w)*uSp;gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);vU=vec2(0.);
vec2 e=abs(p-mid)/R;float far=max(e.x,e.y);if(far>=1.)return;vec2 toC=p-cameraPosition.xz;float D=length(toC);if(dot(toC,fw)<-1.5)return;
float size=smoothstep(1.,.78,far)*(uKind.y>0.?smoothstep(uKind.y*.55,uKind.y,D):1.);if(size<.05)return;
vec4 m=texture2D(uMask,uvM(p));vec3 col;float H,lift=0.;
if(uKind.x>.5){if(m.g<.82||m.r>.3)return;col=mix(uRice,uRice2,k.x*.8)*(.9+.24*ns(p*.18));H=mix(uSize.x,uSize.y,k.y)*(.86+.24*ns(p*.09+5.));}
else{bool bank=abs(m.g-.5)<.11;if(m.g>.2&&!bank||m.r>.52)return;vec4 L=texture2D(uLand,uvL(p));if(bank)lift=.12;float edge=smoothstep(.05,.3,m.r)*step(.02,L.a),b=ns(p*.31+9.)*.55+ns(p*1.15+3.)*.45,dens=clamp(L.a*1.5-.2,0.,1.)*mix(.5,1.,smoothstep(.3,.6,b))+edge*smoothstep(.34,.55,b)+step(.02,L.a)*smoothstep(.62,.74,b)*.55;if(k.x>dens)return;col=mix(uWeed,uDry,smoothstep(.42,.78,ns(p*.12+31.)*.6+k.y*.4))*(.88+.3*k.y);H=mix(uSize.x,uSize.y,k.y*k.y)*(.6+.55*min(1.,dens));if(bank)H=min(H,.3);}
H*=size;float y=hh(p);if(y<.4)return;float a=atan(toC.x,toC.y)+(h.x-.5)*1.5;vec2 t=vec2(cos(a),-sin(a)),q=position.xy;float up=q.y*.5+.5,W=uSize.z*(.8+.4*h.y);vec3 P=vec3(p.x+t.x*q.x*W*.5,y-.02+lift+up*H,p.y+t.y*q.x*W*.5);
P.xz+=up*up*H*.2*vec2(sin(uT*1.6+p.x*.35+p.y*.2),cos(uT*1.2+p.y*.3));P.xz+=up*up*H*.35*(k-.5);
vU=vec2((q.x*.5+.5+2.)*.25,up);vC=shade(col,normalize(vec3(t.y*.15,1.,-t.x*.15)),vec3(p.x,y+.25,p.y))*mix(.5,1.12,up);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;

export function turf(s, C) {
  const { land } = s, { nx, nz, x0, z0, step } = land, tex = (d, f, t, l) => { const q = new T.DataTexture(d, nx, nz, f, t); q.minFilter = q.magFilter = l ? T.LinearFilter : T.NearestFilter; q.colorSpace = T.NoColorSpace; q.needsUpdate = true; return q; }, v3 = (c) => ({ value: new T.Vector3(...c) });
  const L = new Uint8Array(nx * nz * 4); for (let i = 0; i < nx * nz; i++) { for (let e = 0; e < 3; e++) L[i * 4 + e] = Math.max(0, Math.min(255, s.tint[i][e] * 255)); L[i * 4 + 3] = s.grass[i] * 255; }
  const uni = Object.assign({ uLand: { value: tex(L, T.RGBAFormat, T.UnsignedByteType, 1) }, uHigh: { value: tex(land.h, T.RedFormat, T.FloatType) }, uMask: { value: cover(s) }, uBox: { value: new T.Vector4(x0, z0, step, 0) }, uNum: { value: new T.Vector2(nx, nz) }, uWeed: v3(s.weed), uDry: v3(s.dry), uRoad: v3(s.road), uRice: v3(s.rice), uRice2: v3(s.rice2), uLeaf: { value: picture() } }, GRAIN, U);
  const mat = new T.ShaderMaterial({ uniforms: uni, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.4, polygonOffsetUnits: 3, vertexShader: 'attribute vec3 fc;varying vec3 vP,vF;void main(){vF=fc;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: SOIL });
  mat.rank = 0.6; // 地面は家や草のあとに描く（隠れる所を計算しない）
  const G = new T.Group(), quad = new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3);
  // 種類（0 草、1 稲）と、内がわを空ける m、間、数、大きさ（低い・高い・はば・ちらばり）
  for (const [kind, skip, sp, n, size] of [[0, 0, [0.42, 0.42], [92, 92], [0.1, 0.42, 0.42, 1]], [0, 15, [1.05, 1.05], [84, 84], [0.16, 0.46, 0.85, 1]], [1, 0, [0.4, 0.56], [104, 74], [0.52, 0.7, 0.5, 0.35]], [1, 17, [1.05, 1.12], [120, 112], [0.56, 0.72, 1.3, 0.5]]]) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', quad); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n[0] * n[1]; const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: Object.assign({ uSp: { value: new T.Vector2(...sp) }, uN: { value: new T.Vector2(...n) }, uSize: { value: new T.Vector4(...size) }, uKind: { value: new T.Vector2(kind, skip) } }, uni), side: T.DoubleSide, vertexShader: BLADE, fragmentShader: 'uniform sampler2D uLeaf;varying vec2 vU;varying vec3 vC;void main(){vec4 q=texture2D(uLeaf,vU);if(q.a<.45)discard;gl_FragColor=vec4(vC*mix(.72,1.3,smoothstep(.3,.95,q.r)),1.);}' })); m.frustumCulled = false; m.matrixAutoUpdate = false; m.layers.set(1); G.add(m); } // 組1：影は落とさない
  // 足元のかげ：体のすぐ下だけ、やわらかく暗くする
  const foot = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uK;varying vec2 v;void main(){float r=length(v);gl_FragColor=vec4(.03,.05,.1,uK*pow(max(0.,1.-r),1.6));}' })); foot.layers.set(1); foot.visible = false; foot.renderOrder = 2; foot.frustumCulled = false;
  return { mat, uni, G, foot, free() { for (const k of ['uLand', 'uHigh', 'uMask']) uni[k].value.dispose(); } };
}
