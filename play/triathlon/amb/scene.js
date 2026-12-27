/* 2Dの画面のための環境の音。3Dも座標も要らない。録音と時刻・天気の計算は amb.js
     import { scenery, CREDIT } from '../../amb/scene.js'
     const a = scenery({ dir: 'amb/', on: set.sound })   dir＝ページから見た、このフォルダまでの道
     a.show({ hour: 19, rain: 0, wind: 0.4, sea: 0.6, fire: 1 })   画面が変わる時に1度。書かない所は前のまま。何度呼んでもよい
         hour 0〜24、rain・wet・wind 0〜1、work＝木を打っている、sea・fire・taps＝近さ 0（聞こえない）〜1（すぐそば）、pan＝{ sea: -1〜1 }（左〜右）
     a.sound(true / false)   音のボタン。false の間は、読みこみも計算もしない
     a.lamp()                家に灯がともった時のピアノ。使う画面には CREDIT の1行を必ず出す
     a.off()                 画面を閉じる時
   はじめてさわった時（クリック、キー）に鳴り始め、画面がかくれている間は止まる */
import { ambient } from './amb.js';
export { CREDIT } from './amb.js';

const PLACED = ['sea', 'fire', 'drip', 'taps'], GONE = 1e6;
export function scenery({ dir = 'amb/', on = true, volume = 0.9 } = {}) {
  const w = { hour: 12, rain: 0, wet: 0, wind: 0.4, work: false, sea: 0, fire: 0, drip: 0.6, taps: 0.6, pan: {} }, me = { x: 0, z: 0, fx: 0, fz: -1 };
  let ac = null, a = null, touched = false, timer = 0;
  // 近さ k を、距離に直す：near が 1m なら、大きさは 1 / 距離
  const spot = (kind) => () => { const k = w[kind], d = k > 0.01 ? 1 / k : GONE, p = Math.max(-1, Math.min(1, w.pan[kind] || 0)); return [d * p, -d * Math.sqrt(1 - p * p)]; };
  const tick = () => a.update(me, w);
  function run() {
    const go = on && touched && !document.hidden;
    if (!go) { clearInterval(timer); timer = 0; if (ac && ac.state === 'running') ac.suspend(); return; }
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { on = false; return; } a = ambient(ac, ac.destination, { dir }); a.volume(volume, 0.1); for (const k of PLACED) a.put(k, spot(k), { near: 1, far: 400 }); }
    if (ac.state !== 'running') ac.resume();
    if (!timer) { timer = setInterval(tick, 200); tick(); }
  }
  const touch = () => { touched = true; run(); }, EV = ['pointerdown', 'keydown'];
  for (const e of EV) addEventListener(e, touch, true); document.addEventListener('visibilitychange', run);
  return {
    show(o) { Object.assign(w, o, { pan: { ...w.pan, ...o.pan } }); },
    sound(v) { on = !!v; run(); },
    lamp() { return a && timer ? a.lamp().catch(() => {}) : Promise.resolve(); },
    off() { clearInterval(timer); timer = 0; for (const e of EV) removeEventListener(e, touch, true); document.removeEventListener('visibilitychange', run); if (ac) ac.close(); ac = a = null; on = false; },
    get now() { return { state: ac ? ac.state : 'none', playing: a ? a.now : {} }; }
  };
}
