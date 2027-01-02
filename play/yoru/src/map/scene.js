// 世界を画面に置く。動かない線はマス目に分けて、見えない所を描かない。動く物（灯・門・風車・魚・電車・押せる物）は毎コマ引き直す
// 使い方：const st = stage(w, { props }); scene.add(st.root); 毎コマ st.tick(t, dt, camera, lit, 上から, 物理の時計)
// props: false なら、押せる物は描かない（ゲームでは view.js が面つきで描く）。物理の時計は、当たりのある動く物（電車）を当たりと同じ所に描くため
import * as T from 'three';
import { Frame, Live, sky, uniforms as U, DEV, LIGHT } from '../draw.js';
import * as X from './parts.js';
import { air } from './air.js';
import { leaves } from './leaf.js';
import { turf, NOISE, GRAIN } from './turf.js';

const TAU = Math.PI * 2, mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// Frame を、縦横 CELL m のマスごとの Frame に分ける。空（組5）と水面（組7）は分けない
function split(F, CELL = 56) {
  const M = new Map(), get = (g, x, z) => { const k = g === 5 || g === 7 ? 'all' + g : Math.floor(x / CELL) + ',' + Math.floor(z / CELL); let f = M.get(k); if (!f) { f = new Frame(); f.box3 = new T.Box3(); f.all = k[0] === 'a'; f.sky = g === 5; M.set(k, f); } return f; }, v = new T.Vector3();
  const { p, pg, a, b, c, g } = F, tint = Object.keys(F).filter((k) => !['p', 'a', 'b', 'c'].includes(k) && (Array.isArray(F[k]) || F[k] instanceof Float32Array) && p.length && F[k].length === p.length); // 面の色の列
  // 面は、先に数えてから入れる（列をのばしながら入れるより速い）
  const n = pg.length / 3, to = new Array(n); for (let i = 0; i < n; i++) { const o = i * 9, f = to[i] = get(pg[i * 3], (p[o] + p[o + 3] + p[o + 6]) / 3, (p[o + 2] + p[o + 5] + p[o + 8]) / 3); f.n = (f.n || 0) + 1; }
  for (const f of M.values()) { f.p = new Float32Array(f.n * 9); f.pg = new Float32Array(f.n * 3); for (const k of tint) f[k] = new Float32Array(f.n * 9); f.n = 0; }
  for (let i = 0; i < n; i++) { const f = to[i], o = i * 9, m = f.n++ * 9, q = f.p, { min, max } = f.box3; for (let k = 0; k < 9; k++) q[m + k] = p[o + k]; for (const e of tint) { const A = F[e], B = f[e]; for (let k = 0; k < 9; k++) B[m + k] = A[o + k]; } f.pg[m / 3] = f.pg[m / 3 + 1] = f.pg[m / 3 + 2] = pg[i * 3]; for (let k = 0; k < 9; k += 3) { const x = p[o + k], y = p[o + k + 1], z = p[o + k + 2]; if (x < min.x) min.x = x; if (x > max.x) max.x = x; if (y < min.y) min.y = y; if (y > max.y) max.y = y; if (z < min.z) min.z = z; if (z > max.z) max.z = z; } }
  for (let i = 0; i < a.length; i += 3) { const n = i / 3 * 2, f = get(g[n], (a[i] + b[i]) / 2, (a[i + 2] + b[i + 2]) / 2); f.a.push(a[i], a[i + 1], a[i + 2]); f.b.push(b[i], b[i + 1], b[i + 2]); f.c.push(c[i], c[i + 1], c[i + 2]); f.g.push(g[n], g[n + 1]); f.box3.expandByPoint(v.set(a[i], a[i + 1], a[i + 2])).expandByPoint(v.set(b[i], b[i + 1], b[i + 2])); }
  return [...M.values()];
}

// ぬれた道と水たまり（雨上がり）：空の色・灯・日の光を、かんたんな計算で映す。絵を2回描かないので軽い。組1の面は、ぜんぶ水たまり。組2は田：遠くは稲の葉が水をかくす
const wetMat = (uni) => new T.ShaderMaterial({ uniforms: Object.assign({ uRice: { value: new T.Vector3() } }, uni || U, GRAIN), side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2,
  vertexShader: 'attribute float g;attribute vec3 fc;varying vec3 vP,vF;varying float vG;void main(){vF=fc;vG=g;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `${LIGHT}
uniform vec3 uTop,uRice;uniform float uT,uDay;varying vec3 vP,vF;varying float vG;
${NOISE}
void main(){vec3 v=cameraPosition-vP;float r=length(v);v/=r;vec4 N=n4(vP.xz*.9+7.);float w=ns(vP.xz*.22)*.62+N.r*.3+ns(vP.xz*3.1)*.08,pud=max(smoothstep(.585,.61,w),step(.5,vG)),damp=smoothstep(.3,.6,w);
vec3 n=normalize(vec3((ns(vP.xz*5.+uT*.5)-.5)*.02,1.,(ns(vP.xz*5.-uT*.4)-.5)*.02)),q=reflect(-v,n);float e=max(q.y,0.),f=.03+.97*pow(1.-max(v.y,0.),5.);
vec3 s=mix(uBg,uTop,smoothstep(0.,.62,e));float a=atan(q.x,q.z);float far=.035+.07*ns(vec2(a*9.+vP.x*.02,vP.z*.02));s=mix(s,s*.62,(1.-smoothstep(far*.7,far*1.3,e))*.7);
float k=mix(.16+.3*damp,1.,pud),wide=mix(2.2,.55,pud);vec3 L=vec3(0.);for(int i=0;i<6;i++){vec3 d=uLamp[i].xyz-vP;float l=length(d);d/=l;float t=length(q.xz)*length(d.xz)+1e-4,z=(q.x*d.z-q.z*d.x)/t,c=(q.x*d.x+q.z*d.z)/t;if(c>0.)L+=uLampC*uLamp[i].w*exp(-z*z*340./wide)*exp(-pow((q.y-d.y)/(.34*wide),2.))*1.5/(1.+l*.05);}
float g=max(dot(q,uSun),0.);L+=uSunC*(pow(g,900.)*pud*1.4+pow(g,24.)*.12*uDay);
float grain=pud<1.&&r<45.?(ns(vP.xz*21.)*.6+ns(vP.xz*47.)*.4-.5)*exp(-r*.09)*(1.-pud):0.;vec3 b=shade(vF*mix(mix(.86,.7,damp),.5,pud)*(1.+grain*.34),n,vP);float m=clamp(f*mix(.55,1.,pud)+pud*.27+.03*damp,0.,.93)*mix(.7,1.,pud);vec3 o=mix(b,fogged(s,vP),m)+L*k*exp(-uFog*r*.8);if(vG>1.5){float z=ns(vP.xz*vec2(.7,2.6))*.5+ns(vP.xz*.16+3.)*.5;o=mix(o,shade(uRice*(.74+.42*z),n,vP),(1.-exp(-.16/max(v.y,.01)))*smoothstep(22.,58.,r));}gl_FragColor=vec4(o,1.);}` });

// 家・へい・屋根など：地面ぎわのかげ、雨のすじ、うすい色のむらを足す。形は増やさず、色の計算だけ
const wallMat = (uni) => new T.ShaderMaterial({ uniforms: uni, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.4, polygonOffsetUnits: 3,
  vertexShader: `attribute float g;attribute vec3 fc;uniform float uLit[8];uniform highp sampler2D uHigh;uniform vec4 uBox;uniform vec2 uNum;varying vec3 vP,vF;varying float vL,vH;void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vH=p.y-texelFetch(uHigh,ivec2(clamp((p.xz-uBox.xy)/uBox.z+.5,vec2(0.),uNum-1.)),0).r;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader: `${LIGHT}
${NOISE}
varying vec3 vP,vF;varying float vL,vH;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}
vec3 b=vF.x<0.?uBg:mix(uBg,vF,.8);float up=1.-smoothstep(.2,.6,abs(n.y)),r=distance(cameraPosition,vP),k=exp(-r*.02),u=abs(n.x)*1.07>abs(n.z)?vP.z:vP.x,h=max(vH,0.);vec2 q=mix(vP.xz,vec2(u,vP.y),up);
float a=ns(q*.35+3.),c=.5,s=0.;if(r<70.){c=ns(q*1.7+11.);if(up>.1)s=ns(vec2(u*3.1,vP.y*.22))*.65+ns(vec2(u*8.,vP.y*.5))*.35;}b*=1.+((a-.5)*.13+(c-.5)*.07*k);b*=1.-.09*smoothstep(.5,.85,s)*up*k;b*=1.-(.26*exp(-h*1.7)+.07*exp(-h*.35))*up;
gl_FragColor=vec4(shade(b,n,vP),1.);}` });

// 毎コマ書きかえる面（魚・くじら・くらげ・電車・気球・輪など）。1回でまとめて描く。Frame と同じ tri / quad / fc / glow が使えるので、parts.js の形をそのまま渡せる
class LiveFill {
  constructor(max) { const f = new Frame(), o = [0, -999, 0]; for (let i = 0; i < max; i++) f.tri(o, o, o); this.root = f.mesh(); this.mesh = this.root.children[0]; const g = this.geo = this.mesh.geometry; this.p = g.attributes.position; this.c = g.attributes.fc; for (const a of [this.p, this.c]) a.setUsage(T.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.material.side = T.DoubleSide; this.max = max; this.n = 0; this.fc = null; this.glow = 0; }
  begin() { this.n = 0; }
  tri(A, B, C) { if (this.n >= this.max || !this.fc) return this; const o = this.n++ * 9, p = this.p.array, c = this.c.array, k = this.fc, e = this.glow ? 2 : 0; for (let i = 0; i < 3; i++) { p[o + i] = A[i]; p[o + 3 + i] = B[i]; p[o + 6 + i] = C[i]; c[o + i] = c[o + 3 + i] = c[o + 6 + i] = k[i] + e; } return this; }
  quad(A, B, C, D) { return this.tri(A, B, C).tri(A, C, D); }
  line() { return this; }
  poly() { return this; }
  end() { this.geo.setDrawRange(0, this.n * 3); for (const a of [this.p, this.c]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 9); a.needsUpdate = true; } }
}

export function stage(w, o = {}) {
  const C = w.pal, root = new T.Group(), fixed = new T.Group(), parts = [], lids = [], live = new Live(14000), Q = new LiveFill(9000), lit = [0, 0, 0, 0, 0, DEV ? 7 : 1, 1, 1];
  const setPal = () => { U.uBg.value.setRGB(...C.bg, T.LinearSRGBColorSpace); U.uTop.value.setRGB(...C.top, T.LinearSRGBColorSpace); U.uFog.value = C.fog; U.uDay.value = C.day; }; setPal(); root.add(fixed);
  root.add(sky()); if (w.air) { root.add(air(w.air)); if (w.once) w.air = null; }
  const add = (F, far, o) => { const cells = split(F.sort(), C.cell && far > 200 ? C.cell : 56); if (w.once) for (const k of ['p', 'pc', 'pg', 'a', 'b', 'c', 'g']) F[k] = []; // 大きな町は、分けたらすぐ元の表をすてる（スマホの記憶を使いすぎないため）
    for (const f of cells.splice(0)) { const G = f.mesh(Object.assign({ still: 1 }, o)); const s = f.box3.getBoundingSphere(new T.Sphere()); s.radius += 3; for (const m of G.children) { m.material.side = T.DoubleSide; if (f.sky) m.material.uniforms.uFog = { value: 0.0004 }; if (f.all) continue; // 空の物は、霧にかくさない
      m.geometry.boundingSphere = s; m.frustumCulled = true; } fixed.add(G); if (!f.all) parts.push({ G, s, far }); else if (w.water == null) lids.push(G); } };
  const reach = C.reach || 3.6 / C.fog, dress = (F, M, far = reach) => { const from = fixed.children.length; add(F, far); for (const G of fixed.children.slice(from)) for (const m of G.children) if (m.isMesh && m.geometry.attributes.fc) { m.material.dispose(); m.material = M; m.renderOrder = M.rank || 0; } }, lawn = w.soil && turf(w.soil, C), wall = lawn && wallMat(lawn.uni), put = (F, far) => (wall ? dress(F, wall, far) : add(F, far)); put(w.frame, reach); if (lawn) { dress(w.soil.frame, lawn.mat); root.add(lawn.G, lawn.foot); w.soil = null; } if (w.wet) dress(w.wet, Object.assign(wetMat(lawn && lawn.uni), { rank: 0.5 })); if (w.mid) put(w.mid, C.mid || 180); if (w.fine) put(w.fine, C.fine || 90); if (w.weed) add(w.weed, reach, { sway: w.weedBase });
  if (w.leaf) { for (const q of leaves(w.leaf, 85)) { fixed.add(q.G); parts.push(q); } if (w.once) w.leaf = null; }
  fixed.traverse((m) => { if (m.isMesh && m.layers.mask & 1) m.layers.enable(3); }); // 組3：影を焼きこむ物
  const mills = (w.mills || []).map((m) => { const G = m.frame.sort().mesh(); G.lines.material.side = T.DoubleSide; G.position.set(m.x, m.y, m.z); G.rotation.order = 'YXZ'; G.rotation.y = m.yaw || 0; root.add(G); return { G, m }; });
  live.mesh.material.side = T.DoubleSide; root.add(live.mesh, Q.root);
  const shine = (f) => { Q.glow = 1; f(); Q.glow = 0; }, glowing = { tri: (...a) => { shine(() => Q.tri(...a)); return glowing; }, quad: (...a) => { shine(() => Q.quad(...a)); return glowing; }, get fc() { return Q.fc; }, set fc(c) { Q.fc = c; }, line() { return glowing; }, poly() { return glowing; } }; // 自分で光る面

  const L = (a, b, c, wd) => live.line(a, b, c, wd), R = (M, r, n, c, wd) => { let p = M(r, 0); for (let i = 1; i <= n; i++) { const t = i / n * TAU, q = M(Math.cos(t) * r, Math.sin(t) * r); L(p, q, c, wd); p = q; } };
  const flat = (x, y, z) => (a, b, d) => [x + a, y + (d || 0), z + b], face = (x, y, z, yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); return (a, b, d) => [x + a * c + (d || 0) * s, y + b, z - a * s + (d || 0) * c]; };

  // 灯：つくまでは小さく息をする光、ついたら柱になる
  function lamp(l, n, k, t) { const u = l.wake == null ? 1 : l.wake, c = mix(C.bg, l.col || C.lamp, 0.25 + 0.75 * u), y = l.y + (l.float ? 0 : 1.2) + 2.6 * k, r = 0.42 + 0.06 * Math.sin(t * 2 + n), M = (e) => (a, b) => [l.x + a * Math.cos(e), y + b, l.z + a * Math.sin(e)], h = 0.9 + 4 * u + k * 34;
    X.paint(glowing, c, () => { const e = r * 0.86, P = (i) => [l.x + Math.cos(t * 0.5 + i * TAU / 6) * e, y, l.z + Math.sin(t * 0.5 + i * TAU / 6) * e]; for (let i = 0; i < 6; i++) glowing.tri(P(i), P(i + 1), [l.x, y + r * 1.25, l.z]).tri(P(i), P(i + 1), [l.x, y - r * 1.25, l.z]); }); { const q = 1.3 + 0.5 * ((t * 0.5) % 1); X.band(glowing, flat(l.x, l.y + (l.float ? -1 : 0.1), l.z), q - 0.07, q + 0.07, 0, 24, c); } X.rod(glowing, [l.x, y + r * 1.25, l.z], [l.x, y + h, l.z], 0.05 + 0.13 * k, mix(C.bg, c, 0.35 + 0.65 * k), 0, 6);
    if (!DEV) return; for (let i = 0; i < 3; i++) R(M(t * 0.5 + i * TAU / 6), r, 14, c, 1.8); R(flat(l.x, l.y + (l.float ? -1 : 0.1), l.z), 1.3 + 0.5 * ((t * 0.5) % 1), 20, c, 1); for (const [a, b] of [[0.16, 0], [-0.16, 0], [0, 0.16], [0, -0.16]]) L([l.x + a, y + 0.6, l.z + b], [l.x + a, y + h, l.z + b], mix(C.bg, c, 0.35 + 0.65 * k), 1 + k); }
  function gate(g, k, t) { const c = mix((C.S && C.S.gate) || C.ink, C.lamp, k), M = g.up ? flat(g.x, g.y, g.z) : face(g.x, g.y + g.r * 0.96, g.z, g.yaw), into = k > 0.5 ? glowing : Q;
    X.band(into, M, g.r * 0.93, g.r * 1.03, 0.5, 40, c); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * (0.1 + k * 0.5), p = (r, e) => M(Math.cos(a + e) * r, Math.sin(a + e) * r); X.fan(into, [p(g.r * 1.06, -0.05), p(g.r * 1.16, 0), p(g.r * 1.06, 0.05)], c); } if (k > 0.05) for (let i = 0; i < 5; i++) { const q = g.r * 0.92 * ((i / 5 + t * 0.12) % 1); X.band(glowing, M, Math.max(0, q - 0.05), q, 0, 30, mix(C.bg, c, k)); }
    if (!DEV) return; for (let i = 0; i < 3; i++) R(M, g.r * (1 - i * 0.07), 40, c, 1.6 - i * 0.3); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * (0.1 + k * 0.5), p = Math.cos(a), q = Math.sin(a); L(M(p * g.r, q * g.r), M(p * g.r * 1.12, q * g.r * 1.12), c, 1.6); } if (k > 0.05) for (let i = 0; i < 5; i++) R(M, g.r * ((i / 5 + t * 0.12) % 1), 30, mix(C.bg, c, k), 0.9); }
  // 押せる物：面のある形を1つずつ作り、物理の位置と向きを毎コマ写す
  const props = o.props === false ? [] : w.props.map((b) => { const f = new Frame(), c = b.col || C.lamp; if (b.r) { const v = (i, j) => { const e = Math.PI * i / 6, a = TAU * j / 10; return [Math.sin(e) * Math.cos(a) * b.r, Math.cos(e) * b.r, Math.sin(e) * Math.sin(a) * b.r]; }; f.fc = c; for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) f.quad(v(i, j), v(i, j + 1), v(i + 1, j + 1), v(i + 1, j)); for (const M of [(x, y) => [x, y, 0], (x, y) => [0, x, y], (x, y) => [x, 0, y]]) f.ring(M, b.r * 1.005, 16, c, 0, 1.2); } else if (b.cone) f.tube(0, -b.hy, 0, b.hx * 1.2, 0.03, b.hy * 2, 8, c, { w: 1.1 }).ring((x, z) => [x, -b.hy * 0.1, z], b.hx * 0.7, 8, c, 0, 1.4); else { f.fc = c; f.box(0, -b.hy, 0, b.hx * 2, b.hy * 2, b.hz * 2, 0, c, { w: 1.2 }); if (b.hx > 0.3) for (const z of [b.hz, -b.hz]) f.line([-b.hx, -b.hy, z], [b.hx, b.hy, z], c); } const G = f.sort().mesh(); G.lines.material.side = T.DoubleSide; G.matrixAutoUpdate = false; root.add(G); return G; }), qt = new T.Quaternion(), p3 = new T.Vector3(), one = new T.Vector3(1, 1, 1);
  function prop(b, G) { if (b.r) G.matrix.compose(p3.set(...b.c), qt.set(...b.rot), one); else { const [X, Y, Z, c] = w.P.basis(b); G.matrix.set(X[0], Y[0], Z[0], c[0], X[1], Y[1], Z[1], c[1], X[2], Y[2], Z[2], c[2], 0, 0, 0, 1); } G.matrixWorldNeedsUpdate = true; }
  const near = (x, z, d) => Math.abs(x - cam.x) + Math.abs(z - cam.z) < d, cam = new T.Vector3();
  function whale(o, t) { const a = t * (o.v || 0.06), x = (o.x || 0) + Math.cos(a) * o.r, z = (o.z || 0) + Math.sin(a) * o.r, y = o.y + Math.sin(t * 0.2) * 3, k = o.k || 1, c = Math.cos(-a), s = Math.sin(-a), M = (u, v, d) => [x + u * c + d * s, y + v, z - u * s + d * c], N = 16, rad = (e) => k * 2.7 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + e * 0.94)), 0.75) * (1 - e * 0.45), bend = (e) => k * Math.sin(t * 0.9 - e * 3) * 1.2 * e * e, len = 19 * k, Ws = (C.S && C.S.whale) || C.whale, Wb = (C.S && C.S.belly) || C.whale; let prev = null;
    for (let i = 0; i <= N; i++) { const e = i / N, d = len * (0.45 - e), r = Math.max(0.12, rad(e)), q = []; for (let j = 0; j < 12; j++) { const f = j / 12 * TAU; q.push(M(Math.cos(f) * r, Math.sin(f) * r * 0.86 + bend(e), d)); } if (prev) for (let j = 0; j < 12; j++) { Q.fc = j > 6 && j < 11 ? Wb : Ws; const n = (j + 1) % 12; Q.quad(prev[j], prev[n], q[n], q[j]); } if (DEV) for (let j = 0; j < 12; j++) { L(q[j], q[(j + 1) % 12], C.whale, 0.8); if (prev && j % 2 === 0) L(prev[j], q[j], C.whale, 1); } prev = q; }
    const y1 = bend(1), y2 = y1 + Math.sin(t * 0.9 - 3.4) * 1.3 * k, d = -len * 0.55; Q.fc = Ws; for (const m of [1, -1]) { const f0 = Math.sin(t * 0.7) * 0.8; Q.quad(M(0, y1, d), M(m * 3.4 * k, y2, d - 2.6 * k), M(m * 2.6 * k, y2, d - 1.6 * k), M(0, y2 * 0.6 + y1 * 0.4, d - 1.2 * k)).quad(M(m * 2.2 * k, -1 * k, len * 0.2), M(m * 5.6 * k, (-2 + f0) * k, len * 0.05), M(m * 4.6 * k, (-2 + f0) * k, -len * 0.03), M(m * 2.2 * k, -1 * k, len * 0.1)); if (!DEV) continue; live.poly([M(0, y1, d), M(m * 3.4 * k, y2, d - 2.6 * k), M(m * 2.6 * k, y2, d - 1.6 * k), M(0, y2 * 0.6 + y1 * 0.4, d - 1.2 * k)], C.whale, 0, 1.2); const f = Math.sin(t * 0.7) * 0.8; live.poly([M(m * 2.2 * k, -1 * k, len * 0.2), M(m * 5.6 * k, (-2 + f) * k, len * 0.05), M(m * 4.6 * k, (-2 + f) * k, -len * 0.03), M(m * 2.2 * k, -1 * k, len * 0.1)], C.whale, 0, 1.2); } }
  function jelly(j, t) { const p = 0.5 + 0.5 * Math.sin(t * 1.3 + j.p), y = j.y + Math.sin(t * 0.4 + j.p) * 1.2, r = j.r * (0.86 + 0.2 * p), h = j.r * (0.95 - 0.25 * p), c = C.jelly, D3 = [[1, 0], [0.82, 0.5], [0.45, 0.85], [0, 1]], P = (n, i) => { const a = i / 14 * TAU; return [j.x + Math.cos(a) * r * D3[n][0], y + h * D3[n][1], j.z + Math.sin(a) * r * D3[n][0]]; }; X.paint(glowing, c, () => { for (let n = 0; n < 3; n++) { Q.fc = mix(C.bg, c, 0.5 + n * 0.18); for (let i = 0; i < 14; i++) glowing.quad(P(n, i), P(n, i + 1), P(n + 1, i + 1), P(n + 1, i)); } }); if (DEV) for (const [e, f] of [[1, 0], [0.82, 0.5], [0.45, 0.85]]) R(flat(j.x, y + h * f, j.z), r * e, 14, c, 1); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, u = Math.cos(a), v = Math.sin(a); if (DEV) live.poly([[j.x, y + h, j.z], [j.x + u * r * 0.45, y + h * 0.85, j.z + v * r * 0.45], [j.x + u * r * 0.82, y + h * 0.5, j.z + v * r * 0.82], [j.x + u * r, y, j.z + v * r]], c, 0, 0.8); const q = []; for (let k = 0; k <= 5; k++) q.push([j.x + u * r * (1 - k * 0.1) + Math.sin(t * 1.1 + k + i) * 0.12 * k, y - k * j.r * 0.5, j.z + v * r * (1 - k * 0.1) + Math.cos(t * 0.9 + k + i) * 0.12 * k]); live.poly(q, mix(C.bg, c, 0.7), 0, DEV ? 0.6 : 1.6); } }
  function shoal(f, t) { for (let i = 0; i < f.n; i++) { const a = f.a + t * f.v + i * 0.09 + Math.sin(i * 7) * 0.05, r = f.r + Math.sin(i * 3.7) * 1.8, x = (f.x || 0) + Math.cos(a) * r, z = (f.z || 0) + Math.sin(a) * r, y = f.y + Math.sin(i * 5.1) * 1.4 + Math.sin(t + i) * 0.2, tx = -Math.sin(a), tz = Math.cos(a), s = 0.38, w2 = Math.sin(t * 9 + i) * 0.12, P = (u, v, e) => [x + tx * u + Math.cos(a) * e, y + v, z + tz * u + Math.sin(a) * e]; if (!DEV) { const n = P(s, 0, 0), u = P(0, 0.17, 0), d = P(0, -0.17, 0), b = P(-s * 0.7, 0, w2); Q.fc = i % 5 ? C.fish : C.warm; for (const e of [0.07, -0.07]) { const m = P(0.05, 0, e); Q.tri(n, u, m).tri(u, b, m).tri(b, d, m).tri(d, n, m); } Q.tri(b, P(-s * 1.2, 0.15, w2 * 2), P(-s * 1.2, -0.15, w2 * 2)); continue; } live.poly([P(s, 0, 0), P(0, 0.16, 0), P(-s * 0.7, 0, w2), P(-s * 1.2, 0.15, w2 * 2), P(-s * 1.2, -0.15, w2 * 2), P(-s * 0.7, 0, w2), P(0, -0.16, 0), P(s, 0, 0)], C.fish, 0, 1); } }

  let turns = false;
  return { root, fixed, live, parts, lit,
    tick(t, dt, camera, got, over, clock = t) {
      setPal(); U.uT.value = t; cam.copy(camera.position); const ease = Math.min(1, dt * 1.6);
      for (let n = 0; n < 3; n++) lit[n + 1] += ((got.includes(n) ? 1 : 0) - lit[n + 1]) * ease; const all = got.length > 0; lit[4] += ((all || !w.lights.length ? 1 : 0) - lit[4]) * ease; U.uLit.value = lit;
      if (lawn) lawn.G.visible = !over;
      for (const p of parts) p.G.visible = over ? p.far > 95 : cam.distanceTo(p.s.center) - p.s.radius < p.far;
      for (const G of lids) G.visible = !over; // 海の中を上から見る時は、水面をはずす
      for (const { G, m } of mills) G.rotation.z = t * (m.v || 0.5);
      if (w.tick) w.tick(t, dt);
      if (w.slow && (turns = !turns) === false) { props.forEach((G, i) => { const b = w.props[i]; G.visible = near(b.c[0], b.c[2], 110); if (G.visible) prop(b, G); }); return; } // 灯や気球のようにゆっくり動く物だけの町では、1コマおきに作り直す（押せる物は毎コマ）
      live.begin(); Q.begin(); w.lights.forEach((l, n) => lamp(l, n, lit[n + 1], t)); if (w.gate && !w.gate.hide) gate(w.gate, lit[4], t);
      for (const r of w.rings || []) if (near(r.x, r.z, 160)) { const M = face(r.x, r.y, r.z, r.yaw); for (let i = 0; i < 3; i++) { const q = r.r * (1 - 0.12 * ((t * 0.8 + i / 3) % 1)); X.band(glowing, M, q - 0.06, q, i ? 0 : 0.16, 28, C.lamp); } if (DEV) for (let i = 0; i < 3; i++) R(M, r.r * (1 - 0.12 * ((t * 0.8 + i / 3) % 1)), 26, C.lamp, 1.4); }
      props.forEach((G, i) => { const b = w.props[i]; G.visible = near(b.c[0], b.c[2], 110); if (G.visible) prop(b, G); });
      if (w.whale) for (const o of [].concat(w.whale)) whale(o, t); for (const j of w.jelly || []) if (near(j.x, j.z, 110)) jelly(j, t); for (const f of w.fish || []) shoal(f, t);
      if (w.draw) w.draw(live, clock, C, { ring: R, flat, face, near, mix, fill: Q, shine: glowing, dev: DEV });
      live.end(); Q.end(); },
    // 足元のかげ：b＝{ x, y, z }、high＝地面からの高さ（とぶほど、うすく大きく）。null で消す
    foot(b, high = 0) { if (!lawn) return; const f = lawn.foot; f.visible = !!b && high < 1.6; if (!f.visible) return; const k = Math.max(0, 1 - high / 1.6); f.position.set(b.x, b.y - high + 0.075, b.z); f.scale.setScalar(1.05 + high * 0.5); f.material.uniforms.uK.value = 0.62 * k * k; },
    dispose() { if (lawn) lawn.free(); root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); root.removeFromParent(); } };
}
