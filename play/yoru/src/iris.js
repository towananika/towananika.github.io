// 本番の瞳（2026-12-25 決定：ネセマ＝雨つぶの光、ビモナ＝陽だまり、カピマ＝切れ長。描き方は eyes-types.js・eyes2.js の見本から）。r＝瞳の半径（横, 縦）、col＝[こい, 中, 明るい, 光]
import * as T from 'three';
export const IRIS = {
  nagi: { k: 1, r: [0.0128, 0.0138], col: [[0.11, 0.06, 0.045], [0.43, 0.25, 0.15], [0.85, 0.62, 0.36], [1, 0.85, 0.62]] },
  ren: { k: 2, r: [0.0107, 0.0115], col: [[0.05, 0.09, 0.06], [0.2, 0.33, 0.22], [0.56, 0.7, 0.4], [0.9, 0.94, 0.66]] },
  kaya: { k: 3, r: [0.0113, 0.0122], col: [[0.08, 0.05, 0.1], [0.3, 0.22, 0.34], [0.66, 0.52, 0.7], [0.92, 0.8, 0.94]] } };
export const irisOf = (id) => { const I = IRIS[id]; return { uIr: { value: I ? I.k : 0 }, uIrL: { value: new T.Vector2() }, uIrR: { value: new T.Vector2(...(I ? I.r : [1, 1])) }, ...Object.fromEntries([0, 1, 2, 3].map((i) => [`uIr${i}`, { value: new T.Vector3(...(I ? I.col[i] : [0, 0, 0])) }])) }; };
export const IRIS_U = 'uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;';
// 頂点の側：顔から見た、カメラの向き（瞳の奥行きのずれに使う）
export const IRIS_V = 'vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));';
// 瞳の絵：e0＝瞳の面、e＝奥（見る向きでずれる）。光の点は面の上。左右の目で、光は同じ側に置く
export const IRIS_F = `if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`;
// 目の仕上げ：まぶたの影、白目の陰、下まぶたのうるみ
export const IRIS_AFTER = `if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;
