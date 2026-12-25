// 寄る・引く：どのページでも同じ操作。スクロール、2本指、＋と−のキー。動かしたあとに「もとの距離」が出る（0のキーでも戻る）
//   zoom(canvas, { read, write, min, max })   … read で今の倍率を返し、write で受けとる（小さいほど近い）。なめらかに動かすのは、ここでやる
//   ほかに lim（min と max が場面で変わる時、[min, max] を返す）、home（もとの倍率。なければ、動かす前の倍率）、low・mid（戻るボタンを置く所。canvas の左上から）、on（今は動かしてよいか）、hit(e)（この場所のスクロールを使うか）、pair(a, b)（2本の指を寄せ引きとして読むか）、take(id)（読むと決めた指を、ほかの操作から外す）
//   2本指は、ここだけで読む。ページの側には、1本で回す所だけを残す。文字の所のスクロールには、さわらない
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), yes = () => true, STEP = 0.17;
const CSS = 'position:absolute;z-index:3;transform:translateX(-50%);min-height:44px;padding:0 18px;border:0;border-radius:22px;background:rgb(255 255 255/.92);color:#1d2b3a;font:600 14px/1 system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;box-shadow:0 2px 12px rgb(20 40 70/.22);cursor:pointer;touch-action:manipulation';
export function zoom(el, o) {
  const on = o.on || yes, hit = o.hit || yes, pair = o.pair || yes, take = o.take || (() => {}), P = new Map();
  let to = 0, home = 0, was = 0, raf = 0, last = 0, room = 0.4, seen = 0, d0 = 0, two = null, hide = 0;
  const b = document.createElement('button'); b.type = 'button'; b.textContent = 'もとの距離'; b.hidden = true; b.style.cssText = CSS; el.parentNode.append(b);
  const show = () => { clearTimeout(hide); b.hidden = !home || Math.abs(Math.log(to / home)) < 0.05; if (b.hidden) return; hide = setTimeout(() => { b.hidden = true; }, 5000); const r = el.getBoundingClientRect(), q = (b.offsetParent || document.body).getBoundingClientRect(); b.style.left = r.left - q.left + (o.mid ? o.mid() : r.width / 2) + 'px'; b.style.top = r.top - q.top + (o.low ? o.low() : r.height) - 62 + 'px'; };
  // ページが自分で倍率を変えたら（見る所のボタンなど）、そこを新しい「もと」にする
  const own = () => { const v = o.read(); if (!home || Math.abs(v - was) > 1e-6) { home = o.home || v; to = was = v; } return v; };
  const run = (n) => { raf = 0; const v = o.read(); if (Math.abs(v - was) > 1e-6) { home = 0; b.hidden = true; return; } const dt = Math.min(0.05, (n - last) / 1000 || 0.016), l = Math.log(to / v); last = n; was = Math.abs(l) < 0.002 ? to : v * Math.exp(l * (1 - Math.exp(-dt / 0.09))); o.write(was); was = o.read(); if (was !== to && Math.abs(l) >= 0.002) raf = requestAnimationFrame(run); };
  const go = (v) => { const [a, z] = o.lim ? o.lim() : [o.min, o.max]; to = clamp(v, a, z); show(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(run); } }, by = (k) => { own(); go(to * k); };
  const back = () => { if (!home) return; own(); go(home); b.hidden = true; };
  el.addEventListener('wheel', (e) => { if (!on() || !hit(e)) return; e.preventDefault(); const n = performance.now(), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); room = Math.min(0.4, room + (n - seen) * 0.0032); seen = n; const l = clamp(clamp(d, -100, 100) * (e.ctrlKey ? 0.01 : STEP / 100), -room, room); room -= Math.abs(l); if (l) by(Math.exp(l)); }, { passive: false });
  el.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || !on()) return; P.set(e.pointerId, { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now() }); if (two) return; const c = P.get(e.pointerId); for (const a of P.values()) if (a !== c && pair(a, c)) { two = [a, c]; d0 = 0; take(a.id); take(c.id); break; } });
  el.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY; if (!two || !two.includes(p)) return; const d = Math.max(24, Math.hypot(two[0].x - two[1].x, two[0].y - two[1].y)); if (d0 && on()) by(d0 / d); d0 = d; });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, (e) => { const p = P.get(e.pointerId); P.delete(e.pointerId); if (two && two.includes(p)) two = null; });
  addEventListener('keydown', (e) => { if (!on() || e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest('input,textarea,select'))) return; const k = e.key; if (k === '0') back(); else if (k === '+' || k === '=' || k === ';') by(Math.exp(-STEP)); else if (k === '-') by(Math.exp(STEP)); });
  b.addEventListener('click', () => { back(); b.blur(); });
  return { by, back, get two() { return !!two; }, rest() { clearTimeout(hide); b.hidden = true; home = 0; } }; // rest：場面が変わった時。今の倍率を、新しい「もと」として見直す
}
