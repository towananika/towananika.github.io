// 光の子の世界のキャラの骨格（2Dの骨で動かす部品の人形）。画面なし・どの canvas にも描ける。
// 2026-12-20 ひびき「最初からキャラ３Dもモデリングは大変なので、骨格、構造のみを適用しよう」。
// ・骨の名前は 3D の人型（VRM の humanoid）と同じにした（hips・spine・chest・neck・head・leftUpperArm…）。
//   あとで VRoid などの 3D モデルに同じ動き（ポーズの角度）を渡せる。
// ・見た目は部品（髪・服・武器・小物）を骨にのせるだけ。部品をかえると別のキャラになる（ちびの部品交換と同じ考え）。
// ・体はちび（約2.6頭身）。横向き（右が前）。角度は「真下＝0、前へ＋」（ラジアン）。
// 使い方：LightRig.draw(ctx, x, y, size, 'rina', { pose: 'walk', t: 秒, p: 0〜1, face: 1 })
(function (root) {
  'use strict';
  // 骨：親・長さ（体の高さ＝1）・休みの角度
  const BONES = {
    hips: { parent: null, len: 0 },
    spine: { parent: 'hips', len: 0.1, rest: Math.PI },
    chest: { parent: 'spine', len: 0.1, rest: 0 },
    neck: { parent: 'chest', len: 0.03, rest: 0 },
    head: { parent: 'neck', len: 0.19, rest: 0 },
    leftUpperArm: { parent: 'chest', len: 0.11, rest: Math.PI, at: 1 },
    leftLowerArm: { parent: 'leftUpperArm', len: 0.1, rest: 0 },
    rightUpperArm: { parent: 'chest', len: 0.11, rest: Math.PI, at: 1 },
    rightLowerArm: { parent: 'rightUpperArm', len: 0.1, rest: 0 },
    leftUpperLeg: { parent: 'hips', len: 0.16, rest: 0 },
    leftLowerLeg: { parent: 'leftUpperLeg', len: 0.16, rest: 0 },
    rightUpperLeg: { parent: 'hips', len: 0.16, rest: 0 },
    rightLowerLeg: { parent: 'rightUpperLeg', len: 0.16, rest: 0 }
  };
  const ORDER = Object.keys(BONES);
  // 部品（キャラの見た目）。色は 企画書 #face・#six の「1色」に合わせた
  const SKINS = {
    rina: { skin: '#f3d2bd', hair: '#1c1a22', hairStyle: 'bobTape', main: '#ff5a2a', top: '#ff5a2a', bigSleeve: true, bottom: '#25232b', shoe: '#e8e8ec', weapon: 'fist', inner: '#ff5a2a' },
    haru: { skin: '#f1d0b8', hair: '#6b4430', hairStyle: 'braid', main: '#c8102e', top: '#efe6d2', scarf: '#c8102e', bottom: '#7a5a3a', shoe: '#4a3426', weapon: 'sword', tall: 1.08 },
    yuna: { skin: '#f4d6c4', hair: '#141418', hairStyle: 'halfUp', main: '#7a1f3d', top: '#7a1f3d', ribbon: '#7a1f3d', bottom: '#1d1c22', shoe: '#2b2224', weapon: 'shield' },
    mio: { skin: '#eccab2', hair: '#17161c', hairStyle: 'ponytail', main: '#6b7a3a', top: '#6b7a3a', bottom: '#6d6f75', shoe: '#5a4a3a', weapon: 'bow', inner: '#6b7a3a' },
    coco: { skin: '#f6d8c2', hair: '#c08a5a', hairStyle: 'buns', main: '#8fe3c8', top: '#8fe3c8', bigSleeve: true, bottom: '#3c3f4a', shoe: '#ff9fc4', weapon: 'boomerang', small: 0.92 },
    sora: { skin: '#f2d4c0', hair: '#2a3566', hairStyle: 'wavy', main: '#2a3566', top: '#9cc8ee', bottom: '#2a3566', shoe: '#e6e6ee', weapon: 'staff', glasses: true }
  };
  const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const lerp = (a, b, k) => a + (b - a) * k;
  // 武器ごとの攻撃（p 0〜1：ため→打つ→もどる）。返すのは前の腕（right）と体の角度
  function attackPose(w, p) {
    const k1 = ease(p / 0.4), k2 = ease((p - 0.4) / 0.15), k3 = ease((p - 0.6) / 0.4);
    const mix = (a, b, c) => (p < 0.4 ? lerp(a, b, k1) : p < 0.6 ? lerp(b, c, k2) : lerp(c, a, k3));
    const P = {};
    if (w === 'fist') { P.rightUpperArm = mix(0.3, -0.7, 1.6); P.rightLowerArm = mix(0.6, 1.4, 0); P.leftUpperArm = mix(0.6, 0.9, 0.2); P.leftLowerArm = 1.5; P.lean = mix(0, -0.12, 0.22); P.step = mix(0, -0.02, 0.06); }
    else if (w === 'sword') { P.rightUpperArm = mix(0.4, 2.9, 0.9); P.rightLowerArm = mix(0.3, 0.2, 0.2); P.leftUpperArm = mix(0.3, 2.6, 0.8); P.leftLowerArm = 0.3; P.lean = mix(0, -0.15, 0.25); P.step = mix(0, 0, 0.05); P.wpn = mix(0.9, 2.6, -0.2); }
    else if (w === 'shield') { P.rightUpperArm = mix(0.9, 0.5, 1.55); P.rightLowerArm = mix(0.8, 1.2, 0); P.leftUpperArm = 1.1; P.leftLowerArm = 0.6; P.lean = mix(0, -0.05, 0.18); P.step = mix(0, -0.01, 0.05); }
    else if (w === 'bow') { P.leftUpperArm = 1.5; P.leftLowerArm = 0.05; P.rightUpperArm = mix(1.4, 1.75, 1.4); P.rightLowerArm = mix(0.1, 2.6, 0.1); P.lean = mix(0, -0.06, 0.04); P.draw = mix(0, 1, 0); }
    else if (w === 'boomerang') { P.rightUpperArm = mix(0.6, 2.6, 1.2); P.rightLowerArm = mix(0.5, 1.6, 0.1); P.leftUpperArm = mix(0.4, 1.2, 0.3); P.leftLowerArm = 0.8; P.lean = mix(0, -0.15, 0.2); P.hold = p < 0.48; }
    else { P.rightUpperArm = mix(0.9, 2.4, 1.3); P.rightLowerArm = mix(0.3, 0.1, 0.2); P.leftUpperArm = mix(0.5, 1.2, 0.6); P.leftLowerArm = 0.9; P.lean = mix(0, -0.08, 0.1); P.ring = p > 0.45 && p < 0.75; }
    return P;
  }
  // ポーズ：pose（'idle'|'walk'|'attack'|'skill'|'hit'|'cheer'）と時刻・進み具合から、骨の角度を決める
  function pose(sk, o) {
    const t = o.t || 0, A = {}, L = { lean: 0, bob: 0, step: 0 };
    ORDER.forEach((n) => { A[n] = 0; });
    const br = Math.sin(t * 3) * 0.03;
    A.leftUpperArm = 0.25 + br; A.rightUpperArm = 0.35 - br; A.leftLowerArm = 0.5; A.rightLowerArm = 0.5;
    if (sk.weapon === 'shield') { A.leftUpperArm = 1.0; A.leftLowerArm = 0.6; }
    if (sk.weapon === 'fist') { A.leftLowerArm = 1.6; A.rightLowerArm = 1.6; A.leftUpperArm = 0.5; A.rightUpperArm = 0.7; }
    L.bob = Math.sin(t * 3) * 0.006;
    if (o.pose === 'walk') {
      const s = Math.sin(t * 9), c = Math.cos(t * 9);
      A.leftUpperLeg = s * 0.55; A.rightUpperLeg = -s * 0.55;
      A.leftLowerLeg = -Math.max(0, -c) * 0.7; A.rightLowerLeg = -Math.max(0, c) * 0.7;
      if (sk.weapon !== 'shield' && sk.weapon !== 'fist') { A.leftUpperArm = -s * 0.45 + 0.1; A.rightUpperArm = s * 0.45 + 0.1; }
      L.bob = -Math.abs(s) * 0.025; L.lean = 0.08;
    } else if (o.pose === 'attack' || o.pose === 'skill') {
      const P = attackPose(sk.weapon, o.p || 0);
      Object.assign(A, Object.fromEntries(Object.entries(P).filter(([k]) => BONES[k])));
      L.lean = P.lean || 0; L.step = P.step || 0; L.wpn = P.wpn; L.draw = P.draw; L.hold = P.hold; L.ring = P.ring;
      A.leftUpperLeg = -0.25 + (P.step || 0) * 4; A.rightUpperLeg = 0.35; A.rightLowerLeg = -0.25;
      if (o.pose === 'skill') { const j = Math.sin(Math.min(1, o.p || 0) * Math.PI); L.bob = -j * 0.12; L.glow = 1; }
    } else if (o.pose === 'hit') {
      const k = Math.sin(Math.min(1, o.p || 0) * Math.PI);
      L.lean = -0.35 * k; A.head = -0.25 * k; A.leftUpperArm = 0.9 * k + 0.2; A.rightUpperArm = 0.7 * k + 0.3; L.step = -0.05 * k;
    } else if (o.pose === 'cheer') {
      const j = Math.abs(Math.sin(t * 6)); L.bob = -j * 0.06; A.rightUpperArm = 2.8; A.rightLowerArm = 0.2; A.leftUpperArm = 2.6; A.leftLowerArm = 0.3;
    }
    return { A, L };
  }
  // 骨の位置を計算（体の高さ1、足もと＝0,0、上がマイナス）。角度はどれも「前へ＋」
  function solve(sk, A, L) {
    const J = {}, hipY = -(BONES.leftUpperLeg.len + BONES.leftLowerLeg.len) + L.bob;
    const seg = (x, y, a, len) => ({ x, y, a, ex: x + Math.sin(a) * len, ey: y + Math.cos(a) * len });
    J.hips = { x: L.step, y: hipY, a: 0, ex: L.step, ey: hipY };
    J.spine = seg(J.hips.x, J.hips.y, Math.PI - L.lean - (A.spine || 0), BONES.spine.len);
    J.chest = seg(J.spine.ex, J.spine.ey, J.spine.a - (A.chest || 0), BONES.chest.len);
    J.neck = seg(J.chest.ex, J.chest.ey, J.chest.a - (A.neck || 0), BONES.neck.len);
    J.head = seg(J.neck.ex, J.neck.ey, J.neck.a - (A.head || 0), BONES.head.len);
    const shx = J.chest.x + (J.chest.ex - J.chest.x) * 0.85, shy = J.chest.y + (J.chest.ey - J.chest.y) * 0.85;
    for (const side of ['left', 'right']) {
      const u = seg(shx, shy, (A[side + 'UpperArm'] || 0) + L.lean * 0.5, BONES[side + 'UpperArm'].len);
      J[side + 'UpperArm'] = u; J[side + 'LowerArm'] = seg(u.ex, u.ey, u.a + (A[side + 'LowerArm'] || 0), BONES[side + 'LowerArm'].len);
      const g = seg(J.hips.x, J.hips.y, A[side + 'UpperLeg'] || 0, BONES[side + 'UpperLeg'].len);
      J[side + 'UpperLeg'] = g; J[side + 'LowerLeg'] = seg(g.ex, g.ey, g.a + (A[side + 'LowerLeg'] || 0), BONES[side + 'LowerLeg'].len);
    }
    return J;
  }
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }
  function limb(ctx, j, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(j.x, j.y); ctx.lineTo(j.ex, j.ey); ctx.stroke(); }
  // 描く。x,y＝足もと、size＝体の高さ（px）、o.face＝1 右向き / -1 左向き
  function draw(ctx, x, y, size, id, o) {
    o = o || {};
    const sk = SKINS[id] || SKINS.rina, s = size * (sk.tall || 1) * (sk.small || 1);
    const { A, L } = pose(sk, o), J = solve(sk, A, L);
    const ol = '#1a1520';
    ctx.save();
    ctx.translate(x, y); ctx.scale(s * (o.face || 1), s);
    const lw = 1 / s; // 1px
    // 光（スキル中）
    if (L.glow) { const g = ctx.createRadialGradient(0, -0.5, 0.05, 0, -0.5, 0.7); g.addColorStop(0, sk.main + 'aa'); g.addColorStop(1, sk.main + '00'); ctx.fillStyle = g; ctx.fillRect(-0.8, -1.3, 1.6, 1.4); }
    // うしろの腕・脚（少し暗く）
    limb(ctx, J.leftUpperLeg, 0.085, shade(sk.bottom, -0.25)); limb(ctx, J.leftLowerLeg, 0.075, shade(sk.bottom, -0.25));
    foot(ctx, J.leftLowerLeg, shade(sk.shoe, -0.25));
    const armCol = (k) => (sk.bigSleeve ? shade(sk.top, k) : shade(sk.top, k));
    limb(ctx, J.leftUpperArm, sk.bigSleeve ? 0.095 : 0.07, armCol(-0.25)); limb(ctx, J.leftLowerArm, sk.bigSleeve ? 0.085 : 0.06, armCol(-0.25));
    hand(ctx, J.leftLowerArm, sk, -0.25);
    if (sk.weapon === 'shield') shield(ctx, J.leftLowerArm, sk);
    if (sk.weapon === 'bow') bow(ctx, J.leftLowerArm, L.draw || 0, J.rightLowerArm);
    // 髪のうしろ（長い髪）
    hairBack(ctx, J, sk);
    // 胴
    const sp = J.spine, ch = J.chest;
    ctx.fillStyle = sk.top; ctx.strokeStyle = ol; ctx.lineWidth = lw * 1.2;
    ctx.beginPath(); ctx.moveTo(sp.x - 0.075, sp.y + 0.02); ctx.lineTo(ch.ex - 0.07, ch.ey + 0.01); ctx.quadraticCurveTo(ch.ex, ch.ey - 0.02, ch.ex + 0.07, ch.ey + 0.01); ctx.lineTo(sp.x + 0.075, sp.y + 0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (sk.scarf) { ctx.fillStyle = sk.scarf; ctx.beginPath(); ctx.ellipse(ch.ex, ch.ey + 0.02, 0.085, 0.04, 0, 0, 7); ctx.fill(); ctx.fillRect(ch.ex - 0.07, ch.ey + 0.02, 0.04, 0.1); }
    if (id === 'yuna') { ctx.fillStyle = '#f4f2ee'; ctx.beginPath(); ctx.moveTo(ch.ex - 0.02, ch.ey + 0.01); ctx.lineTo(ch.ex + 0.03, ch.ey + 0.01); ctx.lineTo(ch.ex + 0.005, ch.ey + 0.08); ctx.fill(); }
    // 腰
    ctx.fillStyle = sk.bottom; ctx.beginPath(); ctx.ellipse(J.hips.x, J.hips.y, 0.075, 0.04, 0, 0, 7); ctx.fill();
    // 前の脚
    limb(ctx, J.rightUpperLeg, 0.085, sk.bottom); limb(ctx, J.rightLowerLeg, 0.075, sk.bottom);
    foot(ctx, J.rightLowerLeg, sk.shoe);
    // 頭
    const h = J.head, hr = 0.19, hx = (h.x + h.ex) / 2, hy = (h.y + h.ey) / 2;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-(h.a - Math.PI));
    ctx.fillStyle = sk.skin; ctx.strokeStyle = ol; ctx.lineWidth = lw * 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, hr * 0.95, hr, 0, 0, 7); ctx.fill(); ctx.stroke();
    // 目（横向き：前の目を大きく）
    ctx.fillStyle = '#2a2030'; ctx.beginPath(); ctx.ellipse(hr * 0.5, 0.02, 0.03, 0.045, 0, 0, 7); ctx.fill();
    ctx.fillStyle = sk.main; ctx.beginPath(); ctx.ellipse(hr * 0.5, 0.032, 0.02, 0.025, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hr * 0.52, 0.0, 0.011, 0, 7); ctx.fill();
    ctx.fillStyle = '#ff9a9a66'; ctx.beginPath(); ctx.ellipse(hr * 0.42, 0.1, 0.04, 0.02, 0, 0, 7); ctx.fill();
    if (sk.glasses) { ctx.strokeStyle = '#2b2b33'; ctx.lineWidth = lw * 1.5; ctx.beginPath(); ctx.arc(hr * 0.5, 0.025, 0.05, 0, 7); ctx.stroke(); }
    hairFront(ctx, sk, hr, lw);
    ctx.restore();
    // 前の腕と武器
    if (sk.weapon === 'sword') sword(ctx, J.rightLowerArm, L.wpn, sk);
    if (sk.weapon === 'shield') spear(ctx, J.rightLowerArm);
    if (sk.weapon === 'staff') staff(ctx, J.rightLowerArm, L.ring);
    limb(ctx, J.rightUpperArm, sk.bigSleeve ? 0.095 : 0.07, sk.top); limb(ctx, J.rightLowerArm, sk.bigSleeve ? 0.085 : 0.06, sk.top);
    if (sk.bigSleeve) { ctx.fillStyle = shade(sk.top, 0.25); ctx.beginPath(); ctx.arc(J.rightLowerArm.x, J.rightLowerArm.y, 0.04, 0, 7); ctx.fill(); }
    hand(ctx, J.rightLowerArm, sk, 0);
    if (sk.weapon === 'boomerang' && L.hold !== false) boomer(ctx, J.rightLowerArm.ex, J.rightLowerArm.ey, sk);
    ctx.restore();
  }
  function foot(ctx, j, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(j.ex + 0.03, j.ey - 0.01, 0.06, 0.03, 0, 0, 7); ctx.fill(); }
  function hand(ctx, j, sk, k) {
    ctx.fillStyle = shade(sk.skin, k); ctx.beginPath(); ctx.arc(j.ex, j.ey, sk.weapon === 'fist' ? 0.045 : 0.035, 0, 7); ctx.fill();
    if (sk.weapon === 'fist') { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.arc(j.ex, j.ey, 0.033, 0, 7); ctx.stroke(); ctx.strokeStyle = sk.main; ctx.beginPath(); ctx.arc(j.ex, j.ey, 0.045, 0.3, 1.6); ctx.stroke(); }
  }
  function hairBack(ctx, J, sk) {
    const h = J.head, hx = (h.x + h.ex) / 2, hy = (h.y + h.ey) / 2;
    ctx.fillStyle = sk.hair;
    if (sk.hairStyle === 'ponytail') { ctx.beginPath(); ctx.moveTo(hx - 0.15, hy + 0.05); ctx.quadraticCurveTo(hx - 0.3, hy + 0.25, hx - 0.18, hy + 0.42); ctx.quadraticCurveTo(hx - 0.12, hy + 0.2, hx - 0.06, hy + 0.08); ctx.fill(); }
    if (sk.hairStyle === 'halfUp') { ctx.beginPath(); ctx.ellipse(hx - 0.06, hy + 0.2, 0.16, 0.26, 0.1, 0, 7); ctx.fill(); }
    if (sk.hairStyle === 'braid') { for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(hx + 0.02, hy + 0.14 + i * 0.06, 0.04, 0.035, 0, 0, 7); ctx.fill(); } }
    if (sk.hairStyle === 'wavy') { ctx.beginPath(); ctx.ellipse(hx - 0.04, hy + 0.1, 0.2, 0.17, 0, 0, 7); ctx.fill(); }
  }
  function hairFront(ctx, sk, hr, lw) {
    ctx.fillStyle = sk.hair;
    // 頭の上半分と前髪
    ctx.beginPath(); ctx.ellipse(-0.01, -0.03, hr * 1.02, hr * 0.92, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-hr, -0.02); ctx.lineTo(-hr * 0.95, 0.12); ctx.lineTo(-hr * 0.4, 0.06); ctx.lineTo(-hr * 0.2, -0.02); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hr * 0.1, -0.12); ctx.quadraticCurveTo(hr * 0.9, -0.12, hr * 0.98, -0.01); ctx.lineTo(hr * 0.55, -0.06); ctx.lineTo(hr * 0.3, -0.03); ctx.fill();
    if (sk.inner) { ctx.fillStyle = sk.inner; ctx.beginPath(); ctx.moveTo(-hr * 0.95, 0.05); ctx.lineTo(-hr * 0.92, 0.12); ctx.lineTo(-hr * 0.7, 0.08); ctx.fill(); }
    if (sk.hairStyle === 'bobTape') {
      // えりあしのテープ結び（看板の目印）
      ctx.fillStyle = sk.hair; ctx.beginPath(); ctx.moveTo(-hr * 0.85, 0.08); ctx.lineTo(-hr * 1.25, 0.16); ctx.lineTo(-hr * 0.8, 0.16); ctx.fill();
      ctx.fillStyle = sk.main; ctx.fillRect(-hr * 0.98, 0.09, 0.035, 0.05);
    } else if (sk.hairStyle === 'buns') {
      ctx.beginPath(); ctx.arc(-hr * 0.55, -hr * 0.85, 0.07, 0, 7); ctx.arc(hr * 0.2, -hr * 1.0, 0.07, 0, 7); ctx.fill();
    } else if (sk.hairStyle === 'halfUp' && sk.ribbon) {
      ctx.fillStyle = sk.ribbon; ctx.beginPath(); ctx.moveTo(-hr * 0.85, -0.06); ctx.lineTo(-hr * 1.15, -0.13); ctx.lineTo(-hr * 1.1, 0.0); ctx.closePath(); ctx.moveTo(-hr * 0.85, -0.06); ctx.lineTo(-hr * 1.15, 0.02); ctx.lineTo(-hr * 0.95, 0.06); ctx.fill();
    } else if (sk.hairStyle === 'wavy') {
      ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(hr * 0.35, -hr * 0.62, 0.022, 0, 7); ctx.fill();
    }
  }
  function sword(ctx, j, ang, sk) {
    const a = ang == null ? j.a + 0.9 : j.a + ang;
    const L = 0.42, x2 = j.ex + Math.sin(a) * L, y2 = j.ey + Math.cos(a) * L;
    ctx.strokeStyle = sk.main; ctx.lineWidth = 0.05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(j.ex, j.ey); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.strokeStyle = '#ffffff55'; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.moveTo(j.ex, j.ey); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function spear(ctx, j) {
    const a = j.a, x1 = j.ex - Math.sin(a) * 0.2, y1 = j.ey - Math.cos(a) * 0.2, x2 = j.ex + Math.sin(a) * 0.3, y2 = j.ey + Math.cos(a) * 0.3;
    ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = '#dfe6ee'; ctx.beginPath(); ctx.moveTo(x2 + Math.sin(a) * 0.07, y2 + Math.cos(a) * 0.07); ctx.lineTo(x2 + Math.cos(a) * 0.025, y2 - Math.sin(a) * 0.025); ctx.lineTo(x2 - Math.cos(a) * 0.025, y2 + Math.sin(a) * 0.025); ctx.fill();
  }
  function shield(ctx, j, sk) {
    ctx.fillStyle = sk.main; ctx.strokeStyle = '#e8d6a8'; ctx.lineWidth = 0.014;
    ctx.beginPath(); ctx.arc(j.ex + 0.03, j.ey, 0.1, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8d6a8'; ctx.beginPath(); ctx.arc(j.ex + 0.03, j.ey, 0.025, 0, 7); ctx.fill();
  }
  function bow(ctx, j, draw, jr) {
    const x = j.ex, y = j.ey;
    ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.arc(x - 0.08, y, 0.17, -1.1, 1.1); ctx.stroke();
    const sx = x - 0.08 + Math.cos(1.1) * 0.17, sy1 = y - Math.sin(1.1) * 0.17, sy2 = y + Math.sin(1.1) * 0.17;
    const px = jr ? jr.ex : sx - draw * 0.12, py = jr ? jr.ey : y;
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 0.006; ctx.beginPath(); ctx.moveTo(sx, sy1); ctx.lineTo(px, py); ctx.lineTo(sx, sy2); ctx.stroke();
  }
  function staff(ctx, j, ring) {
    const a = j.a, x1 = j.ex - Math.sin(a) * 0.12, y1 = j.ey - Math.cos(a) * 0.12, x2 = j.ex + Math.sin(a) * 0.32, y2 = j.ey + Math.cos(a) * 0.32;
    ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(x2, y2, ring ? 0.05 : 0.04, 0, 7); ctx.fill();
    if (ring) { ctx.strokeStyle = '#fff6'; ctx.lineWidth = 0.01; ctx.beginPath(); ctx.arc(x2, y2, 0.09, 0, 7); ctx.stroke(); }
  }
  function boomer(ctx, x, y, sk) {
    ctx.strokeStyle = sk.main; ctx.lineWidth = 0.03; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 0.06, y - 0.04); ctx.lineTo(x, y + 0.02); ctx.lineTo(x + 0.06, y - 0.04); ctx.stroke();
  }
  // 1回の攻撃の長さ（秒）と、当たる瞬間（0〜1）
  const SWING = { fist: [0.55, 0.5], sword: [0.95, 0.5], shield: [0.8, 0.5], bow: [1.1, 0.48], boomerang: [0.9, 0.48], staff: [1.2, 0.5] };

  const api = { BONES, SKINS, SWING, pose, solve, draw, shade };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LightRig = api;
})(typeof window !== 'undefined' ? window : globalThis);
