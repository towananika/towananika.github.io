// 男女の体の線。太さ（body.js）は同じでも、胴のしまり方、背中の反り、腰の丸みは、男女でちがう（2026-12-25 本人「ちゃんと男性らしく女性らしく、体型をきめるべき」）
// もとの形（腕を横に広げて立つ）の時に、高さごとに胴の輪切りを横と前後へ変えてから、骨で動かす。体（toon.js）と服（wear/cloth.js）が同じ式を使うので、服も同じ線になる
import * as T from 'three';
import { FIG, sexOf } from './motion/people-new.js';
const N = 5;
// FIG の1行＝[高さ, はば, 横を何割変える, 前後を何割変える, 前へずらす m]。山の形（ガウス）でなめらかに消える
export const figure = (id) => { const L = FIG[id] || FIG[sexOf(id)] || [], v = []; for (let i = 0; i < N; i++) { const [y, w, x, z, d] = L[i] || [0, 1, 0, 0, 0]; v.push(new T.Vector4(y, 1 / w, x, z), new T.Vector4(d, 0, 0, 0)); } return { value: v }; };
export const NOFIG = () => ({ value: Array.from({ length: N * 2 }, (_, i) => new T.Vector4(0, i % 2 ? 0 : 1, 0, 0)) });
// figs：横の倍率、前後の倍率、ずれと、その高さごとの変わり方。腕（横に広げた所）には、かけない
export const FIGURE = `uniform vec4 uFig[${N * 2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${N};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;
