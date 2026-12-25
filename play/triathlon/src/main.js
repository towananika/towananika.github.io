// 組み立て：題の画面、遊ぶ画面、音。遊びの中身は sim.js、絵は view.js、カメラは camera.js、操作は input.js
import { view } from './view.js';
import { camera } from './camera.js';
import { input } from './input.js';
import { cast } from './hero.js';
import { enter, step, next, exit, wear as suit } from './sim.js';
import { from, open } from './rules.js';
import * as NIGHT from './night.js';
import { SCRIPT, HEROES, morning, late } from './story.js';
import { prepare, find, away, NEAR } from './find.js';
import { dawnSky } from './sky.js';
import { nearby, toggle } from './ride.js';
import { PEOPLE, TOWN } from './people.js';
import { echo } from './echo.js';
import { sound } from './sound.js';
import { CREDIT } from '../music/music.js';
import { voice } from '../voice/voice.js';

const RAPIER = 'vendor/rapier.js'; let RA = null; // 物理エンジン（Rapier 0.21.0、Apache-2.0）
const $ = (i) => document.getElementById(i), KEY = 'triathlon-worlds-v1', css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const WORLDS = { real: ['現実', '町を走る'], tria: ['トライア', '島を自転車でこぐ'], athlon: ['アスロン', '海を泳ぐ'] };
const NAME = { rina: 'リナ', coco: 'ココ', sora: 'ソラ', yuna: 'ユナ', toki: 'トキ', mata: 'メイ', kagami: 'カノ', biri: 'ニコ', sumi: 'スミ', nagi: 'ナギ', ren: 'レン', kaya: 'カヤ', town: '町の人' };
const HELP = { run: ['WASD か矢印で走る。スペースでとぶ。引くと、まわりを見る', '左を引くと走る。右を引くと、まわりを見る'], bike: ['WASD か矢印でこぐ。スペースでとぶ。引くと、まわりを見る', '左を引くとこぐ。右を引くと、まわりを見る'], swim: ['見ている方へ泳ぐ。引くと向きがかわり、E で上、Q で下', '左を引くと、見ている方へ泳ぐ。右を引くと、向きがかわる'] };
const Q = new URLSearchParams(location.search), C = camera(), snd = sound(); let S0 = { tab: 'night', world: 'real', who: 'rina', sound: true, voice: true, nights: {} }; try { Object.assign(S0, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* こわれた記録は使わない */ } // athlon を選ぶ画面に出すのは、開発の時（?dev か ?world=athlon）だけ
const SEE = Q.has('dev') || Q.get('world') === 'athlon'; if (!SEE) delete WORLDS.athlon; if (Q.get('world')) { S0.world = Q.get('world'); S0.tab = 'free'; } if (S0.tab !== 'free') S0.tab = 'night'; if (!S0.nights || typeof S0.nights !== 'object') S0.nights = {}; if (!WORLDS[S0.world]) S0.world = 'real'; if (!NAME[S0.who] || S0.who === 'town') S0.who = 'rina'; const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S0)); } catch (e) { /* 保存できなくても遊べる */ } };

let V = null, K = null, G = null, S = null, hero = null, mode = 'load', t = 0, last = 0, sayT = 0; const heroes = {};
// N＝夜の進み（night.js）。「自由に見て回る」時は null
let N = null, sky = null, after = null, near = '', skyT = 0, wait = 0, friend = null, sayQ = [];
const show = (s, n) => { $('say').textContent = s; $('say').style.opacity = 1; sayT = Math.max(n || 3, (N && vo ? vo.say(N.who, s) : 0) + 0.6); }, say = (s, n) => { sayQ = []; show(s, n); }, then = (s, n) => { if (sayT > 0) sayQ.push([s, n]); else show(s, n); };
// 声（voice/）：音の仕組みは、はじめの1押しのあとにできる。台本から、いまの場面のせりふだけを先に読む
let vo = null; const texts = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(texts) : []), SCENES = { real: ['start', 'real'], tria: ['tria', 'hint', 'home'], home: ['home', 'meet', 'words', 'reply'] };
function speak() { if (!snd.ac) return; if (!vo) vo = voice(snd.ac, snd.out, { dir: 'voice/', duck: (v) => snd.duck(v) }); vo.set(S0.sound && S0.voice); if (N) vo.ahead(N.who, SCENES[N.at].flatMap((k) => texts(SCRIPT[N.who][k]))); }
const quietly = () => { if (vo) vo.hush(); };
const press = (id, v) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v); };
const LEAD = { night: '眠ると、もう1つの町にいる。灯をともして、朝の駅へ。', free: '物にさわれる世界を、自由に動きまわる。' };
function paint() {
  press('worlds', S0.world); press('who', S0.who); press('tabs', S0.tab); $('snd').textContent = S0.sound ? '音あり' : '音なし'; $('vo').textContent = S0.voice ? '声あり' : '声なし'; $('vo').setAttribute('aria-pressed', S0.voice); $('pnight').hidden = !N; $('pfree').hidden = !!N; $('back').textContent = N ? '行き先' : '世界をえらぶ'; if (mode !== 'load') $('go').textContent = go();
  if (N) { press('cast', N.who); $('limit').textContent = N.limit ? `朝の期限：あり（${NIGHT.LONG / 60}分で朝）` : '朝の期限：なし（朝は来ない）'; $('limit').setAttribute('aria-pressed', !N.limit); $('again').hidden = !NIGHT.count(N) && N.night === 1; $('again').textContent = 'はじめから'; }
}
const go = () => !N ? 'この世界へ入る' : N.end ? '次の夜へ' : NIGHT.count(N) || N.night > 1 || N.t > 5 ? `${N.night}つめの夜のつづきから` : '夜をはじめる';
function skin(p) { const r = document.documentElement; r.style.setProperty('--bg', css(p.bg)); r.style.setProperty('--ink', p.day ? '#1d2b3a' : '#eef4ff'); r.style.setProperty('--lamp', css(p.lamp)); r.style.setProperty('--glass', p.day ? 'rgb(255 255 255/.78)' : 'rgb(8 14 34/.66)'); r.style.setProperty('--line', p.day ? 'rgb(29 43 58/.35)' : 'rgb(238 244 255/.35)'); document.querySelector('meta[name=theme-color]').content = css(p.bg); }
const cast1 = (id) => heroes[id] || (heroes[id] = K.make(id)), face = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
function put() {
  if (G) G.space.free(); const k = N ? N.at : S0.world; S = from(k); G = enter(k, RA); if (hero) suit(G, hero.body); friend = null;
  const who = N ? N.who : S0.who; if (k === 'tria' && (PEOPLE[who] || {}).power === 'echo') G.echo = echo();
  if (N) { prepare(G, S, N, k); after = null; near = ''; }
  V.world(G); skin(G.w.pal); if (N) { sky = dawnSky(k, G.w.pal, V.base(G.w)); skyT = 0; if (k === 'home') meet(G.w.gate, G.w.gate.yaw); } C.reset(G.b); $('dots').innerHTML = G.w.lights.map(() => '<i></i>').join(''); dots();
}
// 相手や町の人を立たせる
function meet(p, yaw, id) { friend = { id: id || SCRIPT[N.who].partner, h: cast1(id || SCRIPT[N.who].partner), s: { mode: 'run', x: p.x, y: p.y, z: p.z, yaw, v: 0 } }; V.meet(friend.h); }
const part = () => { friend = null; C.mid = null; V.meet(null); };
function wear() { hero = cast1(N ? N.who : S0.who); V.setHero(hero); if (G) suit(G, hero.body); }
const dots = () => { [...$('dots').children].forEach((e, i) => { e.className = (N ? S.lit.includes(i) : i < S.lit.length) ? 'on' : ''; }); $('dots').setAttribute('aria-label', `ともした灯 ${S.lit.length} / ${G.w.lights.length}`); };
const keep = () => { if (N) S0.nights[N.who] = N; save(); };
function tab(v) { S0.tab = v; N = v === 'night' ? NIGHT.load(S0.nights[HEROES[0]], HEROES[0]) : null; }

// 話す：1行ずつ。押すと次へ
let rows = [], done = null, row = 0, rowT = 0;
function talk(list, end, each) { mode = 'talk'; inp.calm(); rows = list; row = -1; done = end; talk.each = each; for (const i of ['bar', 'chips', 'act']) $(i).hidden = true; $('ride').hidden = true; $('say').style.opacity = 0; sayQ = []; sayT = 0; $('talk').hidden = false; line(); }
function line() { if (++row >= rows.length) { $('talk').hidden = true; quietly(); const f = done; done = null; f(); return; } const r = rows[row]; $('talk').children[0].textContent = NAME[r.who]; $('talk').children[1].textContent = r.text; quietly(); if (vo) vo.say(r.who, r.text); rowT = performance.now(); if (talk.each) talk.each(row, r); $('talk').focus({ preventScroll: true }); }
$('talk').addEventListener('click', () => { if (performance.now() - rowT > 200) line(); });
// 暗くして、つぎの場面へ
function cut(f) { mode = 'cut'; inp.calm(); quietly(); $('fade').className = 'on'; setTimeout(() => { f(); $('fade').className = ''; }, 480); }
// 札：見出し、文、ボタン。[ラベル, 小さい文, する事, 押せるか]
function card(title, html, list) { mode = 'card'; inp.calm(); const box = $('card').firstElementChild; box.innerHTML = `<h2 id="ct">${title}</h2>${html}` + list.map((b, i) => `<button class="${i ? '' : 'main'}" ${b[3] === false ? 'disabled' : ''}>${b[0]}${b[1] ? `<span>${b[1]}</span>` : ''}</button>`).join(''); [...box.querySelectorAll('button')].forEach((e, i) => e.addEventListener('click', () => { $('card').hidden = true; list[i][2](); })); $('card').hidden = false; box.querySelector('button:not(:disabled)').focus({ preventScroll: true }); }

// 夜
const travel = (k) => { NIGHT.go(N, k); keep(); cut(() => { put(); play(); }); };
const PLACE = { tria: '夢の町', home: '朝の駅' };
function where() { card('行き先', '', [['ここにもどる', '', play], ...Object.keys(PLACE).filter((k) => k !== N.at && N.at !== 'home').map((k) => { const on = N.open.includes(k); return [PLACE[k], !on ? '灯を1つともすと、目をさませる' : `目をさまして、${NAME[SCRIPT[N.who].partner]}に会う`, () => travel(k), on]; }), [S0.voice ? '声を消す' : '声を出す', '', () => { $('vo').click(); where(); }], ['題の画面へ', 'ここまでの灯は残る', () => title()]]); }
function begin() {
  if (N.end) NIGHT.next(N); keep(); if (N.at !== 'real') { put(); play(); if (N.at === 'tria' && N.night > 1) say(`${N.night}つめの夜`, 3); then(HELP[G.b.mode][coarse()], 6); return; }
  // はじまり：夜の駅で話す → 暗くなって、ふとんの中 → 夢の町へ
  const s = SCRIPT[N.who], b = G.b, g = G.w.gate, last = s.start.map((r) => r.who).lastIndexOf(s.partner); b.x = g.x; b.y = g.y; b.z = g.z; b.yaw = g.yaw - 1.9; G.space.move(b, true); hush(); const p = { x: b.x + Math.sin(b.yaw) * 1.7, z: b.z + Math.cos(b.yaw) * 1.7 }; p.y = G.w.P.floor(p.x, p.z, b.y + 1); scene(p, b.yaw + Math.PI);
  talk([...s.start, { who: N.who, text: s.real.gate }], () => { NIGHT.go(N, 'tria'); keep(); put(); play(); $('fade').className = ''; }, (i) => { if (i === last + 2) { mode = 'dark'; $('fade').className = 'on'; setTimeout(part, 480); } });
}
function scene(p, yaw) { meet(p, yaw); const b = G.b; b.yaw = face(b, p); C.reset(b); C.yaw = b.yaw + 1.25; C.pitch = 0.04; C.mid = { x: (b.x + p.x) / 2, y: p.y, z: (b.z + p.z) / 2 }; $('top').hidden = true; document.body.className = 'play'; }
const hush = () => { if (S0.sound) { snd.start(); snd.world(G.w.sound); } speak(); };
function reunion() { const s = SCRIPT[N.who], g = G.w.gate; scene(g, face(g, G.b)); talk(morning(N), () => { NIGHT.finish(N); keep(); const n = NIGHT.count(N), all = n >= NIGHT.MOST; card('朝になった', `<p>${s.end}</p><p>届けた言葉 ${n}つ</p>`, [all ? ['題の画面へ', '', () => title()] : ['次の夜へ', 'のこりの灯をさがす。いまの灯は残る', () => { NIGHT.next(N); travel('tria'); }], ...(all ? [] : [['題の画面へ', '', () => title()]])]); }); }
function tooLate() { const r = late(N), n = NIGHT.count(N); NIGHT.next(N); keep(); hud(false); card('朝になった', `<p>寝坊した。始発は、もう出たあと。</p><p class="mail"><b>${NAME[r.who]}から</b>${r.text}</p><p>${n ? `ともした灯${n}つは、そのまま残っている。` : 'また、夢の続きへ。'}</p>`, [[`${N.night}つめの夜へ`, '', () => travel('tria')], ['題の画面へ', '', () => title()]]); }

const inp = input({ canvas: $('cv'), stick: $('stick'), button: $('act'), on: () => mode === 'play', look: (a, b) => C.look(a, b) });
const coarse = () => (matchMedia('(pointer:coarse)').matches ? 1 : 0), hud = (on) => { for (const i of ['bar', 'chips', 'act']) $(i).hidden = !on; $('ride').hidden = true; };
function play() { hush(); const back = mode === 'card'; mode = 'play'; document.body.className = 'play'; $('top').hidden = true; hud(true); $('act').textContent = actName(); document.activeElement.blur(); if (back) return; C.reset(G.b); say(N && N.at === 'home' ? `駅で、${NAME[SCRIPT[N.who].partner]}が待っている` : HELP[G.b.mode][coarse()], 7); if (N && N.at !== 'real' && !S.lit.length) { const s = SCRIPT[N.who][N.at]; if (N.at === 'home') for (const x of s.wake) then(x, 4); then(s.enter, 5); if (G.echo && !N.seen) { N.seen = true; then('物に近づくと押せる。押した力は、少しおくれて、もう一度とどく', 6); } } }
function title(msg) { mode = 'top'; inp.calm(); quietly(); part(); document.body.className = ''; $('top').hidden = false; hud(false); $('say').style.opacity = 0; sayQ = []; $('lead').textContent = msg || LEAD[S0.tab]; snd.stop && snd.on && quiet(); put(); paint(); $('go').focus({ preventScroll: true }); }
const quiet = () => { try { snd.stop(); } catch (e) { /* まだ鳴らしていない */ } };

// 乗り物：近くにいる時だけ「のる」、乗っている間は「おりる」。キーは F
const actName = () => G.ride ? G.ride.K.act : G.b.mode === 'swim' ? '強くかく' : 'とぶ', aboard = () => { if (mode === 'play') toggle(G); }; let close = null;
$('ride').addEventListener('click', () => { aboard(); $('ride').blur(); }); addEventListener('keydown', (e) => { if (e.code === 'KeyF' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) aboard(); });
function rides() { const o = nearby(G), r = G.ride, s = r ? (r.off ? '止まる…' : 'おりる') : o ? 'のる' : '', a = actName(); $('ride').hidden = !s; if (s && $('ride').firstChild.data !== s) $('ride').firstChild.data = s; if ($('act').textContent !== a) $('act').textContent = a; if (o && o !== close && sayT <= 0) show(`${o.K.name}がある。${coarse() ? '「のる」' : 'F '}で乗る`, 3); close = o; }

const EV = {
  ride: (o) => { snd.jump(); then(o.ride === 'scooter' ? '引いた方へ進む。階段はのぼれない' : '引いた方へ進む。浮き舟は、水の上も渡れる', 4); }, noexit: () => say('ここでは、おりる所がない', 3), walk: () => then('灯は、おりて自分の足でともす', 4),
  light: (n) => { dots(); snd.lamp(S.lit.length); if (!N) { say(`灯がともった。のこり${G.w.lights.length - S.lit.length}つ`); return; } then(SCRIPT[N.who].tria.lit[n], 4); after = { n, open: NIGHT.unlock(N) }; keep(); },
  open: () => { if (!N) say('灯がともって、門が開いた。のこりの灯は寄り道', 5); }, shut: () => say('門は、まだ閉じている。灯を1つともすと開く'), splash: () => { snd.swish(); say('海に落ちた。さっきの場所へもどる', 2); }, push: (v) => { snd.bump(v.no ? 9 : 4); if (v.no && near !== 'heavy') { near = 'heavy'; then('重い。おくれて届く力と、いっしょに押せれば', 4); } }, echo: (v) => (v.both ? snd.gate() : snd.ring()), jump: () => snd.jump(), land: (v) => snd.land(v), bump: (v) => snd.bump(v), swish: () => snd.swish(), ring: () => snd.ring(), 
  gate: () => { snd.gate(); if (N) { if (N.at === 'home') reunion(); else { const k = NIGHT.after(N.at); travel(k); } return; } mode = 'end'; setTimeout(() => title('門をくぐった。つぎは、どの世界へ行く？'), 1400); } };
const REST = { x: 0, y: 0, z: 0, hold: false };
function tick(dt) {
  t += dt; const b = G.b;
  if (mode === 'play') { const i = inp.read(); if (b.mode !== 'swim' && i.qe) C.look(-i.qe * 1.9 * dt, 0); step(G, S, C.steer(i, b.mode), dt); C.step(b, i, dt); if (N) night(dt); for (const e of G.ev.splice(0)) if (EV[e.type]) EV[e.type](e.v); snd.speed(b.v); if (vo && N) vo.move(N.who, G.ride || b.air ? REST : b, dt); if (mode === 'play') rides(); }
  else if (mode === 'talk') { const y = b.yaw; step(G, S, REST, dt); b.yaw = y; C.step(b, REST, dt); G.ev.length = 0; }
  hero.set({ ...b, joy: b.joy > 0 }, t, dt); if (friend) friend.h.set(friend.s, t, dt); if (mode === 'play' && hero.hit && b.mode === 'run' && !b.air) snd.step(b.v); if (sayT > 0 && (sayT -= dt) <= 0) { const q = sayQ.shift(); if (q) show(...q); else $('say').style.opacity = 0; }
}
// 夜の1コマ：灯の目ざめ、町の人、空の明るさ、朝
function night(dt) {
  const s = SCRIPT[N.who], b = G.b, g = G.w.gate, f = G.ride ? { wake: -1, recall: -1 } : find(N.who, G, S, dt); if (f.wake >= 0) { snd.ring(); say(s.tria.wake[f.wake], 4); } if (f.recall >= 0) say(s.tria.recall[f.recall], 4);
  if (after && sayT <= 0) { const { n, open } = after, o = () => { if (open) { then(s.tria.open, 4); then('朝へもどる門が開いた。「行き先」からも、目をさませる', 5); } }; after = null; if (friend && !G.ride && away(G.w.lights[n], b) < 9) { chat(s.tria.chat[n], o); return; } o(); }
  if ((skyT -= dt) < 0) { skyT = 0.5; V.light(sky(NIGHT.dawn(N))); if (Math.floor(N.t / 5) !== Math.floor((N.t - 0.5) / 5)) keep(); if (N.at === 'tria') town();
    wait = N.at !== 'tria' || S.lit.length || !G.w.lights.some((l) => !l.awake && away(l, b) < NEAR[b.mode]) ? 0 : wait + 0.5; if (wait === 7) then(s.hint, 5); }
  if (NIGHT.tick(N, dt)) tooLate();
}
// 灯のそばに、町の人を1人立たせる。いちばん近い灯の人だけ
function town() { let k = -1, d = 75; G.w.lights.forEach((l, i) => { const e = away(l, G.b); if (e < d) { d = e; k = i; } }); if (k < 0) { if (friend) part(); return; } const l = G.w.lights[k]; if (!friend || friend.n !== k) { const p = beside(l); meet(p, face(p, l), TOWN[k]); friend.n = k; } if (d < 14) friend.s.yaw = face(friend.s, G.b); }
const beside = (l) => { const f = l.from[0], a = Math.atan2(f[0] - l.x, f[2] - l.z) + 1.9, P = G.w.P, p = { x: l.x + Math.sin(a) * 2.6, z: l.z + Math.cos(a) * 2.6 }; p.y = P.floor(p.x, p.z, l.y + 1); return p; };
function chat(list, end) { const b = G.b, p = friend.s; p.yaw = face(p, b); C.mid = { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, z: (b.z + p.z) / 2 }; C.yaw = face(b, p) + 1.25; C.pitch = 0.04; C.k = 1; talk(list, () => { C.mid = null; C.reset(b); mode = 'play'; hud(true); document.activeElement.blur(); end(); }); }
function chip(id, p, text) { const e = $(id); e.hidden = !p; if (!p) return; const b = G.b; e.lastElementChild.textContent = text(Math.round(Math.hypot(p.x - b.x, p.z - b.z, b.mode === 'swim' ? p.y - b.y : 0))) + (b.mode === 'swim' && Math.abs(p.y - b.y) > 4 ? (p.y > b.y ? '（上）' : '（下）') : ''); e.querySelector('path').setAttribute('transform', `rotate(${(-wrap(Math.atan2(p.x - b.x, p.z - b.z) - C.yaw) * 57.2958).toFixed(1)})`); }
function draw(dt) {
  C.place(V.cam, G, dt, mode === 'top', t); V.draw(G, S, t, dt); if (mode !== 'play') return; const n = next(G, S), l = n.n >= 0 ? G.w.lights[n.n] : null, dim = l && l.awake === false, close = dim && away(l, G.b) < NEAR[G.b.mode];
  chip('near', l && n, (d) => (close ? '灯は、この近く' : dim ? `${l.name || '灯'}のほうへ ${d}m` : `灯まで ${d}m`)); $('near').firstElementChild.style.display = close ? 'none' : ''; chip('door', open(S) && exit(G), (d) => `${N && N.at !== 'tria' ? '駅' : '門'}まで ${d}m`);
}

// 重い端末では、細かさを下げる
let dpr = 2, slow = 0, cnt = 0; const fit = () => V.size(innerWidth, innerHeight, dpr);
function frame(now) { requestAnimationFrame(frame); const real = now - last, dt = Math.min(0.05, real / 1000); last = now; if (document.hidden || !G) return; if (++cnt > 40 && real < 300) { slow += (real - slow) * 0.04; if (slow > 30 && dpr > 0.8 && cnt > 100) { dpr -= 0.4; cnt = 0; slow = 0; fit(); } } tick(dt); draw(dt); }

$('cast').innerHTML = HEROES.map((k) => `<button data-v="${k}" ${SCRIPT[k] ? '' : 'disabled'}><b>${NAME[k]}</b><span>${SCRIPT[k] ? 'この人の夜を歩く' : '準備中'}</span></button>`).join('');
$('worlds').innerHTML = Object.entries(WORLDS).map(([k, w]) => `<button data-v="${k}"><b>${w[0]}</b><span>${w[1]}</span></button>`).join(''); $('who').innerHTML = Object.entries(NAME).filter(([k]) => k !== 'town').map(([k, n]) => `<button data-v="${k}">${n}</button>`).join('');
$('top').addEventListener('click', (e) => { const b = e.target.closest('button[data-v]'); if (!b || mode !== 'top') return; if (b.parentNode.id === 'cast') return; if (b.parentNode.id === 'tabs') { if (S0.tab === b.dataset.v) return; tab(b.dataset.v); save(); $('lead').textContent = LEAD[S0.tab]; put(); wear(); paint(); return; } const k = b.parentNode.id === 'who' ? 'who' : 'world'; if (S0[k] === b.dataset.v) return; S0[k] = b.dataset.v; save(); paint(); if (k === 'who') wear(); else put(); });
$('go').addEventListener('click', () => { if (mode === 'top') { if (N) begin(); else play(); } }); $('back').addEventListener('click', () => (N ? where() : title()));
$('vo').addEventListener('click', () => { S0.voice = !S0.voice; save(); paint(); if (vo) vo.set(S0.sound && S0.voice); });
$('limit').addEventListener('click', () => { N.limit = !N.limit; keep(); paint(); }); $('again').addEventListener('click', (e) => { if (e.target.dataset.sure) { delete e.target.dataset.sure; const l = N.limit; N = NIGHT.fresh(N.who); N.limit = l; keep(); put(); paint(); } else { paint(); e.target.dataset.sure = 1; e.target.textContent = '灯を全部消して、はじめから？'; } });
 $('snd').addEventListener('click', () => { S0.sound = !S0.sound; save(); paint(); snd.set(S0.sound); if (S0.sound) snd.world(G.w.sound); speak(); $('snd').blur(); });
addEventListener('keydown', (e) => { if (e.code === 'Escape' && mode === 'play') { if (N) where(); else title(); } }); addEventListener('resize', () => V && fit()); document.addEventListener('visibilitychange', () => snd.hide(document.hidden));

$('piano').textContent = CREDIT;
(async () => { tab(S0.tab); $('lead').textContent = LEAD[S0.tab]; paint(); try { V = view($('cv')); } catch (e) { $('go').textContent = 'この端末では、3Dの絵を出せませんでした'; return; }
  try { const [k, r] = await Promise.all([cast('frame.bin?v=4'), import(new URL(RAPIER, location.href).href)]); K = k; RA = r.default; await RA.init(); } catch (e) { $('go').textContent = '読みこめませんでした。開き直してください'; console.error(e); return; }
  if (!S0.sound) snd.set(false); fit(); put(); wear(); mode = 'top'; $('go').disabled = false; paint(); window.__tri = { V, C, inp, tick, draw, play, title, snd, get G() { return G; }, get S() { return S; }, get mode() { return mode; }, get N() { return N; }, get friend() { return friend; }, get vo() { return vo; } }; if (Q.has('still')) { tick(1 / 60); draw(1 / 60); } else requestAnimationFrame((n) => { last = n; frame(n); }); })();
