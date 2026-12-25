import * as THREE from 'three';
import { makeMats, buildHouse, Kit, wx, wz, FLOOR } from './house.js';
import { PLANS } from './plans.js';
import { U } from './indoor.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { Grid, pathLen } from './walk.js';
import { buildLand, buildGarden, makeSky, makeFall, sunAt, skyKey, groundAt, wind, PLACES, SEASON } from './land.js';
export { THREE };
export const DEF = { place: 'sea', season: 'summer', hour: 8, plan: 'd', month: 0, turn: 0, hill: 'none', roofc: 'ibushi', outer: 'shikkui', floor: 'hinoki', cloth: 'linen', solar: false, ceil: 'flat', man: 0, curtain: true, cars: 2, g: { tree: true, veg: true, flowers: true, hedge: true, lights: true } };
const V0 = new THREE.Vector3();
export class World {
  constructor(canvas, lite) {
    this.lite = lite; const R = this.R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = .96; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 1, .06, 3000); this.scene.fog = new THREE.FogExp2('#fff', .00095);
    this.sky = makeSky(); this.scene.add(this.sky); this.skyScene = new THREE.Scene(); this.sky2 = makeSky(); this.sky2.material.uniforms.disc.value = 0; this.sky2.material.toneMapped = false; this.skyScene.add(this.sky2); this.pm = new THREE.PMREMGenerator(R);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; const s = this.sun.shadow; s.mapSize.set(lite ? 2048 : 4096, lite ? 2048 : 4096); Object.assign(s.camera, { left: -19, right: 19, top: 17, bottom: -17, near: 1, far: 120 }); s.bias = -.0002; s.normalBias = .025; s.radius = 2; this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight('#fff', '#998', 1); this.scene.add(this.hemi);
    this.lamps = Array.from({ length: lite ? 4 : 6 }, () => { const l = new THREE.PointLight('#ffc98c', 0, 7.5, 1.7); l.userData.p = 0; this.scene.add(l); return l; });
    this.mats = makeMats(); this.t0 = 0;
  }
  drop(g) { if (!g) return; this.scene.remove(g); g.traverse(o => { if (o.geometry && !o.isInstancedMesh) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); }
  build(S, what = 'all') {
    S.lite = this.lite; const H = (x, z) => groundAt(S.place, x, z);
    if (what === 'all' || what === 'land') { this.drop(this.land); this.land = buildLand(S.place, S.season, S); this.scene.add(this.land); this.drop(this.fall); this.fall = makeFall(S.season); if (this.fall) this.scene.add(this.fall); }
    this.drop(this.house); this.drop(this.garden); const h = this.info = buildHouse(S, this.mats); this.house = new THREE.Group(); this.house.add(h.body, h.roof); this.scene.add(this.house); this.roof = h.roof; this.setRoof(!this.noRoof);
    if (h.mirror) { const m = this.mirror = new Reflector(new THREE.PlaneGeometry(.66, .8), { textureWidth: this.lite ? 384 : 768, textureHeight: this.lite ? 464 : 930, color: '#eef2f2' }); m.applyMatrix4(h.mirror); m.visible = false; const f = new THREE.Mesh(m.geometry, this.mats.mirror); f.applyMatrix4(h.mirror); f.translateZ(-.004); this.house.add(m, f); }
    this.lamps.forEach((l, i) => { const q = h.plan.lamps[i]; l.userData.p = q ? q[3] : 0; if (q) l.position.set(q[0] - 3.75, q[2] + .14, 3.3 - q[1]); });
    const g = buildGarden(S, H, Kit, this.mats, h.plan); this.garden = g.group; this.scene.add(g.group); this.obst = [...h.obst, ...g.obst];
    this.light(S, true);
  }
  setRoof(v) { this.noRoof = !v; if (this.roof) this.roof.visible = v; U.uIn.value = v ? 1 : 0; this.R.shadowMap.needsUpdate = true; }
  light(S, force) {
    const { dir, el, hid } = sunAt(S), k = skyKey(el), night = Math.min(1, Math.max(0, (-el - 1) / 9)), moon = el < -3; const d = moon ? new THREE.Vector3(-.45, .72, .53).normalize() : dir;
    for (const m of [this.sky.material, this.sky2.material]) { const u = m.uniforms; u.zen.value.copy(k.zen); u.hor.value.copy(k.hor); u.sunC.value.copy(k.sun); u.dir.value.copy(d); u.night.value = night; u.cloud.value = S.season === 'winter' ? .55 : .34; }
    this.sun.position.copy(d).multiplyScalar(60); this.sun.color.copy(k.sun); this.sun.intensity = moon ? .5 * Math.min(1, (-el - 3) / 5) : el < -1 || hid ? 0 : k.int * Math.min(1, (el + 1) / 4);
    this.hemi.color.copy(k.zen).lerp(new THREE.Color('#fff'), .78); this.hemi.groundColor.copy(k.hor).lerp(new THREE.Color('#b9a88c'), .6); this.hemi.intensity = 1.12 * k.amb; this.scene.fog.color.copy(k.hor).lerp(k.zen, .1);
    this.scene.environmentIntensity = .74; const on = el < 5 ? Math.min(1, (5 - el) / 5) : 0; this.on = on; this.mats.lamp.emissiveIntensity = on * 3.2; this.lamps.forEach(l => l.intensity = l.userData.p * on * 1.15); if (this.land?.userData.win) this.land.userData.win.emissiveIntensity = on * .8; if (this.fall) this.fall.material.uniforms.li.value = .25 + .75 * Math.min(1, k.amb);
    const key = Math.round(el * 2) + S.season; if (force || key !== this.ek) { this.ek = key; const t = this.pm.fromScene(this.skyScene, .01); this.env?.dispose(); this.env = t; this.scene.environment = t.texture; for (const k in this.mats) { const m = this.mats[k], out = ['outer', 'roof', 'deck', 'stone', 'found', 'solar', 'snow', 'trim'].includes(k); m.envMap = t.texture; m.envMapIntensity = k === 'roof' ? .4 : out ? .74 : ['metal', 'mirror', 'glass'].includes(k) ? 1.1 : k === 'gloss' ? .34 : .3; } }
    U.uWarm.value = moon ? 0 : Math.min(1, Math.max(0, el / 15)); this.R.shadowMap.needsUpdate = true; this.el = el;
  }
  size(w, h, pr) { this.R.setPixelRatio(pr); this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (this.fall) this.fall.material.uniforms.px.value = h * pr / 900 * 1.0; }
  render(dt) { if (this.mirror) this.mirror.visible = this.cam.position.distanceTo(this.mirror.getWorldPosition(V0)) < 3.2; wind.value += dt; this.sky.material.uniforms.t.value += dt; const w = this.land?.userData.water; if (w) { w.offset.x += dt * .02; w.offset.y += dt * .012; } this.R.render(this.scene, this.cam); }
}
if (typeof window !== 'undefined') window.HouseWorld = { World, DEF, THREE, PLACES, SEASON, PLANS, Grid, pathLen, wx, wz, FLOOR, sunAt };
