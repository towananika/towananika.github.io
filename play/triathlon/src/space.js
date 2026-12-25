// 物理空間。phys.js の形（地面・動かない物・動く物）を Rapier に入れて動かす。画面なし・node でも動く（test/phys.mjs）
// 人も、重さのある体として同じ空間に入る：重力で落ち、物に当たり、力の限りで物を押し、のった物に体重がかかる
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), G0 = 9.81, H = 1 / 120, O = { x: 0, y: 0, z: 0, w: 1 }, REST = { x: 0, y: 0, z: 0, acc: 22, air: 3, soft: 1 };
// ぶつかる組：地面とかべ、動く物、人の体（地面とだけ）、人のすね（動く物とだけ。足もとの低い物も、横から押せる）
const grp = (is, hits) => (is << 16) | hits, LAND = grp(1, 15), THING = grp(2, 15), TRUNK = grp(4, 1), SHIN = grp(8, 2), ALL = grp(4, 3);
// 体：重さ kg（自転車は車体も）、太さ r、背、low＝足もとのすきま（これより低い段は、のぼれる）。push＝押し続ける力 N（両手で押す実測の平均は女性122・男性233）
export const BODY = {
  run: { mass: 55, r: 0.3, tall: 1.6, low: 0.42, push: 200, stick: 0.45, foot: 0.2 },
  bike: { mass: 65, r: 0.42, tall: 1.6, low: 0.42, push: 200, stick: 0.1, foot: 0.2 },
  swim: { mass: 55, r: 0.45, push: 120 }
};

export function space(R, P, mode, start, water) {
  const W = new R.World({ x: 0, y: -P.g, z: 0 }), Min = R.CoefficientCombineRule.Min, own = new Map(), swim = mode === 'swim'; W.timestep = H; W.mapNewSoftBodies = () => {}; // やわらかい体は使わない。W.step() がこれを呼ぶたびに、町の当たりを全部数え直していた
  // すべりにくさ・はね返りは、小さい方を使う。地面とかべは 1 なので、物の値がそのまま効く
  const skin = (c, f, e) => c.setFriction(f).setRestitution(e).setFrictionCombineRule(Min).setRestitutionCombineRule(Min), fix = (c) => W.createCollider(skin(c, 1, 1).setCollisionGroups(LAND)), turn = (y) => ({ x: 0, y: Math.sin(y / 2), z: 0, w: Math.cos(y / 2) });

  // ---- 地面と、動かない物
  let built = [];
  const F = P.at.field; if (F) { const a = new Float32Array(F.nx * F.nz); for (let j = 0; j < F.nz; j++) for (let i = 0; i < F.nx; i++) a[i * F.nz + j] = F.h[j * F.nx + i]; const w = (F.nx - 1) * F.step, d = (F.nz - 1) * F.step; fix(R.ColliderDesc.heightfield(F.nz - 1, F.nx - 1, a, { x: w, y: 1, z: d }).setTranslation(F.x0 + w / 2, 0, F.z0 + d / 2)); }
  for (const s of P.solids) { const h = (s.y1 - s.y0) / 2; if (h <= 0) continue; if (s.r) fix(R.ColliderDesc.cylinder(h, s.r).setTranslation(s.x, s.y0 + h, s.z)); else if (s.slope) { const q = []; for (const x of [-s.hx, s.hx]) for (const z of [-s.hz, s.hz]) q.push(x, s.y0, z, x, s.y1 + (z > 0 ? s.slope : 0), z); const c = R.ColliderDesc.convexHull(new Float32Array(q)); if (c) fix(c.setTranslation(s.x, 0, s.z).setRotation(turn(s.yaw || 0))); } else fix(R.ColliderDesc.cuboid(s.hx, h, s.hz).setTranslation(s.x, s.y0 + h, s.z).setRotation(turn(s.yaw || 0))); }
  if (swim && water !== null) fix(R.ColliderDesc.cuboid(400, 0.5, 400).setTranslation(0, 0.5, 0)); // 水面より上へは、うかばない

  // ---- 動く物
  const wt = P.g > 0 ? P.g : 1; for (const b of P.props) { b.c = b.home.c.slice(); b.rot = b.home.rot.slice(); const [x, y, z] = b.c, q = b.rot, d = R.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation({ x: q[0], y: q[1], z: q[2], w: q[3] }).setLinearDamping((P.drag || 0) + (b.drag || 0)).setAngularDamping((P.drag || 0) + (b.drag || 0) + 0.15).setCcdEnabled(!!b.r).setGravityScale(b.g == null || !P.g ? 1 : b.g / P.g), o = b.body = W.createRigidBody(d);
    const add = (c) => W.createCollider(skin(c, b.fric, b.bounce).setCollisionGroups(THING), o); if (b.r) { const i = 2 / 3 * b.mass * b.r * b.r; add(R.ColliderDesc.ball(b.r).setMassProperties(b.mass, { x: 0, y: 0, z: 0 }, { x: i, y: i, z: i }, O)); } else if (b.cone) { add(R.ColliderDesc.cuboid(b.hx, 0.02, b.hz).setTranslation(0, 0.02 - b.hy, 0).setMass(b.mass * 0.65)); add(R.ColliderDesc.cone(b.hy - 0.02, b.hx * 0.72).setTranslation(0, 0.02, 0).setMass(b.mass * 0.35)); } else add(R.ColliderDesc.cuboid(b.hx, b.hy, b.hz).setMass(b.mass)); own.set(o.handle, b); b.vol = b.r ? 4.19 * b.r ** 3 : b.cone ? b.hx * b.hz * b.hy * 2 : b.hx * b.hy * b.hz * 8; b.half = b.r || b.hy; b.was = { x: 0, y: 0, z: 0 }; o.sleep(); }
  // 自分で動く物。f(秒) が null の間は、当たりごと外す
  const mover = (m) => { const b = W.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(m.x, m.y + m.hy, m.z).setRotation(turn(m.yaw || 0))); W.createCollider(skin(R.ColliderDesc.cuboid(m.hx, m.hy, m.hz), 1, 0.2).setCollisionGroups(LAND), b); return b; }, movers = P.movers.map((f) => { const m = f(0); return [f, m && mover(m)]; });

  // ---- 人。何人でも入る。動かす人（core.lead）の go だけが世界を進め、ほかの人の go は、次に進む時の行き先を置いて、前の結果を受けとる
  const core = { time: 0, lead: null, all: [], ids: new Set() };
  function person(start) {
  const B = { ...BODY[mode] };
  // 横は体の太さの筒、足もとは low だけうかせて、地面からばねで支える（段をのぼれ、坂で足がうまらない）
  const seg = swim ? 0 : (B.tall - B.low - 2 * B.r) / 2, up = swim ? 0 : B.low + B.r + seg, me = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(start.x, start.y + up, start.z).lockRotations().setCanSleep(false).setCcdEnabled(true).setGravityScale(0)), trunk = W.createCollider(skin(swim ? R.ColliderDesc.ball(B.r) : R.ColliderDesc.capsule(seg, B.r), 0, 0).setMass(B.mass).setCollisionGroups(swim ? ALL : TRUNK), me), shin = swim ? trunk : W.createCollider(skin(R.ColliderDesc.cylinder((B.tall - 0.12) / 2, B.r), 0, 0).setMass(0).setTranslation(0, (B.tall + 0.12) / 2 - up, 0).setCollisionGroups(SHIN), me), ball = swim ? null : new R.Ball(B.foot), ray = new R.Ray({ x: 0, y: 0, z: 0 }, { x: 0, y: -1, z: 0 }), DOWN = { x: 0, y: -1, z: 0 };
  const S = { R, W, me, get time() { return core.time; }, want: REST, ev: { land: 0, hit: 0 }, ground: true, on: null, off: 0, touch: null, n: { x: 0, y: 1, z: 0 }, push: 0 };

  core.all.push(S); core.ids.add(me.handle);
  const solid = (c) => { const p = c.parent(); if (p && core.ids.has(p.handle)) return false; const o = p && own.get(p.handle); return !o || !over.has(o); }; // またいでいる物と、ほかの人には、のらない
  // 足もと：まるい足をまっすぐ下ろして、当たった高さ。ふちでなければ、まん中の真下の高さを使う
  function probe(p, reach) { const h = W.castShape(p, O, DOWN, ball, 0, up - B.foot + reach, true, undefined, undefined, undefined, me, solid); if (!h) return null; let y = p.y - h.time_of_impact - B.foot, n = h.normal1; ray.origin = p; const r = W.castRayAndGetNormal(ray, up + reach + 0.3, true, undefined, undefined, undefined, me, solid); if (r) { const ry = p.y - r.timeOfImpact; if (Math.abs(ry - y) < 0.14) { y = ry; n = r.normal; } } const c = (r && Math.abs(p.y - r.timeOfImpact - y) < 1e-6 ? r : h).collider.parent(); return { y, n, b: c ? own.get(c.handle) || null : null, o: c }; }
  const walled = () => { let f = false; W.contactPairsWith(trunk, () => { f = true; }); return f; }; // かべにもさわっているか
  // 進む先で、動く物にさわっているか
  function facing(x, z) { let f = null; W.contactPairsWith(shin, (c) => { const o = c.parent(), b = o && own.get(o.handle); if (!b || f) return; let hit = false; W.contactPair(shin, c, (m) => { if (m.numContacts() > 0) hit = true; }); if (!hit) return; const p = me.translation(), q = o.translation(); if ((q.x - p.x) * x + (q.z - p.z) * z > 0) f = b; }); return f; }

  // 軽くて低い物が、足と地面にはさまって人を止めたら、少しの間またぐ（3kg のコーンに、55kg の人がつまずいて止まらないように）
  const over = new Set(), group = (o, g) => { for (let i = 0; i < o.body.numColliders(); i++) o.body.collider(i).setCollisionGroups(g); };
  function stuck(o, v, want, d, h) { if (o.mass > 6 || o.half > 0.45) return; const a = (v.x * want.x + v.z * want.z) / d; if (!(core.time - o.seen < 0.05)) { o.v0 = a; o.jam = 0; } o.seen = core.time; if ((o.jam += h) < 0.1) return; if (a < d * 0.8 && a - o.v0 < 0.1) { o.over = 0.7; over.add(o); group(o, grp(2, 7)); } o.v0 = a; o.jam = 0; }
  // 目からカメラまでの間に、大きな動く物があれば、その手前まで（0〜1）
  const big = (c) => { const o = c.parent() && own.get(c.parent().handle); return !!o && o !== S.seat && o.half > 0.38; };
  S.sight = (A, E) => { const d = { x: E[0] - A[0], y: E[1] - A[1], z: E[2] - A[2] }, r = W.castRay(new R.Ray({ x: A[0], y: A[1], z: A[2] }, d), 1, true, undefined, undefined, undefined, me, big); return r ? Math.max(0.12, r.timeOfImpact - 0.08) : 1; };
  // 水にうく：物を8つに分けて、しずんだ分だけ上へ押す。だから、かたむいた箱は平らにもどる
  function float(o, h) { const q = o.body, t = q.translation(), [X, Y, Z] = P.basis({ rot: Object.values(q.rotation()) }), hx = (o.r || o.hx) / 2, hy = (o.r || o.hy) / 2, hz = (o.r || o.hz) / 2, e = Math.abs(X[1]) * hx + Math.abs(Y[1]) * hy + Math.abs(Z[1]) * hz; for (let i = 0; i < 8; i++) { const a = i & 1 ? hx : -hx, b = i & 2 ? hy : -hy, c = i & 4 ? hz : -hz, p = { x: t.x + X[0] * a + Y[0] * b + Z[0] * c, y: t.y + X[1] * a + Y[1] * b + Z[1] * c, z: t.z + X[2] * a + Y[2] * b + Z[2] * c }, k = clamp((water - p.y + e) / (2 * e), 0, 1); if (!k) continue; const u = q.velocityAtPoint(p), m = o.mass / 8, w = k * o.vol / 8 * 1000 * P.g, j = Math.min(0.12, 9 * h * Math.sqrt(k)); q.applyImpulseAtPoint({ x: -u.x * m * j * 0.2, y: Math.min(w, m * P.g * 8) * h - u.y * m * j, z: -u.z * m * j * 0.2 }, p, true); } }

  // want = { x, y, z 行きたい速さ, acc 速さを変える力（m/秒²）, up 上へとぶ速さ（とぶコマだけ）, rise ふちに手をかけて、体を持ち上げる速さ（その間は落ちない）, soft（泳ぐ）なめらかさ, kick }
  // 1コマの前半：足もとと進む先を見て、速さを決める。i は細かいコマの番号
  S.before = (want, i, h) => {
      const ev = S.ev, p = me.translation(), v = me.linvel(); let vx = v.x, vy = v.y, vz = v.z; const d = S.drive ? 0 : Math.hypot(want.x, want.z), hold = d > 0.1 ? facing(want.x / d, want.z / d) : null; S.touch = hold; if (hold && !swim) stuck(hold, v, want, d, h); for (const o of over) if ((o.over -= h) <= 0) { over.delete(o); group(o, THING); } const lim = B.push / B.mass * h;
      if (S.drive) S.drive(h); // 乗り物に乗っている間（ride.js）は、人の体は計算しない
      else if (swim) { if (want.kick && !i) { vx += want.kick[0]; vy += want.kick[1]; vz += want.kick[2]; } const e = 1 - Math.exp(-h * want.soft); let ax = (want.x - vx) * e, ay = (want.y - vy) * e, az = (want.z - vz) * e; if (hold) { const l = Math.hypot(ax, ay, az), k = l > lim ? lim / l : 1; ax *= k; ay *= k; az *= k; S.push = Math.min(l, lim) / h * B.mass; } vx += ax; vy += ay; vz += az; }
      else {
        S.off -= h; if (want.up && !i) { if (S.on) S.on.body.applyImpulseAtPoint({ x: 0, y: -B.mass * want.up, z: 0 }, { x: p.x, y: p.y - up, z: p.z }, true); vy = want.up + Math.max(0, vy * 0.6); S.ground = false; S.on = null; S.off = 0.12; }
        if (want.rise) { S.ground = false; S.on = null; S.off = 0.05; } const feet = p.y - up; let f = probe(p, S.ground ? B.stick : 0.03); if (S.off > 0 && f && f.y < feet + 0.08) f = null; let fx = 0, fz = 0;
        if (f && (S.ground || vy <= 0.5 + Math.max(0, -(f.n.x * vx + f.n.z * vz) / f.n.y)) && f.n.y > 0.35) { // 上り坂では、地面の上がる速さより速く上がっている間だけ、空中
          if (!S.ground) { ev.land = Math.max(ev.land, -vy); if (f.b) { f.o.applyImpulseAtPoint({ x: 0, y: B.mass * Math.min(0, vy), z: 0 }, { x: p.x, y: f.y, z: p.z }, true); } S.ground = true; vy = 0; }
          S.n = f.n; S.on = f.b; let fy = 0; if (f.o && !f.o.isFixed()) { const u = f.o.velocityAtPoint({ x: p.x, y: f.y, z: p.z }); fx = u.x; fy = u.y; fz = u.z; }
          const climb = clamp(-(f.n.x * (vx - fx) + f.n.z * (vz - fz)) / f.n.y, -12, 12), a = clamp((f.y - feet) * 900 + (climb + fy - vy) * 60, mode === 'bike' ? -P.g : -90, 160); vy += a * h; if (f.b) f.o.applyImpulseAtPoint({ x: 0, y: -B.mass * clamp(a + P.g, 0, 30) * h, z: 0 }, { x: p.x, y: f.y, z: p.z }, true);
        } else { S.ground = false; S.on = null; S.n = { x: 0, y: 1, z: 0 }; vy -= P.g * h; if (want.rise) vy = want.rise; }
        let ax = want.x + fx - vx, az = want.z + fz - vz; const l = Math.hypot(ax, az), most = hold ? Math.min(lim, want.acc * h) : (S.ground ? want.acc : want.air) * h, k = l > most ? most / l : 1; if (hold) S.push = Math.min(l, most) / h * B.mass; vx += ax * k; vz += az * k; }
      if (!S.drive) me.setLinvel({ x: vx, y: vy, z: vz }, true); if (S.on && S.on.body) S.on.body.wakeUp();
      S.last = hold && !swim && hold.mass <= 6 ? { hold, d, vx, vy, vz, lim, x: want.x / d, z: want.z / d } : null; };
  // 後半：軽い物が人から取れるいきおいは、その重さの分まで
  S.after = () => { const c = S.last; if (!c) return; const u = me.linvel(), { x, z } = c, a0 = c.vx * x + c.vz * z, least = a0 * B.mass / (B.mass + c.hold.mass) - c.lim, a1 = u.x * x + u.z * z; if (a0 > 0 && a1 < least && !walled()) me.setLinvel({ x: u.x + x * (least - a1), y: Math.min(u.y, Math.max(c.vy, 0)), z: u.z + z * (least - a1) }, true); };
  S.go = (b, want, dt) => {
    if (core.lead !== S) { S.want = want; read(b); const e = S.ev; S.ev = { land: 0, hit: 0 }; return e; }
    const n = Math.max(1, Math.round(dt / H)), h = dt / n, ev = S.ev = { land: 0, hit: 0 }; W.timestep = h; S.want = want; for (const q of core.all) q.push = 0;
    for (let i = 0; i < n; i++) {
      for (const q of core.all) q.before(q.want, i, h);
      for (const e of movers) { const m = e[0](core.time + h), o = e[1]; if (!m || !o) { if (o) W.removeRigidBody(o); e[1] = m ? mover(m) : null; continue; } o.setNextKinematicTranslation({ x: m.x, y: m.y + m.hy, z: m.z }); o.setNextKinematicRotation(turn(m.yaw || 0)); }
      for (const o of P.props) { const q = o.body; if (q.isSleeping()) continue; if (!swim && water != null) { if (q.translation().y - o.R < water) float(o, h); } o.was = q.linvel(); }
      if (P.walls) { for (const c of built) W.removeCollider(c, false); built = P.walls.map((s) => { const h = (s.y1 - s.y0) / 2; return fix(R.ColliderDesc.cuboid(s.hx, h, s.hz).setTranslation(s.x, s.y0 + h, s.z).setRotation(turn(s.yaw || 0))); }); for (const q of core.all) q.out(P.walls); P.walls = null; } // 遊んでいる間に建った物
      W.step(); core.time += h;
      for (const q of core.all) q.after();
      for (const o of P.props) { const q = o.body; if (q.isSleeping()) continue; const t = q.translation(), r = q.rotation(), u = q.linvel(); o.c[0] = t.x; o.c[1] = t.y; o.c[2] = t.z; o.rot = [r.x, r.y, r.z, r.w]; const jump = Math.hypot(u.x - o.was.x, u.y - o.was.y + P.g * h, u.z - o.was.z); if (jump > 0.5 && Math.hypot(t.x - b.x, t.z - b.z) < 14) ev.hit = Math.max(ev.hit, jump); if (t.y < -90 || !Number.isFinite(t.y)) S.back(o); }
    }
    for (const q of core.all) if (q !== S) q.want = REST; read(b); return ev; };
  const read = (b) => { const p = me.translation(), v = me.linvel(); b.x = p.x; b.y = p.y - up; b.z = p.z; b.vx = v.x; b.vy = v.y; b.vz = v.z; b.air = !swim && !S.ground; };
  S.move = (b, stop) => { me.setTranslation({ x: b.x, y: b.y + up, z: b.z }, true); if (stop) { me.setLinvel({ x: 0, y: 0, z: 0 }, true); S.ground = false; S.off = 0; S.on = null; } };
  S.back = (o) => { const { c, rot } = o.home; o.c = c.slice(); o.rot = rot.slice(); o.body.setTranslation({ x: c[0], y: c[1], z: c[2] }, true); o.body.setRotation({ x: rot[0], y: rot[1], z: rot[2], w: rot[3] }, true); o.body.setLinvel({ x: 0, y: 0, z: 0 }, true); o.body.setAngvel({ x: 0, y: 0, z: 0 }, true); };
  // 人の体に合わせる。mass＝体重（kg）、power＝体重あたりの脚の力（ふつうの人が1）。自転車は、体重に10kgを足す
  S.body = (o) => { B.mass = o.mass + (mode === 'bike' ? 10 : 0); B.push = BODY[mode].push * o.mass * o.power / 55; trunk.setMass(B.mass); };
  S.mass = () => B.mass;
  S.lead = () => { core.lead = S; }; // 動かす人を、この人にする
  // いま立っている所に物が建ったら、いちばん近い外側へ出す（出さないと、物理が強くはじき飛ばす）
  S.out = (L) => { for (let k = 0; k < 3; k++) for (const s of L) { const p = me.translation(), y = p.y - up; if (y > s.y1 || y + B.tall < s.y0) continue; const c = Math.cos(s.yaw || 0), e = Math.sin(s.yaw || 0), X = p.x - s.x, Z = p.z - s.z, u = X * c - Z * e, v = X * e + Z * c, a = s.hx + B.r + 0.05, d = s.hz + B.r + 0.05; if (Math.abs(u) >= a || Math.abs(v) >= d) continue; const side = a - Math.abs(u) < d - Math.abs(v), U = side ? (u < 0 ? -a : a) : u, V = side ? v : v < 0 ? -d : d, x = s.x + U * c + V * e, z = s.z - U * e + V * c; S.move({ x, y: Math.max(y, P.at(x, z)), z }, true); } };
  S.join = person; S.leave = () => { core.all.splice(core.all.indexOf(S), 1); core.ids.delete(me.handle); W.removeRigidBody(me); };
  S.free = () => { for (const o of P.props) o.body = null; W.free(); };
  return S;
  }
  return core.lead = person(start);
}
