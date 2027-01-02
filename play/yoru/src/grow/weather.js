// 天気：時刻から決まる（保存も通信もいらない）。雨 → 土がぬれる → 雨上がり → 霧の朝 → 乾く
// weather(通しの時間 hour。0＝1日めの朝9時)＝{ rain, wet, fog, cloud }（どれも 0〜1）
'use strict';
import * as T from 'three';
import { uniforms as U, rgb } from '../draw.js';
import { GRAIN, NOISE } from '../map/turf.js';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, odd = (d) => { const v = Math.sin(d * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); };
// その日の雨［始まり, 終わり］（時）。2日めは昼すぎの通り雨、あとは3日に1日くらい
const shower = (d) => (d === 1 ? [13, 16.5] : d > 3 && odd(d) < 0.36 ? [6 + odd(d + 0.5) * 9, 9.5 + odd(d + 0.5) * 9 + odd(d + 0.2) * 3] : null);
export function weather(hour) {
  const H = hour + 9, d = Math.floor(H / 24), h = H - d * 24; let rain = 0, wet = 0, cloud = 0.25 + odd(d + 0.7) * 0.2, fog = 0;
  for (let e = d - 1; e <= d + 1; e++) { const s = shower(e); if (!s) continue; const a = H - e * 24 - s[0], b = H - e * 24 - s[1]; rain = Math.max(rain, smooth(0, 0.7, a) * (1 - smooth(-0.8, 0, b))); cloud = Math.max(cloud, smooth(-2.5, 0, a) * (1 - smooth(-0.5, 1.5, b))); wet = Math.max(wet, smooth(0, 1, a) * (b < 0 ? 1 : Math.exp(-b / 9))); if (e === d - 1) fog = smooth(3.5, 5.5, h) * (1 - smooth(7, 9, h)); }
  return { rain, wet, fog, cloud };
}

export const AIR = { uRain: { value: 0 }, uWet: { value: 0 }, uCloud: { value: 0.3 }, ...GRAIN };
// 空：地平と天の色、日か月、星、流れる雲を1枚で
export function heaven() {
  const m = new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.ShaderMaterial({ uniforms: { ...U, ...AIR }, side: T.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}', fragmentShader: `uniform vec3 uBg,uTop,uSun,uSunC;uniform float uT,uDay,uCloud,uRain;varying vec3 vD;${NOISE}
void main(){vec3 d=normalize(vD);float y=max(d.y,0.),s=max(dot(d,uSun),0.);vec3 c=mix(uBg,uTop,smoothstep(0.,.62,y));float night=1.-uDay;
if(night>.02&&y>.02){vec2 g=vec2(atan(d.x,d.z)*70.,asin(d.y)*70.),i=floor(g);float r=h2(i+7.);vec2 f=fract(g)-.5-(vec2(h2(i+1.),h2(i+3.))-.5)*.6;c+=night*step(.86,r)*smoothstep(.09,.0,length(f))*(.4+.6*r)*vec3(.85,.9,1.)*smoothstep(.02,.25,y);}
c+=uSunC*(pow(s,8.)*.12+pow(s,90.)*.25)*(1.-uCloud*.8);c=mix(c,mix(vec3(.93,.94,.9),vec3(1.,.97,.9),uDay),smoothstep(.99955,.9998,s)*(1.-uCloud));
vec2 p=d.xz/(y+.22)*.95+uT*vec2(.012,.005);float n=texture2D(uNoise,p/64.*3.).r*.52+texture2D(uNoise,p/64.*7.+.3).g*.3+texture2D(uNoise,p/64.*17.+.6).b*.18,k=smoothstep(.62-uCloud*.42,.9-uCloud*.4,n)*smoothstep(.0,.12,y),q=smoothstep(.45,.95,n);
vec3 lit=mix(uBg,vec3(1.),.45*uDay)+uSunC*.12*(1.-q),dark=mix(uBg,uTop,.45)*mix(.95,.78,uRain);c=mix(c,mix(lit,dark,clamp(q*.8+uRain*.6,0.,1.)),k*.9);gl_FragColor=vec4(c,1.);}` }));
  m.frustumCulled = false; m.renderOrder = -10; m.layers.set(1); return m;
}
// 雨：見る人のまわり 18m の細いすじ。1回で描き、落ちる計算は絵の側だけ
export function rain() {
  const N = 1400, g = new T.InstancedBufferGeometry(), a = new Float32Array(N * 4); for (let i = 0; i < a.length; i++) a[i] = odd(i + 0.37); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('s', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { ...U, ...AIR }, side: T.DoubleSide, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 s;uniform float uT,uRain;varying float vA;void main(){vec3 c=cameraPosition,b=vec3(36.,20.,36.),o=s.xyz*b;o.y-=uT*(8.+s.w*2.);o.x+=uT*.9;vec3 p=mod(o-c,b)-b*.5+c;vec3 r=normalize(cross(p-c,vec3(0.,1.,0.)));p+=r*position.x*.006+vec3(-.045,.5,0.)*position.y;vA=(s.w<uRain?1.:0.)*(1.-.5*position.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'uniform vec3 uBg;varying float vA;void main(){if(vA<.01)discard;gl_FragColor=vec4(mix(uBg,vec3(1.),.35),vA*.38);}' }));
  m.frustumCulled = false; m.renderOrder = 9; m.layers.set(1); return m;
}
// 空と光：時刻 → 地平の色・空の色・日の光・空からの光・地面からの光
const L = [[0, '#22365e', '#070f2c', '#39487a', '#38466e', '#20283f'], [4.8, '#2c4370', '#0b1638', '#39487a', '#3d4c78', '#242c45'], [6, '#f2b48c', '#46629e', '#ff9a5a', '#7d84a8', '#4a4654'], [7.2, '#f7dcb8', '#5a98d4', '#ffd09a', '#8f9dba', '#6a6460'], [9.5, '#d8eef9', '#2f86d8', '#fff0d2', '#93a4b8', '#746f64'], [15, '#d8eef9', '#2f86d8', '#fff0d2', '#93a4b8', '#746f64'], [16.8, '#f6d9b0', '#5a90cc', '#ffc888', '#8f98b4', '#6a605a'], [18, '#ee9f7c', '#3d4f8e', '#ff8648', '#6f749c', '#443f50'], [19.3, '#2f4676', '#0d183c', '#39487a', '#414f7c', '#262e48'], [24, '#22365e', '#070f2c', '#39487a', '#38466e', '#20283f']].map(([h, ...c]) => [h, ...c.map(rgb)]);
// h＝時刻 0〜24、w＝天気 { rain, wet, fog, cloud }、step＝日の影を1時間に何回動かすか
export function light(h, w, step = 6) {
  const i = Math.max(1, L.findIndex((x) => x[0] > h)), a = L[i - 1], b = L[i], k = (h - a[0]) / (b[0] - a[0]), m = (n) => a[n].map((v, j) => v + (b[n][j] - v) * k); U.uBg.value.setRGB(...m(1), T.LinearSRGBColorSpace); U.uTop.value.setRGB(...m(2), T.LinearSRGBColorSpace); U.uSunC.value.set(...m(3)).multiplyScalar(0.72); U.uSkyC.value.set(...m(4)); U.uGndC.value.set(...m(5));
  const day = clamp((h - 5.4) / 1.2) * clamp((18.9 - h) / 1.2), q = Math.round(h * step) / step, e = clamp((q - 5.7) / 12.6), s = e * Math.PI; U.uDay.value = day; if (day > 0.02) U.uSun.value.set(Math.cos(s), Math.max(0.12, Math.sin(s) * 0.85), 0.42).normalize(); else U.uSun.value.set(-0.45, 0.75, 0.4).normalize(); // 日は海（東）からのぼる。影は step ごとに動かす
  // 天気：くもると日が弱まり、空の色がやわらぐ。雨のあとと朝は、霧
  const dim = Math.max(w.cloud - 0.35, w.fog * 0.5) * 0.9, a0 = U.uBg.value, t0 = U.uTop.value, l = (a0.r + a0.g + a0.b) / 3 * 0.7 + (t0.r + t0.g + t0.b) / 3 * 0.32, grey = new T.Color().setRGB(l * 0.97, l, l * 1.04, T.LinearSRGBColorSpace); U.uSunC.value.multiplyScalar(Math.max(0.1, 1 - dim * 1.25)); a0.lerp(grey, dim * 1.2); t0.lerp(grey, dim); U.uFog.value = 0.0013 + w.rain * 0.006 + w.fog * 0.016; AIR.uRain.value = w.rain; AIR.uWet.value = w.wet; AIR.uCloud.value = w.cloud;
}
