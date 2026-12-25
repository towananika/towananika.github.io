// 始まりの土地の3D：マップ担当の部品（grow/）を、歩ける世界の絵にする。view.js が、w.grow のある世界で map/scene.js の stage の代わりに使う
// w.grow(dt)＝街の今のようす W（形は grow/town.js の頭）。返すたびに時間が進む
'use strict';
import * as T from 'three';
import { uniforms as U } from './draw.js';
import { AIR, heaven, light, rain, weather } from './grow/weather.js';
import { part, town } from './grow/town.js';

export const FAR = 2600;
// いまの街のようすを1行で。変わった時だけ画面に出す
function note(W) {
  const s = W.site, x = s ? part(s) : 0, got = s ? s.of.haul - s.haul : 0;
  if (!s) return !W.built.length ? '海と丘とがれき。火のまわりに5人' : U.uDay.value < 0.5 ? '家に灯がともった' : '最初の家が建った';
  if (x < 0.3) return got < s.need.wood ? 'みんなで、木を運んでいる' : got < s.need.wood + s.need.stone ? 'みんなで、石を運んでいる' : 'みんなで、ガラスを運んでいる';
  return x < 0.55 ? '土台と柱を立てている' : x < 0.85 ? '壁をつくっている' : '屋根をのせている';
}
export function growStage(w) {
  const B = town(), root = new T.Group(), drops = rain(); root.add(heaven(), drops, B.root); let sun = 0, wait = 0, dirty = true, walls = '', lit = -1;
  const st = { root, fixed: B.fixed, again: false, // again＝動かない物の影を描き直す合図
    tick(t, dt) {
      const W = w.grow(dt), h = (W.hour + 9) % 24, air = weather(W.hour), s = W.site; U.uT.value = t; light(h, air); drops.visible = AIR.uRain.value > 0.01;
      if (B.set(W, t)) { dirty = true; const L = B.solids(W), k = JSON.stringify(L); if (k !== walls) { walls = k; w.P.walls = L; } } B.tick(W, h, t);
      const d = Math.round(U.uSun.value.x * 1e4); wait -= dt; st.again = d !== sun || (dirty && wait <= 0); if (st.again) { sun = d; dirty = false; wait = 0.5; }
      Object.assign(w.amb.now, { hour: h, rain: air.rain, wet: air.wet, wind: 0.3 + air.cloud * 0.35, work: !!s && s.haul <= 0 && h >= 9 && h < 23 });
      w.note = note(W); if (lit >= 0 && W.built.length > lit) w.amb.lit = true; lit = W.built.length;
    },
    foot() {}, dispose() { root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); root.removeFromParent(); } };
  return st;
}
