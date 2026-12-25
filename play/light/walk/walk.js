// 町をさんぽ：1人の子と、ゆっくり歩く。町（course.js・race.js の世界）は試合と同じもの。C.walk で、大会の物（コーン・応援の人・門）を消す
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, hash = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  // SH＝歩道と車道を乗りかえる所（コースの125mごとの境目から何mずらすか）。木・街灯・柵にぶつからない所をさがして決めた
  const SH = { isle: { 750: -9.5, 875: 14 }, rails: { 250: 0.5, 625: 1, 1000: -1, 1250: -5 } }, CR = 1.4, TOWNS = ['isle', 'rails'], SEED = { isle: 1, rails: 14 }, FROM = { isle: 132, rails: 40 };
  // 1人ずつの歩き方（案）。v＝速さ（m/秒）
  const GAIT = { coco: { v: 1.14, arm: 1.2, bounce: 1.15 }, sora: { v: 0.98, arm: 0.8, hd: 2 }, yuna: { v: 1.12, arm: 0.9, bounce: 0.9 }, rina: { v: 1.1 }, toki: { v: 1.2, arm: 1.1, len: 0.97 }, mata: { v: 1.06, arm: 0.9 }, kagami: { v: 1.02, arm: 0.7, hd: 3 }, biri: { v: 1.06, arm: 1.05, elbow: 4 }, sumi: { v: 1.0, arm: 0.75 } };
  const SKY = [[[0.030, 0.045, 0.165], [0.105, 0.125, 0.345], [0.33, 0.25, 0.47]], [[0.17, 0.19, 0.46], [0.47, 0.36, 0.64], [1, 0.66, 0.58]]];
  const VEC = (A, B, k) => { const o = {}; for (const n in B) { const a = A[n], b = B[n]; o[n] = typeof b === 'number' ? mix(a, b, k) : b.map((v, i) => mix(a[i], v, k)); } return o; };

  function create(st) {
    const J = root.LightJoints, G = root.LightGait, S = root.LightStand; let C = null, town = '', id = '', suit = '', r = null, w = null, s = 0, v = 0, t = 0, day = 1, yaw = 0, stand = 0, hy = 0, glance = 0, gT = 3, bl = 2, bk = 0, smile = 0.3, lamps = [], view = 'meet', ending = false; const cam = { a: 0, h: 0, free: 0, y: 0, yaw: 0, set: false };
    const role = (q) => { const g = C.seg[C.iOf(clamp(q, 0, C.L - 1))]; return g.role || g.k; }, side = (q) => -(C.camSide(clamp(q, 0, C.L - 1)) || 1), E = (q) => C.half(q) + 0.55;
    // 歩く所：歩道のまん中。橋と、歩道のない路地では、車道のはし
    const x0 = (q) => { const d = (SH[town] || {})[Math.round(q / 125) * 125] || 0, k = role(q - d); return k === 'bridge' ? E(q) - 0.9 : k === 'alley' ? E(q) - 1.3 : k === 'tunnel' ? E(q) - 0.8 : Math.min(E(q) + 2.85, 7.45); }, X = (q) => { let a = 0; for (let i = -4; i <= 4; i++) a += x0(q + i * 1.6); return a / 9; };
    // 地面の高さ：車道0、横断歩道はほぼ0、歩道14cm（家が道より高い所では、歩道も外へ少し上がる）
    const rise = (q, x) => { const a = E(q) + 1.85; return x > a && a < 8.4 ? C.side(q, -(C.camSide(clamp(q, 0, C.L - 1)) || 1) * 8.6) * (x - a) / (8.6 - a) : 0; };
    const y0 = (q, x) => x < E(q) ? 0 : st.world.cx.some((c) => c.sd.includes(side(q)) && q > c.a + CR && q < c.b - CR) ? 0.03 : 0.145 + rise(q, x), Y = (q) => { const x = X(q); let a = 0; for (let i = -3; i <= 3; i++) a += y0(q + i * 0.2, x); return a / 7; };
    const at = (q, dx, h) => C.at(q, side(q) * (X(q) + (dx || 0)), (h || 0) + Y(q), []);
    const A = { st, at, walking: true, hit: '', amb: '', onEnd: null, get s() { return s; }, set s(q) { s = q; cam.set = false; }, get cam() { return cam; }, get v() { return v; },
      load(tw, d, who, low, wear) { town = tw; const key = wear ? who + '-' + wear : who; if (who !== id || key !== suit) { const old = suit; id = who; suit = key; st.runners([key], [root.LightPack.COLOR[id]]); if (old.includes('-') && st.wear) st.wear.drop(old); } r = G.create(GAIT[id], st.man[0].h); w = root.LightWeight.create({ rina: 1.6, yuna: 1.2, kagami: 1.3 }[id], root.LightPeople && root.LightPeople.get(id, 'wear')); day = d; C = root.LightCourse.make(SEED[town], town); C.walk = true; st.course(C, root.LightCourse, low, day); st.U.uNr.value = 1.25; lamps = Array.from({ length: Math.ceil((C.L + 84) / 13) + 64 }, () => ({ team: -1, k: 0 })); s = FROM[town]; v = 0; A.from = s; A.meet(); },
      meet() { view = 'meet'; A.walking = false; cam.set = false; v = 0; stand = 1; },
      start() { view = 'walk'; A.walking = true; cam.a = cam.h = 0; cam.set = false; ending = false; },
      look(dx, dy) { cam.a = wrap(cam.a - dx); cam.h = clamp(cam.h + dy, -0.35, 0.7); cam.free = 5; },
      step(dt) { if (!C) return; t += dt; const e = side(s), sl = C.slope(clamp(s, 0, C.L)), want = view === 'walk' && A.walking ? GAIT[id].v * (1 - Math.max(0, sl) * 1.6) : 0; v += clamp(want - v, -1.5 * dt, 1.1 * dt); if (v < 0.02 && !want) v = 0; s += v * dt;
        if (s > C.L - 130 && !ending) { ending = true; const f = () => { s = A.from; cam.set = false; ending = false; }; if (A.onEnd) A.onEnd(f); else f(); }
        const p = at(s), p2 = at(s + 0.5), dir = Math.atan2(p2[0] - p[0], p2[2] - p[2]), c = st.cam.position, toCam = Math.atan2(c.x - p[0], c.z - p[2]);
        G.step(r, v, dt, sl); A.hit = r.hit; stand += ((v < 0.05 ? 1 : 0) - stand) * (1 - Math.exp(-dt / 0.35)); const sk = ss((stand - 0.25) / 0.7);
        // 体の向き：歩く時は進む方。止まると、こちらを向く
        const wantY = v < 0.05 ? toCam + 0.12 : dir; if (!cam.set) yaw = view === 'meet' ? dir + e * 2.5 : dir; yaw = wrap(yaw + clamp(wrap(wantY - yaw), -2 * dt, 2 * dt) * (view === 'meet' ? 0 : 1));
        // 顔の向き：ときどき景色を見る。こちらが前から見ていると、目を合わせて笑う
        gT -= dt; if (gT < 0) { const h = hash(t * 3.1); glance = Math.abs(glance) > 0.05 ? 0 : (h < 0.6 ? 1 : -1) * e * mix(0.35, 0.8, hash(t)); gT = glance ? 1.6 + 1.6 * h : 3 + 5 * h; } const rel = wrap(toCam - yaw), eye = Math.abs(rel) < 1.35; const hw = eye ? clamp(rel, -0.85, 0.85) : glance; hy += (hw - hy) * (1 - Math.exp(-dt / 0.28)); smile += ((eye ? 0.55 : 0.2) + 0.25 * S.smile(id) - smile) * Math.min(1, dt * 2);
        bk += dt * mix(0.32, 0.25, sk); const b = Math.sin(bk * 6.283) * 0.4; bl -= dt; if (bl < -0.14) bl = 1.6 + 3 * hash(t * 7); const lid = bl < 0 ? Math.sin(clamp(-bl / 0.14, 0, 1) * Math.PI) : 0;
        const q = G.pose(r, b); q.hy = hy; let Jn = J.joints({ q, yaw, lo: q.lo, bank: 0 }, [0, 0, 0]); if (sk > 0.002) Jn = VEC(Jn, S.joints(id, yaw, b), sk);
        r.wf = v + 0.5; r.ws = 0.4 * Math.sin(t * 0.7); r.v = v / r.size; root.LightWeight.soft(w, r, Jn, yaw, dt, 0); const wx = 0.05 + 0.03 * Math.sin(t * 0.9);
        st.put(0, Jn, p, { dt, yaw, weight: w, slope: sk > 0.5 ? 0 : sl, wind: [-Math.sin(yaw) * 0.04 + wx * Math.cos(yaw), 0.01, -Math.cos(yaw) * 0.04 - wx * Math.sin(yaw)], blink: lid, lid, mouth: 0.03, smile, fight: 0, ef: 0, tire: 0, grit: 0, near: true, br: 0.3 + b * 0.35, bb: b * 0.5, ex: 0, s, v: 0, tail: 0, glow: 0 });
        A.amb = ({ bridge: 'bridge', tunnel: 'tunnel', bank: 'river', river: 'river', alley: day ? 'hill' : 'night', green: day ? 'hill' : 'night' })[role(s)] || 'station';
        // ---- カメラ：半歩うしろの、車道の側から。引いた向きは5秒おぼえて、ゆっくりもどる
        const port = st.cam.aspect < 0.8; cam.free -= dt; if (view === 'walk' && cam.free < 0) { const k = 1 - Math.exp(-dt / 1.6); cam.a = wrap(cam.a - cam.a * k); cam.h -= cam.h * k; }
        const k1 = cam.set ? 1 - Math.exp(-dt / 0.7) : 1; if (!cam.set) { cam.yaw = dir; cam.y = p[1]; } cam.yaw = wrap(cam.yaw + wrap(dir - cam.yaw) * k1); cam.y += (p[1] - cam.y) * (cam.set ? 1 - Math.exp(-dt / 0.25) : 1); cam.set = true;
        const K = st.cam, H = st.man[0].h, f = 1 - ss(Math.abs(cam.a) / 1.1); let a, d, h, tx, ty, tz;
        if (view === 'meet') { a = cam.yaw + e * 2.5; d = port ? 2.7 : 3.0; K.position.set(p[0] + Math.sin(a) * d, p[1] + 1.25, p[2] + Math.cos(a) * d); const rt = port ? 0 : 0.85; tx = p[0] + Math.cos(a) * -rt; tz = p[2] + Math.sin(a) * rt; ty = p[1] + (port ? 0.62 : 0.95); }
        else { a = cam.yaw + Math.PI + e * 0.16 + cam.a; d = port ? 3.0 : 3.1; h = 1.42 + cam.h * 1.1; K.position.set(p[0] + Math.sin(a) * d, Math.max(cam.y + 0.35, cam.y + h), p[2] + Math.cos(a) * d); const g = (port ? 0.95 : 2.2) * f; tx = p[0] + Math.sin(cam.yaw) * g; tz = p[2] + Math.cos(cam.yaw) * g; ty = cam.y + mix(1.12 * H, 1.45, f) + C.slope(clamp(s, 0, C.L)) * g; }
        K.up.set(0, 1, 0); K.lookAt(tx, ty, tz); K.fov = port ? 56 : 42; return A; },
      draw(dt) { const hd = C.head(s); st.frame({ day, cut: null, wind: [0.5 - Math.sin(hd) * 0.4, 0.2 - Math.cos(hd) * 0.4], me: s, mid: s, tail: 1e6, t, dawn: 0.35, sky: SKY[0].map((c, i) => c.map((q, j) => mix(q, SKY[1][i][j], 0.35))), lamps, sig: 0, white: 0, petal: { bank: 0.7, bridge: 0.3 }[role(s)] || 0.15, first: -1, dt }); } };
    return A; }
  root.LightWalk = { create, TOWNS, GAIT, SH };
})(window);
