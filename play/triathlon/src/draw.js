// 線の絵。すべての物を「線」と「うしろの線をかくす面」で描く。質感・影・テクスチャは、まだ使わない
import * as T from 'three';

const U = { uT: { value: 0 }, uRes: { value: new T.Vector2(1, 1) }, uPx: { value: 1.5 }, uLit: { value: new Array(8).fill(0) }, uBg: { value: new T.Color() }, uTop: { value: new T.Color() }, uFog: { value: 0.012 }, uDay: { value: 0 }, uKeep: { value: 0.02 } };
export const uniforms = U;
export const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
// 色は sRGB の数のまま扱う（計算を軽く、見たとおりにする）
const WAVE = 'uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}';
// 面の色のこさ：線の色を、地の色にこれだけ混ぜる
export const FACE = 0.3;
const lineMat = () => new T.ShaderMaterial({ uniforms: Object.assign({ uSway: { value: 0 }, uMul: { value: 1 } }, U), side: T.DoubleSide, transparent: false, depthWrite: true,
  vertexShader: `attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${WAVE}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=uPx*iG.y*clamp(9./z,.62,1.7);vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,
  fragmentShader: 'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}' });
const fillMat = () => new T.ShaderMaterial({ uniforms: Object.assign({ uSway: { value: 0 } }, U), side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.4, polygonOffsetUnits: 3, extensions: { derivatives: true },
  vertexShader: `attribute float g;attribute vec3 fc;uniform float uSway;varying vec3 vP,vF;varying float vZ;${WAVE}void main(){vF=fc;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;vec4 v=viewMatrix*p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,
  fragmentShader: `#define FACE ${FACE}\nuniform vec3 uBg,uTop;uniform float uFog,uDay;varying vec3 vP,vF;varying float vZ;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));vec3 b=vF.x<0.?uBg:mix(uBg,vF,FACE);vec3 c=uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l);gl_FragColor=vec4(mix(uBg,c,exp(-uFog*vZ*.8)),1.);}` });

// 線と面をためて、最後に2つの絵（面1つ・線1つ）にまとめる。g＝灯の組（1〜3：その灯がつくと明るくなる、4 門、6 海草、7 水面）
export class Frame {
  constructor() { this.p = []; this.pg = []; this.pc = []; this.fc = null; this.a = []; this.b = []; this.c = []; this.g = []; this.grp = 0; this.w = 1; }
  line(A, B, c, g, w) { this.a.push(...A); this.b.push(...B); this.c.push(...c); this.g.push(g == null ? this.grp : g, w || this.w); return this; }
  poly(pts, c, close, g, w) { for (let i = 0; i < pts.length - (close ? 0 : 1); i++) this.line(pts[i], pts[(i + 1) % pts.length], c, g, w); return this; }
  tri(A, B, C, g) { const k = this.fc || [-1, -1, -1]; this.pc.push(...k, ...k, ...k); this.p.push(...A, ...B, ...C); const v = g == null ? this.grp : g; this.pg.push(v, v, v); return this; }
  quad(A, B, C, D, g) { return this.tri(A, B, C, g).tri(A, C, D, g); }
  // 物の中の場所を、世界の場所へ
  put(x, y, z, yaw) { const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0); return (a, b, d) => [x + a * c + d * s, y + b, z - a * s + d * c]; }
  box(x, y, z, w, h, d, yaw, c, o) { o = o || {}; const M = this.put(x, y, z, yaw), X = w / 2, Z = d / 2, sl = o.slope || 0, was = this.fc, q = [M(-X, 0, -Z), M(X, 0, -Z), M(X, 0, Z), M(-X, 0, Z), M(-X, h, -Z), M(X, h, -Z), M(X, h + sl, Z), M(-X, h + sl, Z)]; if (c) this.fc = c; for (const f of [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) this.quad(...f.map((i) => q[i]), o.g); this.fc = was; if (c) for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) if (!o.flat || i > 3 || j > 3) this.line(q[i], q[j], c, o.g, o.w); return M; }
  // 円柱・円すい・多角の筒。r0 下、r1 上
  tube(x, y, z, r0, r1, h, n, c, o) { o = o || {}; const was = this.fc; if (c) this.fc = c; const at = (r, Y, i) => { const a = (i / n + (o.turn || 0)) * Math.PI * 2; return [x + Math.sin(a) * r, y + Y, z + Math.cos(a) * r]; }; for (let i = 0; i < n; i++) { const A = at(r0, 0, i), B = at(r0, 0, i + 1), C = at(r1, h, i + 1), D = at(r1, h, i); if (!o.open) this.quad(A, B, C, D, o.g); if (c) { if (r0) this.line(A, B, c, o.g, o.w); if (r1) this.line(D, C, c, o.g, o.w); if (!(o.skip && i % o.skip)) this.line(A, D, c, o.g, o.w); } } this.fc = was; return this; }
  ring(M, r, n, c, g, w) { const q = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return M(Math.cos(a) * r, Math.sin(a) * r); }); return this.poly(q, c, true, g, w); }
  // 地面：F＝phys の field。every＝何マスおきに線を引くか、col(x,z)→色 か null
  land(F, every, col, g) { const P = (i, j) => [F.x0 + i * F.step, F.h[j * F.nx + i], F.z0 + j * F.step]; const was = this.fc; for (let j = 0; j < F.nz - 1; j++) for (let i = 0; i < F.nx - 1; i++) { this.fc = col(F.x0 + (i + 0.5) * F.step, F.z0 + (j + 0.5) * F.step, F.h[j * F.nx + i]) || was; this.tri(P(i, j), P(i, j + 1), P(i + 1, j), g).tri(P(i + 1, j), P(i, j + 1), P(i + 1, j + 1), g); } this.fc = was; for (let j = 0; j < F.nz; j++) for (let i = 0; i < F.nx; i++) { if (i < F.nx - 1 && j % every === 0) { const c = col(F.x0 + (i + 0.5) * F.step, F.z0 + j * F.step, F.h[j * F.nx + i]); if (c) this.line(P(i, j), P(i + 1, j), c, g); } if (j < F.nz - 1 && i % every === 0) { const c = col(F.x0 + i * F.step, F.z0 + (j + 0.5) * F.step, F.h[j * F.nx + i]); if (c) this.line(P(i, j), P(i, j + 1), c, g); } } return this; }
  mesh(o) { o = o || {}; const G = new T.Group(); if (this.p.length) { const f = new T.BufferGeometry(); f.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); f.setAttribute('fc', new T.Float32BufferAttribute(this.pc, 3)); f.setAttribute('g', new T.Float32BufferAttribute(this.pg, 1)); const m = new T.Mesh(f, fillMat()); m.material.uniforms.uSway.value = o.sway || 0; m.frustumCulled = !!o.cull; m.matrixAutoUpdate = !o.still; G.add(m); }
    const l = new T.InstancedBufferGeometry(); l.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); l.setIndex([0, 1, 2, 0, 2, 3]); l.setAttribute('iA', new T.InstancedBufferAttribute(new Float32Array(this.a), 3)); l.setAttribute('iB', new T.InstancedBufferAttribute(new Float32Array(this.b), 3)); l.setAttribute('iC', new T.InstancedBufferAttribute(new Float32Array(this.c), 3)); l.setAttribute('iG', new T.InstancedBufferAttribute(new Float32Array(this.g), 2)); l.instanceCount = this.a.length / 3; const m = new T.Mesh(l, lineMat()); m.material.uniforms.uSway.value = o.sway || 0; m.frustumCulled = false; m.renderOrder = 1; G.add(m); G.lines = m; G.count = l.instanceCount; return G; }
}

// 毎コマ書きかえる線（魚の群れ・風・灯の輪など）。begin → line をくり返す → end
export class Live { constructor(max) { this.max = max; const l = this.geo = new T.InstancedBufferGeometry(); l.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); l.setIndex([0, 1, 2, 0, 2, 3]); for (const [k, s] of [['iA', 3], ['iB', 3], ['iC', 3], ['iG', 2]]) { const a = new T.InstancedBufferAttribute(new Float32Array(max * s), s); a.setUsage(T.DynamicDrawUsage); l.setAttribute(k, a); } this.mesh = new T.Mesh(l, lineMat()); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; this.n = 0; }
  begin() { this.n = 0; }
  line(A, B, c, w) { const n = this.n; if (n >= this.max) return; const g = this.geo.attributes; g.iA.array.set(A, n * 3); g.iB.array.set(B, n * 3); g.iC.array.set(c, n * 3); g.iG.array[n * 2] = 0; g.iG.array[n * 2 + 1] = w || 1; this.n++; }
  poly(q, c, close, w) { for (let i = 0; i < q.length - (close ? 0 : 1); i++) this.line(q[i], q[(i + 1) % q.length], c, w); }
  end() { this.geo.instanceCount = this.n; for (const k of ['iA', 'iB', 'iC', 'iG']) this.geo.attributes[k].needsUpdate = true; } }

// 空：下は地平の色、上は空の色。
export function sky() { const m = new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.ShaderMaterial({ uniforms: U, side: T.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}', fragmentShader: 'uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}' })); m.frustumCulled = false; m.renderOrder = -10; return m; }
export const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
