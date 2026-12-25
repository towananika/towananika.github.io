// 新しい頭のキャラの塗り：2段の影、髪の光の輪、輪郭線、化粧（くちびる・ほお・まぶた）、視線。線を出さない、ふつうの画面で使う
// 頂点の印（頭を焼く道具が付ける。体と服の形は tools/head/form.js）：shade が f0b0a4＝肌、青が 90＝髪（赤＝毛先の色、緑＝内がわの暗さ）。glow .12＝ひとみ、.08＝まつげ、.05＝白目、.03＝顔の肌
import * as T from 'three';
import { DEV, LIGHT, uniforms as SCENE } from './draw.js';
import { FIGURE, figure } from './figure.js'; // 男女の体の線
import { COSME_U, COSME_F, COSME_FACE, slots, wears, cares } from './cosme.js'; // 化粧品と手入れ
import { irisOf, IRIS_U, IRIS_V, IRIS_F, IRIS_AFTER } from './iris.js'; // 瞳

// 顔の場所（頭を小さくする前の高さ。m）と、色。look＝化粧：lip くちびる、cheek ほお、lid まぶた＝[色, こさ]
export const FACES = {
  nagi: { lipY: 1.37887, mouthW: 0.01188, bow: 12.32, eyeY: 1.4421, eyeX: 0.0345, cheekY: 1.4175, fold: [1.4557, -0.00126, -0.0113, 0.0041], low: [1.42894, 0.00089, 0.01117, 0.00239], seam: [1.43165, 0.00185, 0.00385, 0.00109], tip: '#5aa3b3', shine: '#bcd6ea', cast: '#2b303e', nape: 1 }, // 青みのある黒
  ren: { lipY: 1.37527, mouthW: 0.01194, bow: 10.1, eyeY: 1.4421, eyeX: 0.0345, cheekY: 1.4175, fold: [1.45251, 0.00023, -0.00821, 0.00237], low: [1.43261, 0.00151, 0.00852, 0.00153], seam: [1.43462, 0.00192, 0.00308, 0.0008], tip: '#d08a4e', shine: '#f3cfa6', cast: '#4a2b22', nape: 0 }, // 赤みの茶、毛先は明るい
  kaya: { lipY: 1.37794, mouthW: 0.0109, bow: 8.3, eyeY: 1.4421, eyeX: 0.0345, cheekY: 1.4175, gap: 0, fold: [1.45217, 0.00078, -0.00730, 0.00216], low: [1.43186, 0.0019, 0.00729, 0.0015], seam: [1.434, 0.0026, 0.00248, 0.00066], tip: '#5a4a52', shine: '#c6cbdc', cast: '#1f1d24', nape: 0 }, // 黒
};
// 化粧の3段。人ごとの色は LOOKS で上書きする
export const MAKEUP = { bare: { lip: ['#e08f86', 0.44], cheek: ['#f0a090', 0.22], lid: ['#c98a78', 0] }, day: { lip: ['#d8705f', 0.55], cheek: ['#f08e7c', 0.36], lid: ['#c07a62', 0.32] }, full: { lip: ['#c23a3e', 0.85], cheek: ['#ec7a70', 0.38], lid: ['#8a4a48', 0.6] } };
export const LOOKS = { ren: { bare: { cheek: ['#eaa294', 0.1], lip: ['#cf7a70', 0.5] }, day: { cheek: ['#e8937f', 0.17] } } };
export const isNew = (id) => !!FACES[id] && !DEV;

const rgb = (h) => new T.Vector3(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
const four = ([h, k]) => { const c = rgb(h); return new T.Vector4(c.x, c.y, c.z, k); };
export function makeup(U, id, name) { const m = { ...MAKEUP[name], ...((LOOKS[id] || {})[name] || {}) }; U.uLipC.value.copy(four(m.lip)); U.uChk.value.copy(four(m.cheek)); U.uLid.value.copy(four(m.lid)); wears(U, {}); }
// 化粧品：sel＝{ 種類: 品物 }（cosme.js の COSME）。つけない種類は、素顔のまま
export function cosme(U, id, sel = {}) { makeup(U, id, 'bare'); wears(U, sel); }
export const care = cares;

// はだの種類。tone＝色（明るさと、黄み・赤みの下地）、sh＝影の色のかたむき（1が、もとの影。色ごとに合わせて、にごらせない）、dew＝つや（0 さらさら、1 ふつう、2 つやつや）、mark＝[日やけのあと, そばかす, 赤み]、mole＝ほくろ [横, 高さ]（顔の右が −。2つまで）
export const SKIN = {
  fair: { name: 'すきとおる白', tone: '#fcebe2', sh: [0.99, 1, 1.03], dew: 1.2, mark: [0, 0, 0.12] },
  rose: { name: '赤みの白', tone: '#fbdcd6', sh: [1, 0.98, 1.01], dew: 1, mark: [0, 0, 0.3] },
  base: { name: 'まん中のベージュ', tone: '#f9e0d4', sh: [1, 1, 1], dew: 1, mark: [0, 0, 0] },
  warm: { name: '黄みのベージュ', tone: '#f3d2b8', sh: [1.02, 0.99, 0.97], dew: 0.8, mark: [0, 0, 0] },
  peach: { name: 'つやのある桃色', tone: '#f8d3c2', sh: [1.02, 0.98, 0.99], dew: 2.2, mark: [0, 0, 0.22] },
  freckle: { name: 'そばかす', tone: '#f8dac8', sh: [1.01, 0.99, 0.98], dew: 0.7, mark: [0.15, 1.1, 0.12] },
  mole: { name: 'ほくろ', tone: '#f8dfd0', sh: [1, 0.99, 1], dew: 1, mark: [0, 0, 0.05], mole: [0.0405, 1.4275, -0.0205, 1.3775] },
  tan: { name: '夏の日やけ', tone: '#f2cfb8', sh: [0.99, 0.98, 0.97], dew: 1.1, mark: [1, 0.3, 0.16] },
  olive: { name: 'オリーブ', tone: '#dfbd97', sh: [1.02, 1, 0.94], dew: 0.7, mark: [0, 0, 0] },
  wheat: { name: 'さらさらの小麦色', tone: '#d6a47f', sh: [0.99, 0.98, 0.98], dew: 0.1, mark: [0, 0, 0.04] },
  deep: { name: 'つやのある濃い小麦色', tone: '#bd8563', sh: [0.95, 0.97, 1], dew: 1.8, mark: [0, 0, 0] },
  brown: { name: '深い茶', tone: '#8d5b44', sh: [0.92, 0.95, 1.02], dew: 2, mark: [0, 0, 0] } };
const OWN = { nagi: { tone: '#fae1d4', mark: [0.3, 0.5, 0.04] }, // ナギ：外でも泳ぐので、少し日にやけて、そばかすがある
  ren: { tone: '#f8dccb', mark: [0.2, 0, 0.02] }, kaya: { tone: '#f0cdb4', mark: [0.4, 0, 0.03] } }; // レン：明るい、黄みの肌。カヤ：毎日走るので、いちばん日にやけている
export function skinOf(U, id, name) { const s = SKIN[name] || OWN[id] || SKIN.base, a = rgb(s.tone), b = rgb(SKIN.base.tone); U.uSkin.value.copy(a).divide(b); U.uMark.value.set(...s.mark, s.dew == null ? 1 : s.dew); U.uSkSh.value.set(...(s.sh || [1, 1, 1])); U.uMole.value.set(...(s.mole || [9, 9, 9, 9])); }

// カラーコンタクト。もとの瞳の絵の明るさ（光、線、まぶたの影）は残し、色だけを、暗い所 ring・中 mid・明るい所 lit に置きかえる。in＝ひとみの近くの色と強さ、edge＝ふちの [強さ, 太さ]、ray＝もようの [強さ, 種類（0 なし、1 放射、2 花、3 点）]、size＝大きさ、k＝こさ（0＝つけない）
export const LENS = {
  none: { name: 'つけない', k: 0 },
  brown: { name: 'なじむ茶', ring: '#24140f', mid: '#7a4a2c', lit: '#c98d58', edge: [0.5, 0.12], ray: [0, 0], size: 1.02, k: 0.9 },
  rim: { name: '黒ふち', ring: '#120d12', mid: '#6b4230', lit: '#d39a63', edge: [1, 0.24], ray: [0, 0], size: 1.06, k: 0.9 },
  honey: { name: 'はちみつ', ring: '#5a2f12', mid: '#c98426', lit: '#ffd977', in: ['#8a4a18', 0.5], edge: [0.35, 0.1], ray: [0.5, 1], size: 1.02, k: 1 },
  hazel: { name: 'ヘーゼル', ring: '#2b2a18', mid: '#77803c', lit: '#cfcf86', in: ['#a4602a', 0.9], edge: [0.6, 0.13], ray: [0.4, 1], size: 1.02, k: 1 },
  green: { name: '灰みの緑', ring: '#16302b', mid: '#5b8f7c', lit: '#c3e2cb', in: ['#8a7a4a', 0.5], edge: [0.7, 0.14], ray: [0.45, 1], size: 1.03, k: 1 },
  gray: { name: 'グレー', ring: '#23262e', mid: '#7d8894', lit: '#d8e0e6', in: ['#6e5a4e', 0.45], edge: [0.75, 0.15], ray: [0.35, 1], size: 1.03, k: 1 },
  blue: { name: '雨の青', ring: '#14284a', mid: '#4a86b8', lit: '#b5e2f4', edge: [0.8, 0.14], ray: [0.5, 1], size: 1.03, k: 1 },
  aqua: { name: '水色', ring: '#0f4a5a', mid: '#3fb3bd', lit: '#c6f7ee', in: ['#e2e08c', 0.45], edge: [0.6, 0.12], ray: [0.7, 2], size: 1.04, k: 1 },
  violet: { name: 'すみれ', ring: '#2a1a4a', mid: '#8468b4', lit: '#dccbf4', edge: [0.8, 0.15], ray: [0.6, 2], size: 1.04, k: 1 },
  pink: { name: 'さくら茶', ring: '#4a1f28', mid: '#b56a72', lit: '#ffd0c8', in: ['#8a4a36', 0.6], edge: [0.55, 0.13], ray: [0.5, 3], size: 1.04, k: 1 },
  gold: { name: '二色の金と青', ring: '#132b4c', mid: '#3d7fae', lit: '#aee0f0', in: ['#f0b43c', 1], edge: [0.9, 0.16], ray: [0.8, 1], size: 1.05, k: 1 } };
export function lensOf(U, name) { const l = LENS[name] || LENS.none, c = (h) => rgb(h || '#000000'); U.uLn0.value.set(...c(l.ring), l.k); U.uLn1.value.set(...c(l.mid), (l.size || 1) - 1); U.uLn2.value.set(...c(l.lit), (l.edge || [0])[0]); U.uLn3.value.set(...c((l.in || [])[0]), (l.in || [0, 0])[1]); U.uLn4.value.set((l.edge || [0, 0.1])[1], ...(l.ray || [0, 0]), 0); }

const NOISE = `float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// えりあしの下の端を、毛束ごとにとがらせる
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`;
// 筋肉の起伏：脚 [向き（度。0＝前、＋＝外）, はば, 高さ, 上へののび, 下へののび, 厚み（mm）]。もとは光の駅伝の chara/leg-src.js の表。腕は、向き 0＝外、90＝前、x の場所
const LEGS = [[-138, 36, 0.350, 0.070, 0.045, 9], [146, 32, 0.388, 0.055, 0.045, 8], [92, 22, 0.285, 0.10, 0.06, 4], [-100, 20, 0.255, 0.06, 0.05, 4], [38, 24, 0.375, 0.05, 0.10, 5], [0, 30, 0.506, 0.026, 0.024, 3], [0, 19, 0.452, 0.016, 0.022, 1.2], [-46, 26, 0.572, 0.045, 0.026, 9], [54, 28, 0.640, 0.085, 0.055, 7], [4, 26, 0.680, 0.10, 0.085, 6], [150, 26, 0.625, 0.09, 0.08, 6], [-150, 26, 0.620, 0.09, 0.08, 6], [180, 12, 0.372, 0.055, 0.035, -4], [100, 9, 0.610, 0.10, 0.09, -3]];
const ARMS = [[0, 52, 0.165, 0.045, 0.05, 8], [96, 34, 0.248, 0.045, 0.05, 8], [-78, 36, 0.225, 0.055, 0.05, 7], [40, 26, 0.362, 0.055, 0.035, 6], [140, 34, 0.372, 0.05, 0.035, 6], [-42, 26, 0.378, 0.06, 0.04, 4]];
// 服のしわ：上着と短パン。[はじめの横, 高さ, おわりの横, 高さ]（m。横は体のまわりにそった長さ）
const FOLDS = [[0.150, 1.185, 0.060, 1.105], [0.155, 1.150, 0.085, 1.045], [-0.150, 1.180, -0.075, 1.085], [-0.155, 1.135, -0.105, 1.010], [0.130, 1.010, 0.035, 0.975], [-0.125, 0.985, -0.030, 0.955], [0.215, 1.170, 0.300, 1.080], [-0.215, 1.175, -0.310, 1.060], [0.225, 1.020, 0.310, 0.980], [-0.230, 0.995, -0.300, 0.965]];
const PANTS = [[0.012, 0.812, 0.085, 0.835], [0.014, 0.795, 0.075, 0.775], [0.090, 0.800, 0.130, 0.730], [0.025, 0.760, 0.040, 0.700], [0.330, 0.820, 0.260, 0.790], [0.320, 0.775, 0.270, 0.720]];
const f1 = (v) => v.toFixed(4), arr = (n, A, a, b) => `const vec${b - a} ${n}[${A.length}]=vec${b - a}[${A.length}](${A.map((r) => `vec${b - a}(${r.slice(a, b).map(f1).join(',')})`).join(',')});`;
const HILL = `${arr('LA', LEGS, 0, 3)}${arr('LB', LEGS, 3, 6)}${arr('RA', ARMS, 0, 3)}${arr('RB', ARMS, 3, 6)}${arr('FO', FOLDS, 0, 4)}${arr('PA', PANTS, 0, 4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// 体の起伏（m）。q＝もとの姿勢での場所

#ifdef LITE
float hill(vec3 q,float skin){return 0.;}
#else
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${LEGS.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${ARMS.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${FOLDS.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${PANTS.length};i++)h+=crease(p,PA[i]);return h*.0038;}
#endif
`;
const FRAG = `${LIGHT}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${COSME_U}${IRIS_U}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${NOISE}
${HILL}
float gs(float x,float w){x/=w;return exp(-x*x);}
${COSME_F}
void main(){vec4 t=texture2D(map,vU);if(t.a<.5)discard;if(vGw>.2&&vGw<.3)discard;vec3 b=t.rgb,n=normalize(vN),v=normalize(cameraPosition-vP),m=normalize(vB);if(!gl_FrontFacing&&dot(n,v)<0.){n=-n;}
float skin=step(distance(vS,vec3(.941,.690,.643)),.03),hair=step(abs(vS.b-.353),.004)*step(vGw,.02),eye=step(.04,vGw)*step(vGw,.15),head=step(.02,vGw)*step(vGw,.04)*skin,mouth=step(distance(vS,vec3(.784,.604,.604)),.01);
if(uNape>.5&&hair>.5&&nape(vU.x*uTuft,vH))discard;
// 髪の光は、毛束ごとでなく、頭のまるみにそって受ける（なめらかな髪に見せる）
float rift=0.;if(hair>.5){rift=1.-smoothstep(.25,.80,dot(n,normalize(vHc)));float r=.72*smoothstep(1.33,1.39,vH.y);n=normalize(mix(n,normalize(vHc),r));m=normalize(mix(m,normalize(vH-vec3(0.,1.432,-.012)),r));}
vec3 q0=vec3(0.,1.38627,-.02471)+(vH-vec3(0.,1.38627,-.02471))*uHead;float ax=abs(q0.x),cloth=(1.-skin)*(1.-hair)*(1.-eye)*(1.-mouth)*step(vGw,.02);
// 筋肉の起伏と、服のしわ：面の向きを、起伏の分だけかたむける
float bump=0.,cave=0.;{float H=skin>.5&&head<.5||cloth>.5?hill(q0,skin):0.;vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,n),r2=cross(n,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(H)*r1+dFdy(H)*r2),n2=normalize(abs(de)*n-g+n*1e-12);if(H!=0.){bump=clamp((dot(n2,uSun)-dot(n,uSun))*.6+(dot(n2,v)-dot(n,v))*.8,-.6,.6);cave=clamp(-H*260.,0.,1.);n=normalize(mix(n,n2,.85));}}
float neck=skin*max((1.-head)*smoothstep(1.262,1.285,q0.y)*step(ax,.07),head*max(step(q0.y,1.366)*step(vH.z,.050),.38));float d=dot(n,uSun),sh=mix(shadow(vP,n),1.,neck),nv=max(0.,dot(n,v)),up=n.y*.5+.5;
vec3 amb=mix(uGndC,uSkyC,mix(.62,up,.45)),lamp=vec3(0.);for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q),a=uLamp[i].w/(1.+r*r*.09),k=dot(n,q/r);lamp+=uLampC*a*(.45+.55*smoothstep(-.05,.1,k));}
float lit=mix(mix(smoothstep(-.03,.06,d+.02),smoothstep(-.14,.12,d),skin),smoothstep(-.24,-.12,d),head)*sh;
if(head>.5&&vB.z>-.2){vec3 nf=normalize(vec3(vH.x*15.,(vH.y-1.418)*7.,.62+vB.z*.25));float df=dot(nf,vSb),fl=smoothstep(-.035,.035,df);float s=vSb.x<0.?-1.:1.,q=-vH.x*s,ny=clamp((vH.y-1.4035)/.024,0.,1.),nw=.0105*(1.-ny)*smoothstep(0.,.10,ny)*clamp(abs(vSb.x)*1.7,0.,1.);fl*=1.-smoothstep(.0016,.0026,q)*smoothstep(nw+.0022,nw+.0012,q)*step(.0001,ny)*step(ny,.999)*.85;lit=mix(lit,fl*mix(sh,1.,.5),.85);}
lit*=1.-skin*step(ax,.07)*max((1.-head)*smoothstep(-.004,.003,q0.y-1.336-ax*.12),head*step(q0.y,1.366)*smoothstep(.052,.040,vH.z)*smoothstep(-.1,-.4,vB.y));
// あごの下：頭と首は別の面なので、同じ影の色にそろえて、つぎ目を見せない
float ud=skin*step(ax,.07)*(head>.5?step(q0.y,1.366)*smoothstep(-.1,-.4,vB.y)*smoothstep(.040,.022,vH.z):smoothstep(-.020,.0,q0.y-1.336-ax*.12)*step(1.26,q0.y));
// 影の色：雨上がりの空気のように、青みのある、うすい影
vec3 tint=vec3(.78,.86,1.0),gloss=vec3(0.);float ink=0.;
if(hair>.5){ // 光の駅伝の髪：平らな1色に、細い毛のむらを3つ重ね、つやは1本の帯。帯の高さは、頭の丸みと見る向きできまる
 float u=vU.x*uTuft,fw=fwidth(u),g=dot(b,vec3(.3,.55,.15));vec3 a3=smoothstep(vec3(.8),vec3(.2),fw*vec3(9.,24.,54.));float st=mix(.5,nz(u*9.),a3.x)*.45+mix(.5,nz(u*24.+7.),a3.y)*.35+mix(.5,nz(u*54.),a3.z)*.2;
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ax3=normalize(mix(vec3(0.,1.,0.),up,.35)),nh=normalize(mix(n,normalize(vHc),.75*smoothstep(1.33,1.39,vH.y))),T=normalize(ax3-nh*dot(ax3,nh)+1e-4),Hh=normalize(v+up*.60+rt*.10);
 // つや：大きい束ごとに高さと太さを変え、下の端だけを細くとがらせる
 float cl=nz(u*2.6+3.),k=dot(normalize(T+nh*((cl-.5)*.17+(st-.5)*.05)),Hh),pk=mix(.4,pow(nz(u*15.+5.),1.6),smoothstep(.9,.3,fw*15.)),wd=.045+.075*nz(u*2.6+11.),e0=.030,sp=smoothstep(-wd*(.60+1.25*pk),-wd*(.60+1.25*pk)+.07,-k)*smoothstep(wd*.55,wd*.55-e0,-k)*(1.-rift);
 lit=smoothstep(-.05,.10,d+.16+(st-.5)*.22)*mix(1.,sh,.7);b=uCast*(.84+.34*g)*(.78+.46*st);b=mix(b,b*1.05+.028,smoothstep(0.,.8,d));b*=mix(vec3(1.),vec3(.60,.62,.74),rift*.75)*(.86+.28*cl);b=mix(b,uTip*(.72+.5*st),max(vS.r*.62,vS.g*.75));
 b*=mix(vec3(1.),vec3(.62,.62,.72),max(vS.g,smoothstep(.0,-.7,m.y)*.55));b=mix(b,uShine,sp*(.34+.18*st)*(1.+.75*uCare.w)*(.35+.65*lit)*(1.-vS.g));b*=1.-clamp(-uCare.w,0.,1.)*.16*(.4+.6*st);b=mix(b,uShine*.42,pow(1.-nv,2.6)*.38);tint=vec3(.76,.80,.94);}
if(skin>.5){tint=mix(vec3(1.10,.97,.95),vec3(1.03,.955,.975),head)*uSkSh;
 // はだ：色あい（uSkin）、日やけ（いつもの運動着から出ている所だけ）、そばかす、赤み
 float out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);vec3 deep=vec3(.93,.76,.76);
 b*=1.+bump*.55;b=mix(b,b*vec3(.90,.76,.75),cave*.45);b*=mix(vec3(1.),vec3(1.,.91,.895),smoothstep(.5,1.,1.-nv)*.6);
 if(head<.5){float jw=q0.y-1.336-ax*.12,ao=smoothstep(-.05,0.,jw)*step(ax,.07)*.35*step(1.26,q0.y);if(uWear>.5)ao=max(ao,max(smoothstep(.618,.672,q0.y)*step(ax,.2)*step(q0.y,.70)*.65,smoothstep(.268,.218,ax)*step(.19,ax)*step(1.1,q0.y)*.6));b*=mix(vec3(1.),vec3(.93,.80,.82),ao);
  // 首と鎖骨：骨の下のうすい影と、上の明るい線。のどの下のくぼみと、首を斜めに通るすじ（2026-12-25）
  float fr=smoothstep(.1,.5,vB.z),yc=q0.y-(1.2760+ax*.14),on=smoothstep(.010,.022,ax)*smoothstep(.125,.085,ax)*fr,ng=ax-.009-(q0.y-1.268)*.55,cs=on*gs(yc+.0055,.0042)*.55+fr*gs(q0.x,.0075)*gs(q0.y-1.2790,.0070)*.60+smoothstep(-.1,.4,vB.z)*gs(ng-.0035,.0036)*smoothstep(1.270,1.282,q0.y)*smoothstep(1.330,1.305,q0.y)*.30;
  b*=mix(vec3(1.),vec3(.88,.70,.68),min(cs,1.)*(1.-ud));gloss+=vec3(1.,.95,.92)*on*gs(yc-.0015,.0026)*.05;}
#ifndef LITE
 if(head>.5&&vB.z>-.2){float x=vH.x,y=vH.y,a=abs(x),s=vSb.x<0.?-1.:1.;
  // 顔の深み：鼻すじの横、目のくぼみ、ほおの下、くちびるの下、生えぎわを、うすい赤みで重ねる
  float k=gs(x+s*.0050,.0036)*smoothstep(1.403,1.410,y)*smoothstep(1.446,1.424,y)*.30+gs(x,.0062)*gs(y-1.4003,.0020)*.55+gs(a-.0165,.0062)*gs(y-1.4495,.0075)*.38+gs(a-.036,.015)*gs(y-1.4262,.0016)*.32+gs((y-1.388)-(a-.050)*.7,.018)*smoothstep(.022,.062,a)*(x*s<0.?.20:.10)+gs(x,.0095)*gs(y-uAtF.x+.0102,.0021)*.55+smoothstep(1.476,1.512,y)*.30+gs(a-.0325,.017)*gs(y-1.4665,.0045)*.30;
  b*=mix(vec3(1.),deep,min(k,1.)*(1.-ud)*(1.-.22*uBase.x));b*=mix(vec3(1.),vec3(.93,.80,.82),ud*.35);
  gloss+=vec3(1.,.97,.95)*(gs(x-s*.0010,.0016)*smoothstep(1.411,1.417,y)*smoothstep(1.436,1.426,y)*.055+gs(x-s*.0016,.0022)*gs(y-1.4092,.0017)*.085+gs(a-.050,.0095)*gs(y-1.4262,.0052)*.050+gs(x,.0075)*gs(y-1.3640,.0036)*.035+gs(x,.020)*gs(y-1.478,.010)*.03);
  if(uMark.y>0.){vec2 g=vec2(x+y*.31,y-x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((a-.026)/.024,2.)-pow((y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*(1.-.6*uBase.x)*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}
  {vec2 m1=vec2(x,y)-uMole.xy,m2=vec2(x,y)-uMole.zw;b=mix(b,b*vec3(.42,.28,.26),smoothstep(.00125,.0008,min(length(m1),length(m2)*1.15)));}
  vec2 q=vec2(a-uChkS.x,y-uAtF.w-uChkS.y);{float ct=cos(uChkT.x),si=sin(uChkT.x);q=mat2(ct,-si,si,ct)*q;}float bl=exp(-dot(q/uChkS.zw,q/uChkS.zw))+uChkT.y*gs(x,.026)*gs(y-1.4165,.0062);b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z*(1.-.5*uBase.x))));
  // くちびる：合わせ目（とじた線）から上と下へ。上は山が2つ、下はふっくら。下くちびるの真ん中につや、合わせ目に細い影
  float ly=y-uAtF.x-uBow*x*x,lx=x/uAtF.y,l2=max(0.,1.-lx*lx),up2=(.0037*sqrt(l2)*(.55+.45*l2)*(1.-.24*exp(-lx*lx*42.))+.0001)*uFull,dn2=(.0046*pow(l2,.80)+.0001)*uFull,hy=ly>0.?ly/up2:-ly/dn2,lp=step(abs(lx),1.)*smoothstep(1.06,.80,hy);lp*=step(.3,b.g/uSkin.g);
  {float lg=lp*mix(1.,smoothstep(1.02,.25,hy),uLipF.y),on=step(.001,abs(uLipF.x-1.)+uLipF.y+uLipF.z+uLipF.w);b=mix(mix(b,b*uLipC.rgb*1.12,lp*uLipC.a),dye(b,uLipC.rgb,lg*uLipC.a),on);
   b*=mix(vec3(1.),vec3(.90,.80,.80),lp*step(0.,ly)*.75);b*=mix(vec3(1.),vec3(.86,.74,.74),lp*(1.-step(0.,ly))*smoothstep(.55,1.,hy)*.45);b*=mix(vec3(1.),vec3(.52,.32,.32),exp(-pow(ly/.00052,2.))*smoothstep(1.02,.80,abs(lx))*(.72+.28*smoothstep(.45,.95,abs(lx))));b*=mix(vec3(1.),vec3(.86,.72,.71),gs(x,.0062)*gs(ly+dn2+.0014,.0013)*step(ly,-dn2*.9)*.42);
   b=mix(b,mix(b,vec3(dot(b,vec3(.34))),.35)*1.05,lp*clamp(-uCare2.x,0.,1.)*(.45+.55*step(.55,nz(x*2600.))));
   float gl=uLipF.x*(1.-uLipF.z)*(1.+.9*uCare2.x);gloss+=vec3(.27)*mix(uSkin.g*uSkin.g,.6,clamp(gl-1.,0.,1.))*(.45+uLipC.a)*max(gl,0.)*exp(-pow((x-s*.0016)/(.0042+.0016*clamp(gl-1.,0.,1.)),2.)-pow((ly+dn2*.46)/(.0008+.0004*clamp(gl-1.,0.,1.)),2.));gloss+=vec3(1.,.9,.86)*uLipF.w*lp*1.2*spark(vec2(x,y),.0007,v,.4);}
  if(uFold.x>0.&&uGap>0.){float u=(a-.04475)/.02178,t=u*.5+.5,yf=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w))+.0088*uGap*(.62+.5*sin(min(1.,max(t,0.)*1.05)*2.51)),w=.00030+.00034*sin(clamp(t,0.,1.)*3.1416);b=mix(b,b*vec3(.60,.40,.38),smoothstep(w+.0003,w-.0001,abs(y-yf))*smoothstep(-.02,.22,t)*smoothstep(1.10,.88,t)*(1.-smoothstep(.15,.75,uMo.x/.03))*.85);}
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${COSME_FACE}}
#endif
}
if(cloth>.5){b*=1.+bump*.5;if(uWear>.5){float ao=smoothstep(.845,.8949,q0.y)*step(q0.y,.8949)*step(.6,q0.y)*.6+smoothstep(1.21,1.15,q0.y)*smoothstep(1.03,1.13,q0.y)*smoothstep(.085,.118,ax)*step(ax,.2)*.35;b*=mix(vec3(1.),vec3(.66,.72,.88),ao);}}
if(mouth>.5){ // 口の中：奥は暗く、上の歯が少し見える
 float w=clamp(vMo.y,0.,1.);b=mix(vec3(.42,.13,.14),vec3(.86,.42,.40),smoothstep(-.0035,-.0105,vMo.z));b=mix(b,vec3(.98,.97,.96),step(.4,w)*smoothstep(-.0037+vMo.x*vMo.x*10.,-.0031+vMo.x*vMo.x*10.,vMo.z)*step(abs(vMo.x),.0165));b=mix(uSkin*vec3(.74,.40,.37),b,uOpen);} // 口をとじている時は、くちびるの合わせ目の色だけ
vec3 L=amb+uSunC*.82+lamp,D=amb*.98+uSunC*.50+lamp*.9;if(skin>.5){lit=mix(lit,smoothstep(-.35,.75,d+(head>.5?.30:0.))*sh,.45);lit=mix(lit,.10,ud);b=mix(b,min(vec3(1.),uSkin)*vec3(1.,.972,.955),.20*(1.-ink))*vec3(1.,.985,.975);{vec3 hv=normalize(uSun+v);float h=max(0.,dot(n,hv));float dw=max(0.,uMark.w*(1.+.75*min(uCare.x,1.))*(1.-.85*uBase.y)+max(uCare.x,0.)*.42+uBase.w*.5);dw=min(dw,max(uMark.w,1.42));gloss=gloss*(.35+.65*min(dw,1.6))*(1.-.5*uBase.y*head)+vec3(1.,.96,.92)*(max(0.,dw-1.)*(.10*pow(h,14.)+.07*pow(h,60.))*(1.-ud));}}vec3 c=b*mix(D*tint,L,lit);
// 明るい所と影の境に、中間の色を1段
c*=mix(vec3(1.),vec3(.955,.965,1.),(1.-head)*(1.-smoothstep(.10,.42,d))*lit);
if(skin>.5)c+=b*vec3(.055,.012,.008)*exp(-pow((d+(head>.5?.35:-.01))*8.,2.))*sh*(1.-ud);c+=gloss*L;if(skin>.5)c*=vec3(1.045,1.055,1.085);
// ふちの光：細く、空の色で
float fr=1.-nv,rim=smoothstep(.70,.80,fr)*(.35+.65*smoothstep(-.25,.35,dot(n,uSun))*sh);c+=(uSunC*.30+uSkyC*.26)*(b*.5+.30)*rim*(1.-eye)*(1.-mouth)*(1.-.55*head)*(1.-.45*hair);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5&&(vGw<.06||vGw>.1)&&uSeam.x>0.&&uMo.x>.001){ // まばたきの途中：おりてきたまぶたより上の瞳と白目は、かかない
 float a=abs(vH.x),u=(a-.04475)/.02178,w=(a-.04543)/.02047,yo=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w)),yc=uSeam.x+w*(uSeam.y+w*(uSeam.z+w*uSeam.w));if(vH.y>mix(yo,yc,uMo.x/.03)+.0010)discard;}
${IRIS_F}
#ifndef LITE
if(eye>.5&&vGw>.1&&uLn0.a>0.){ // カラーコンタクト：もとの絵の明るさを、レンズの色におきかえる
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
#endif
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${IRIS_AFTER}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;

// src＝lite の材料（骨の計算つき）、head＝頭の大きさ（people-new.js の HEAD）
export function toon(id, src, look, N, head, def = 0.5) { const F = FACES[id], U = { ...slots(), ...irisOf(id), uLow: { value: new T.Vector4(...(F.low || [0, 0, 0, 0])) }, uFold: { value: new T.Vector4(...(F.fold || [0, 0, 0, 0])) }, uSeam: { value: new T.Vector4(...(F.seam || [0, 0, 0, 0])) }, uGap: { value: F.gap ?? 1 }, uOpen: { value: 0 }, uSmile: { value: 0 }, uBow: { value: F.bow ?? 6 }, uFull: { value: F.full ?? 1 }, uGrip: { value: 0 }, uFig: figure(id), uCast: { value: rgb(F.cast) }, uNape: { value: F.nape }, uDef: { value: def }, uWear: { value: 1 }, uTuft: { value: F.tuft || 60 }, uHead: { value: head }, uLipY: { value: F.lipY + 0.0018 }, uSkin: { value: new T.Vector3(1, 1, 1) }, uSkSh: { value: new T.Vector3(1, 1, 1) }, uMole: { value: new T.Vector4(9, 9, 9, 9) }, uMark: { value: new T.Vector4() }, uLn0: { value: new T.Vector4() }, uLn1: { value: new T.Vector4() }, uLn2: { value: new T.Vector4() }, uLn3: { value: new T.Vector4() }, uLn4: { value: new T.Vector4(0.1, 0, 0, 0) }, uTip: { value: rgb(F.tip) }, uShine: { value: rgb(F.shine) }, uGaze: { value: new T.Vector3() }, uFace: { value: new T.Vector4() }, uLipC: { value: new T.Vector4() }, uChk: { value: new T.Vector4() }, uLid: { value: new T.Vector4() }, uAtF: { value: new T.Vector4(F.lipY, F.mouthW, F.eyeX, F.cheekY) } }; makeup(U, id, 'bare'); skinOf(U, id); lensOf(U, 'none');
  const mime = `uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/uHead+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*uHead;}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/uHead+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*uHead;}\n`, gaze = (s) => s.replace('attribute vec3 shade;', '').replace('vec3 place(){vec3 p=uLo+position*uSz+(', mime + 'vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(');
  const mat = new T.ShaderMaterial({ uniforms: Object.assign({}, src.uniforms, SCENE, look, U), side: T.DoubleSide, fragmentShader: FRAG,
    vertexShader: `attribute vec3 cm;uniform float uAct[${N}],uHead,uLipY;uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;` + clench(gaze(src.vertexShader)).replace(/void main\(\)\{/, `void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/uHead+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(uLipY-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/uHead;`).replace(/\}\s*$/, IRIS_V + '}') });
  return { mat, U }; }

// 右手で棒をにぎる形（uGrip 0〜1）。体の骨は手首までなので、指は、もとの形（腕を横に広げ、手のひらが下）の時に、2つの節で折る。線（outline）にも同じ形を使う。棒は、手のひらの下の GRASP を、z の向き（親指の側）へ通る
export const GRASP = [-0.6125, 1.2475, -0.025];
const FIST = FIGURE + `uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}\n`, clench = (s) => s.replace('vec3 place(){', FIST + 'vec3 place(){').replace('p=bone(p,1.);', 'p=bone(fig(fist(p,p)),1.);').replace('vec3 nor(){vec3 n=normalize(bone(normal,0.));', 'vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));').replace('vec3 n=normalize(bone(normal,0.)),p=place()', 'vec3 n=normalize(bone(bent(),0.)),p=place()');

// 髪ごしに、まつげとまゆを、うすく見せる（光の駅伝と同じ描き方）。まつげとまゆの面だけを、3.5cm手前にあるものとして、もう一度重ねる
export function through(g, NEW) { const gl = g.attributes.glow, out = []; for (let i = 0; i < gl.count; i += 3) { const v = gl.getX(i); if (v > 0.06 && v < 0.1) out.push(i, i + 1, i + 2); } // g は、番号なし（3点ずつ）の形
  const q = new T.BufferGeometry(); for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); q.setIndex(out);
  const m = new T.Mesh(q, new T.ShaderMaterial({ uniforms: NEW.mat.uniforms, side: T.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: 'varying float vFc;' + NEW.mat.vertexShader.replace(/\}\s*$/, '{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}'),
    fragmentShader: 'varying float vFc;' + NEW.mat.fragmentShader.replace(/\}\s*$/, 'gl_FragColor.a=.42*vFc;}') })); m.frustumCulled = false; m.renderOrder = 3; m.userData.late = true; /* 軽い塗りの間は、出さない（quick.js） */ return m; }

// 輪郭線：形の裏がわを少しふくらませて、部品ごとの色で描く。遠いほど細い
export function outline(line, look, head, nape = 1, U = {}) { const src = line.material, m = new T.Mesh(line.geometry, new T.ShaderMaterial({ side: T.BackSide, uniforms: Object.assign({}, src.uniforms, SCENE, look, { uPx: { value: 0.00042 }, uTuft: { value: 60 }, uHead: { value: head }, uNape: { value: nape ? 1 : 0 }, uGrip: U.uGrip, uFig: U.uFig }), vertexShader: 'attribute vec3 shade;varying vec3 vH;varying float vT;' + clench(src.vertexShader).replace(/void main\(\)\{/, `void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/uHead;`).replace('attribute', 'uniform float uTuft,uHead;attribute').replace(/\}\s*$/, 'if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}').replace('max(.0011,-e.z*uPx)', 'max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))'),
  fragmentShader: `${LIGHT}${NOISE}uniform float uNape;uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;if(uNape>.5&&vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace('varying vec3 vL,vH;', 'varying vec3 vL,vH,vP;') })); m.frustumCulled = false; return m; }
