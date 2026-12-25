// 乗り物：置く・乗る・動かす・降りる。画面なし・node でも動く（test/ride.mjs）。見た目は ride-draw.js、乗る姿勢は ride-pose.js
// 置いてある時は、ただの重い物（P.props の箱）。乗ると、人の重さがのり、車輪のばね・タイヤのすべりにくさ・モーターの力で動く
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, xyz = (v) => ({ x: v[0], y: v[1], z: v[2] }), arr = (v) => [v.x, v.y, v.z];

// 種類ごとの寸法と力。前が +z、場所は箱のまん中から（m）。half＝箱の半分の大きさ、mass＝重さ kg
// clear＝走る時の、車体の下のすきま（これより高い段は、車体が当たって登れない）。rest＝車輪（浮く力）がのびた時、箱の底から下へとどく長さ。sag＝人が乗ってしずむ長さ
// top 速さ m/秒、acc 進む力・brake 止まる力 m/秒²、grip＝横すべりの止まりやすさ（重さの何倍まで）、far＝カメラの距離（横長・縦長・見る高さ）
export const KINDS = {
  // 電動スクーター：約30km/h。段と階段は登れない
  scooter: { name: '電動スクーター', world: 'real', side: 2.3, half: [0.3, 0.52, 0.88], mass: 92, clear: 0.2, rest: 0.05, sag: 0.05, wheels: [[0, 0.64], [0, -0.6]], base: 1.24, top: 8.3, acc: 3, brake: 6.5, grip: 0.85, act: 'ブレーキ', seat: [0, 0.27, -0.28], hands: [0.255, 0.465, 0.115], far: [4.8, 5.8, 1.35], reach: 1.7 },
  // 浮き舟：先のとがった小さな舟。床に立ち、右手でうしろのかじの棒を持つ（stand＝足の場所 x, z、hand＝持つ所。舟のまん中から）。地面からも水面からも0.5m浮く。横へすべりやすい
  ferry: { name: '浮き舟', world: 'tria', side: 4.6, half: [0.72, 0.14, 1.7], mass: 210, clear: 0, rest: 0.6, sag: 0.1, wheels: [[0.6, 1.35], [-0.6, 1.35], [0.6, -1.35], [-0.6, -1.35]], hover: 1, top: 7.5, acc: 2.6, brake: 3, grip: 0.3, act: 'ブレーキ', deck: 0.14, stand: [0.16, -0.5], hand: [-0.24, 1.0, -0.4], far: [6.2, 7.6, 1.5], reach: 2.5 }
};
const HOLD = 55; // 人の重さ kg。体が決まれば space.js の値を使う

// ---- 置き場所。地図が w.rides = [{ kind, x, z, yaw }] を返せば、それを使う。なければ、出発点の近くの空いた平らな所
export function spots(w, home) {
  if (w.rides) return w.rides; const here = w.mode === 'swim' ? null : w.sound === 'tria' ? 'tria' : 'real', kind = Object.keys(KINDS).find((k) => KINDS[k].world === here); if (home || !kind) return []; const K = KINDS[kind], P = w.P, s = w.start, out = [], dx = Math.sin(s.yaw), dz = Math.cos(s.yaw);
  // 道のわきを、少しずつずらしてさがす：平らで、物がなく、水から出ている所
  const big = Math.hypot(K.half[0], K.half[2]) + 0.25, side = K.side, L = w.W ? w.W.L : 0, s0 = w.W ? w.W.near(s.x, s.z).s : 0;
  for (const want of [6, 0.32 * L, 0.64 * L]) { let ok = null; for (let i = 0; i < 160 && !ok; i++) { const d = s0 + want + (i >> 3) * 2, p = w.W ? w.W.at(d % L) : [s.x + dx * want, s.z + dz * want], yaw = w.W ? p.yaw : s.yaw, r = (i & 1 ? -1 : 1) * (side + ((i >> 1) & 3) * 0.8), x = p[0] + Math.cos(yaw) * r, z = p[1] - Math.sin(yaw) * r; if (flatAt(P, x, z, big, w.water) && !out.some((o) => Math.hypot(o.x - x, o.z - z) < 25)) ok = { kind, x, z, yaw }; } if (ok) out.push(ok); if (!w.W) break; }
  return out;
}
const clearOf = (P, x, y, z, r, tall) => { const p = { x, y, z }; return !P.push(p, r, tall, 0.05) && !P.props.some((b) => Math.hypot(b.c[0] - x, b.c[2] - z) < r + b.R && Math.abs(b.c[1] - y) < tall + b.R); };
function flatAt(P, x, z, r, water) { const h = P.at(x, z); if (water != null && h < water + 0.4) return false; if (Math.abs(P.floor(x, z, 9e3, 0) - h) > 0.05) return false; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; if (Math.abs(P.at(x + Math.cos(a) * r, z + Math.sin(a) * r) - h) > r * 0.1) return false; } return clearOf(P, x, h, z, r, 2); }

// space() の前に呼ぶ。動く物の表に、乗り物を足す。地図の絵（w.props）には入れない
export function park(w, home) {
  const list = spots(w, home).map((o, i) => { const K = KINDS[o.kind], [hx, hy, hz] = K.half, y = w.P.at(o.x, o.z); return Object.assign(w.P.box(o.x, y, o.z, hx, hy, hz, o.yaw, { mass: K.mass, fric: 0.7, bounce: 0.05 }), { ride: o.kind, K, paint: i, spin: 0, steer: 0 }); });
  if (list.length) { w.props = w.P.props.filter((b) => !b.ride); w.lamps = [...(w.lamps || [])]; for (const o of list) w.lamps.push(o.lamp = [9e4, 0, 9e4]); }
  w.vehicles = list; return list;
}

// ---- 乗る・降りる
export const speed = (o) => { const v = o.body.linvel(); return Math.hypot(v.x, v.y, v.z); };
// 手のとどく所にある、立っている乗り物
export function nearby(G) {
  const b = G.b; if (G.ride) return null; let best = null, bd = 9; for (const o of G.w.vehicles || []) { const d = Math.hypot(o.c[0] - b.x, o.c[2] - b.z), h = o.c[1] - b.y - o.K.half[1]; if (d < o.K.reach && Math.abs(h) < 1 && d < bd && G.w.P.basis(o)[1][1] > 0.5) { bd = d; best = o; } } return best;
}
const shape = (S, o, up) => { const [hx, hy, hz] = o.K.half, c = o.K.clear || 0, col = o.body.collider(0); col.setShape(new S.R.Cuboid(hx, hy - (up ? c / 2 : 0), hz)); col.setTranslationWrtParent({ x: 0, y: up ? c / 2 : 0, z: 0 }); };
export function mount(G, o) {
  const S = G.space, b = G.b, K = o.K, R = S.R; if (G.ride || b.air) return false;
  const man = S.mass ? S.mass() : HOLD, r = G.ride = { o, K, man, t: 0, from: [b.x, b.y, b.z], stuck: 0, back: 0, off: false, wet: 0, ground: 0, safe: null, safeT: 0, acc: 0, side: 0, v: Math.hypot(b.vx, b.vz), yaw: b.yaw };
  S.me.setEnabled(false); shape(S, o, true); o.body.enableCcd(true); o.body.setAdditionalSolverIterations(4);
  // 人の体も当たる：低い枝や、せまいすきまは、乗ったままでは通れない
  const low = K.deck != null ? K.deck + 0.25 : K.seat[1] + 0.05, tall = K.deck != null ? 1.5 : 0.85, rad = 0.24; r.rider = S.W.createCollider(R.ColliderDesc.capsule(tall / 2 - rad, rad).setTranslation(K.deck != null ? K.stand[0] : 0, low + tall / 2, K.deck != null ? K.stand[1] : K.seat[2]).setMass(0).setFriction(0.1).setRestitution(0).setCollisionGroups((2 << 16) | 3), o.body);
  o.body.setAdditionalMassProperties(man, { x: 0, y: (K.deck != null ? 0.35 : 0.1), z: 0 }, { x: man * 0.2, y: man * 0.08, z: man * 0.2 }, { x: 0, y: 0, z: 0, w: 1 }, true);
  o.body.setLinvel({ x: b.vx, y: 0, z: b.vz }, true); S.seat = o; S.on = null; S.drive = (h) => drive(G, r, h); b.ride = null; return true;
}
// 降りる所：左・右・うしろ・前の順に、立てる広さがあって、足もとが平らな所
function exit(G, o, K) {
  const S = G.space, w = G.w, [X, , Z, c] = w.P.basis(o);
  const f = unit([Z[0], 0, Z[2]]), l = [f[2], 0, -f[0]], [hx, hy, hz] = K.half, foot = c[1] - hy - (G.ride.wet || K.hover ? 0.5 : 0), body = G.b.mode === 'bike' ? 0.5 : 0.36, cap = new S.R.Capsule(0.35, body - 0.02), Q = { x: 0, y: 0, z: 0, w: 1 };
  for (const [u, d] of [[l, hx + body + 0.12], [l, -hx - body - 0.12], [f, -hz - body - 0.12], [f, hz + body + 0.12]]) for (const s of [0, 0.7, -0.7]) {
    const side = u === l ? f : l, x = c[0] + u[0] * d + side[0] * s, z = c[2] + u[2] * d + side[2] * s, y = w.P.floor(x, z, foot + 0.3, 0.42); if (Math.abs(y - foot) > 0.75 || (w.water != null && y < w.water + 0.05)) continue;
    const at = { x, y: y + 0.45 + 0.35 + body, z }, no = (q) => q.parent() !== o.body; if (S.W.intersectionWithShape(at, Q, cap, undefined, undefined, undefined, S.me, no)) continue;
    const from = { x: c[0], y: c[1] + 0.6, z: c[2] }, way = { x: at.x - from.x, y: at.y - from.y, z: at.z - from.z }; if (S.W.castRay(new S.R.Ray(from, way), 1, true, undefined, undefined, undefined, S.me, no)) continue; // かべの向こうへは降りない
    return [x, y, z];
  }
  return null;
}
export function dismount(G, force) {
  const r = G.ride, S = G.space, b = G.b; if (!r) return false; const { o, K } = r; let p = exit(G, o, K); if (!p) { if (!force) return false; p = [o.c[0], o.c[1] + K.half[1] + 0.05, o.c[2]]; }
  S.W.removeCollider(r.rider, true); o.body.setAdditionalMass(0, true); shape(S, o, false);
  if (o.lamp) o.lamp[0] = o.lamp[2] = 9e4; o.steer = 0; S.drive = null; S.seat = null; G.ride = null; b.ride = null; b.bank = b.tilt = b.slope = 0; S.me.setEnabled(true); [b.x, b.y, b.z] = p; S.move(b, true); b.vx = b.vy = b.vz = b.v = 0; b.yaw = yawOf(G, o); b.air = false; b.safe = [...p]; b.next = null; return true;
}
const yawOf = (G, o) => { const Z = G.w.P.basis(o)[2]; return Math.atan2(Z[0], Z[2]); };

// ---- 力。1/120秒ごと。押す力・横すべりを止める力は、その車輪にかかる重さで決まる
const DOWN = { x: 0, y: -1, z: 0 };
function drive(G, r, h) {
  const { o, K } = r, S = G.space, w = G.w, q = o.body, t = arr(q.translation()), rot = Object.values(q.rotation()), [X, Y, Z] = w.P.basis({ rot, c: t }), v = arr(q.linvel()), av = arr(q.angvel()), m = q.mass(), g = w.P.g; q.wakeUp();
  const n = K.wheels.length, hy = K.half[1], bot = -hy + (K.clear || 0), reach = K.clear + K.rest, stiff = g / K.sag / n, damp = 2 * 0.55 * Math.sqrt(g / K.sag) / n, grip = K.grip, steer = o.steer; let load = 0, wet = 0; const N = [0, 0, 0], hub = [];
  // 車輪（浮く力）：足もとの高さをはかって、ばねで支える
  for (const [px, pz] of K.wheels) {
    const p = [0, 1, 2].map((i) => t[i] + X[i] * px + Y[i] * bot + Z[i] * pz), top = 0.3, ray = S.W.castRayAndGetNormal(new S.R.Ray({ x: p[0], y: p[1] + top, z: p[2] }, DOWN), top + reach + 0.5, true, undefined, undefined, undefined, S.me, (c) => c.parent() !== q); let y = ray ? p[1] + top - ray.timeOfImpact : -1e3, nn = ray ? arr(ray.normal) : [0, 1, 0]; if (nn[1] < 0.4) nn = [0, 1, 0]; if (K.hover && w.water != null && y < w.water) { y = w.water; nn = [0, 1, 0]; wet++; }
    const c = reach - (p[1] - y); if (c <= 0) continue; const u = arr(q.velocityAtPoint(xyz(p))), f = clamp(stiff * Math.min(c, reach + 0.1) - damp * dot(u, nn), 0, 3.5 * g / n) * m; q.applyImpulseAtPoint(xyz(nn.map((x) => x * f * h)), xyz(p), true); load += f; for (let i = 0; i < 3; i++) N[i] += nn[i] * f; hub.push([pz, f, nn, u, p]);
  }
  r.ground = hub.length / n; r.wet = wet; const up = load > 0 ? unit(N) : [0, 1, 0], fwd = unit(add(Z, up, -dot(Z, up))), vf = dot(v, fwd);
  if (load > 0) { // 進む力と止まる力。かかっている重さをこえる力は出ない（空中では、きかない）
    const a = clamp((r.want - vf) * 4 + g * fwd[1], -(r.stop ? K.brake : r.want < 0.1 ? 1.6 : K.brake), r.want < 0 ? K.brake : K.acc), F = clamp(a * m, -load * 0.9, load * 0.9), j = fwd.map((x) => x * F * h); q.applyImpulse(xyz(j), true); r.push = F;
  }
  if (K.hover) { // 浮き舟：横すべりは、ゆっくり止まる。向きは、ひねる力で変える
    const side = unit(cross(up, fwd)), s = dot(v, side), lim = grip * g * h * r.ground; q.applyImpulse(xyz(side.map((x) => x * clamp(-s * h * 3, -lim, lim) * m)), true); const k = 1 - Math.exp(-h * 4); q.setAngvel(xyz([0, 1, 2].map((i) => av[i] * (1 - h * 1.5) + Y[i] * (r.turn - dot(av, Y)) * k)), true); q.setAngvel(xyz(arr(q.angvel()).map((x) => clamp(x, -4, 4))), true); return;
  }
  // スクーター：前の車輪だけ向きが変わる。横へすべる速さを、タイヤが重さの grip 倍までの力で止める → 自然に曲がる
  for (const [pz, f, nn, , p] of hub) { const a = pz > 0 ? steer : 0, d = unit([0, 1, 2].map((i) => Z[i] * Math.cos(a) + X[i] * Math.sin(a))), side = unit(cross(nn, d)), at = [p[0], t[1] - 0.12, p[2]], u = arr(q.velocityAtPoint(xyz(at))), s = dot(u, side), lim = f * grip * h, j = clamp(-s * m / n * 0.35, -lim, lim); q.applyImpulseAtPoint(xyz(side.map((x) => x * j)), xyz(at), true); }
  // つり合い：曲がる力とつり合う角度まで、内がわへたおれる。空中では、水平にもどる
  const w2 = arr(q.angvel()), lean = load > 0 ? clamp(Math.atan(vf * dot(w2, up) / g), -0.6, 0.6) : 0, level = unit(cross([0, 1, 0], Z)), base = unit(cross(Z, level)), to = [0, 1, 2].map((i) => base[i] * Math.cos(lean) + level[i] * Math.sin(lean)), err = dot(cross(Y, to), Z), rate = dot(w2, Z), d = (err * 90 - rate * 17) * h, nose = load > 0 ? 0 : (-dot(w2, X) * 3 + Z[1] * 6) * h; q.setAngvel(xyz([0, 1, 2].map((i) => w2[i] + Z[i] * d + X[i] * nose)), true); o.spin += vf * h / 0.22;
}

// ---- 1コマ。i = { x, z, hold }（sim.js と同じ）。乗り降りの合図は G.ev へ：ride（乗った）・off（降りた）・noexit（ここでは降りられない）
export function step(G, i, dt) {
  const r = G.ride, { o, K } = r, b = G.b, S = G.space, w = G.w, say = (type, v) => G.ev.push({ type, v }); r.t += dt; const m = Math.min(1, Math.hypot(i.x, i.z)), yaw = yawOf(G, o), lv = arr(o.body.linvel()), v = Math.hypot(lv[0], lv[2]);
  if (r.off) { r.offT += dt; if (v < 1.2 || r.offT > 6) { const ok = dismount(G); say(ok ? 'off' : 'noexit', o); if (ok) return; r.off = false; } } const go = r.off ? 0 : m; r.stop = r.off || i.hold;
  {
    const f = lv[0] * Math.sin(yaw) + lv[2] * Math.cos(yaw), want = go > 0.1 ? wrap(Math.atan2(i.x, i.z) - yaw) : 0; r.want = 0; r.turn = 0; let st = 0;
    if (go > 0.1 && !r.stop) {
      // 前へ進めない時と、うしろを向きたい時は、少しうしろへ下がりながら向きを変える
      r.stuck = r.back <= 0 && Math.abs(f) < 0.35 ? r.stuck + dt : 0; if (r.stuck > 0.7) { r.back = 1.1; r.stuck = 0; } r.back -= dt; const rev = !K.hover && (r.back > 0 || Math.abs(want) > 2.3 && f < 1.5);
      const lock = K.hover ? 0.62 : Math.min(0.62, Math.atan(K.base * w.P.g * 0.55 / Math.max(1, f * f))); st = clamp(want * 1.1, -lock, lock) * (rev ? -1 : 1); r.turn = clamp(want * 2.2, -1.3, 1.3); r.want = rev ? -1.6 : go * K.top * (Math.abs(want) > 0.9 ? 0.45 : 1); if (K.hover && Math.abs(want) > 1.6) r.want = 0;
    } else r.back = r.stuck = 0; o.steer += clamp(st - o.steer, -3.2 * dt, 3.2 * dt);
  }
  const was = { x: b.x, y: b.y, z: b.z }, e = S.go(b, { x: 0, y: 0, z: 0, acc: 0, air: 0, soft: 1 }, dt); if (e.hit > 1.2) say('bump', e.hit);
  // 世界のはし
  const p = { x: o.c[0], y: o.c[1], z: o.c[2] }; w.bound(p); if (Math.hypot(p.x - o.c[0], p.y - o.c[1], p.z - o.c[2]) > 1e-4) { const d = unit([p.x - o.c[0], p.y - o.c[1], p.z - o.c[2]]), u = arr(o.body.linvel()), s = Math.min(0, dot(u, d)); o.body.setTranslation(p, true); o.body.setLinvel(xyz(add(u, d, -s)), true); o.c = [p.x, p.y, p.z]; }
  const [X, Y, Z, c] = w.P.basis(o); {
    // 海に落ちた・ひっくり返った時は、さっきの場所へ、立ててもどす
    if (r.ground === 1 && Y[1] > 0.8 && !r.wet) { if ((r.safeT += dt) > 0.5) { r.safeT = 0; r.safe = r.next || r.safe; r.next = [...c, yaw]; } } r.tip = Y[1] < 0.35 ? (r.tip || 0) + dt : 0; if ((!K.hover && w.water != null && c[1] - K.half[1] < w.water - 0.35) || c[1] < -60 || r.tip > 1.2) { const s = r.safe || r.next || [o.home.c[0], o.home.c[1], o.home.c[2], yaw]; say('splash', { x: c[0], y: w.water, z: c[2] }); o.body.setTranslation({ x: s[0], y: s[1] + 0.1, z: s[2] }, true); o.body.setRotation({ x: 0, y: Math.sin(s[3] / 2), z: 0, w: Math.cos(s[3] / 2) }, true); o.body.setLinvel({ x: 0, y: 0, z: 0 }, true); o.body.setAngvel({ x: 0, y: 0, z: 0 }, true); r.next = null; r.tip = 0; }
  }
  // 人の場所。乗る時は、立っていた所から0.35秒で移る（浮き舟は、甲板へとび乗る）。acc・side＝体が受ける、前と横の加速（立つ姿勢に使う）
  const at = (q) => [0, 1, 2].map((k) => c[k] + X[k] * q[0] + Y[k] * q[1] + Z[k] * q[2]), hy = K.half[1], k0 = clamp(r.t / 0.35, 0, 1), k = k0 * k0 * (3 - 2 * k0), base = at(K.deck != null ? [K.stand[0], K.deck, K.stand[1]] : [0, -hy, 0]), now = base.map((x, j) => r.from[j] + (x - r.from[j]) * k + (j === 1 && K.deck != null ? 0.9 * k0 * (1 - k0) : 0)), u = arr(o.body.linvel()); [b.x, b.y, b.z] = now; [b.vx, b.vy, b.vz] = K.deck != null ? [0, 0, 0] : u;
  { const y = yawOf(G, o), f = u[0] * Math.sin(y) + u[2] * Math.cos(y), e = 1 - Math.exp(-dt / 0.15); r.acc += ((f - r.v) / dt - r.acc) * e; r.side += (f * wrap(y - r.yaw) / dt - r.side) * e; r.v = f; r.yaw = y; }
  b.yaw = yawOf(G, o); b.go = Math.hypot(...u); b.v = K.deck != null ? 0 : Math.hypot(u[0], u[2]); b.air = false; b.coast = true; b.dash = false; b.acc = 0; b.slope = Z[1]; b.pitch = Math.asin(clamp(Z[1], -1, 1)); b.tilt = b.pitch; b.bank = Math.asin(clamp(-X[1], -1, 1)); S.me.setTranslation(xyz(now), false);
  b.ride = { kind: o.ride, k, t: r.t, acc: r.acc, side: r.side, up: Y, x: X, z: Z, seat: K.seat ? at(K.seat) : null, hands: K.hands ? { L: at(turned(K, K.hands, o.steer, 1)), R: at(turned(K, K.hands, o.steer, -1)) } : K.hand ? { R: at(tiller(K.hand, o.steer)) } : null };
  if (o.lamp && !w.pal.day) { const l = at([0, 0.2, 2.6]); o.lamp[0] = l[0]; o.lamp[1] = l[1]; o.lamp[2] = l[2]; }
}
// ハンドルを切った分だけ、手の場所もまわる
export const HEAD = { scooter: 0.42, ferry: -1.58 }; // ハンドル・かじの軸の z
// かじの棒は、曲がる方と反対へ動く。HELM＝切った角度の何倍か
export const HELM = -0.26;
const tiller = ([x, y, z], a) => { const c = Math.cos(a * HELM), n = Math.sin(a * HELM), d = z - HEAD.ferry; return [x * c + d * n, y, HEAD.ferry + d * c - x * n]; };
const turned = (K, h, a, s) => { const c = Math.cos(a), n = Math.sin(a), z = h[2] - HEAD.scooter; return [h[0] * s * c + z * n, h[1], HEAD.scooter - h[0] * s * n + z * c]; };
// ボタン「のる・おりる」：乗っていなければ近くの物に乗り、乗っていれば、止まってから降りる
export function toggle(G) { if (G.ride) { G.ride.off = !G.ride.off; G.ride.offT = 0; return G.ride.off ? 'stopping' : 'stay'; } const o = nearby(G); if (!o || !mount(G, o)) return null; G.ev.push({ type: 'ride', v: o }); return 'on'; }
