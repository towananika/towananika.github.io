// 空の絵（place/clouds.js の表）を、いつも見る人のまわりに描く。色は空の色と日の色から決めるので、朝に近づくと雲もいっしょに染まる
import * as T from 'three';
import { uniforms as U } from '../draw.js';

export function air(o) {
  const g = new T.BufferGeometry(); for (const [n, a, s] of [['position', o.p, 3], ['col', o.c, 4], ['k', o.k, 3], ['sun', o.l, 4]]) g.setAttribute(n, new T.Float32BufferAttribute(a, s));
  // 不透明の列に入れたまま重ね塗りする（transparent にすると、建物のあとに描かれて前に出てしまう）
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, side: T.DoubleSide, depthWrite: false, depthTest: false, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
    vertexShader: 'attribute vec4 col,sun;attribute vec3 k;uniform float uT;varying vec4 vC,vS;varying vec2 vK;void main(){vC=col;vK=k.xy;vS=sun;float a=uT*.0011*k.z,c=cos(a),s=sin(a);vec3 q=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c);gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*q*10.,1.);}',
    fragmentShader: `uniform vec3 uBg,uTop,uSunC;varying vec4 vC,vS;varying vec2 vK;
void main(){if(vK.x<-.5){gl_FragColor=vec4(mix(uBg,vC.rgb*clamp(.42+dot(uSunC+.5*uTop,vec3(.33))*.62,0.,1.15),vC.a),1.);return;}if(vK.x<.5){gl_FragColor=vC;return;}
float b=dot(uBg,vec3(.3,.59,.11)),l=vC.x,a=vC.w;if(vK.x>1.5){float r=length(vC.xy);if(r>1.)discard;vec3 n=vec3(vC.xy,sqrt(1.-r*r));float d=dot(n,normalize(vS.xyz)),y=clamp(vC.z/vS.w,0.,1.);l=clamp(.3+.62*smoothstep(-.35,.75,d)+.3*y-.12,0.,1.);l=mix(l,floor(l*4.+.5)/4.,.45);a=smoothstep(1.,.86,r)*smoothstep(-.02,.1,vC.z);}
vec3 s=uSunC/max(max(uSunC.r,uSunC.g),uSunC.b),hi=mix(vec3(1.),s,.22)*clamp(b*.95+.2,0.,1.)*mix(mix(uBg/max(b,.01),vec3(1.),.45),vec3(1.),smoothstep(.3,.8,b)),lo=mix(uTop,uBg,.62)*mix(vec3(1.),vec3(.92,.95,1.),smoothstep(.3,.9,b));
gl_FragColor=vec4(mix(mix(lo,hi,l),uBg,vK.y),a);}` }));
  m.frustumCulled = false; m.renderOrder = -9; m.layers.set(1); return m;
}
