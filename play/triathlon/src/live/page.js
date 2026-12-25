// 3人の1日を見るページ（live.html）。暮らしは town.js、町は place.js、体は hero.js。ゲームの画面（main.js）とは別
import * as T from 'three';
import { view } from '../view.js';
import { camera } from '../camera.js';
import { cast } from '../hero.js';
import { place } from '../place.js';
import { live, clock } from './town.js';
import { ACTS, hourOf, DAY } from './mind.js';
import { crowd, say as breath } from '../heart.js';

const $ = (i) => document.getElementById(i), Q = new URLSearchParams(location.search), KEY = 'triathlon-live-v2', css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const REASON = { food: 'おなかがすいた', water: 'のどがかわいた', energy: 'つかれた', people: 'だれかと話したい', play: '体を動かしたい', quiet: 'ひとりで静かにしたい', like: '好きだから', new: 'しばらく行っていない', evening: '夕方の空が見たい', morning: '朝の空気が好き', habit: '毎朝の習慣', hot: '暑い', want: 'ほしい物がある', friend: '仲がいいから', later: 'あとから気持ちが届いた', flower: '花が気になる', date: '約束した', work: '仕事の時間', night: 'ねむい', whim: 'ふと、そうしたくなった', glad: 'うれしい事があった', hurt: 'さっきの事が気になる', beside: 'となりにいたい' };
const MOOD = { warm: '話せて、うれしい', yes: '約束できて、うれしい', date: 'いっしょにすごせて、うれしい', gone: '会えなくて、少ししょんぼり', no: 'さそいをことわられて、少ししょんぼり', unsure: '「行けたら」と言われて、少し不安', miss: '約束で会えなくて、しょんぼり' };
const NEED = { food: 'おなか', water: 'のど', energy: '元気', people: '人と話す', play: '遊び', quiet: '静けさ' };

const V = view($('cv')), C = camera(); let S0 = { who: 'nagi', speed: 1 }; try { Object.assign(S0, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* 使わない */ } if (Q.get('who')) S0.who = Q.get('who'); if (Q.get('speed')) S0.speed = +Q.get('speed');
let L = null, K = null, W = {}, night = null, t = 0, last = 0, over = false, uiT = 0, box = [1, 1], pan = [0, 0], zoom = 1, saveT = 0; const men = {}, G = { w: null, b: null, space: { time: 0, sight: () => 1 } }, tags = {}, HB = crowd(); // HB＝1人ずつの心臓と息
const dark = (h) => h < 295 || h > 1125, who = () => L.by[S0.who];
// 昼の光（町が持っている物）を、朝と夕方の光へ寄せる
const DAWN = { bg: '#fbdcc0', top: '#8fb4e0', L: { sun: [0.85, 0.3, 0.35], c: [0.62, 0.46, 0.32], sky: [0.6, 0.62, 0.72], gnd: [0.48, 0.45, 0.46] } }, DUSK = { bg: '#f3b98f', top: '#7d86bd', L: { sun: [-0.72, 0.3, 0.5], c: [0.62, 0.42, 0.27], sky: [0.6, 0.57, 0.66], gnd: [0.44, 0.39, 0.42] } };
function sky(h) { if (night) return; const p = G.w.pal, a = W.base, d = W.L, up = 1 - clamp((h - 330) / 110, 0, 1), dn = clamp((h - 960) / 130, 0, 1), k = (n) => mix(mix(a[n], rgb(DAWN[n]), up), rgb(DUSK[n]), dn), q = {}; p.bg = k('bg'); p.top = k('top'); for (const n in DUSK.L) q[n] = mix(mix(d[n], DAWN.L[n], up), DUSK.L[n], dn); V.light(q); }
const town = (day) => { const w = place(day); w.lights = []; w.gate = { ...w.gate, hide: true }; return w; };
function turn(n) { night = n; const w = n ? (W.night = W.night || town(false)) : W.day; G.w = w; if (!n) { w.pal.bg = W.base.bg.slice(); w.pal.top = W.base.top.slice(); } V.world(G); document.documentElement.classList.toggle('dark', n); paint(); }
const paint = () => { const p = G.w.pal; document.querySelector('meta[name=theme-color]').content = css(n0()); for (const id in men) { const h = men[id], u = h.look; if (u.uInk) u.uInk.value.setRGB(...p.hero); if (u.uTint) u.uTint.value = p.day ? 0.25 : 1; h.bikeMat.color.setRGB(...p.lamp, T.SRGBColorSpace); } }, n0 = () => (night ? rgb('#111a38') : rgb('#fdeedb'));

function size() { const w = innerWidth, h = innerHeight, side = w > 820, r = $('panel').getBoundingClientRect(), a = Math.max(80, side ? w - r.width : w), b = Math.max(80, side ? h : h - r.height); if (box[0] === a && box[1] === b) return; box = [a, b]; V.size(a, b, 2); $('cv').style.width = a + 'px'; $('cv').style.height = b + 'px'; }
// 見る人の体。家の中・電車の時は、その場所に立って待つ
function eye() { const b = L.by[S0.who].b, m = b.path && b.mode === 'bike' ? 'bike' : 'run'; return { mode: m, x: b.x, y: b.y, z: b.z, yaw: b.yaw, v: Math.min(b.v, 8), air: false }; }
// 心臓と息を1コマ進める。気持ちが沈んでいる時は少し緊張し、話す時は短く吸って長く吐く
function pulse(id, s, dt) { const p = L.by[id], M = L.mood(p), c = V.cam.position; return HB.step(dt, id, { v: Math.min(s.v, 7), mode: s.mode, slope: s.slope, hot: L.hot(), sleep: !!p.act && p.act.id === 'sleep' && p.act.phase === 'do', sit: s.act === 'sit', talk: !!p.talk, tense: M && M.m < 0 ? clamp(-M.m * 0.4, 0, 0.4) : 0, stride: men[id].run.ph }, s.hide ? 200 : Math.hypot(c.x - s.x, c.z - s.z)); }
const REST = { x: 0, y: 0 }, P3 = new T.Vector3();
function draw(dt) {
  const b = eye(), p = who(); G.b = b; for (const id in men) { const s = L.pose(id), h = men[id]; h.root.visible = !s.hide; s.body = pulse(id, s, dt); if (!s.hide) h.set({ ...s, v: Math.min(s.v, 7) }, t, Math.max(dt, 1e-3)); }
  if (p.talk && !over) { const a = L.by[p.talk.a].b, c = L.by[p.talk.b].b; C.mid = { x: (a.x + c.x) / 2, y: Math.max(a.y, c.y), z: (a.z + c.z) / 2 }; if (C.on !== p.talk) { C.on = p.talk; C.yaw = Math.atan2(c.x - a.x, c.z - a.z) + 1.25; C.pitch = 0.05; } } else { C.mid = null; C.on = null; }
  C.step(b, b.v > 0.3 ? { x: 0, y: 1 } : REST, dt); C.place(V.cam, G, dt, false, t); if (!over) for (const id in men) { const e = V.cam.position, q = L.by[id].b; if (Math.hypot(e.x - q.x, e.y - q.y - 1.2, e.z - q.z) < 0.9) men[id].root.visible = false; } // 目が体に入る時は、かくす
  if (over) { const f = W.day.span * 1.5 * zoom * Math.max(1, 1.15 / V.cam.aspect), [cx, , cz] = W.day.center, x = cx + pan[0], z = cz + pan[1]; V.cam.fov = 50; V.cam.position.set(x, 8 + f, z + f * 0.62); V.cam.lookAt(x, 0, z); V.cam.updateProjectionMatrix(); }
  const fog = G.w.pal.fog; if (over) G.w.pal.fog = 0.0006; V.draw(G, { lit: [], over }, t, dt); G.w.pal.fog = fog; marks();
}
const at = (x, y, z) => { P3.set(x, y, z).project(V.cam); return P3.z < 1 && Math.abs(P3.x) < 1.1 && Math.abs(P3.y) < 1.1 ? [(P3.x + 1) / 2 * box[0], (1 - P3.y) / 2 * box[1]] : null; };
function tag(k, cls) { if (tags[k]) return tags[k]; const e = document.createElement('div'); e.className = 'tag ' + (cls || ''); e.innerHTML = '<q hidden></q><b></b>'; $('tags').append(e); return (tags[k] = e); }
function marks() {
  const used = [];
  const put = (e, q) => { e.hidden = !q; if (!q) return; const w = e.offsetWidth / 2, x = clamp(q[0], w + 4, box[0] - w - 4); e.style.transform = `translate(${x - w}px,${Math.max(60, q[1] - e.offsetHeight)}px)`; };
  for (const p of L.all) { const e = tag(p.id), s = p.b, near = over || Math.hypot(s.x - V.cam.position.x, s.z - V.cam.position.z) < 45, q = near && (!p.in || over || p.id === S0.who) && !p.gone ? at(s.x, s.y + (p.in ? 2.6 : 1.95), s.z) : null, say = e.firstChild; say.hidden = !p.say; if (p.say && say.textContent !== p.say.text) say.textContent = p.say.text; e.lastChild.textContent = p.D.name + (p.in ? '（家の中）' : ''); put(e, q); }
  // 上から見た時、名前が重なる所は、先の1つだけ出す
  for (const s of Object.values(L.S)) { const e = tag('s-' + s.id, 'spot'); e.lastChild.textContent = s.name; const q = over && !s.tags.includes('home') ? at(s.at[0], G.w.P.at(...s.at) + 4, s.at[1]) : null, free = q && used.every((u) => Math.abs(u[0] - q[0]) > 76 || Math.abs(u[1] - q[1]) > 22); if (free) used.push(q); put(e, free ? q : null); }
}
const doing = (p) => { const a = p.act; if (p.talk) { const q = L.by[p.talk.a === p.id ? p.talk.b : p.talk.a]; return `${q.D.name}と話している`; } if (!a) return '考えている'; if (p.gone) return '電車で仕事へ行っている'; const s = a.spot && L.S[a.spot], n = L.name(a), to = s ? s.name : ''; return a.phase === 'think' ? `次：${n}` : a.phase === 'go' ? (a.with ? `${L.by[a.with].D.name}をさがして、${to}へ行く` : `${to}へ行く（${n}）`) : n; };
const span = (q) => { const d = Math.floor(q.at / DAY) - Math.floor(L.min / DAY); return `${d === 0 ? '今日' : d === 1 ? 'あした' : '月火水木金土日'[Math.floor(q.at / DAY) % 7] + '曜'} ${clock(q.at)}`; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]), set = (i, h) => { if ($(i).dataset.h !== h) { $(i).dataset.h = h; $(i).innerHTML = h; } };
function panel() {
  const p = who(), a = p.act; $('clock').textContent = `${L.day()}曜 ${L.clock()}`; for (const b of $('people').children) { const q = L.by[b.dataset.v]; b.setAttribute('aria-pressed', q === p); const s = doing(q); if (b.lastChild.textContent !== s) b.lastChild.textContent = s; }
  set('now', `${p.D.name}：${esc(doing(p))}`); set('why', a && !p.talk && a.why.length ? `理由：${a.why.map((w) => REASON[w]).join('、')}` : ''); set('also', a && !p.talk && a.phase !== 'do' && a.also.length ? `迷ったこと：${a.also.map((o) => ACTS[o.id].name).filter((x, i, l) => l.indexOf(x) === i).join('、')}` : '');
  { const M = L.mood(p); set('mood', M ? `気持ち：${MOOD[M.why]}（${L.by[M.to].D.name}）` : ''); set('body', HB.all[p.id] && !p.gone ? `体：${breath(HB.all[p.id].s)}` : ''); }
  set('feel', Object.entries(NEED).map(([k, n]) => { const v = p.need[k]; return `<div class="${v < 0.3 ? 'low' : ''}"><dt>${n}</dt><dd>${v > 0.7 ? '十分' : v > 0.3 ? 'ふつう' : '足りない'}</dd></div>`; }).join(''));
  set('plan', L.plan(p.id).slice(0, 3).map((d) => esc(`${span(d)} ${d.kind === 'date' ? `${L.by[d.date.who.find((x) => x !== p.id)].D.name}と約束（${L.S[d.date.spot].name}）` : ACTS[d.act].name}`)).join('<br>') || 'いまのところ、なし');
  const day = Math.floor((L.min - 240) / DAY); set('log', L.log.filter((l) => l.who === p.id && Math.floor((l.min - 240) / DAY) === day).slice(-14).reverse().map((l) => `<li><time>${clock(l.min)}</time><span>${esc(ACTS[l.act].name)}${l.with ? `（${L.by[l.with].D.name}）` : ''}。${esc(l.why.map((w) => REASON[w]).join('、'))}</span></li>`).join(''));
}
const press = () => { for (const b of $('speed').children) b.setAttribute('aria-pressed', +b.dataset.v === S0.speed); $('over').setAttribute('aria-pressed', over); };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...S0, town: L.save() })); } catch (e) { /* 保存できなくても見られる */ } };
function start(old) { L = live({ w: W.day, seed: Q.has('seed') ? +Q.get('seed') : (Math.random() * 1e9) | 0, min: Q.has('min') ? +Q.get('min') : 300 }); if (old) L.load(old); window.__live = { L, get V() { return V; }, C, run, draw, panel, turn, G }; }
function run(dt) { t += dt; const go = dt * S0.speed; if (go) L.step(go); G.space.time = t; const h = hourOf(L.min), n = dark(h); if (n !== night) turn(n); sky(h); if ((uiT -= dt) <= 0) { uiT = 0.25; panel(); } if ((saveT += dt) > 5) { saveT = 0; if (!Q.has('seed')) keep(); } }
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (document.hidden) return; run(dt); draw(dt); }

$('people').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; S0.who = b.dataset.v; const q = eye(); C.reset(q); add(); panel(); });
$('speed').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { S0.speed = +b.dataset.v; press(); } }); $('over').addEventListener('click', () => { over = !over; pan = [0, 0]; zoom = 1; press(); }); $('again').addEventListener('click', () => { start(); for (const p of L.all) L.pose(p.id); C.reset(eye()); keep(); panel(); });
{ const P = new Map(), cv = $('cv'); let d0 = 0; cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); d0 = 0; }); cv.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; const x = e.clientX - p[0], y = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0 && over) zoom = clamp(zoom * d0 / d, 0.08, 1.3); d0 = d; return; } if (over) { const f = W.day.span * 1.5 * zoom / box[1] * 1.1; pan[0] = clamp(pan[0] - x * f, -460, 460); pan[1] = clamp(pan[1] - y * f * 1.15, -360, 360); } else C.look(-x * 0.006, y * 0.004); }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, (e) => { P.delete(e.pointerId); d0 = 0; }); cv.addEventListener('wheel', (e) => { e.preventDefault(); if (over) zoom = clamp(zoom * Math.exp(e.deltaY * 0.001), 0.08, 1.3); }, { passive: false }); }
addEventListener('resize', size); addEventListener('pagehide', () => { if (L && !Q.has('seed')) keep(); });
const add = () => { V.setHero(men[S0.who], Object.values(men).filter((h) => h !== men[S0.who])); };
(async () => {
  W.day = town(true); $('credit').textContent = W.day.credit; W.base = { bg: W.day.pal.bg.slice(), top: W.day.pal.top.slice() }; W.L = V.base(W.day); if (!['nagi', 'ren', 'kaya'].includes(S0.who)) S0.who = 'nagi'; const old = S0.town; delete S0.town; start(Q.has('seed') ? null : old);
  $('people').innerHTML = L.all.map((p) => `<button data-v="${p.id}"><b>${p.D.name}</b><span></span></button>`).join('');
  try { K = await cast('frame.bin?v=15'); } catch (e) { $('msg').textContent = 'キャラを読めませんでした。開き直してください'; console.error(e); return; }
  for (const p of L.all) men[p.id] = K.make(p.id); G.w = W.day; turn(dark(hourOf(L.min))); add(); $('msg').hidden = true; $('head').hidden = $('panel').hidden = false; press(); panel(); size(); new ResizeObserver(size).observe($('panel')); C.reset(eye()); window.__ready = true; if (Q.has('still')) { run(0); draw(1 / 60); } else requestAnimationFrame((n) => { last = n; frame(n); }); setTimeout(() => { W.night = W.night || town(false); }, 4000); // 夜の町は、見始めてから作っておく
})();
