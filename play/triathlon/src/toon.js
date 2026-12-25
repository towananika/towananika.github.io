// 新しい頭のキャラの塗り：2段の影、髪の光の輪、輪郭線、化粧（くちびる・ほお・まぶた）、視線。線を出さない、ふつうの画面で使う
// 頂点の印（頭を焼く道具が付ける。体と服の形は tools/head/form.js）：shade が f0b0a4＝肌、青が 90＝髪（赤＝毛先の色、緑＝内がわの暗さ）。glow .12＝ひとみ、.08＝まつげ、.05＝白目、.03＝顔の肌
import * as T from 'three';
import { DEV, LIGHT, uniforms as SCENE } from './draw.js';

// 顔の場所（頭を小さくする前の高さ。m）と、色。look＝化粧：lip くちびる、cheek ほお、lid まぶた＝[色, こさ]
export const FACES = {
  nagi: { lipY: 1.3825, mouthW: 0.0092, eyeY: 1.4421, eyeX: 0.0345, cheekY: 1.4175, tip: '#a8714a', shine: '#cda98c' },
};
// 化粧の3段。人ごとの色は LOOKS で上書きする
export const MAKEUP = { bare: { lip: ['#dd9284', 0.24], cheek: ['#f0a090', 0.22], lid: ['#c98a78', 0] }, day: { lip: ['#d8705f', 0.55], cheek: ['#f08e7c', 0.36], lid: ['#c07a62', 0.32] }, full: { lip: ['#c23a3e', 0.85], cheek: ['#ec7a70', 0.38], lid: ['#8a4a48', 0.6] } };
export const LOOKS = {};
export const isNew = (id) => !!FACES[id] && !DEV;

const rgb = (h) => new T.Vector3(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
const four = ([h, k]) => { const c = rgb(h); return new T.Vector4(c.x, c.y, c.z, k); };
export function makeup(U, id, name) { const m = { ...MAKEUP[name], ...((LOOKS[id] || {})[name] || {}) }; U.uLipC.value.copy(four(m.lip)); U.uChk.value.copy(four(m.cheek)); U.uLid.value.copy(four(m.lid)); }

// はだの色。もとの色からの、明るさと色あい（赤み・黄み）のちがい。mark＝[日やけ, そばかす, 赤み]
export const SKIN = { fair: { tone: '#fdeee4', mark: [0, 0, 0.12] }, base: { tone: '#f9e0d4', mark: [0, 0, 0] }, warm: { tone: '#f3d2b8', mark: [0, 0, 0] }, tan: { tone: '#f2cfb8', mark: [0.6, 0.3, 0.08] }, deep: { tone: '#d6ab90', mark: [0.3, 0, 0] } };
const OWN = { nagi: { tone: '#fae1d4', mark: [0.3, 0.5, 0.04] } }; // ナギ：外でも泳ぐので、少し日にやけて、そばかすがある
export function skinOf(U, id, name) { const s = SKIN[name] || OWN[id] || SKIN.base, a = rgb(s.tone), b = rgb(SKIN.base.tone); U.uSkin.value.copy(a).divide(b); U.uMark.value.set(...s.mark, 0); }

const NOISE = `float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// えりあしの下の端を、毛束ごとにとがらせる
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`;
const FRAG = `${LIGHT}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform float uMus,uTuft,uHead;uniform vec3 uSkin;uniform vec4 uMark, uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB;varying float vAct,vGw;${NOISE}
void main(){vec4 t=texture2D(map,vU);if(t.a<.5)discard;if(vGw>.2&&vGw<.3)discard;vec3 b=t.rgb,n=normalize(vN),v=normalize(cameraPosition-vP),m=normalize(vB);if(!gl_FrontFacing&&dot(n,v)<0.){n=-n;}
float skin=step(distance(vS,vec3(.941,.690,.643)),.03),hair=step(abs(vS.b-.353),.004)*step(vGw,.02),eye=step(.04,vGw)*step(vGw,.15),head=step(.02,vGw)*step(vGw,.04)*skin;
if(hair>.5&&nape(vU.x*uTuft,vH))discard;
float d=dot(n,uSun),sh=shadow(vP,n),nv=max(0.,dot(n,v)),up=n.y*.5+.5;
// 光の強さ：まわりの光＋日なた。色の段は、下の lit だけで決める
vec3 amb=mix(uGndC,uSkyC,mix(.62,up,.45)),lamp=vec3(0.);float ln=0.;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q),a=uLamp[i].w/(1.+r*r*.09),k=dot(n,q/r);lamp+=uLampC*a*(.45+.55*smoothstep(-.05,.1,k));}
float lit=mix(mix(smoothstep(-.02,.05,d+.02),smoothstep(-.12,.10,d),skin),smoothstep(-.42,-.28,d),head)*sh;
vec3 tint=vec3(.76,.79,.90);
if(hair>.5){float j=nz(vU.x*80.)*.6+nz(vU.x*223.+3.)*.4,dn=smoothstep(.75,-.25,m.y);b=mix(b,uTip,vS.r*(.35+.6*j));b*=.98+.06*j;
 float cl=nz(vU.x*64.+2.)*.65+nz(vU.x*167.+9.)*.35;b*=mix(vec3(1.),vec3(.66,.62,.72),smoothstep(.02,-.02,cl-.30-.20*dn)*.55);b*=mix(vec3(1.),vec3(.62,.58,.68),max(vS.g,smoothstep(.15,-.45,m.y)*.8));
 b+=vec3(.075,.07,.085)*smoothstep(-.1,.75,m.y+(j-.5)*.12);
 // 光の輪：毛束ごとに、上下がとがった短い光を、同じ高さにならべる
 float u=vU.x*uTuft,hi=0.;for(int k=0;k<2;k++){float q=u*(k==0?1.:2.7)+float(k)*.37,f=fract(q),r=h1(floor(q)+float(k)*17.),w=1.-abs(f*2.-1.),y=m.y-.50-(r-.5)*.10,g=(k==0?.115:.06)*(.35+.65*r)*w,aa=max(fwidth(y),.004);hi=max(hi,smoothstep(aa,-aa,abs(y)-g)*step(.22,r)*(k==0?1.:.7));}
 b=mix(b,uShine,hi*smoothstep(.25,.6,nv)*.42*(1.-vS.g));float sn=nz(vU.x*90.+4.),fw=fwidth(sn);b*=1.-.30*smoothstep(1.4,.4,abs(sn-.5)/max(fw,1e-5))*step(fw,.12);tint=vec3(.70,.67,.80);}
if(skin>.5){tint=vec3(.90,.70,.68);
 // はだ：色あい（uSkin）、日やけ（いつもの運動着から出ている所だけ）、そばかす、赤み
 vec3 q0=vec3(0.,1.38627,-.02471)+(vH-vec3(0.,1.38627,-.02471))*uHead;float ax=abs(q0.x),out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);
 if(head>.5&&uMark.y>0.&&vB.z>0.){vec2 g=vec2(vH.x+vH.y*.31,vH.y-vH.x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((abs(vH.x)-.026)/.024,2.)-pow((vH.y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}if(head>.5&&vB.z>-.2){vec2 q=vec2(abs(vH.x)-.047,vH.y-uAtF.w);float bl=exp(-dot(q/vec2(.0145,.0080),q/vec2(.0145,.0080)));b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z)));
  float ly=vH.y-uAtF.x+vH.x*vH.x*-6.,lx=vH.x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r)*step(.3,b.g);b=mix(b,b*uLipC.rgb*1.12,lp*uLipC.a);b+=vec3(.10)*uLipC.a*exp(-pow(vH.x/.0032,2.)-pow((ly+.0030)/.0009,2.));
  vec2 e=vec2((abs(vH.x)-uAtF.z-.002)/.0225,(vH.y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*smoothstep(1.,.2,dot(e,e)));}}
vec3 L=amb+uSunC*.82+lamp,D=amb*.96+uSunC*.46+lamp*.9;vec3 c=b*mix(D*tint,L,lit);
if(skin>.5)c+=b*vec3(.10,.0,-.02)*exp(-pow((d+(head>.5?.35:-.01))*9.,2.))*sh;
// ふちの光。日の側は明るく、かげの側はうすく
float fr=1.-nv,rim=smoothstep(.66,.74,fr)*smoothstep(-.25,.35,dot(n,uSun))*sh;c+=(uSunC*.42+uSkyC*.10)*(b*.6+.25)*rim*(1.-eye)*(1.-.5*head);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5){float lid=step(.1,vGw)*smoothstep(uAtF.w*0.+1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.46,.42,.50),lid*step(b.r,.8)*.75)*mix(vec3(1.),L,.55);}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;

// src＝lite の材料（骨の計算つき）、head＝頭の大きさ（people-new.js の HEAD）
export function toon(id, src, look, N, head) { const F = FACES[id], U = { uTuft: { value: F.tuft || 60 }, uHead: { value: head }, uSkin: { value: new T.Vector3(1, 1, 1) }, uMark: { value: new T.Vector4() }, uTip: { value: rgb(F.tip) }, uShine: { value: rgb(F.shine) }, uGaze: { value: new T.Vector3() }, uFace: { value: new T.Vector4() }, uLipC: { value: new T.Vector4() }, uChk: { value: new T.Vector4() }, uLid: { value: new T.Vector4() }, uAtF: { value: new T.Vector4(F.lipY, F.mouthW, F.eyeX, F.cheekY) } }; makeup(U, id, 'bare'); skinOf(U, id);
  const mime = `uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${head.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${head.toFixed(4)};}\n`, gaze = (s) => s.replace('attribute vec3 shade;', '').replace('vec3 place(){vec3 p=uLo+position*uSz+(', mime + 'vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(');
  const mat = new T.ShaderMaterial({ uniforms: Object.assign({}, src.uniforms, SCENE, look, U), side: T.DoubleSide, fragmentShader: FRAG,
    vertexShader: `attribute vec3 cm;uniform float uAct[${N}];varying vec3 vH,vB;varying float vAct,vGw;` + gaze(src.vertexShader).replace(/void main\(\)\{/, `void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${head.toFixed(4)};`) });
  return { mat, U }; }

// 輪郭線：形の裏がわを少しふくらませて、部品ごとの色で描く。遠いほど細い
export function outline(line, look, head) { const src = line.material, m = new T.Mesh(line.geometry, new T.ShaderMaterial({ side: T.BackSide, uniforms: Object.assign({}, src.uniforms, SCENE, look, { uPx: { value: 0.0006 }, uTuft: { value: 60 } }), vertexShader: 'attribute vec3 shade;varying vec3 vH;varying float vT;' + src.vertexShader.replace(/void main\(\)\{/, `void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${head.toFixed(4)};`).replace('attribute', 'uniform float uTuft;attribute'),
  fragmentShader: `${LIGHT}${NOISE}varying vec3 vL,vH;varying float vT;void main(){if(vT>=0.&&nape(vT,vH))discard;vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;gl_FragColor=vec4(fogged(vL*clamp(l*1.05,0.,1.1),vP),1.);}`.replace('varying vec3 vL,vH;', 'varying vec3 vL,vH,vP;') })); m.frustumCulled = false; return m; }
