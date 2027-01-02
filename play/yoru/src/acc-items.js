// おすすめのアクセサリーの試作の形。見るページ（accessories.html）だけで使う。どれも実在の商品の形は写していない
import * as T from 'three';

const FS = 'uniform vec3 c;varying vec3 vN;void main(){float d=dot(normalize(vN),normalize(vec3(.5,.72,.62)));vec3 b=c*mix(vec3(.66,.72,.86),vec3(1.),smoothstep(-.05,.12,abs(d)));gl_FragColor=linearToOutputTexel(vec4(b,1.));}';
const V = (x, y, z) => new T.Vector3(x, y, z);

// 体の頂点1つに骨の重みを借りて、体といっしょに動かす
function rig(h) {
  const body = h.root.children.find((m) => m.isMesh && m.geometry.attributes.shade), g = body.geometry, A = g.attributes, S = body.material.uniforms, lo = S.uLo.value, sz = S.uSz.value;
  const rest = (i) => [lo.x + A.position.getX(i) * sz.x, lo.y + A.position.getY(i) * sz.y, lo.z + A.position.getZ(i) * sz.z];
  const hair = (i) => A.sway.getX(i) > 0 || Math.abs(A.shade.getZ(i) - 0.353) < 0.004;
  const find = (ok, score) => { let best = -1, b = -1e9; for (let i = 0; i < A.position.count; i++) { const p = rest(i); if (!ok(p, i)) continue; const v = score(p); if (v > b) { b = v; best = i; } } return best; };
  let ey = 0, n = 0; if (A.glow) for (let i = 0; i < A.position.count; i++) { const gl = A.glow.getX(i); if (gl > 0.1 && gl < 0.14) { ey += rest(i)[1]; n++; } }
  const eye = n ? ey / n : 1.44;
  const weights = (i) => { const si = new T.Vector4(), sw = new T.Vector4(); si.fromBufferAttribute(A.si, i); sw.fromBufferAttribute(A.sw, i); return [si, sw]; };
  const mesh = (i, geo, color) => { const [si, sw] = weights(i);
    const mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uB: S.uB, uH: S.uH, uAt: S.uAt, uSi: { value: si }, uSw: { value: sw }, c: { value: new T.Color(color) } }, vertexShader: 'uniform vec4 uB[66],uSi,uSw;uniform vec3 uAt;uniform float uH;varying vec3 vN;vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=uSw[i];if(k<.004)continue;int b=int(uSi[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}void main(){vN=normalize(bone(normal,0.));gl_Position=projectionMatrix*viewMatrix*vec4(bone(position,1.)*uH+uAt,1.);}', fragmentShader: FS });
    const m = new T.Mesh(geo, mat); m.frustumCulled = false; return m; };
  // 画面の中のどこに出るか（カメラを向ける先）。頂点シェーダーと同じ計算
  const world = (i, p) => { const [si, sw] = weights(i), B = S.uB.value, o = V(0, 0, 0); for (let k = 0; k < 4; k++) { const w = sw.getComponent(k); if (w < 0.004) continue; const b = Math.round(si.getComponent(k)) * 3; for (let a = 0; a < 3; a++) { const r = B[b + a]; o.setComponent(a, o.getComponent(a) + w * (r.x * p[0] + r.y * p[1] + r.z * p[2] + r.w)); } } return o.multiplyScalar(S.uH.value).add(S.uAt.value); };
  return { rest, hair, find, eye, mesh, world, A };
}

const tube = (pts, r, n = 32) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => V(...p))), n, r, 7);
const ball = (p, r, sx = 1, sy = 1, sz = 1) => new T.SphereGeometry(r, 14, 12).scale(sx, sy, sz).translate(...p);
// 正面（+z）を向いた円い板。角の数 n を 6 にすると亀甲
const disc = (p, r, d, n = 28) => new T.CylinderGeometry(r, r, d, n).rotateX(Math.PI / 2).translate(...p);
const box = (p, x, y, z, rz = 0, ry = 0) => new T.BoxGeometry(x, y, z).rotateZ(rz).rotateY(ry).translate(...p);

// 髪の上の点：角度（0＝正面、+＝画面の右、π＝うしろ）と高さから、いちばん外の頂点
function onHair(R, ang, y) {
  const d = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  for (const [dy, da] of [[0.008, 0.12], [0.016, 0.22], [0.03, 0.4]]) { const i = R.find((p, k) => R.hair(k) && Math.abs(p[1] - y) < dy && d(Math.atan2(p[0], p[2] + 0.02), ang) < da, (p) => Math.hypot(p[0], p[2] + 0.02)); if (i >= 0) return i; }
  return -1;
}
// 胸の前の点
const onChest = (R, x, y) => R.find((p, i) => !R.hair(i) && p[2] > 0.03 && Math.abs(p[1] - y) < 0.02 && Math.abs(p[0] - x) < 0.02, (p) => p[2]);
// 腰の前の点
const onFront = (R, x, y) => R.find((p, i) => !R.hair(i) && p[2] > 0 && Math.abs(p[1] - y) < 0.014 && Math.abs(p[0] - x) < 0.022, (p) => p[2]);
// 腰の横の点
const onHip = (R, y, side) => R.find((p, i) => !R.hair(i) && Math.abs(p[1] - y) < 0.012 && p[0] * side > 0.05 && Math.abs(p[2] - 0.02) < 0.04 && Math.abs(p[0]) < 0.19, (p) => p[0] * side);

export const WHO = {
  nagi: { name: 'ネセマ', hold: true },
  ren: { name: 'ビモナ', hold: false },
  kaya: { name: 'カピマ', hold: false },
};

// make(R) は { parts: [メッシュ], at: カメラを向ける点を返す関数 } を返す。yaw は品が見やすい向き
export const ITEMS = {
  nagi: [
    { id: 'drop', small: '小さい画面：髪に明るい点が見える程度で、形までは分かりません。', name: '雨粒の髪どめ', yaw: 0.85, size: 0.2, say: '銀の細い2本と、水色のしずく1つを、黒い髪の横にとめます。', why: '雨上がりの章とケープに合います。黒い髪の上なので、顔の近くで形がよく分かります。頭にとめるので、走ってもゆれません。',
      make(R) { const i = onHair(R, 0.95, R.eye + 0.036); if (i < 0) return null; const p = R.rest(i), q = [p[0] + Math.sin(0.95) * 0.005, p[1], p[2] + Math.cos(0.95) * 0.005];
        const bar = (dy, c) => R.mesh(i, new T.BoxGeometry(0.036, 0.0058, 0.004).rotateZ(-0.35).rotateY(0.95).translate(q[0], q[1] + dy, q[2]), c);
        return { parts: [bar(0.008, 0xe9f1f4), bar(-0.004, 0x8fd3e0), R.mesh(i, ball([q[0] + 0.012, q[1] - 0.019, q[2] - 0.006], 0.0058, 1, 1.6, 0.8), 0xbfeaf2)], at: () => R.world(i, q) }; } },
    { id: 'letter', small: '小さい画面：ケープの胸に白い点として見えます。', name: '手紙のブローチ', yaw: 0.2, size: 0.22, say: 'ケープの胸にとめる、小さな封筒の形のブローチ。赤い封がついています。', why: '「言葉が遅れて届く」というネセマの話を、物で見せられます。胸の赤い留め具と左右でつり合い、走っても腕や脚のじゃまになりません。',
      make(R) { const y = R.eye - 0.2, i = onChest(R, 0.05, y); if (i < 0) return null; const c = [0.058, y, Math.max(R.rest(i)[2] + 0.062, 0.158)], o = (dx, dy, dz) => [c[0] + dx, c[1] + dy, c[2] + dz];
        return { parts: [R.mesh(i, box(o(0, 0, 0), 0.058, 0.04, 0.008), 0x2f6f86), R.mesh(i, box(o(0, 0, 0.0045), 0.05, 0.032, 0.002), 0xfffdf5), R.mesh(i, tube([o(-0.025, 0.016, 0.0062), o(0, -0.002, 0.0064), o(0.025, 0.016, 0.0062)], 0.0016, 24), 0x2f6f86), R.mesh(i, disc(o(0, -0.001, 0.008), 0.0068, 0.003), 0xd8452b)], at: () => R.world(i, c) }; } },
    { id: 'pine', small: '小さい画面：ほとんど見えません。近い場面向きです。', name: 'かさの松葉チャーム', yaw: -0.45, size: 0.3, say: '赤いかさの手元にさげる、2本の松葉の形の飾り。', why: '望む場所の津田の松原を、かさといっしょに持ち歩きます。緑が赤いかさのとなりで目に入ります。走る時は手といっしょに動きます。',
      charm: true },
  ],
  ren: [
    { id: 'scrunchie', small: '小さい画面：うしろから見た時、髪の先に緑の点が残ります。', name: '三つ編みの緑のシュシュ', yaw: -2.5, size: 0.26, say: '三つ編みの先に、ふくらんだ緑のシュシュを1つ。', why: 'ビモナの章の色を、茶色の髪の先に置きます。うしろや横から見ても分かるので、走っている姿に向きます。',
      make(R) { const low = R.find((p, i) => R.hair(i) && p[2] < 0.06, (p) => -p[1]); if (low < 0) return null; const tip = R.rest(low), y = tip[1] + 0.074; let c = [tip[0], y, tip[2]], i = low, far = 0;
        for (let pass = 0; pass < 4; pass++) { let x = 0, z = 0, n = 0; for (let k = 0; k < R.A.position.count; k++) { if (!R.hair(k)) continue; const p = R.rest(k); if (Math.abs(p[1] - y) > 0.014 || Math.hypot(p[0] - c[0], p[2] - c[2]) > 0.034) continue; x += p[0]; z += p[2]; n++; } if (n) c = [x / n, y, z / n]; }
        for (let k = 0; k < R.A.position.count; k++) { if (!R.hair(k)) continue; const p = R.rest(k); if (Math.abs(p[1] - y) > 0.014) continue; const d = Math.hypot(p[0] - c[0], p[2] - c[2]); if (d < 0.03 && d > far) { far = d; i = k; } }
        const r = Math.max(0.016, far * 0.85), puffs = [];
        for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; puffs.push(R.mesh(i, ball([c[0] + Math.cos(a) * r, c[1] + Math.sin(k * 2.4) * 0.002, c[2] + Math.sin(a) * r], 0.0115, 1, 0.82, 1), k % 2 ? 0x2f9e6e : 0x3bb581)); }
        return { parts: puffs, at: () => R.world(i, c) }; } },
    { id: 'clock', small: '小さい画面：正面から見た時、胸に白い点が見えます。', name: '止まった丸時計の首飾り', yaw: 0.15, size: 0.3, say: '針が止まったままの、銀の小さな丸い時計。', why: '「とどめる」力を物にします。丸が1つなので、胸の前で形が分かります。',
      make(R) { const y = R.eye - 0.215, i = onChest(R, 0, y); if (i < 0) return null; const z = Math.max(R.rest(i)[2] + 0.04, 0.128), c = [0, y - 0.075, z + 0.012];
        return { parts: [R.mesh(i, tube([[-0.052, y + 0.05, z - 0.06], [-0.03, y - 0.004, z - 0.004], [0, c[1] + 0.024, c[2]], [0.03, y - 0.004, z - 0.004], [0.052, y + 0.05, z - 0.06]], 0.0018, 48), 0xb9c4c8), R.mesh(i, disc(c, 0.022, 0.008), 0xc3ced2), R.mesh(i, disc([c[0], c[1], c[2] + 0.004], 0.0172, 0.002), 0xfbf8ee), R.mesh(i, box([c[0] - 0.0045, c[1] + 0.0028, c[2] + 0.0062], 0.0115, 0.0026, 0.001, -0.55), 0x1d2a36), R.mesh(i, box([c[0] + 0.0038, c[1] + 0.0052, c[2] + 0.0064], 0.0145, 0.0022, 0.001, 0.93), 0x1d2a36), R.mesh(i, ball([c[0], c[1] + 0.025, c[2]], 0.0048), 0xc3ced2)], at: () => R.world(i, c) }; } },
    { id: 'dog', small: '小さい画面：腰に明るい点が見える程度です。', name: '犬のチャーム', yaw: -0.25, size: 0.32, say: '腰にさげる、手のひらより小さい犬の顔。', why: '犬の話を持つビモナの、会話のきっかけになります。走ると見え方が小さいので、近くの場面向きです。',
      make(R) { const i = onFront(R, -0.085, 0.93); if (i < 0) return null; const p = R.rest(i), c = [p[0] - 0.012, p[1] - 0.1, p[2] + 0.058], x = -0.25, n = [Math.sin(x), Math.cos(x)], side = (dx, dy, dz) => [c[0] + dx * n[1] + dz * n[0], c[1] + dy, c[2] - dx * n[0] + dz * n[1]];
        return { parts: [R.mesh(i, tube([[p[0], p[1], p[2] + 0.028], side(0, 0.05, 0), side(0, 0.02, 0)], 0.0028), 0x26304a), R.mesh(i, ball([p[0], p[1], p[2] + 0.028], 0.007), 0x26304a), R.mesh(i, ball(c, 0.026, 1.05, 0.95, 0.75), 0xf2d6a4), R.mesh(i, ball(side(-0.022, 0.012, 0), 0.012, 0.8, 1.45, 0.7), 0x9a6234), R.mesh(i, ball(side(0.022, 0.012, 0), 0.012, 0.8, 1.45, 0.7), 0x9a6234), R.mesh(i, ball(side(0, -0.008, 0.017), 0.011, 1.2, 0.85, 0.8), 0xfff6e2), R.mesh(i, ball(side(-0.008, 0.004, 0.019), 0.0036), 0x1d2a36), R.mesh(i, ball(side(0.008, 0.004, 0.019), 0.0036), 0x1d2a36), R.mesh(i, ball(side(0, -0.004, 0.027), 0.0038), 0x1d2a36)], at: () => R.world(i, c) }; } },
  ],
  kaya: [
    { id: 'knot', small: '小さい画面：黒髪の上の赤が、はっきり見えます。9品の中でいちばん目立ちます。', name: '赤い結びひも（髪）', yaw: 2.55, size: 0.3, say: '頭のうしろで結んだ、赤いひも。短い端が2本たれます。', why: '「結ぶ」力そのものです。先に走るカピマは、うしろ姿を見せることが多いので、赤がよく目に入ります。',
      make(R) { const i = onHair(R, Math.PI, R.eye + 0.028); if (i < 0) return null; const p = R.rest(i), q = [p[0], p[1], p[2] - 0.022], at = (x, y, z) => [q[0] + x, q[1] + y, q[2] + z];
        const loop = (s) => R.mesh(i, tube([at(0, 0, 0), at(s * 0.028, 0.018, -0.006), at(s * 0.046, 0.002, -0.004), at(s * 0.028, -0.012, -0.006), at(0, -0.002, 0)], 0.0052, 40), 0xd8362b);
        const tail = (s) => R.mesh(i, tube([at(0, -0.004, -0.002), at(s * 0.018, -0.04, -0.016), at(s * 0.026, -0.085, -0.022)], 0.0046), 0xd8362b);
        return { parts: [loop(1), loop(-1), tail(1), tail(-1), R.mesh(i, ball(at(0, 0, -0.004), 0.0095, 1.1, 0.9, 0.8), 0xb8281f)], at: () => R.world(i, q) }; } },
    { id: 'band', small: '小さい画面：手首に赤い点が見えます。', name: '赤いひもの腕輪', yaw: 1.0, size: 0.26, say: '手首に2重に巻いて結ぶ、赤いひも。', why: '人と人を結ぶ光のひもと、同じ色でそろいます。手首に沿うので、腕を振ってもじゃまになりません。',
      wrist: 'left' },
    { id: 'kikko', small: '小さい画面：紫のスカートの上に、黄色い点が見えます。', name: '亀甲の腰飾り', yaw: 0.25, size: 0.32, say: '六角形の、こはく色の小さな飾り。', why: '望む場所の日和佐の亀を、甲羅の形だけで入れます。亀の顔は付けないので、大人の持ち物に見えます。',
      make(R) { const i = onFront(R, 0.085, 1.0); if (i < 0) return null; const p = R.rest(i), c = [p[0] + 0.012, p[1] - 0.105, p[2] + 0.07], ry = 0.25, turn = (g, o) => g.rotateY(ry).translate(...o), o = (d) => [c[0] + Math.sin(ry) * d, c[1], c[2] + Math.cos(ry) * d];
        const hex = (r, d, col, at) => R.mesh(i, turn(new T.CylinderGeometry(r, r, d, 6).rotateX(Math.PI / 2), at), col);
        return { parts: [R.mesh(i, tube([[p[0], p[1], p[2] + 0.028], [c[0], c[1] + 0.05, c[2]], [c[0], c[1] + 0.028, c[2]]], 0.0028), 0x5a2320), R.mesh(i, ball([p[0], p[1], p[2] + 0.028], 0.0075), 0x5a2320), hex(0.031, 0.01, 0x7a4a1e, c), hex(0.0235, 0.004, 0xe0a33a, o(0.006)), hex(0.0105, 0.004, 0xf6cf6a, o(0.0085))], at: () => R.world(i, c) }; } },
  ],
};

// 手首の腕輪だけは、骨の場所から毎回向きを合わせる
function wristBand(h, R, s) {
  const g = new T.Group(), mat = (c) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { c: { value: new T.Color(c) } }, vertexShader: 'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: FS });
  const ring = (z, c) => { const m = new T.Mesh(new T.TorusGeometry(0.0265, 0.0047, 10, 32), mat(c)); m.position.z = z; return m; };
  g.add(ring(-0.0055, 0xd8362b), ring(0.0055, 0xe84a3c));
  const knot = new T.Mesh(ball([0.028, 0, 0], 0.0085), mat(0xb8281f)), tail = new T.Mesh(tube([[0.028, 0, 0], [0.043, -0.008, 0.008], [0.048, -0.022, 0.018]], 0.0032), mat(0xd8362b)); g.add(knot, tail);
  for (const m of g.children) m.frustumCulled = false;
  const Z = V(0, 0, 1), d = V(0, 0, 0);
  const update = () => { const hand = h.bone(s + 'Hand'), a = V(hand.x, hand.y, hand.z), elbow = h.bone(s + 'LowerArm'); d.set(elbow.x, elbow.y, elbow.z).sub(a).normalize(); g.position.copy(a).addScaledVector(d, 0.014); g.quaternion.setFromUnitVectors(Z, d); };
  return { parts: [g], at: () => g.position.clone(), update };
}

// かさの手元の松葉は、かさを持つ手の下にまっすぐ下げる
function pineCharm(h) {
  const g = new T.Group(), mat = (c) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { c: { value: new T.Color(c) } }, vertexShader: 'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: FS });
  const add = (geo, c) => { const m = new T.Mesh(geo, mat(c)); m.frustumCulled = false; g.add(m); };
  add(tube([[0, 0, 0], [-0.006, -0.028, 0.002], [-0.008, -0.052, 0.002]], 0.0022), 0xf4f1e8);
  add(tube([[-0.008, -0.056, 0.002], [-0.022, -0.085, 0.004], [-0.029, -0.118, 0.002]], 0.0042), 0x2f8f63);
  add(tube([[-0.008, -0.056, 0.002], [-0.002, -0.088, 0.004], [-0.003, -0.124, 0.002]], 0.0042), 0x3aa876);
  add(ball([-0.008, -0.054, 0.002], 0.0085), 0xe8eef0);
  const update = () => { const a = h.bone('rightHand'); g.position.set(a.x - 0.018, a.y - 0.035, a.z + 0.028); };
  return { parts: [g], at: () => g.position.clone().add(V(0, -0.05, 0)), update };
}

export function build(h, who) {
  const R = rig(h);
  return ITEMS[who].map((it) => { const made = it.wrist ? wristBand(h, R, it.wrist) : it.charm ? pineCharm(h) : it.make(R); if (!made) { console.warn('付ける場所が見つからない', who, it.id); return null; } made.parts.forEach((m) => h.root.add(m)); return made; });
}
