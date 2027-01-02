// 歩く世界。1つ＝{ id, name, make() → { root, fixed, shop, again, ground(x, z), solids(), change(), ok(x, z), tick(時刻, t), fire, credit } }
'use strict';
import * as T from 'three';
import { uniforms as U } from '../draw.js';
import { BASE, CREDIT, high, water } from '../land/base.js';
import { SPOT, town } from '../grow/town.js';
import { PLACE, shop } from './shop.js';
import { heaven, light } from '../grow/weather.js';

export const HOURS = [['朝', 7.6], ['昼', 14.8], ['夕方', 17.6], ['夜', 21]];
// 絵の地面と同じ面の高さ（grow/town.js：近くは5m、遠くは10m の四角を、三角に分けた面）
const C0 = [234, -166];
export function ground(x, z) {
  const { x0, z0, st } = BASE, i = Math.floor((x - x0) / st), j = Math.floor((z - z0) / st), e = Math.hypot(x0 + i * st - C0[0], z0 + j * st - C0[1]) < 70 ? st / 2 : st, X = x0 + Math.floor((x - x0) / e) * e, Z = z0 + Math.floor((z - z0) / e) * e, u = (x - X) / e, v = (z - Z) / e, a = high(X, Z), c = high(X + e, Z + e);
  if (v >= u) { const b = high(X, Z + e); return a + v * (b - a) + u * (c - b); } const d = high(X + e, Z); return a + u * (d - a) + v * (c - d);
}
const HOUSE = { p: 1, k: 'home', fix: ['hearth', 'lampwin', 'lantern', 'bench', 'steps'], shape: 'big', roof: [0.32, 0.46, 0.62], need: { wood: 5, stone: 2, glass: 2 }, t: 0, e: 0 };

// 炎：いつもこちらを向く1枚の板に、ゆらぎで描く
const flame = (x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(1.1, 1.5).translate(0, 0.75, 0), new T.ShaderMaterial({ uniforms: { uT: U.uT }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
  vertexShader: 'varying vec2 v;void main(){v=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,d=cameraPosition-c;vec3 r=normalize(vec3(d.z,0.,-d.x));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x+vec3(0.,position.y,0.),1.);}',
  fragmentShader: `uniform float uT;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
void main(){vec2 p=v;p.x=(p.x-.5)*2.;float w=n(vec2(p.x*2.2,p.y*2.6-uT*2.3))+.5*n(vec2(p.x*5.,p.y*5.5-uT*4.));p.x+=(w-.75)*.55*p.y;float e=1.-abs(p.x)/(.52*pow(1.-p.y,.75)*(.55+.7*smoothstep(0.,.22,p.y))+.001),a=smoothstep(0.,.38,e-p.y*.55*w)*smoothstep(0.,.06,v.y),k=smoothstep(.25,.95,e-p.y*.5);
vec3 c=mix(vec3(.93,.3,.07),mix(vec3(1.,.66,.2),vec3(1.,.93,.66),smoothstep(.45,1.,k)),smoothstep(0.,.5,k));gl_FragColor=vec4(c*a,a*.86);}` })); m.position.set(x, y, z); m.renderOrder = 5; m.frustumCulled = false; m.layers.set(1); return m; };

function sea() {
  const [sx, sz] = PLACE, clear = []; for (let x = -7; x <= 7; x += 7) for (let z = -5; z <= 5; z += 5) clear.push([sx + x, sz + z]);
  const B = town({ fire: false, clear }), root = new T.Group(), W = { hour: 40, people: 4, site: null, built: [HOUSE], src: { wood: { left: 0 }, stone: { left: 4 }, glass: { left: 0 } } }, [fx, fz] = SPOT.fire, S = shop(ground); B.set(W, 0); B.fixed.add(S.body); root.add(heaven(), B.root, S.roof, S.shine, flame(fx, ground(fx, fz) + 0.02, fz)); S.body.layers.enable(3);
  const base = [...B.solids(W), { x: fx, z: fz, hx: 0.75, hz: 0.75, yaw: 0, y0: 0, y1: 99 }]; let sun = null, dirty = true;
  return { root, fixed: B.fixed, shop: S, again: true, credit: CREDIT, fire: SPOT.fire, ground: (x, z) => S.floor(x, z) ?? ground(x, z), solids: () => [...base, ...S.solids()], change() { dirty = true; },
    ok: (x, z) => high(x, z) > 0.5 && !water(x, z) && Math.hypot(x - 245, z + 155) < 80,
    tick(h, t) { U.uT.value = t; light(h, { rain: 0, wet: 0.12, fog: h < 9 ? 0.12 : 0, cloud: 0.3 }); B.tick(W, h, t); U.uLamp.value[0].w *= 0.65; if (U.uDay.value < 0.98) U.uLamp.value[5].set(...S.at(-1.5, 2.5, -0.4), 1.2 * (1 - U.uDay.value)); const d = Math.round(U.uSun.value.x * 1e4); this.again = dirty || d !== sun; dirty = false; sun = d; } };
}
export const WORLDS = [{ id: 'sea', name: '海の見える丘', make: sea }];
