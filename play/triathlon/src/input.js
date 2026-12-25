// 操作：キー（WASD・矢印・スペース）、マウスで見まわす、スマホは左で動く・右で見まわす・ボタン1つ
'use strict';
const KEYS = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', KeyQ: 'q', KeyE: 'e', ShiftLeft: 'slow', ShiftRight: 'slow', Space: 'act' };
export function input(o) {
  const key = {}, st = { x: 0, y: 0 }, P = new Map(); let sid = null, act = 0;
  const off = (e) => { P.delete(e.pointerId); if (sid === e.pointerId) { sid = null; st.x = st.y = 0; o.stick.hidden = true; } }, cv = o.canvas, knob = o.stick.firstElementChild;
  cv.addEventListener('pointerdown', (e) => { if (!o.on()) return; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 取れなくても動く */ } P.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType !== 'mouse' && sid === null && e.clientX < innerWidth / 2) { sid = e.pointerId; st.o = [e.clientX, e.clientY]; o.stick.style.left = e.clientX + 'px'; o.stick.style.top = e.clientY + 'px'; knob.style.transform = ''; o.stick.hidden = false; } });
  cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; if (e.pointerId === sid) { let x = (e.clientX - st.o[0]) / 52, y = (e.clientY - st.o[1]) / 52; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } st.x = x; st.y = -y; knob.style.transform = `translate(${x * 40}px,${y * 40}px)`; } else { const k = 3.4 / Math.min(innerWidth, 800); o.look(-(e.clientX - p[0]) * k, (e.clientY - p[1]) * k * 0.7); } P.set(e.pointerId, [e.clientX, e.clientY]); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, off);
  for (const [n, v] of [['pointerdown', 1], ['pointerup', 0], ['pointercancel', 0], ['pointerleave', 0]]) o.button.addEventListener(n, (e) => { act = v; e.preventDefault(); }); o.button.addEventListener('contextmenu', (e) => e.preventDefault());
  for (const n of ['touchstart', 'touchmove']) cv.addEventListener(n, (e) => { if (o.on()) e.preventDefault(); }, { passive: false }); // 引いた直後にボタンを押しても、click が届くように
  addEventListener('keydown', (e) => { if (!o.on() || e.ctrlKey || e.metaKey || e.altKey) return; const k = KEYS[e.code]; if (!k || (k === 'act' && e.target.closest && e.target.closest('button'))) return; key[k] = 1; e.preventDefault(); }); addEventListener('keyup', (e) => { const k = KEYS[e.code]; if (k) key[k] = 0; });
  const calm = () => { for (const k in key) key[k] = 0; act = 0; for (const id of [...P.keys()]) off({ pointerId: id }); }; addEventListener('blur', calm); document.addEventListener('visibilitychange', calm);
  // x 右、y 前（長さ 0〜1）、up 上下（泳ぐ時）、turn 見まわす、hold ボタン
  return { calm, key, st, drop: (id) => off({ pointerId: id }), read() { let x = st.x + (key.d ? 1 : 0) - (key.a ? 1 : 0), y = st.y + (key.w ? 1 : 0) - (key.s ? 1 : 0); let l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; l = 1; } if (l < 0.12) x = y = 0; const m = key.slow ? 0.3 : 1; return { x: x * m, y: y * m, qe: (key.e ? 1 : 0) - (key.q ? 1 : 0), hold: !!(key.act || act) }; } };
}
