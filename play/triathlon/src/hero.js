// 3Dの体（光の駅伝の9人、アサ、新しいキャラ）。frame.bin（粗く焼いた体）を、色のついた面で描く。?dev の時だけ、線と薄い面で描く
// 体型は motion/body.js（骨・筋肉・脂肪から太さと重さ）、走りは光の駅伝の stride.js・gait.js・weight.js、こぐは motion/bike.js、泳ぐは motion/swim.js、走る時の筋肉は motion/muscle.js
import * as T from 'three';
import '../../light/run/joints.js';
import '../../light/run/stand.js';
import '../../light/run/stride.js';
import '../../light/run/acts.js';
import '../../light/run/people.js';
import '../../light/run/weight.js';
import '../../light/walk/gait.js';
import { lite, BONES } from '../../light/run/chara/lite-src.js';
import { open } from './pack.js';
import './motion/core.js';
import './motion/body.js';
import './motion/muscle.js';
import { actor } from './muscle/act.js';
import './motion/bike.js';
import './motion/swim.js';
import { GAIT as GAIT9, BIKE as RIDE9, SWIM as SWIM9 } from './motion/style.js';
import { BONES3, FLESH, MOVE, HAIR, GAIT3, BIKE3, SWIM3, STAND, HOLD, HEAD } from './motion/people-new.js';
import { bikeLines, LINES } from './motion/bike-lines.js';
import { Live, DEV, LIGHT, uniforms as SCENE } from './draw.js';
import { leap, squat, climb } from './poses.js';
import { sit, deck } from './ride-pose.js';
import { alive } from './alive.js';
import { isNew, toon, outline, through, makeup, skinOf, lensOf, cosme, care } from './toon.js';

const J = window.LightJoints, G = window.LightGait, R = window.LightStride, ST = window.LightStand, W = window.LightWeight, LP = window.LightPeople, C = window.TriCore, B = window.TriBike, S = window.TriSwim, BODY = window.TriBody, MU = window.TriMuscle;
const GAIT = { ...GAIT9, ...GAIT3 }, RIDE = { ...RIDE9, ...BIKE3 }, SWIM = { ...SWIM9, ...SWIM3 };
const { clamp, mix, ss, soft, sub, add, len, reach, norm, lerp } = C, LONG = { rina: 1.6, yuna: 1.2, kagami: 1.3, asa: 1.6, ...HAIR }, SIDES = [['L', 'left', 1], ['R', 'right', -1]];
const blend = (A, B, k) => { if (k <= 0) return A; if (k >= 1) return B; const o = {}; for (const n in B) { const a = A[n], b = B[n]; o[n] = a == null ? b : typeof b === 'number' ? mix(a, b, k) : b.map((x, i) => mix(a[i], x, k)); } return o; };

// 9人の太さを、骨・筋肉・脂肪の量から計算した数に入れかえる。骨の長さは、光の駅伝の表のまま
LP.TABLE.asa = LP.TABLE.asa || { body: { H: 168 }, move: {}, wear: {} };
for (const id in BONES3) { LP.TABLE[id] = { body: { ...BONES3[id] }, ...MOVE[id] }; BODY.MADE[id] = FLESH[id]; }
const flesh = (id) => Object.assign({}, LP.get(id, 'body'), BODY.BASE, BODY.MADE[id]);
export function shape(id, b) { const w = Object.assign(flesh(id), b || {}); Object.assign(LP.TABLE[id].body, w, BODY.girths(w)); return BODY.body(w); } // b＝変えたい量だけ。このあとに make した体から変わる

// url＝frame.bin（全員）か body/<名前>.pk.bin（1人ずつ。小さくまとめた物）。あとから more(url) で人を足せる。has(id)＝もう読んであるか
export async function cast(url) {
  const local = async (u) => URL.createObjectURL(new Blob([await open(u)])), a = await local(url), K = await lite(a), body = {}, ids = [...K.ids]; URL.revokeObjectURL(a); for (const id of ids) body[id] = shape(id);
  return { ids, body: (id) => body[id], flesh, has: (id) => K.has(id), more: async (u) => { const b = await local(u); try { for (const h of await K.add(b)) { body[h.id] = shape(h.id); if (!ids.includes(h.id)) ids.push(h.id); } } finally { URL.revokeObjectURL(b); } }, shape: (id, b) => (body[id] = shape(id, b)), make: (id) => person(K, id, body[id]) };
}

// 線と薄い面。画面の中で三角が小さくなるほど線をうすくして、遠い時に線だけで黒くつぶれないようにする
// 立ち姿。新しいキャラの立ち方は people-new.js、9人は光の駅伝の stand.js
const stand = (id, yaw, b, t, A, hold) => { if (!STAND[id]) return ST.joints(id === 'asa' ? 'rina' : id, yaw, b, t); const p = LP.sway(hold && HOLD[id] ? Object.assign({}, STAND[id], HOLD[id]) : STAND[id], id, t), q = Object.assign({}, p, { ch: [p.ch[0], p.ch[1], p.ch[2] - 0.012 * b], br: 0.25 * b }); if (A) { const w = Math.sin(t * 0.37) * 0.6 + Math.sin(t * 0.83 + 1) * 0.4, k = A.f.shrug; q.ch = [p.ch[0] - 0.012 * w, p.ch[1], p.ch[2] - 0.016 * A.breath + 0.05 * k]; q.sp = [p.sp[0] + 0.010 * w, p.sp[1], p.sp[2]]; q.pdrop = p.pdrop * (1 + 0.25 * w); q.hy = p.hy + A.hx; q.hd = [p.hd[0] + 0.012 * w + 0.03 * A.hx, p.hd[1], p.hd[2] - A.hy * 0.8 + 0.06 * k]; q.br = 0.35 * A.breath + 0.9 * k; for (const n of hold ? ['aL', 'fL'] : ['aL', 'aR', 'fL', 'fR']) q[n] = [p[n][0] * (1 + 0.05 * A.breath - 0.35 * k), p[n][1], p[n][2] + 0.012 * w + (n[0] === 'f' ? 0.12 : 0.05) * k]; } return J.joints({ q, yaw, bank: 0 }, [0, 0, 0]); };

// ふつうの画面：線を出さず、肌・髪・服の色のついた面と、町と同じ光・影（draw.js の LIGHT）で見せる（2026-12-25 本人「ワイヤフレームは 開発モードにのみ表示して」「フレームでキャラをみせることを非表示にする」）。?dev の時だけ、下の線の絵になる
const SOLID = `vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`;
const FACE = `${LIGHT}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${DEV ? '' : `{${SOLID}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`;

// 1歩の長さの直し。stride.js は800mの選手に合わせてあり、ゆっくり走る時は1歩が長すぎる（歩数が少なすぎる）。2・3・4・5m/秒の1歩を、Hamner 2013 の実測 0.75・1.07・1.35・1.50m に合わせる
const STEP = [[2, 0.75], [3, 1.07], [4, 1.35], [5, 1.5], [6.5, 1.93]], short = (v) => { v = clamp(v, 2, 6.5); let i = 0; while (i < STEP.length - 2 && v > STEP[i + 1][0]) i++; const [a, p] = STEP[i], [b, q] = STEP[i + 1]; return Math.min(1, mix(p, q, (v - a) / (b - a)) / R.stepLen(v)); };

// 物を右手に持って歩く・走る時：右腕のふりを小さくし、ひじを曲げて、手を腰の横の前に置く
const carry = (q) => { q.aR = norm(lerp(q.aR, [-0.34, -0.90, -0.26], 0.68)); q.fR = norm(lerp(q.fR, [-0.16, -0.30, 0.94], 0.68)); return q; };

function person(K, id, info) {
  const m = K.make(id), size = m.h, root = new T.Group(), act = new Float32Array(MU.N * 2), look = { uInk: { value: new T.Color(1, 1, 1) }, uBg: SCENE.uBg, uTint: { value: 1 }, uW: { value: 1.1 }, uFace: { value: 0.32 }, uMus: { value: 0 }, uHot: { value: new T.Color(1, 0.36, 0.12) }, uAct: { value: act } }, made = flesh(id);
  // 三角形ごとに、どの角か（線を引くため）と、どの筋肉の上かを持たせる
  const g = m.body.geometry.toNonIndexed(), P = g.attributes.position, n = P.count, SI = g.attributes.si.array, SW = g.attributes.sw.array, NO = g.attributes.normal.array, mu = g.attributes.mu.array, lo = m.U.uLo.value, sz = m.U.uSz.value, cm = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { let k = 0; for (let j = 1; j < 4; j++) if (SW[i * 4 + j] > SW[i * 4 + k]) k = j; const x = lo.x + P.getX(i) * sz.x, y = lo.y + P.getY(i) * sz.y, z = lo.z + P.getZ(i) * sz.z, hair = g.attributes.sway.array[i] > 0, [a, w] = hair ? [0, 0] : MU.where(x, y, z, NO[i * 3 + 2] / 127, NO[i * 3 + 1] / 127, BONES[SI[i * 4 + k]]); cm[i * 3] = i % 3; cm[i * 3 + 1] = a + (x < 0 ? MU.N : 0); cm[i * 3 + 2] = w; if (a === 8 && w > 0) { mu[i * 4] = (x > 0 ? 0 : 4) + 3; mu[i * 4 + 1] = Math.round(w * 127); } }
  g.setAttribute('cm', new T.BufferAttribute(cm, 3)); g.deleteAttribute('line');
  const src = m.body.material, NEW = isNew(id) ? toon(id, src, look, MU.N * 2, HEAD[id] || 0.9, clamp(0.5 + (made.muL - 1) * 0.9 + (1 - made.fat) * 0.5, 0.2, 1.1)) : null, mat = NEW ? NEW.mat : new T.ShaderMaterial({ uniforms: Object.assign({}, src.uniforms, SCENE, look), side: T.DoubleSide, fragmentShader: FACE,
    vertexShader: `attribute vec3 cm;uniform float uAct[${MU.N * 2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;` + src.vertexShader.replace(/void main\(\)\{/, 'void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*' + (0.9 / (HEAD[id] || 0.9)).toFixed(4) + ';vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step(' + (HEAD[id] ? '.036' : '.055') + ',q.z)*step(' + (HEAD[id] ? '1.392' : '1.41') + ',q.y)*step(q.y,1.476)*step(abs(q.x),.08);}') });
  const body = new T.Mesh(g, mat); body.frustumCulled = false; root.add(body); if (NEW) root.add(outline(m.line, {}, HEAD[id] || 0.9, NEW.U.uNape.value, NEW.U), through(g, NEW)); const live = NEW ? alive(id, id.charCodeAt(0) + id.length) : null;
  const bikeMat = { color: new T.Color(1, 1, 1) }, wheel = new Live(LINES); root.add(wheel.mesh); wheel.mesh.visible = false; const c0 = new T.Color();

  const gw = G.create({}, size), gr = R.create(GAIT[id] || {}, size), wt = W.create(LONG[id], LP.get(id, 'wear')), ms = MU.create(), rb = B.create(RIDE[id], size), rs = S.create(SWIM[id], size), len0 = gr.st.len || 1; R.stand(gr, 0); R.go(gr);
  let air = 0, blink = 2, hit = '', vOld = 0; const up = { k: 0 }, v3 = new T.Vector3(), pt = (b) => m.bone(b, v3).toArray();
  const O = (q, yaw, bank) => J.joints({ q, yaw, lo: q.lo, bank: -(bank || 0) }, [0, 0, 0]);
  // 計算した腰の場所と、画面の体の腰の場所を合わせる。手の行き先 to があれば、その体の腕の長さで、手首がちょうどとどくように腕を曲げなおす
  // くり返す回数 reps：体の長さがもとの体に近い9人は2回、腕と胴の長さを平均の体に合わせた人は3回
  const reps = BONES3[id] ? 3 : 2;
  function fit(Q, at, o, to) {
    const want = add(at, Q.hiL.map((v, i) => (v + Q.hiR[i]) / 2 * size)), still = { dt: 0, bb: o.bb, wind: o.wind, lid: o.lid, blink: o.blink, smile: o.smile }; let p = at;
    for (let i = 0, n = to ? reps : 1; i < n; i++) { m.set(Q, p, still); const a = pt('leftUpperLeg'), b = pt('rightUpperLeg'); p = p.map((v, k) => v + want[k] - (a[k] + b[k]) / 2);
      if (to) for (const [s, n] of SIDES) { if (!to[s]) continue; const sh0 = pt(n + 'UpperArm'), el0 = pt(n + 'LowerArm'), ha0 = pt(n + 'Hand'), d = want.map((v, k) => v - (a[k] + b[k]) / 2), sh = add(sh0, d), pole = sub(Q['el' + s], Q['sh' + s]), [x, f] = reach(sh, to[s], len(sub(el0, sh0)), len(sub(ha0, el0)), pole); Q['el' + s] = add(Q['sh' + s], x, 0.25); Q['fd' + s] = f; } }
    m.set(Q, p, o); return p;
  }
  // 自転車を、その人の体に合わせる：またがった形を2つ（ハンドルの上・エアロ）作って、肩の場所と腕の長さを測る
  { const F = [0, 1].map((lean) => { const r = B.create({}, size); for (let i = 0; i < 90; i++) B.step(r, { v: 9, lean }, 0.05); const Q = B.body(r, B.pose(r), { unit: 1, at: [0, 0, 0] }); fit(Q, [0, 0, 0], { dt: 0 }); const L = pt('leftUpperArm'), Rr = pt('rightUpperArm'), el = pt('leftLowerArm'), ha = pt('leftHand'); return { sh: [(L[0] - Rr[0]) / 2 / size, ((L[1] + Rr[1]) / 2 - B.GEOM.bb) / size, (L[2] + Rr[2]) / 2 / size], ua: len(sub(el, L)) / size, fa: len(sub(ha, el)) / size }; }); B.tune(rb, F[0].sh, F[1].sh, F[0].ua, F[0].fa); }

  let face; // undefined＝まだ、null＝使わない
  return { id, root, look, bikeMat, face: (on) => { if (!on) face = null; }, play: (name, amt) => face && face.play(name, amt), hurt: () => face && face.hurt(), dressy: !!NEW, makeup: (name) => NEW && makeup(NEW.U, id, name), skin: (name) => NEW && skinOf(NEW.U, id, name), lens: (name) => NEW && lensOf(NEW.U, name), cosme: (sel) => NEW && cosme(NEW.U, id, sel), care: (o) => NEW && care(NEW.U, o), body: info, act: ms.act, bike: rb, run: gr,
    get hit() { return hit; }, get stroke() { return rs.ph; },
    head: () => m.bone('head'), bone: (n) => m.bone(n),
    // s = { mode:'run'|'bike'|'swim', x, y, z, yaw, v, vy, air, slope, bank, pitch, tilt, dash, coast, joy, surf }。surf 1＝水面のクロール（はぶくと、もぐって泳ぐ）
    set(s, t, dt) {
      hit = ''; const yaw = s.yaw, fx = Math.sin(yaw), fz = Math.cos(yaw), at = [s.x, s.y, s.z]; air += ((s.air ? 1 : 0) - air) * (1 - Math.exp(-dt / 0.07)); if ((blink -= dt) < -0.14) blink = 2 + Math.random() * 3;
      const o = { dt, wind: [0, 0, 0], blink: blink < 0 ? 1 : 0, lid: blink < 0 ? 1 : 0, smile: s.joy ? 0.7 : 0.15, mouth: 0, ef: 0 }; wheel.mesh.visible = s.mode === 'bike' && !s.ride;
      // 視線・まばたき・表情・息。s.feel＝感じた時の反応（alive.js の FEEL）、s.look＝見る先（世界の場所）
      if (live) { let to = null; if (s.look) { const h = m.bone('head', v3), dx = s.look[0] - h.x, dy = s.look[1] - h.y - 0.06, dz = s.look[2] - h.z, a = Math.atan2(dx * Math.cos(yaw) - dz * Math.sin(yaw), dx * Math.sin(yaw) + dz * Math.cos(yaw)); to = [clamp(a, -0.95, 0.95), clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.4, 0.4)]; }
        if (face === undefined) face = actor(this, id); let feel = s.feel; if (face) { const p = face.body(feel, to, s.body); to = p.look; feel = p.feel; } // 顔は、筋肉の数字で動かす（muscle/act.js）
        const A = live.step(dt, feel, to, s.v > 0.5 ? 1 : 0, s.body), F = A.f, U = NEW.U; o.blink = o.lid = Math.max(A.blink, 0.42 * F.squint); { const sm = Math.max(A.smile, s.joy ? 0.85 : 0), k = clamp((sm - 0.45) / 0.35, 0, 1), open = k * k * (3 - 2 * k); U.uSmile.value = sm * (1 - open) * 1.5; o.smile = sm * open; } /* 小さなほほえみは、口をとじたまま角だけ上がる。大きな笑いで、歯が見える */ o.bb = A.breath * 1.1; const ex = clamp((A.x - A.hx) * 1.5, -1, 1), ey = clamp((A.y - A.hy) * 2.4, -1, 1); U.uGrip.value = s.hold ? 1 : 0; { const q = 0.02 + 0.09 * F.sad; U.uIrL.value.set(q * Math.sin(t * 1.1), 0.5 * q * Math.cos(t * 1.7)); } /* 瞳の光は、悲しい時ほどゆれる */ U.uOpen.value = clamp(o.smile * 4, 0, 1); U.uGaze.value.set(0.0046 * ex, 0.0030 * ey, -0.007 * clamp(o.blink * 2 - 1, 0, 1)); U.uFace.value.set(F.brow - 0.35 * F.squint + 0.06 * A.breath, F.knit + 0.3 * F.squint, F.squint + 0.5 * o.smile, F.sad); if (face) { o.blink = o.lid = A.blink; o.smile = 0; } }
      if (s.ride) { // 乗り物：スクーターにすわる、浮き舟に立つ（ride-pose.js）
        const go = s.go || 0; o.wind = [-fx * go * 0.035, 0.012 * go, -fz * go * 0.035]; if (s.ride.kind === 'scooter') fit(sit(C, size, s), at, o, s.ride.hands); else fit(deck(C, size, s), at, o, s.ride.hands); MU.rest(ms, dt);
      } else if (s.mode === 'bike') {
        // 上りで重い時は立ちこぎ、強くこぐ時はエアロ
        const slope = Math.tan(clamp(s.tilt || 0, -1, 1)), climb = !s.coast && !s.air && !s.dash && slope > (up.k > 0.5 ? 0.04 : 0.08) && s.v < 9 && s.v > 0.8 ? 1 : 0; up.k = climb; B.step(rb, { v: s.v, lean: s.dash ? 1 : 0, stand: climb, coast: s.coast, air: s.air }, dt);
        const q = B.pose(rb), pl = { yaw, bank: s.bank || 0, slope }, Q = B.body(rb, q, { unit: 1, at: [0, 0, 0], ...pl }), E = B.parts(rb, { at, ...pl }); o.wind = [-fx * s.v * 0.035, 0.012 * s.v, -fz * s.v * 0.035];
        fit(Q, at, o, { L: E.wristL, R: E.wristR }); MU.rest(ms, dt); const ink = bikeMat.color.getRGB(c0, T.SRGBColorSpace).toArray(), acc = look.uInk.value.toArray(); wheel.begin(); bikeLines(wheel, E, 0, ink, acc.map((v, i) => mix(v, ink[i], 0.45)), !DEV); wheel.end();
      } else if (s.mode === 'swim') {
        const w = Math.sin(t * 1.7) * 0.05; if (s.dash && !rs.one && rs.push < 0.6) S.pull(rs); S.step(rs, { v: s.v, under: s.surf ? 0 : 1, push: s.dash ? 1 : clamp(s.v / 3.4, 0, 0.85) }, dt); const go = ss(rs.sp), Q = S.body(rs, S.pose(rs, {}), { unit: 1, at: [0, 0, 0], yaw, pitch: s.pitch || 0, bank: s.bank || 0 }); if (rs.hit && s.surf) hit = rs.hit;
        o.wind = [-fx * s.v * 0.05 + fz * w, 0.07 * (1 - go) - (s.vy || 0) * 0.05, -fz * s.v * 0.05 - fx * w]; fit(Q, at, o); MU.rest(ms, dt);
      } else {
        const v = s.v, run = ss((v - 1.9) / 0.9), a = dt ? (v - vOld) / dt : 0; vOld = v; G.step(gw, Math.min(v, 2.4), dt, s.slope || 0); gr.st.len = len0 * short(Math.max(v, 2.2)); R.step(gr, { v: Math.max(v, 2.2), a: clamp(s.acc == null ? a : s.acc, -5, 5), slope: s.slope || 0 }, dt); if (!s.air && v > 0.4) hit = v > 2.2 ? gr.hit : gw.hit;
        const held = s.hold ? carry : (p) => p; let q = run < 1 ? O(held(G.pose(gw, Math.sin(t * 1.7) * 0.4)), yaw) : null; if (run > 0) { const p = R.pose(gr, { dig: clamp((v - 4.5) / 3.5, 0, 0.55) }); if (s.air) gr.load = 0; W.body(wt, gr, p, dt); const r = O(held(p), yaw, s.bank); q = q ? blend(q, r, run) : r; }
        const idle = clamp(1 - v / 0.5, 0, 1); if (idle > 0) q = blend(q, stand(id, yaw, Math.sin(t * 1.7), t, live, s.hold), idle); if (air > 0.01) q = blend(q, O(s.climb ? climb(clamp((s.y - s.climb.from) / Math.max(0.3, s.climb.y - s.climb.from), 0, 1)) : leap(s.vy || 0, t), yaw), ss(air)); if (s.squat) q = blend(q, O(squat(s.squat, s.load ? 1 : -1), yaw), clamp(s.squat * 3, 0, 1));
        if (s.air || run <= 0) MU.rest(ms, dt); else MU.step(ms, gr, dt, { acc: s.acc || 0, slope: s.slope || 0 });
        const keep = gr.v; gr.v = v / size; W.soft(wt, gr, q, yaw, dt); gr.v = keep; SIDES.forEach(([k], i) => { const A = ms.act[k], M = wt.mu, b = W.P.bulge; M[i * 4][0] = b[0] * A[1] * made.muL; M[i * 4 + 1][0] = b[1] * A[2] * made.muL; M[i * 4 + 2][0] = b[2] * A[3] * made.muL; M[i * 4 + 3][0] = 0.006 * A[8] * made.muU; }); o.weight = wt; m.set(q, at, o);
      }
      if (face && live) face.step(dt, live.f, { smile: live.smile, joy: s.joy, body: s.body, t });
      this.lid = o.lid; act.set(ms.act.L, 0); act.set(ms.act.R, MU.N);
    }
  };
}
