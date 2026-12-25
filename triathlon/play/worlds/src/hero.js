// 主役アサを描く。frame.bin（粗く焼いた体）を、線と、うしろの線をかくす暗い面で描く。動きは光の駅伝の歩き・走り（gait・stride）と、このゲームの poses.js
import * as T from 'three';
import '../../../../play/light/run/joints.js';
import '../../../../play/light/run/stand.js';
import '../../../../play/light/run/stride.js';
import '../../../../play/light/walk/gait.js';
import { lite } from '../../../../play/light/run/chara/lite-src.js';
import { ride, swim, leap, BIKE } from './poses.js';

const J = window.LightJoints, G = window.LightGait, R = window.LightStride, ST = window.LightStand, SIZE = 1.06;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const blend = (A, B, k) => { if (k <= 0) return A; if (k >= 1) return B; const o = {}; for (const n in B) { const a = A[n], b = B[n]; o[n] = a == null ? b : typeof b === 'number' ? mix(a, b, k) : b.map((x, i) => mix(a[i], x, k)); } return o; };

export async function cast(url) {
  if (!window.LightPeople) window.LightPeople = { get: () => ({ top: 0.9, leg: 0.9, topW: 0.8, legW: 0.8 }), shaper: () => null, legs: () => 1 }; // 体つきの表（people.js）は使わない
  const K = await lite(url); return { ids: K.ids, make: (id) => person(K, id) };
}
function person(K, id) {
  const m = K.make(id), root = new T.Group(), look = { uInk: { value: new T.Color() }, uBg: { value: new T.Color() }, uTint: { value: 1 }, uW: { value: 1.1 } };
  // 三角形ごとに、どの辺からどれだけはなれているかを持たせて、線にする
  const g = m.body.geometry.toNonIndexed(), n = g.attributes.position.count, bc = new Uint8Array(n * 3); for (let i = 0; i < n; i++) bc[i * 3 + i % 3] = 255; g.setAttribute('bc', new T.BufferAttribute(bc, 3, true));
  const src = m.body.material, mat = new T.ShaderMaterial({ uniforms: Object.assign({}, src.uniforms, look), side: T.DoubleSide,
    vertexShader: 'attribute vec3 bc;varying vec3 vB;varying float vSash,vEye;' + src.vertexShader.replace(/void main\(\)\{/, 'void main(){vB=bc;vSash=step(.2,glow)*step(glow,.3);{vec3 q=uLo+position*uSz;vEye=step(sway,.01)*step(.055,q.z)*step(1.41,q.y)*step(q.y,1.476)*step(abs(q.x),.08);}'),
    fragmentShader: `uniform sampler2D map;uniform vec3 uInk,uBg;uniform float uTint,uW;varying vec3 vB,vS;varying vec2 vU;varying float vSash,vEye;
      void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=1.-min(e.x,min(e.y,e.z));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045)){gl_FragColor=vec4(t.rgb,1.);return;}float v=max(t.r,max(t.g,t.b));vec3 c=mix(uInk,t.rgb/max(v,.25),uTint*.75);c=mix(c,uInk,.18);gl_FragColor=vec4(mix(mix(uBg,t.rgb,.16),c,l),1.);}` });
  const body = new T.Mesh(g, mat); body.frustumCulled = false; root.add(body);

  // ---- 自転車（線）。前が +z。大きさは体と同じ倍率
  const seg = [], S = SIZE, bb = BIKE.bb, W = BIKE.wheel, A = BIKE.axle, bar = BIKE.bar, add = (a, b, x) => { for (const e of x ? [x, -x] : [0]) seg.push([a[0] + e, a[1], a[2]], [b[0] + e, b[1], b[2]]); };
  const seat = [0, BIKE.seat - 0.1, -0.03], head = [0, 0.8, 0.42], hub = [0, W, A], rear = [0, W, bb[2] - 0.44]; add(seat, bb, 0.012); add(seat, head, 0.012); add(head, bb, 0.014); add(seat, rear, 0.03); add(bb, rear, 0.03); add(head, hub, 0.035); add([0, 0.8, 0.42], [0, 0.96, 0.4], 0.01); add([-0.2, 0.96, 0.4], [0.2, 0.96, 0.4]); add([0.2, 0.96, 0.4], [0.2, 0.96, bar[2]]); add([-0.2, 0.96, 0.4], [-0.2, 0.96, bar[2]]); add([0, seat[1], -0.03], [0, seat[1] + 0.05, -0.04]); { const s = seat[1] + 0.055, q = [[0, s, 0.12], [0.07, s, -0.1], [-0.07, s, -0.1]]; q.forEach((p, i) => add(p, q[(i + 1) % 3])); }
  const ring = (r, sp, w) => { const o = []; for (const x of [w, -w]) for (let i = 0; i < 28; i++) { const a = i / 28 * 6.2832, b = (i + 1) / 28 * 6.2832; o.push([x, Math.cos(a) * r, Math.sin(a) * r], [x, Math.cos(b) * r, Math.sin(b) * r]); } for (let i = 0; i < sp; i++) { const a = i / sp * 6.2832; o.push([0, 0, 0], [0, Math.cos(a) * r, Math.sin(a) * r]); } return o; };
  const bike = new T.Group(), lm = new T.LineBasicMaterial({ color: 0xffffff }), line = (pts) => new T.LineSegments(new T.BufferGeometry().setFromPoints(pts.map((p) => new T.Vector3(...p))), lm), wh = [hub, rear].map((c) => { const o = line(ring(W, 10, 0.014)); o.position.set(...c); bike.add(o); return o; }), crank = line([].concat(ring(0.085, 5, 0.008), [[0.03, 0, 0], [0.03, BIKE.crank, 0], [0.03, BIKE.crank, 0], [0.13, BIKE.crank, 0], [-0.03, 0, 0], [-0.03, -BIKE.crank, 0], [-0.03, -BIKE.crank, 0], [-0.13, -BIKE.crank, 0]])); crank.position.set(...bb); bike.add(line(seg), crank); bike.scale.setScalar(S); const bikeLean = new T.Group(); bikeLean.add(bike); bikeLean.visible = false; root.add(bikeLean);

  const gw = G.create({}, SIZE), gr = R.create({}, SIZE); R.stand(gr, 0); R.go(gr); let air = 0, blink = 2, ped = 0, stroke = 0, sprint = 0, go = 0, pit = 40, hit = '', roll = 0;
  const O = (q, yaw, bank) => J.joints({ q, yaw, lo: q.lo, bank: bank || 0 }, [0, 0, 0]);
  return { root, look, bikeMat: lm, body,
    get hit() { return hit; }, get stroke() { return stroke; },
    head: () => m.bone('head'),
    // s = { mode:'run'|'bike'|'swim', x, y, z, yaw, v, vy, air, slope, bank, pitch, dash, joy }
    set(s, t, dt) { let q; hit = ''; const yaw = s.yaw; air += ((s.air ? 1 : 0) - air) * (1 - Math.exp(-dt / 0.07)); if ((blink -= dt) < -0.14) blink = 2 + Math.random() * 3; let wind = [0, 0, 0]; bikeLean.visible = s.mode === 'bike'; const fx = Math.sin(yaw), fz = Math.cos(yaw);
      if (s.mode === 'bike') { ped += (s.air || s.v < 0.3 || s.coast ? 0 : s.v / 3.4) * dt * 2.1; sprint += ((s.dash ? 1 : 0) - sprint) * (1 - Math.exp(-dt / 0.25)); q = O(ride(ped, sprint, ss(air), t), yaw, s.bank); wind = [-fx * s.v * 0.035, 0.012 * s.v, -fz * s.v * 0.035]; roll += s.v * dt / (W * S); wh[0].rotation.x = wh[1].rotation.x = roll; crank.rotation.x = ped; bikeLean.position.set(s.x, s.y, s.z); bikeLean.rotation.set(0, yaw, 0); bike.rotation.set(-(s.tilt || 0), 0, s.bank || 0, 'ZXY'); }
      else if (s.mode === 'swim') { const k = clamp(s.v / 2.4, 0, 1); go += (k - go) * (1 - Math.exp(-dt / 0.35)); stroke += dt * (s.dash ? 1.15 : mix(0.25, 0.62, k)); const want = mix(18, 86, go) - (s.pitch || 0) * 57.3 * go; pit += (want - pit) * (1 - Math.exp(-dt / 0.22)); q = O(swim(stroke, pit, go, t), yaw, s.bank); const w = Math.sin(t * 1.7) * 0.05; wind = [-fx * s.v * 0.05 + fz * w, 0.07 * (1 - go) - (s.vy || 0) * 0.05, -fz * s.v * 0.05 - fx * w]; }
      else { const v = s.v, run = ss((v - 1.9) / 0.9); G.step(gw, Math.min(v, 2.4), dt, s.slope || 0); gr.slope = s.slope || 0; R.step(gr, { v: Math.max(v, 2.2), a: s.acc || 0 }, dt); if (!s.air && v > 0.4) hit = v > 2.2 ? gr.hit : gw.hit; q = run < 1 ? O(G.pose(gw, Math.sin(t * 1.7) * 0.4), yaw) : null; if (run > 0) { const r = O(R.pose(gr, {}), yaw, s.bank); q = q ? blend(q, r, run) : r; } const idle = clamp(1 - v / 0.5, 0, 1); if (idle > 0) q = blend(q, ST.joints(id === 'asa' ? 'rina' : id, yaw, Math.sin(t * 1.7)), idle); if (air > 0.01) q = blend(q, O(leap(s.vy || 0, t), yaw), ss(air)); wind = [-fx * v * 0.05, 0.012 * v, -fz * v * 0.05]; }
      const y = s.mode === 'swim' ? s.y - 0.9 * SIZE : s.mode === 'bike' ? s.y + Math.sin(s.tilt || 0) * 0 : s.y; m.set(q, [s.x, y, s.z], { dt, wind, blink: blink < 0 ? 1 : 0, lid: blink < 0 ? 1 : 0, smile: s.joy ? 0.7 : 0.15, mouth: 0, ef: 0 }); }
  };
}
