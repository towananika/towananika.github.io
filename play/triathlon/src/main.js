// 組み立て：題の画面、遊ぶ画面、音。遊びの中身は sim.js、絵は view.js、カメラは camera.js、操作は input.js
import { view } from './view.js';
import { camera } from './camera.js';
import { input } from './input.js';
import { cast } from './hero.js';
import { enter, step, next, wear as suit } from './sim.js';
import { from } from './rules.js';
import { sound } from './sound.js';
import { CREDIT } from '../music/music.js';

const RAPIER = 'vendor/rapier.js'; let RA = null; // 物理エンジン（Rapier 0.21.0、Apache-2.0）
const $ = (i) => document.getElementById(i), KEY = 'triathlon-worlds-v1', css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const WORLDS = { real: ['現実', '町を走る', 'とぶ'], tria: ['トライア', '島を自転車でこぐ', 'とぶ'], athlon: ['アスロン', '海を泳ぐ', '強くかく'] };
const NAME = { rina: 'リナ', coco: 'ココ', sora: 'ソラ', yuna: 'ユナ', toki: 'トキ', mata: 'メイ', kagami: 'カノ', biri: 'ニコ', sumi: 'スミ', nagi: 'ナギ', ren: 'レン', kaya: 'カヤ' };
const HELP = { run: ['WASD か矢印で走る。スペースでとぶ。引くと、まわりを見る', '左を引くと走る。右を引くと、まわりを見る'], bike: ['WASD か矢印でこぐ。スペースでとぶ。引くと、まわりを見る', '左を引くとこぐ。右を引くと、まわりを見る'], swim: ['見ている方へ泳ぐ。引くと向きがかわり、E で上、Q で下', '左を引くと、見ている方へ泳ぐ。右を引くと、向きがかわる'] };
const Q = new URLSearchParams(location.search), C = camera(), snd = sound(); let S0 = { world: 'real', who: 'rina', sound: true }; try { Object.assign(S0, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* こわれた記録は使わない */ } if (Q.get('world')) S0.world = Q.get('world'); if (!WORLDS[S0.world]) S0.world = 'real'; if (!NAME[S0.who]) S0.who = 'rina'; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S0)); } catch (e) { /* 保存できなくても遊べる */ } };

let V = null, K = null, G = null, S = null, hero = null, mode = 'load', t = 0, last = 0, sayT = 0; const heroes = {};
const say = (s, n) => { $('say').textContent = s; $('say').style.opacity = 1; sayT = n || 3; };
const paint = () => { for (const [id, k] of [['worlds', 'world'], ['who', 'who']]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === S0[k]); $('snd').textContent = S0.sound ? '音あり' : '音なし'; };
function skin(p) { const r = document.documentElement; r.style.setProperty('--bg', css(p.bg)); r.style.setProperty('--ink', p.day ? '#1d2b3a' : '#eef4ff'); r.style.setProperty('--lamp', css(p.lamp)); r.style.setProperty('--glass', p.day ? 'rgb(255 255 255/.78)' : 'rgb(8 14 34/.66)'); r.style.setProperty('--line', p.day ? 'rgb(29 43 58/.35)' : 'rgb(238 244 255/.35)'); document.querySelector('meta[name=theme-color]').content = css(p.bg); }
function put() { if (G) G.space.free(); S = from(S0.world); G = enter(S0.world, RA); if (hero) suit(G, hero.body); V.world(G); skin(G.w.pal); C.reset(G.b); $('dots').innerHTML = G.w.lights.map(() => '<i></i>').join(''); dots(); }
function wear() { hero = heroes[S0.who] || (heroes[S0.who] = K.make(S0.who)); V.setHero(hero); if (G) suit(G, hero.body); }
const dots = () => { [...$('dots').children].forEach((e, i) => { e.className = i < S.lit.length ? 'on' : ''; }); $('dots').setAttribute('aria-label', `ともした灯 ${S.lit.length} / ${G.w.lights.length}`); };

const inp = input({ canvas: $('cv'), stick: $('stick'), button: $('act'), on: () => mode === 'play', look: (a, b) => C.look(a, b) });
function play() { if (S0.sound) { snd.start(); snd.world(G.w.sound); } mode = 'play'; document.body.className = 'play'; $('top').hidden = true; for (const i of ['bar', 'near', 'act']) $(i).hidden = false; $('act').textContent = WORLDS[S0.world][2]; document.activeElement.blur(); C.reset(G.b); say(HELP[G.b.mode][matchMedia('(pointer:coarse)').matches ? 1 : 0], 7); }
function title(msg) { mode = 'top'; inp.calm(); document.body.className = ''; $('top').hidden = false; for (const i of ['bar', 'near', 'act']) $(i).hidden = true; $('say').style.opacity = 0; $('lead').textContent = msg || $('lead').dataset.v; snd.stop && snd.on && quiet(); put(); $('go').focus({ preventScroll: true }); }
const quiet = () => { try { snd.stop(); } catch (e) { /* まだ鳴らしていない */ } };

const EV = { light: (n) => { dots(); snd.lamp(S.lit.length); if (S.lit.length < G.w.lights.length) say(`灯がともった。あと${G.w.lights.length - S.lit.length}つ`); }, open: () => say('灯が3つともった。門が開いた', 5), shut: (n) => say(`門は、まだ閉じている。灯があと${n}つ`), splash: () => { snd.swish(); say('海に落ちた。さっきの場所へもどる', 2); }, jump: () => snd.jump(), land: (v) => snd.land(v), bump: (v) => snd.bump(v), swish: () => snd.swish(), ring: () => snd.ring(), gate: () => { snd.gate(); mode = 'end'; setTimeout(() => title('門をくぐった。つぎは、どの世界へ行く？'), 1400); } };
function tick(dt) { t += dt; const b = G.b; if (mode === 'play') { const i = inp.read(); if (b.mode !== 'swim' && i.qe) C.look(-i.qe * 1.9 * dt, 0); step(G, S, C.steer(i, b.mode), dt); C.step(b, i, dt); for (const e of G.ev.splice(0)) if (EV[e.type]) EV[e.type](e.v); snd.speed(b.v); }
  hero.set({ ...b, joy: b.joy > 0 }, t, dt); if (mode === 'play' && hero.hit && b.mode === 'run' && !b.air) snd.step(b.v); if (sayT > 0 && (sayT -= dt) <= 0) $('say').style.opacity = 0; }
function draw(dt) { C.place(V.cam, G, dt, mode === 'top', t); V.draw(G, S, t, dt); if (mode !== 'play') return; const n = next(G, S), b = G.b, d = Math.hypot(n.x - b.x, n.z - b.z, b.mode === 'swim' ? n.y - b.y : 0), up = b.mode === 'swim' && Math.abs(n.y - b.y) > 4 ? (n.y > b.y ? '（上のほう）' : '（下のほう）') : ''; $('dist').textContent = `${n.n < 0 ? '門' : '灯'}まで ${Math.round(d)}m${up}`; $('arw').setAttribute('transform', `rotate(${(-wrap(Math.atan2(n.x - b.x, n.z - b.z) - C.yaw) * 57.2958).toFixed(1)})`); }

// 重い端末では、細かさを下げる
let dpr = 2, slow = 0, cnt = 0; const fit = () => V.size(innerWidth, innerHeight, dpr);
function frame(now) { requestAnimationFrame(frame); const real = now - last, dt = Math.min(0.05, real / 1000); last = now; if (document.hidden || !G) return; if (++cnt > 40 && real < 300) { slow += (real - slow) * 0.04; if (slow > 30 && dpr > 0.8 && cnt > 100) { dpr -= 0.4; cnt = 0; slow = 0; fit(); } } tick(dt); draw(dt); }

$('worlds').innerHTML = Object.entries(WORLDS).map(([k, w]) => `<button data-v="${k}"><b>${w[0]}</b><span>${w[1]}</span></button>`).join(''); $('who').innerHTML = Object.entries(NAME).map(([k, n]) => `<button data-v="${k}">${n}</button>`).join('');
$('top').addEventListener('click', (e) => { const b = e.target.closest('button[data-v]'); if (!b || mode !== 'top') return; const k = b.parentNode.id === 'who' ? 'who' : 'world'; if (S0[k] === b.dataset.v) return; S0[k] = b.dataset.v; save(); paint(); if (k === 'who') wear(); else put(); });
$('go').addEventListener('click', () => { if (mode === 'top') play(); }); $('back').addEventListener('click', () => title()); $('snd').addEventListener('click', () => { S0.sound = !S0.sound; save(); paint(); snd.set(S0.sound); if (S0.sound) snd.world(G.w.sound); $('snd').blur(); });
addEventListener('keydown', (e) => { if (e.code === 'Escape' && mode === 'play') title(); }); addEventListener('resize', () => V && fit()); document.addEventListener('visibilitychange', () => snd.hide(document.hidden));

$('piano').textContent = CREDIT;
(async () => { paint(); try { V = view($('cv')); } catch (e) { $('go').textContent = 'この端末では、3Dの絵を出せませんでした'; return; }
  try { const [k, r] = await Promise.all([cast('frame.bin?v=2'), import(new URL(RAPIER, location.href).href)]); K = k; RA = r.default; await RA.init(); } catch (e) { $('go').textContent = '読みこめませんでした。開き直してください'; console.error(e); return; }
  if (!S0.sound) snd.set(false); fit(); put(); wear(); mode = 'top'; $('go').disabled = false; $('go').textContent = 'この世界へ入る'; window.__tri = { V, C, inp, tick, draw, play, title, snd, get G() { return G; }, get S() { return S; }, get mode() { return mode; } }; if (Q.has('still')) { tick(1 / 60); draw(1 / 60); } else requestAnimationFrame((n) => { last = n; frame(n); }); })();
