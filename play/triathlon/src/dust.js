// 着地した時の、土や水のはね。小さい粒が、重力で落ちて消える
'use strict';
import * as T from 'three';
import { uniforms as U } from './draw.js';
export function dust(g = 9.8) {
  const N = 36, pos = new Float32Array(N * 3).fill(-999), col = new Float32Array(N * 4), v = new Float32Array(N * 3), life = new Float32Array(N); let next = 0, live = false;
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('tone', new T.BufferAttribute(col, 4));
  const root = new T.Points(geo, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uRes: U.uRes }, vertexShader: 'attribute vec4 tone;uniform vec2 uRes;varying vec4 vT;void main(){vT=tone;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_PointSize=clamp(.05*uRes.y*2.*projectionMatrix[1][1]/gl_Position.w,2.,26.);}', fragmentShader: 'varying vec4 vT;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(vT.rgb,vT.a*smoothstep(.5,.2,r));}' })); root.frustumCulled = false; root.visible = false; root.layers.set(1);
  return { root,
    // k＝いきおい（落ちた速さ m/秒）、wet＝水
    puff(x, y, z, k, wet) { const n = Math.min(14, Math.round(2 + k * 1.6)); for (let j = 0; j < n; j++) { const i = next = (next + 1) % N, a = Math.random() * 6.283, s = (0.4 + Math.random() * 0.6) * (0.35 + k * 0.16); pos.set([x + Math.sin(a) * 0.14, y + 0.03, z + Math.cos(a) * 0.14], i * 3); v.set([Math.sin(a) * s, (wet ? 1.1 : 0.55) * s + Math.random() * 0.4, Math.cos(a) * s], i * 3); col.set(wet ? [0.86, 0.95, 1, 0.8] : [0.74, 0.66, 0.54, 0.55], i * 4); life[i] = wet ? 0.5 : 0.42; } live = root.visible = true; },
    tick(dt) { if (!live) return; live = false; for (let i = 0; i < N; i++) { if (life[i] <= 0) continue; life[i] -= dt; if (life[i] <= 0) { pos[i * 3 + 1] = -999; continue; } live = true; v[i * 3 + 1] -= g * dt * 0.7; for (let c = 0; c < 3; c++) pos[i * 3 + c] += v[i * 3 + c] * dt; col[i * 4 + 3] *= 1 - dt * 3; } root.visible = live; geo.attributes.position.needsUpdate = geo.attributes.tone.needsUpdate = true; } };
}
