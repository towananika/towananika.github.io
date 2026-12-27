// 2Dの1場面（scene.html）：1枚の背景、立ち絵、会話、ボタン。3Dは動かさない。空・波・火・煙・光だけを、上に重ねた canvas で動かす
'use strict';
import { BACK, PEOPLE, START, DEEP, LOOK, FIX, UI } from './story.js';
import { scenery, CREDIT as PIANO } from '../../amb/scene.js';
const LAND = '3D都市モデル（Project PLATEAU、国土交通省）を加工して作成 / 地図データ © OpenStreetMap contributors（ODbL）'; // 背景の絵の地形のもと（land/base.js の CREDIT と同じ）
const $ = (i) => document.getElementById(i), TAU = Math.PI * 2, SET = 'triathlon-home-set', still = matchMedia('(prefers-reduced-motion: reduce)').matches, mix = (a, b, k) => a + (b - a) * k, cl = (x) => Math.max(0, Math.min(1, x));
let set = { lang: /^ja/i.test(navigator.language || 'ja') ? 'ja' : 'en', sound: true }; try { Object.assign(set, JSON.parse(localStorage.getItem(SET)) || {}); } catch (e) { /* はじめの設定 */ }
const en = () => set.lang === 'en', T = (v) => v[en() ? 1 : 0], keep = () => { try { localStorage.setItem(SET, JSON.stringify(set)); } catch (e) { /* 保存できなくても見られる */ } }, sleep = (s) => new Promise((r) => setTimeout(r, (still ? Math.min(s, 0.2) : s) * 1000));
const amb = scenery({ dir: 'amb/', on: set.sound, volume: 0.6 }); amb.show({ hour: 9.5, rain: 0, wet: 0.6, wind: 0.4, sea: 0.4, fire: 0.5 });

// ---- 背景。縦長の画面には、縦長の絵だけを読む
let time = 'asa', dark = 0, aim = 0, W = 1, H = 1; const tall = () => innerWidth / innerHeight < 0.8, now = (k = time) => BACK[k][tall() ? 'tall' : 'wide'] || BACK[k].wide; // 縦長の絵がなければ、横長の絵のまん中を使う
function back(k) { const b = now(k), i = $(k); if (i.dataset.src !== b.src) { i.dataset.src = b.src; i.src = b.src; } i.style.objectPosition = `${b.mid * 100}% 40%`; return i.decode ? i.decode().catch(() => 0) : Promise.resolve(); }
const place = (b) => { const s = Math.max(W / b.w, H / b.h), x = (W - b.w * s) * b.mid, y = (H - b.h * s) * 0.4; return { s, X: (u) => x + u * b.w * s, Y: (v) => y + v * b.h * s }; };

// ---- 立ち絵。顔が変わる時は、2枚を重ねて入れかえる
const on = {}, file = (id, f, shut) => `2d/${id}-${f}${shut ? '-me' : ''}.webp`, load = (src) => { const i = new Image(); i.src = src; return i.decode().catch(() => 0); };
function person(id, face, at) {
  const P = PEOPLE[id]; let o = on[id]; if (!o) { const e = document.createElement('div'); e.className = 'who'; e.style.cssText = `aspect-ratio:${P.w}/${P.h};--b:${60 / P.breath}s`; e.innerHTML = '<div class="in"></div>'; $('people').append(e); o = on[id] = { e, face: '', next: 1.5 }; o.e.getBoundingClientRect(); }
  if (at) o.e.dataset.at = at; if (o.face !== face) { o.face = face; const [l, t, r, b] = P.faces[face], f = document.createElement('div'); f.className = 'face'; f.innerHTML = `<img src="${file(id, face)}" alt=""><img class="shut" src="${file(id, face, 1)}" alt="" style="left:${l / P.w * 100}%;top:${t / P.h * 100}%;width:${(r - l) / P.w * 100}%;height:${(b - t) / P.h * 100}%">`; const box = o.e.firstChild, old = [...box.children]; f.firstChild.decode().catch(() => 0).then(() => { box.append(f); f.getBoundingClientRect(); f.classList.add('on'); setTimeout(() => old.forEach((x) => x.remove()), 260); }); }
  requestAnimationFrame(() => o.e.classList.add('here'));
}
const speak = (id) => { for (const k in on) on[k].e.classList.toggle('quiet', !!id && k !== id); }, hide = (h) => $('people').classList.toggle('gone', h);
const lids = (dt) => { for (const k in on) { const o = on[k]; if ((o.next -= dt) < 0) { o.e.classList.add('blink'); setTimeout(() => o.e.classList.remove('blink'), 130); o.next = PEOPLE[k].blink * (0.5 + Math.random()); } } };

// ---- 会話。どこを押しても次へ。文字は流れて出る。流れている間に押すと、全部出る
let press = null, typing = 0;
function line([id, face, ...v]) {
  person(id, face); speak(id); const P = PEOPLE[id], s = T(v), L = [...s]; $('card').hidden = false; $('card').className = 'talk'; $('card').innerHTML = `<p class="name" style="--c:${P.c}">${T(P.name)}</p><p class="line"><span></span><span class="rest"></span></p><button class="next" aria-label="${T(UI.next)}">▼</button>`; const [a, b] = $('card').querySelectorAll('.line span'); let n = still ? L.length : 0; const show = () => { a.textContent = L.slice(0, n).join(''); b.textContent = L.slice(n).join(''); $('card').classList.toggle('full', n >= L.length); }; show(); clearInterval(typing); typing = setInterval(() => { if (n >= L.length) return clearInterval(typing); n += en() ? 2 : 1; show(); }, 34); $('live').textContent = `${T(P.name)}：${s}`; $('card').querySelector('.next').focus({ preventScroll: true });
  return new Promise((r) => { press = () => { if (n < L.length) { n = L.length; show(); return; } press = null; r(); }; });
}
const lines = async (L) => { for (const l of L) await line(l); };
const pick = (L) => { speak(null); $('card').hidden = false; $('card').className = 'pick'; $('card').innerHTML = L.map(([k, s, key]) => `<button class="big${key ? ' key' : ''}" data-v="${k}">${T(s)}</button>`).join(''); return new Promise((r) => { $('card').onclick = (e) => { const b = e.target.closest('.big'); if (!b) return; e.stopPropagation(); $('card').onclick = null; $('card').hidden = true; r(b.dataset.v); }; }); };
// 人と会話をかくして、景色だけを見る
async function view() { hide(true); $('card').hidden = true; await sleep(0.9); await new Promise((r) => { const b = $('look'); b.textContent = T(UI.back); b.hidden = false; b.onclick = (e) => { e.stopPropagation(); b.hidden = true; r(); }; }); hide(false); }
$('stage').addEventListener('click', () => press && press());

// ---- 流れ
async function flow() {
  for (;;) {
    let seen = false; $('goal').textContent = T(UI.morning); person('nagi', 'away', 'mid'); await sleep(0.5); await lines(START); for (;;) { const k = await pick([['why', UI.why, 1], ['sea', UI.sea]]); if (k === 'why') break; await view(); await line(LOOK); }
    await lines(DEEP); let f; for (;;) { f = await pick([['lampwin', FIX.lampwin.say], ['lantern', FIX.lantern.say], ...(seen ? [] : [['sea', UI.sea]])]); if (f !== 'sea') break; seen = true; await view(); await line(LOOK); }
    person('nagi', 'talk', 'left'); person('ren', FIX[f].talk[0][1], 'right'); await sleep(0.35); await lines(FIX[f].talk); await pick([['on', UI.wait, 1]]);
    // 朝 → 夜。人がいったんはけて、同じ場所に家が建ち、灯がともる
    $('card').hidden = true; hide(true); $('goal').textContent = ''; await Promise.all([back('yoru'), sleep(0.7)]); time = 'yoru'; aim = 1; document.body.classList.add('night'); amb.show({ hour: 20, wet: 0.2, wind: 0.25, sea: 0.45, fire: 0.5 }); await sleep(1.6); amb.lamp(); $('goal').textContent = T(UI.night); await sleep(2.6);
    person('nagi', 'smile', 'left'); person('ren', 'smile', 'right'); hide(false); await sleep(0.6); await lines(FIX[f].night);
    for (;;) { const k = await pick([['first', UI.first, 1], ['look', UI.look], ['again', UI.again]]); if (k === 'first') { location.assign('first.html'); return; } if (k === 'again') break; await view(); }
    $('card').hidden = true; hide(true); await sleep(0.5); for (const k in on) { on[k].e.remove(); delete on[k]; } hide(false); time = 'asa'; aim = 0; document.body.classList.remove('night'); amb.show({ hour: 9.5, wet: 0.6, wind: 0.4, sea: 0.4, fire: 0.5 }); await sleep(1);
  }
}

// ---- 動く光。1秒に30回まで。画面がかくれたら止まる
const cv = $('fx'), g = cv.getContext('2d'), rnd = (i) => { const v = Math.sin(i * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); }; let t = 0, last = 0, frames = 0;
const puff = (() => { const L = []; for (let n = 0; n < 3; n++) { const c = document.createElement('canvas'); c.width = 420; c.height = 170; const k = c.getContext('2d'); for (const [dy, col] of [[10, '196 218 240'], [0, '255 255 255']]) for (let i = 0; i < 34; i++) { const u = rnd(i + n * 50), x = 60 + u * 300, r = (18 + 34 * rnd(i + 9 + n * 50)) * Math.sin(Math.PI * (0.12 + 0.76 * u)), y = 124 - r * 0.7 - rnd(i + 5 + n * 50) * 46 * Math.sin(Math.PI * u) + dy, q = k.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgb(${col} / .6)`); q.addColorStop(0.6, `rgb(${col} / .32)`); q.addColorStop(1, `rgb(${col} / 0)`); k.fillStyle = q; k.fillRect(x - r, y - r, r * 2, r * 2); } L.push(c); } return L; })();
function size() { W = innerWidth; H = innerHeight; const r = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * r); cv.height = Math.round(H * r); g.setTransform(r, 0, 0, r, 0, 0); back(time); }
const glow = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgb(${c} / ${a})`); q.addColorStop(1, `rgb(${c} / 0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
function draw(dt) {
  t += dt; frames++; dark = still ? aim : dark + Math.sign(aim - dark) * Math.min(Math.abs(aim - dark), dt / 2.2); const b = now(), { s, X, Y } = place(b), day = 1 - dark, w = b.w * s, h = b.h * s; g.clearRect(0, 0, W, H);
  // 雲
  const sky = Y(b.top); for (let i = 0; i < 5; i++) { const z = 0.5 + 0.6 * rnd(i + 1), cw = Math.max(210, w * 0.23) * z, span = W + cw * 2, x = ((rnd(i + 20) * span + t * (3 + 4 * z)) % span) - cw, y = mix(Y(0), sky, 0.12 + 0.17 * i) - cw * 0.16; g.globalAlpha = (0.85 * day + 0.07) * (still ? 0.8 : 1); g.drawImage(puff[i % 3], x, y, cw, cw * 0.4); } g.globalAlpha = 1;
  // 波の光
  g.globalCompositeOperation = 'lighter'; const [s0, s1] = b.sea; for (let i = 0; i < 90; i++) { const v = rnd(i + 3) ** 1.4, k = Math.sin(t * (0.8 + rnd(i + 8)) + i * 2.4); if (k < 0.25) continue; const y = Y(mix(s0, s1, v)), x = X((rnd(i + 31) + t * 0.0016 * (1 + v)) % 1), l = (3 + 13 * v) * Math.max(0.7, s * 1.3); g.fillStyle = `rgb(${dark > 0.5 ? '150 176 240' : '255 255 246'} / ${(k - 0.25) * (0.28 + 0.62 * day)})`; g.fillRect(x - l, y, l * 2, 1 + v); }
  // 朝の光のすじ、草のしずく
  if (day > 0.01) { for (let i = 0; i < 3; i++) for (let n = 1; n < 6; n++) { const a = (0.026 + 0.014 * Math.sin(t * 0.35 + i * 1.9)) * day, x = W * (0.6 + i * 0.2), q = g.createLinearGradient(x, 0, x - W * 0.2, H * 0.75), e = W * 0.022 * n; q.addColorStop(0, `rgb(255 246 208 / ${a})`); q.addColorStop(1, 'rgb(255 246 208 / 0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - e, -10); g.lineTo(x + e, -10); g.lineTo(x - W * 0.3 + e * 2.4, H * 0.8); g.lineTo(x - W * 0.3 - e * 2.4, H * 0.8); g.fill(); }
    for (let i = 0; i < 46; i++) { const k = Math.sin(t * (0.9 + rnd(i + 60)) + i * 1.7); if (k < 0.72) continue; const v = rnd(i + 70), x = X(rnd(i + 80)), y = Y(mix(s1 + 0.06, 0.96, v)), r = (2 + 4.5 * v) * (k - 0.72) * 3.4; g.fillStyle = `rgb(255 255 255 / ${day * 0.9})`; g.fillRect(x - r, y - 0.5, r * 2, 1); g.fillRect(x - 0.5, y - r, 1, r * 2); } }
  // 夜の灯、星
  if (dark > 0.01) { const L = b.lamps || now('yoru').lamps, up = cl((dark - 0.6) * 2.5); for (const [i, [u, v]] of L.entries()) glow(X(u), Y(v), h * 0.05 * (1 + 0.05 * Math.sin(t * 2 + i)), '255 190 96', 0.5 * up); glow(X(L[2][0]), Y(L[2][1]), h * 0.17, '255 176 86', 0.26 * up); for (let i = 0; i < 40; i++) { const k = 0.5 + 0.5 * Math.sin(t * (0.6 + rnd(i)) + i); g.fillStyle = `rgb(255 250 232 / ${dark * k * 0.9})`; g.fillRect(X(rnd(i + 90)), Y(rnd(i + 120) * b.top * 0.9), 1.7, 1.7); } }
  // 火と煙
  const fx = X(b.fire[0]), fy = Y(b.fire[1]), u = h * 0.021; glow(fx, fy - u, h * (0.075 + 0.006 * Math.sin(t * 9)), '255 150 60', 0.34 + 0.3 * dark); g.globalCompositeOperation = 'source-over';
  for (const [k, c] of [[1, '#ff7a2e'], [0.68, '#ffb03d'], [0.38, '#fff1b0']]) { const q = Math.sin(t * 6 + k * 3) * u * 0.16, hh = u * k * (3.2 + 0.4 * Math.sin(t * 8.3 + k * 5)), ww = u * k * (1.02 + 0.06 * Math.sin(t * 11)); g.fillStyle = c; g.beginPath(); g.moveTo(fx - ww, fy); g.quadraticCurveTo(fx - ww * 1.1, fy - hh * 0.5, fx + q, fy - hh); g.quadraticCurveTo(fx + ww * 1.1, fy - hh * 0.5, fx + ww, fy); g.quadraticCurveTo(fx, fy + u * k * 0.7, fx - ww, fy); g.fill(); }
  for (let i = 0; i < 9; i++) { const p = (t * 0.085 + i / 9) % 1, r = u * (0.9 + p * 4.6), x = fx + (Math.sin(p * 4 + i) * 0.7 + p * 5) * u, y = fy - u * 3 - p * h * 0.24, q = g.createRadialGradient(x, y, 0, x, y, r), a = 0.26 * Math.sin(Math.PI * Math.min(1, p * 1.05)) * (0.45 + 0.55 * day); q.addColorStop(0, `rgb(248 250 252 / ${a})`); q.addColorStop(1, 'rgb(248 250 252 / 0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
}
const loop = (n) => { requestAnimationFrame(loop); if (document.hidden || n - last < 30) return; const dt = Math.min(0.1, (n - last) / 1000); last = n; if (still) { if (frames && dark === aim) return; draw(0); return; } draw(dt); lids(dt); };

// ---- 上の小さなボタン
function words() { document.documentElement.lang = set.lang; document.title = T(UI.title); $('sound').textContent = `${T(UI.sound)}：${T(set.sound ? UI.on : UI.off)}`; $('sound').setAttribute('aria-pressed', set.sound); $('lang').textContent = T(UI.lang); $('menu').setAttribute('aria-label', T(UI.menu)); $('close').textContent = T(UI.close); $('optT').textContent = T(UI.menu); $('credit').innerHTML = `${LAND}<br>${PIANO}`; }
$('sound').onclick = () => { set.sound = !set.sound; keep(); amb.sound(set.sound); words(); }; $('lang').onclick = () => { set.lang = en() ? 'ja' : 'en'; keep(); location.reload(); }; $('menu').onclick = (e) => { e.stopPropagation(); $('opt').hidden = false; $('close').focus(); }; $('close').onclick = () => { $('opt').hidden = true; $('menu').focus(); };
words(); size(); addEventListener('resize', size);
Promise.all([back('asa'), load(file('nagi', 'away'))]).then(() => { document.body.classList.add('ready'); performance.mark('ready'); requestAnimationFrame((n) => { last = n; loop(n); }); flow(); setTimeout(() => { for (const id in PEOPLE) for (const f in PEOPLE[id].faces) { load(file(id, f)); load(file(id, f, 1)); } new Image().src = now('yoru').src; }, 700); });
window.__scene = { get frames() { return frames; }, get time() { return time; } };
