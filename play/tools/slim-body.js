// 見本の体（sample.vrm）から、ゲームで使わないものを外して body.vrm を作る：もとの髪・使わない表情・法線などの絵・髪のゆれ骨の設定。
// 使い方：node play/tools/slim-body.js   表情を新しく使う時は KEEP に足して、もう一度作る。
'use strict';
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light/run/chara/');
const KEEP = ['ALL_Neutral', 'ALL_Joy', 'ALL_Sorrow', 'BRW_Angry', 'BRW_Fun', 'BRW_Joy', 'BRW_Sorrow', 'BRW_Surprised', 'EYE_Close', 'EYE_Fun', 'EYE_Joy', 'EYE_Sorrow', 'MTH_Fun', 'MTH_Joy', 'MTH_Sorrow', 'MTH_Down', 'MTH_Small', 'MTH_A', 'MTH_U', 'MTH_O'], EXPR = ['happy', 'sad', 'blink', 'aa'];
const b = fs.readFileSync(dir + 'sample.vrm'), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString()), bin = b.subarray(28 + n);
const V = j.extensions.VRMC_vrm, hairNode = j.nodes.findIndex((q) => q.name === 'Hair' && q.mesh != null), hairMesh = j.nodes[hairNode].mesh, hairMat = j.meshes[hairMesh].primitives[0].material;
// もとの髪：形だけ外す（骨の並びは変えない）
delete j.nodes[hairNode].mesh; delete j.nodes[hairNode].skin;
j.meshes[hairMesh] = null; V.firstPerson.meshAnnotations = V.firstPerson.meshAnnotations.filter((q) => q.node !== hairNode);
// 表情
const names = j.meshes.find((m) => m && m.extras && m.extras.targetNames.length).extras.targetNames, keep = names.map((s, i) => [s.replace('Face_Blendshape.Fcl_', ''), i]).filter(([s]) => KEEP.includes(s)).map(([, i]) => i);
if (keep.length !== KEEP.length) throw new Error('表情の名前がちがう');
for (const m of j.meshes) if (m) { if (m.extras && m.extras.targetNames.length) m.extras.targetNames = keep.map((i) => names[i]); if (m.weights) m.weights = keep.map((i) => m.weights[i]); for (const p of m.primitives) { if (p.targets) p.targets = keep.map((i) => p.targets[i]); if (p.extras && p.extras.targetNames) p.extras.targetNames = keep.map((i) => names[i]); } }
for (const k in V.expressions.preset) { const e = V.expressions.preset[k]; if (!EXPR.includes(k)) { delete V.expressions.preset[k]; continue; } for (const t of e.morphTargetBinds) t.index = keep.indexOf(t.index); }
// 絵：法線・光沢などは、cast-src.js の paint() がどれも外す
for (const m of j.materials) { delete m.normalTexture; delete m.emissiveTexture; const t = m.extensions && m.extensions.VRMC_materials_mtoon; if (t) for (const k of ['shadingShiftTexture', 'matcapTexture', 'rimMultiplyTexture']) delete t[k]; }
delete V.meta.thumbnailImage; { const s = j.extensions.VRMC_springBone; s.springs = s.springs.filter((q) => q.joints.every((x) => !/Hair|Bust/.test(j.nodes[x.node].name))); } // 髪は cast-src.js が計算でゆらす。そでとすそのゆれ骨だけ残す
// 使っているものだけに、番号をつけ直す
const pack = (list, walk) => { const map = new Map(), out = []; walk((i) => { if (!map.has(i)) { map.set(i, out.length); out.push(list[i]); } return map.get(i); }); return out; };
j.nodes.forEach((q) => { if (q.mesh > hairMesh) q.mesh--; }); j.meshes.splice(hairMesh, 1);
for (const m of j.meshes) for (const p of m.primitives) if (p.material > hairMat) p.material--; j.materials.splice(hairMat, 1);
j.skins = pack(j.skins, (f) => j.nodes.forEach((q) => { if (q.skin != null) q.skin = f(q.skin); }));
j.textures = pack(j.textures, (f) => { const go = (o) => { for (const k in o) if (o[k] && typeof o[k] === 'object') { if (/Texture$/.test(k) && o[k].index != null) o[k].index = f(o[k].index); else go(o[k]); } }; j.materials.forEach(go); });
j.images = pack(j.images, (f) => j.textures.forEach((t) => { if (t.source != null) t.source = f(t.source); for (const k in t.extensions || {}) if (t.extensions[k].source != null) t.extensions[k].source = f(t.extensions[k].source); }));
const ixs = new Set(); j.accessors = pack(j.accessors, (f) => { for (const m of j.meshes) for (const p of m.primitives) { p.indices = f(p.indices); ixs.add(p.indices); for (const k in p.attributes) p.attributes[k] = f(p.attributes[k]); for (const t of p.targets || []) for (const k in t) t[k] = f(t[k]); } j.skins.forEach((s) => { s.inverseBindMatrices = f(s.inverseBindMatrices); }); });
const views = [], add = (buf, o) => { views.push(Object.assign({}, o, { buf })); return views.length - 1; }, seen = new Map(), view = (i) => { if (!seen.has(i)) { const v = j.bufferViews[i]; seen.set(i, add(bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), v)); } return seen.get(i); };
const small = (a, o, cnt) => { const v = j.bufferViews[o.bufferView], at = (v.byteOffset || 0) + (o.byteOffset || 0), u = Buffer.alloc(cnt * 2); for (let i = 0; i < cnt; i++) { const x = bin.readUInt32LE(at + i * 4); if (x > 65535) throw new Error('点が多すぎる'); u.writeUInt16LE(x, i * 2); } o.componentType = 5123; delete o.byteOffset; o.bufferView = add(u, v.target ? { target: v.target } : {}); }; // 番号は2バイトで足りる
j.accessors.forEach((a, i) => { if (ixs.has(i) && a.componentType === 5125) small(a, a, a.count); else if (a.bufferView != null) a.bufferView = view(a.bufferView); if (a.sparse) { if (a.sparse.indices.componentType === 5125) small(a, a.sparse.indices, a.sparse.count); else a.sparse.indices.bufferView = view(a.sparse.indices.bufferView); a.sparse.values.bufferView = view(a.sparse.values.bufferView); } });
j.images.forEach((m) => { m.bufferView = view(m.bufferView); });
let off = 0; const parts = []; j.bufferViews = views.map((v) => { const { buf, ...o } = v, pad = (4 - buf.length % 4) % 4; parts.push(buf, Buffer.alloc(pad)); o.buffer = 0; o.byteOffset = off; o.byteLength = buf.length; off += buf.length + pad; return o; }); j.buffers = [{ byteLength: off }];
let t = Buffer.from(JSON.stringify(j)); t = Buffer.concat([t, Buffer.alloc((4 - t.length % 4) % 4, 32)]); const head = Buffer.alloc(20), h2 = Buffer.alloc(8); head.write('glTF'); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + t.length + off, 8); head.writeUInt32LE(t.length, 12); head.write('JSON', 16); h2.writeUInt32LE(off, 0); h2.write('BIN\0', 4);
const out = Buffer.concat([head, t, h2, ...parts]); fs.writeFileSync(dir + 'body.vrm', out); console.log(`sample.vrm ${b.length} → body.vrm ${out.length} バイト（圧縮すると ${require('zlib').gzipSync(out, { level: 9 }).length}）`);
