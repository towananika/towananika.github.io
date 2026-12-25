// 家（平屋、3つの間取り）。座標は間取りのまま：x = 東へ、n = 北へ（メートル）
// 間取りの正本は plans.js。ここは、かべ・屋根・家具を組み立てるところ
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tex, rng, floorAO, wallAO } from './tex.js';
import { PLANS } from './plans.js';
import * as F from './furniture.js';
import { hook, bake } from './indoor.js';

export const FLOOR = .14;
export const wx = x => x - 3.75, wz = n => 3.3 - n;
const T = .16;                       // 屋根の厚み
const C = new THREE.Color();

export const OUTER = { shikkui: ['しっくい', 'plaster', '#f3f0e8', 2.4, '少しざらっとした白いかべ'], cedar: ['杉の板', 'boards', '#c29a70', 1.5, 'やわらかく、日にあたると銀色に変わる'], sumi: ['焼いた杉', 'boards', '#4a4745', 1.5, '表面を焼いて、虫と水に強くした板'], sand: ['土かべ', 'plaster', '#d9c9ae', 2.4, '砂のつぶが残る、落ちついた色'] };
export const ROOFC = { ibushi: ['いぶし瓦', 'tile', '#a9adb0', 1.8, '重いけれど長くもつ'], ash: ['灰の金属', 'seam', '#8d9396', 1.8, '軽くて、手入れが少ない'], navy: ['紺の金属', 'seam', '#4a5768', 1.8, '軽くて、空の色に近い'], sod: ['草の屋根', 'sod', '#98ab72', 2.2, '夏は涼しいが、水やりと草の手入れがいる'] };
export const INNER = { white: ['白', '#f8f5ee'] };
export const FLOORS = { hinoki: ['ひのきの板', 'floor', '#e3c79c', 1.6, '塗らない木。足のうらに、あたたかくさらっと'], oak: ['ならの板', 'floor', '#cfa878', 1.6, 'かたくて傷に強い。油でしあげる'], tatami: ['たたみ', 'tatami', '#cfcb9a', 1.8, 'やわらかい。寝ころべるが、ロボットの車輪で傷みやすい'], stone: ['石', 'stone', '#cfcbc1', 1.8, '日ざしの熱をためる。足もとは冷たい'] };
export const FRAME = { wood: ['木', '#bd9a6e'] };
export const CLOTH = { linen: ['生成りの麻', '#e6dcc6', 'しゃりっとして、汗をすう'], cotton: ['藍の木綿', '#4f6885', '洗うほどやわらかい'], wool: ['灰の羊毛', '#a5a6a2', '冬にあたたかい'], moss: ['苔色の麻', '#8b9874', 'しゃりっとして、目に静か'] };

// ---- 屋根の1面。poly = [[x, n]…]、h = 高さの式（かべの上の線も同じ式から作る） ----
function slab(poly, h, t, lift = 0) {
  const P = poly.map(([x, n]) => new THREE.Vector3(wx(x), h(x, n) + FLOOR + lift, wz(n)));
  let tri = THREE.ShapeUtils.triangulateShape(poly.map(p => new THREE.Vector2(...p)), []);
  const nr = new THREE.Vector3().crossVectors(P[tri[0][1]].clone().sub(P[tri[0][0]]), P[tri[0][2]].clone().sub(P[tri[0][0]])).normalize(); if (nr.y < 0) { tri = tri.map(([a, b, c]) => [a, c, b]); nr.negate(); }
  const u = new THREE.Vector3(0, 1, 0).cross(nr); if (u.length() < .01) u.set(1, 0, 0); u.normalize(); const v = nr.clone().cross(u), up = P.map(p => p.clone().setY(p.y + t));
  const mk = (Q, T, N) => { const g = new THREE.BufferGeometry(), a = [], b = [], c = []; for (const f of T) for (const i of f) { const q = Q[i]; a.push(q.x, q.y, q.z); b.push(N.x, N.y, N.z); c.push(q.dot(u), q.dot(v)); } g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(c, 2)); return g; };
  const ccw = THREE.ShapeUtils.area(poly.map(p => new THREE.Vector2(...p))) > 0, side = []; for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length, q = ccw ? [P[i], P[j], up[j], up[i]] : [P[j], P[i], up[i], up[j]], N = new THREE.Vector3().crossVectors(q[1].clone().sub(q[0]), q[2].clone().sub(q[0])).normalize(); side.push(mk(q, [[0, 1, 2], [0, 2, 3]], N)); }
  return [mk(up, tri, nr), mk(P, tri.map(([a, b, c]) => [a, c, b]), nr.clone().negate()), mergeGeometries(side)];
}

export function makeMats() {
  const S = (o) => new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0, ...o });
  const ao = wallAO();
  const m = {
    outer: S(), inner: S({ aoMap: ao, roughness: .95 }), roof: S({ roughness: .7 }), ceil: S({ map: tex('ceil', 1.5), color: '#ecdcc0', aoMap: flat(.8) }), trim: S({ color: '#6d5846' }),
    floor: S({ roughness: .55 }), wet: S({ map: tex('stone', 1.6), color: '#d9dcd8', roughness: .4 }), frame: S({ roughness: .5 }),
    vc: S({ vertexColors: true, aoMap: flat(.8) }), wood: S({ vertexColors: true, map: tex('wood', 1.1), roughness: .6, aoMap: flat(.8) }), cloth: S({ vertexColors: true, map: tex('cloth', .5), roughness: 1, aoMap: flat(.82) }),
    metal: S({ color: '#c9ccce', metalness: .85, roughness: .32 }), mirror: S({ color: '#ffffff', metalness: 1, roughness: .03 }), gloss: S({ vertexColors: true, roughness: .22 }),
    lamp: S({ color: '#fff3dc', emissive: '#ffcf8a', emissiveIntensity: 0 }),
    glass: new THREE.MeshStandardMaterial({ color: '#dfeef0', transparent: true, opacity: .14, roughness: .03, metalness: 0, envMapIntensity: 1.6, depthWrite: false }),
    curtain: new THREE.MeshStandardMaterial({ color: '#fbf8f1', transparent: true, opacity: .82, roughness: 1, side: THREE.DoubleSide }),
    deck: S({ map: tex('deck', 1.2), color: '#b7997a', roughness: .75 }), stone: S({ map: tex('stone', 1.9), color: '#c3bfb4' }), found: S({ map: tex('plaster', 2), color: '#a9a8a2' }),
    ghost: new THREE.MeshStandardMaterial({ color: '#5f7a72', roughness: 1, transparent: true, opacity: .5 }),
    solar: S({ color: '#1b2b45', roughness: .18, metalness: .3 }), snow: S({ color: '#f6f9fc', roughness: .95 }),
  };
  for (const k of ['inner', 'ceil', 'floor', 'wet', 'frame', 'vc', 'wood', 'cloth', 'metal', 'gloss']) hook(m[k]);
  return m;
}
function flat(v) { const t = new THREE.DataTexture(new Uint8Array([v * 255, v * 255, v * 255, 255]), 1, 1); t.channel = 1; t.needsUpdate = true; return t; }

export class Kit {   // 部品をためて、材料ごとに1つにまとめる
  constructor(mats) { this.mats = mats; this.g = {}; this.obst = []; this.fur = []; this.T = null; }
  // 家具を置く：k は90度ずつの向き（0 = 北のかべに背、1 = 西、2 = 南、3 = 東）
  at(x, n, k, f, m = 1) { const o = this.T; this.T = { x, n, k, m }; f(this); this.T = o; return this; }
  p(x, n) { const t = this.T; if (!t) return [x, n]; x *= t.m; const [a, b] = [[x, n], [-n, x], [-x, -n], [n, -x]][t.k]; return [t.x + a, t.n + b]; }
  M(x, n, y, o) { const [a, b] = this.p(x, n), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)); if (this.T) q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.T.k * Math.PI / 2)); return new THREE.Matrix4().compose(new THREE.Vector3(wx(a), (o.abs ? 0 : FLOOR) + y, wz(b)), q, new THREE.Vector3(1, o.sy || 1, 1)); }
  add(geo, mat, matrix, color) {
    if (geo.index) geo = geo.toNonIndexed(); else geo = geo.clone();
    if (matrix) geo.applyMatrix4(matrix);
    const n = geo.attributes.position.count;
    if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!geo.attributes.uv1) { const p = geo.attributes.position, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = .5; a[i * 2 + 1] = (p.getY(i) - FLOOR) / 3.2; } geo.setAttribute('uv1', new THREE.BufferAttribute(a, 2)); }
    if (!geo.attributes.color) { const c = new Float32Array(n * 3); C.set(color || '#fff'); for (let i = 0; i < n; i++) c.set([C.r, C.g, C.b], i * 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv', 'uv1', 'color'].includes(k)) geo.deleteAttribute(k);
    geo.morphAttributes = {}; (this.g[mat] ||= []).push(geo);
  }
  // 箱。中心 (x, n)、床からの高さ y0
  box(x, n, w, d, h, y0, mat, color, o = {}) { const r = o.r || 0, geo = r ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d); boxUV(geo); this.add(geo, mat, this.M(x, n, y0 + h / 2, o), color); if (o.solid) this.solid(x - w / 2, n - d / 2, x + w / 2, n + d / 2); }
  cyl(x, n, r0, r1, h, y0, mat, color, o = {}) { this.add(new THREE.CylinderGeometry(r1, r0, h, o.seg || 20, 1, !!o.open), mat, this.M(x, n, y0 + h / 2, o), color); if (o.solid) this.solid(x - r0, n - r0, x + r0, n + r0); }
  ball(x, n, r, y, mat, color, sy = 1) { this.add(new THREE.SphereGeometry(r, 18, 12), mat, this.M(x, n, y, { sy }), color); }
  solid(a, b, c, d) { const [p, q] = this.p(a, b), [r, s] = this.p(c, d), x0 = Math.min(p, r), x1 = Math.max(p, r), n0 = Math.min(q, s), n1 = Math.max(q, s); this.fur.push([x0, n0, x1, n1]); this.obst.push([wx(x0), wz(n1), wx(x1), wz(n0)]); }
  build() { const G = new THREE.Group(); for (const k in this.g) { const me = new THREE.Mesh(mergeGeometries(this.g[k]), this.mats[k]); me.castShadow = !['glass', 'curtain', 'lamp'].includes(k); me.receiveShadow = k !== 'glass'; if (k === 'ghost') me.castShadow = true; if (k === 'glass') me.renderOrder = 5; me.name = k; G.add(me); } return G; }
}
function boxUV(geo) { const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); if (ay >= ax && ay >= az) uv.setXY(i, p.getX(i), p.getZ(i)); else if (ax >= az) uv.setXY(i, p.getZ(i), p.getY(i)); else uv.setXY(i, p.getX(i), p.getY(i)); } }

// かべ。(x0,n0)→(x1,n1)。外がわは進む向きの右。open = [{a,b,z0,z1}]
function wallGeo(x0, n0, x1, n1, open, top, z0, z1, ext = 0) {
  const L = Math.hypot(x1 - x0, n1 - n0), s = new THREE.Shape(), at = t => top(x0 + (x1 - x0) * t / L, n0 + (n1 - n0) * t / L);
  s.moveTo(0, 0); s.lineTo(L + ext, 0); const N = Math.ceil(L / .15); if (ext) s.lineTo(L + ext, at(L)); for (let i = N; i >= 0; i--) s.lineTo(i / N * L, at(i / N * L));
  for (const o of open) { const h = new THREE.Path(), a = Math.max(.01, o.a), b = Math.min(L - .01, o.b), y0 = Math.max(.003, o.z0), y1 = Math.min(o.z1, Math.min(at(a), at(b)) - .06); h.moveTo(a, y0); h.lineTo(a, y1); h.lineTo(b, y1); h.lineTo(b, y0); s.holes.push(h); o.y1 = y1; }
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, z0);
  return g;
}
function wallMat(x0, n0, x1, n1) { const dx = x1 - x0, dz = -(n1 - n0); return new THREE.Matrix4().makeRotationY(Math.atan2(-dz, dx)).setPosition(wx(x0), FLOOR, wz(n0)); }

let lastBake = null;
export function buildHouse(S, mats) {
  const P = PLANS[S.plan], K = new Kit(mats), R = new Kit(mats), r = rng(11), snow = S.season === 'winter';
  const [, ot, oc, os] = OUTER[S.outer], [, rt, rc, rs] = ROOFC[S.roofc], [, ft, fc, fs] = FLOORS[S.floor], cl = CLOTH[S.cloth][1];
  mats.outer.map = tex(ot, os); mats.outer.bumpMap = ot === 'plaster' ? null : tex(ot, os); mats.outer.bumpScale = 1.2; mats.outer.color.set(oc);
  mats.roof.map = tex(rt, rs); mats.roof.bumpMap = tex(rt, rs); mats.roof.bumpScale = rt === 'tile' ? 3 : 1; mats.roof.color.set(rc); mats.roof.metalness = rt === 'seam' ? .3 : 0; mats.roof.roughness = rt === 'seam' ? .5 : .88;
  mats.inner.color.set(INNER.white[1]); mats.floor.map = tex(ft, fs); mats.floor.color.set(fc); mats.floor.roughness = ft === 'tatami' ? .95 : .62; mats.frame.color.set(FRAME.wood[1]);
  for (const k of ['outer', 'roof', 'floor']) mats[k].needsUpdate = true;
  const walls = [], copy = o => o.map(q => ({ ...q }));
  for (const w of P.ext) { const o = copy(w.o || []), m = wallMat(...w.p), q = { p: w.p, o }; K.add(wallGeo(...w.p, o, w.h, 0, .1, w.noext ? 0 : .1), 'outer', m); K.add(wallGeo(...w.p, o, w.h, -.08, 0), 'inner', m); for (const e of o) opening(K, m, e, cl, S); addObst(K, q, walls, .1); }
  for (const w of P.inn) {
    const o = copy(w.o || []), m = wallMat(...w.p); K.add(wallGeo(...w.p, o, w.h, -.05, .05), 'inner', m); addObst(K, { p: w.p, o }, walls, .05);
    for (const e of o) { const c = '#d3b58c', h = e.y1; for (const [a, b, y0, y1] of [[e.a - .03, e.a + .02, 0, h], [e.b - .02, e.b + .03, 0, h], [e.a - .03, e.b + .03, h - .02, h + .03]]) local(K, m, (a + b) / 2, (y0 + y1) / 2, 0, b - a, y1 - y0, .13, 'wood', c); if (e.door) { const s = e.door, L = e.b - e.a; local(K, m, s > 0 ? e.b + L / 2 - .06 : e.a - L / 2 + .06, h / 2, .075 * (e.side || 1), L - .02, h - .02, .035, 'wood', '#e0c7a2'); } }
  }
  const [bx, bn, bw, bd] = P.box;
  for (const [x0, n0, w, d, wet] of P.floors) { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(wx(x0 + w / 2), FLOOR, wz(n0 + d / 2)); const p = g.attributes.position, uv = [], u1 = []; for (let i = 0; i < 4; i++) { const x = p.getX(i) + 3.75, n = 3.3 - p.getZ(i); uv.push(x, n); u1.push((x - bx) / bw, (n - bn) / bd); } g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('uv1', new THREE.Float32BufferAttribute(u1, 2)); K.add(g, wet ? 'wet' : 'floor'); }
  for (const [x0, n0, w, d] of P.found) K.box(x0 + w / 2, n0 + d / 2, w + .22, d + .22, FLOOR + .3, -.305 - FLOOR, 'found');
  P.furnish(K, F, { cl, r, S });
  if (P.main && S.ceil !== 'slope') { // 見なれた、平らな白い天井と四角い灯り
    R.box(bx + bw / 2, bn + bd / 2, bw - .1, bd - .1, .02, P.flat, 'vc', '#fbfaf6'); for (const [x, n, w] of P.tops) { R.box(x, n, w, w, .05, P.flat - .05, 'vc', '#ffffff', { r: .02 }); R.box(x, n, w + .03, w + .03, .015, P.flat - .015, 'vc', '#e3e2dc'); R.cyl(x + w / 2 + .35, n, .055, .055, .035, P.flat - .035, 'vc', '#f4f4f0', { seg: 28 }); }
  }
  for (const f of P.roof) { const [u, d, s] = slab(f.p, f.h, T); R.add(u, 'roof'); R.add(d, 'ceil'); R.add(s, 'trim'); if (snow) { const [a, , c] = slab(f.p, f.h, .07, T); R.add(a, 'snow'); R.add(c, 'snow'); } }
  for (const [x0, n0, x1, n1, y] of P.ridge) { const ew = n0 === n1; R.box((x0 + x1) / 2, (n0 + n1) / 2, ew ? x1 - x0 : .3, ew ? .3 : n1 - n0, .09, y + T - .03 + (snow ? .06 : 0), snow ? 'snow' : 'roof', null, { r: .035 }); }
  if (S.solar) { const [sx, sn, c] = P.solar, h = P.roof[0].h, sl = Math.atan(h(sx, sn + 1) - h(sx, sn)); for (let i = 0; i < c; i++) { const x = sx + i * 1.1, m = new THREE.Matrix4().compose(new THREE.Vector3(wx(x), FLOOR + h(x, sn) + T + .09, wz(sn)), new THREE.Quaternion().setFromEuler(new THREE.Euler(sl, 0, 0)), new THREE.Vector3(1, 1, 1)); const g = new THREE.BoxGeometry(1.05, .04, 1.5); R.add(g, 'solar', m); for (const q of [-.26, .26]) R.add(new THREE.BoxGeometry(.01, .044, 1.5), 'metal', m.clone().multiply(new THREE.Matrix4().makeTranslation(q, 0, 0))); } }
  for (const [x0, n0, x1, n1] of P.deck) { K.box((x0 + x1) / 2, (n0 + n1) / 2, x1 - x0, n1 - n0, FLOOR + .08, -.1, 'deck'); }
  if (lastBake !== S.plan) { bake(P); lastBake = S.plan; }
  const ao = floorAO(bx, bn, bw, bd, walls, K.fur); mats.floor.aoMap = ao; mats.wet.aoMap = ao; mats.floor.needsUpdate = mats.wet.needsUpdate = true;
  const body = K.build(), roof = R.build(); roof.children.forEach(m => { if (m.name === 'ceil') m.castShadow = false; });
  return { body, roof, obst: K.obst, plan: P, walls, mirror: K.mirror };
}
function addObst(K, w, walls, t) { const [x0, n0, x1, n1] = w.p, L = Math.hypot(x1 - x0, n1 - n0), ux = (x1 - x0) / L, un = (n1 - n0) / L; const gaps = w.o.filter(o => o.z0 < .1).map(o => o.t === 'slide' ? [o.a + .06, o.a + Math.min(1.05, (o.b - o.a) / 2)] : [o.a, o.b]).sort((a, b) => a[0] - b[0]); let s = 0; const seg = (a, b) => { if (b - a < .02) return; const X = [x0 + ux * a, x0 + ux * b].sort((p, q) => p - q), N = [n0 + un * a, n0 + un * b].sort((p, q) => p - q); const q = [X[0] - (ux ? 0 : t), N[0] - (un ? 0 : t), X[1] + (ux ? 0 : t), N[1] + (un ? 0 : t)]; walls.push(q); K.obst.push([wx(q[0]), wz(q[3]), wx(q[2]), wz(q[1])]); }; for (const [a, b] of gaps) { seg(s, a); s = b; } seg(s, L); }
function local(K, m, cx, cy, cz, w, h, d, mat, color, ry = 0) { const g = new THREE.BoxGeometry(w, h, d); boxUV(g); K.add(g, mat, m.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(cx, cy, cz)), color); }
function opening(K, m, o, cl, S) {
  const { a, b, y1 } = o, y0 = o.z0 < .1 ? 0 : o.z0, w = b - a, f = .055, D = .15;
  local(K, m, a + f / 2, (y0 + y1) / 2, .02, f, y1 - y0, D, 'frame'); local(K, m, b - f / 2, (y0 + y1) / 2, .02, f, y1 - y0, D, 'frame'); local(K, m, (a + b) / 2, y1 - f / 2, .02, w, f, D, 'frame');
  if (o.t === 'entry') { // 引き戸（開けたまま）と小さい屋根
    local(K, m, b + .4, 1.05, .13, .86, 2.08, .045, 'wood', '#a5774c'); for (let i = 0; i < 6; i++) local(K, m, b + .08 + i * .13, 1.05, .158, .012, 2.0, .01, 'wood', '#7d5836'); local(K, m, b + .06, 1.05, .165, .03, .5, .03, 'metal'); local(K, m, (a + b) / 2 + .35, 2.32, .55, 2.3, .07, 1.0, 'trim'); local(K, m, (a + b) / 2, .06, .62, 1.5, .1, .95, 'stone'); return;
  }
  local(K, m, (a + b) / 2, y0 + f / 2 - (y0 ? 0 : .03), .02, w, f, D, 'frame'); if (y0) local(K, m, (a + b) / 2, y0 - .015, .09, w + .08, .03, .14, 'frame');
  const n = Math.max(1, Math.round(w / (o.t === 'slide' ? 1.0 : .95))), pw = (w - 2 * f) / n; 
  
  for (let i = 0; i < n; i++) {
    let x0 = a + f + i * pw, z = .0; if (o.t === 'slide' && y0 === 0 && i === 0) { x0 += pw * .93; z = .045; }     // 左の戸は開いている
    const cx = x0 + pw / 2; for (const q of [x0 + .02, x0 + pw - .02]) local(K, m, q, (y0 + y1) / 2, z, .042, y1 - y0 - .08, .04, 'frame'); for (const q of [y0 + .05, y1 - .075]) local(K, m, cx, q, z, pw, .05, .04, 'frame');
    const g = new THREE.PlaneGeometry(pw - .06, y1 - y0 - .14); K.add(g, 'glass', m.clone().multiply(new THREE.Matrix4().makeTranslation(cx, (y0 + y1) / 2, z)));
  }
  if (o.c && S.curtain) for (const s of [-1, 1]) { // カーテン
    const cw = .3, g = new THREE.PlaneGeometry(cw, y1 - y0 + .3, 24, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 62) * .028); g.computeVertexNormals(); K.add(g, 'curtain', m.clone().multiply(new THREE.Matrix4().makeTranslation(s < 0 ? a + .02 : b - .02, (y0 + y1) / 2 - .06, -.16)));
    if (s > 0) local(K, m, (a + b) / 2, y1 + .1, -.16, w + .5, .02, .02, 'metal');
  }
}

