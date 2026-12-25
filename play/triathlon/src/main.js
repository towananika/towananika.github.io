// 組み立て：題の画面、遊ぶ画面、音。遊びの中身は sim.js、絵は view.js、カメラは camera.js、操作は input.js
import { view } from './view.js';
import { camera, near as closer, ZOOM } from './camera.js';
import { zoom } from './zoom.js';
import { input } from './input.js';
import { cast } from './hero.js';
import { enter, step, next, exit, kindle, wear as suit } from './sim.js';
import { from, open } from './rules.js';
import * as NIGHT from './night.js';
import { SCRIPT, HEROES, morning, late } from './story.js';
import { prepare, find, away, NEAR } from './find.js';
import { dawnSky } from './sky.js';
import { ambient, CREDIT as PIANO } from '../amb/amb.js';
import { nearby, toggle } from './ride.js';
import { NAME, PICK, PEOPLE, TOWN } from './people.js';
import { gather, together, swap, ask } from './crew.js';
import { echo } from './echo.js';
import { sound } from './sound.js';
import { CREDIT } from '../music/music.js';
import { voice } from '../voice/voice.js';
import { field } from './field.js';
import { closet } from './wear/dress.js';
import { HERO } from './wear/looks.js';
import { crowd } from './heart.js';
import * as QUEST from './quest.js';
import { E } from './echo.js';

const RAPIER = 'vendor/rapier-web.js', BODIES = 'frame.bin?v=17'.split('?')[1]; let RA = null; // 物理エンジン（Rapier 0.21.0、Apache-2.0）
const $ = (i) => document.getElementById(i), KEY = 'triathlon-worlds-v1', css = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const WORLDS = { real: ['現実', '本物の町を歩く'], tria: ['トライア', 'もう1つの町を歩く'], athlon: ['アスロン', '海を泳ぐ'], start: ['はじまりの土地', '地形だけの土地を歩く'] };
const HELP = { run: ['WASD か矢印で走る。スペースでとぶ。引くと、まわりを見る', '左を引くと走る。右を引くと、まわりを見る'], swim: ['見ている方へ泳ぐ。引くと向きがかわり、E で上、Q で下', '左を引くと、見ている方へ泳ぐ。右を引くと、向きがかわる'] };
const Q = new URLSearchParams(location.search), C = camera(), snd = sound(); let S0 = { tab: 'night', world: 'real', team: ['nagi'], free: ['nagi'], sound: true, voice: true, nights: {} }; try { Object.assign(S0, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* こわれた記録は使わない */ } // athlon を選ぶ画面に出すのは、開発の時（?dev か ?world=athlon）だけ
const SEE = Q.has('dev') || Q.get('world') === 'athlon'; if (!SEE) delete WORLDS.athlon; if (Q.get('world') !== 'start') delete WORLDS.start; // 地形だけの土地（準備中）は、?world=start の時だけ
const SPOT = /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(Q.get('at') || '') ? Q.get('at').split(',').map(Number) : null; const was0 = { world: S0.world, tab: S0.tab }; if (Q.get('world')) { S0.world = Q.get('world'); S0.tab = 'free'; } if (S0.tab !== 'free') S0.tab = 'night'; if (['nagi', 'ren', 'kaya'].includes(Q.get('who')) && S0.tab === 'night') S0.team = [Q.get('who')]; /* 紹介の遊びで選ばれた人。灯の記録は1人ずつ別なので、消えない */ delete S0.easy; /* 前の版が、起動の時の停止で下げた値 */ if (!S0.nights || typeof S0.nights !== 'object') S0.nights = {}; if (!WORLDS[S0.world]) S0.world = 'real';  const ALL = Object.keys(NAME).filter((k) => k !== 'town'), MANY = 3;
for (const k of ['team', 'free']) { const a = Array.isArray(S0[k]) ? [...new Set(S0[k].filter((v) => (k === 'team' ? HEROES : ALL).includes(v)))].slice(0, MANY) : []; S0[k] = a.length ? a : ['nagi']; } if (!SCRIPT[S0.team[0]]) S0.team = ['nagi'];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Q.get('world') === 'start' ? { ...S0, ...was0 } : S0)); /* 準備中の土地は、次に開く世界として覚えない */ } catch (e) { /* 保存できなくても遊べる */ } };

if (window.TriLang) { const D = window.TriLang.D, all = Object.entries(QUEST.TEXT); for (const [, [a, b]] of all) for (let n = 0; n < 7; n++) D[a.replace('{n}', n)] = b.replace('{n}', n); for (const [a, b] of QUEST.SMALL) D[a] = b; for (const e of QUEST.EXTRA) D[e.text] = e.en; }
let V = null, K = null, G = null, S = null, hero = null, mode = 'load', t = 0, last = 0, sayT = 0; const heroes = {};
// N＝夜の進み（night.js）。「自由に見て回る」時は null
let N = null, sky = null, after = null, near = '', skyT = 0, wait = 0, friend = null, sayQ = [];
const show = (s, n) => { $('say').textContent = s; $('say').style.opacity = 1; sayT = Math.max(n || 3, (N && vo ? vo.say(N.who, s) : 0) + 0.6); }, say = (s, n) => { sayQ = []; show(s, n); }, then = (s, n) => { if (sayT > 0) sayQ.push([s, n]); else show(s, n); };
// 声（voice/）：音の仕組みは、はじめの1押しのあとにできる。台本から、いまの場面のせりふだけを先に読む
let vo = null; const texts = (o) => (typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(texts) : []), SCENES = { real: ['start', 'real'], tria: ['tria', 'hint', 'home'], home: ['home', 'meet', 'words', 'reply'] };
function speak() { if (!snd.ac) return; if (!vo) vo = voice(snd.ac, snd.out, { dir: 'voice/', duck: (v) => { snd.duck(v); if (fld) fld.duck(v); } }); vo.set(S0.sound && S0.voice); vo.ahead(G.id, []); if (N) for (const id of [N.who, SCRIPT[N.who].partner]) vo.ahead(id, SCENES[N.at].flatMap((k) => texts(SCRIPT[N.who][k]))); }
// 録音の足音と、まわりの音（夜の虫、朝の鳥）
let amb = null, ambW = null; // 環境の音（録音）。w.amb＝{ now: { hour, rain, wet, wind, work }, put(a) }
function nature() { if (ambW && ambW !== G.w) { amb.stop(0.6); amb = ambW = null; } if (!snd.ac || !S0.sound || !G.w.amb) return; if (!amb) { amb = ambient(snd.ac, snd.out, { dir: 'amb/' }); ambW = G.w; G.w.amb.put(amb); } if (G.w.amb.lit) { G.w.amb.lit = false; amb.lamp(); $('credit').textContent = `${G.w.credit} / ${PIANO}`; } amb.update({ x: G.b.x, z: G.b.z, fx: Math.sin(C.yaw), fz: Math.cos(C.yaw) }, G.w.amb.now); }
let fld = null; const AROUND = { real: 'night', home: 'hill' }; function around() { if (!snd.ac) return; if (!fld) fld = field(snd.ac, snd.out); fld.place(S0.sound ? AROUND[G.w.sound] || null : null, 3); }
const foot = (b) => { const g = G.w.P.ground; if (!fld || !fld.step(b.v, { wet: !!g && g(b.x, b.z) === 'wet' })) snd.step(b.v); };
const quietly = () => { if (vo) vo.hush(); };
const press = (id, v) => { for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v); };
const LEAD = { night: QUEST.TEXT.lead0[0], free: '物にさわれる世界を、自由に動きまわる。' };
function paint() {
  press('worlds', S0.world); press('tabs', S0.tab); $('snd').textContent = S0.sound ? '音あり' : '音なし'; $('vo').textContent = S0.voice ? '声あり' : '声なし'; $('vo').setAttribute('aria-pressed', S0.voice); $('limit').hidden = $('again').hidden = !N; $('pfree').hidden = !!N; const L = team(); $('team').innerHTML = `<span><b>${L.map((k) => NAME[k]).join('、')}</b>${L.length < 2 ? '1人で行く' : N ? `主役は${NAME[L[0]]}` : 'いっしょに歩く'}</span><i>キャラを選ぶ</i>`; $('back').textContent = N ? 'メニュー' : S0.world === 'start' ? '地図にもどる' : '世界をえらぶ'; if (mode !== 'load') $('go').textContent = go();
  if (N) { $('limit').textContent = N.limit ? `朝の期限：あり（${NIGHT.LONG / 60}分で朝）` : '朝の期限：なし（朝は来ない）'; $('limit').setAttribute('aria-pressed', !N.limit); $('again').hidden = !NIGHT.count(N) && N.night === 1; $('again').textContent = 'はじめから'; }
}
const go = () => !N ? 'この世界へ入る' : N.end ? '次の夜へ' : NIGHT.count(N) || N.night > 1 || N.t > 5 ? `${N.night}つめの夜のつづきから` : '夜をはじめる';
function skin(p) { const r = document.documentElement; r.style.setProperty('--bg', css(p.bg)); r.style.setProperty('--ink', p.day ? '#1d2b3a' : '#eef4ff'); r.style.setProperty('--lamp', css(p.lamp)); r.style.setProperty('--glass', p.day ? 'rgb(255 255 255/.78)' : 'rgb(8 14 34/.66)'); r.style.setProperty('--line', p.day ? 'rgb(29 43 58/.35)' : 'rgb(238 244 255/.35)'); document.querySelector('meta[name=theme-color]').content = css(p.bg); }
const team = () => (S0.tab === 'night' ? S0.team : S0.free);
// 体は1人ずつ読む（tools/split.cjs）。need(だれ) は、足りない人だけを読む。1度だけやり直す
const coming = {}, has = (id) => !!K && K.ids.includes(id), body = (id) => `body/${id}.pk.bin?${BODIES}`, need = (ids) => Promise.all([...new Set(ids)].filter((id) => !has(id)).map((id) => coming[id] || (coming[id] = K.more(body(id)).catch(() => K.more(body(id))).finally(() => { delete coming[id]; }))));
const cast1 = (id) => heroes[id] || (heroes[id] = K.make(id)), face = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
function put() {
  // 自由に見て回る現実は、本物の町だけ。光の灯と門は、夢の町の物なので置かない
  if (G) G.space.free(); const k = N ? N.at : S0.world; S = from(k); G = enter(k, RA, SPOT); if (!N && k === 'real') { G.w.lights = []; G.w.gate = { ...G.w.gate, y: -999, hide: true }; } friend = null; bubbles = 0;
  const ids = N && k !== 'tria' ? [N.who] : team(), own = ids.find((id) => (PEOPLE[id] || {}).power === 'echo'); gather(G, ids, Date.now() % 9973); G.star = N ? N.who : null; if (k === 'tria' && own) G.echo = echo(own);
  if (N) { prepare(G, S, N, k); after = null; near = ''; } G.finds = N && k === 'tria' ? QUEST.finds(G.w).map((q, i) => ({ ...q, got: N.found.includes(i) })) : null; toldGoal = '';
  dress(); raise(); V.world(G); $('credit').textContent = G.w.credit || ''; skin(G.w.pal); if (N) { sky = dawnSky(k, G.w.pal, V.base(G.w)); skyT = 0; if (k === 'home') meet(G.w.gate, G.w.gate.yaw); } C.reset(G.b); $('dots').innerHTML = G.w.lights.map(() => '<i></i>').join(''); dots();
}
// 相手や町の人を立たせる
function meet(p, yaw, id) { friend = { id: id || SCRIPT[N.who].partner, h: cast1(id || SCRIPT[N.who].partner), s: { mode: 'run', x: p.x, y: p.y, z: p.z, yaw, v: 0 } }; V.meet(friend.h); }
const part = () => { friend = null; C.mid = null; V.meet(null); };
// 動かす人と、いっしょに歩く人の、見た目と体（重さ・力）
// 成長：ともした灯の数で、とぶ高さ、魔法の届く長さ、走る速さが上がる（quest.js）
function raise() { const g = QUEST.grow(N && N.at === 'tria' ? N.lit.tria.length : 0); G.w.leap = g.leap; E.REACH = g.reach; E.PUSH = g.push; for (const c of [G, ...G.crew]) { if (c.top0 == null || c.top0man !== c.man) { c.top0 = c.man.top; c.top0man = c.man; } c.man.top = c.top0 * g.top; } }
function dress() { hero = cast1(G.id); suit(G, hero.body); for (const c of G.crew) { c.h = cast1(c.id); suit(c, c.h.body); } V.setHero(hero, G.crew.map((c) => c.h)); C.at = () => hero.head(); }
let bubbles = 0;
// 主役の服（ネセマは、雨上がりのケープとかさ）。泳ぐ時、乗り物の上、?dev の線の絵では、もとの服
let rack = null; const robe = Q.has('dev') ? {} : HERO;
const wardrobe = () => rack || (rack = closet('wear-hero.pk.bin?v=3'));
function clothe(h, on) {
  if (!on) { if (h.w) { h.w.off(); h.w = null; } return; } if (h.w || h.busy) return; h.busy = true;
  wardrobe().then((c) => { h.busy = false; if (!h.w && h.robed) { h.w = c.dress(h, robe[h.id].at(-1), { px: innerWidth < 800 ? 700 : 900 }); h.w.step(1 / 60, { hold: 1 }); V.soon(); } }, (e) => console.warn('服を読めないので、もとの服のまま', e)); // 読めない時は h.busy のまま＝くり返し読まない
}
// 心臓と息（heart.js）。着地や灯で、気持ちも動く
const HB = crowd(); let chest = null; function pulse(h, s, dt) { const c = V.cam.position, b = HB.step(dt, h.id, { v: Math.min(s.v || 0, 7), mode: s.ride ? 'ride' : s.mode, slope: s.slope || 0, talk: mode === 'talk', stride: h.run.ph }, mode === 'pick' ? 2 : Math.hypot(c.x - s.x, c.z - s.z)); if (h === hero) chest = b; return b; }
function pose(h, s, t, dt) { s.body = pulse(h, s, dt); h.robed = !!robe[h.id] && s.mode === 'run' && !s.ride; clothe(h, h.robed); if (h.w) { s.hold = true; s.y += h.w.lift; } h.set(s, t, dt); if (h.w) h.w.step(dt, { v: s.v, yaw: s.yaw, hold: 1 }); }
// 動かす人を替える。押し続けると「みんなで来て」
function faces() { $('crew').hidden = mode !== 'play' || G.crew.length < 1; if (!G.crew.length) return; const L = team(); $('crew').innerHTML = L.map((k, i) => `<button data-v="${k}" aria-pressed="${k === G.id}" aria-label="${NAME[k]}を動かす（${i + 1}）">${NAME[k]}</button>`).join(''); }
function to(id) { if (mode !== 'play' || id === G.id) return; if (G.ride) { say('おりると、ほかの人に替われる', 3); return; } if (!swap(G, id)) return; dress(); raise(); C.reset(G.b); faces(); snd.ring(); say(`${NAME[id]}を動かす`, 2); }
function come() { if (mode !== 'play' || !G.crew.length) return; ask(G, { kind: 'come' }); say('みんなで来て', 1.5); }
const dots = () => { [...$('dots').children].forEach((e, i) => { e.className = (N ? S.lit.includes(i) : i < S.lit.length) ? 'on' : ''; }); $('dots').setAttribute('aria-label', `ともした灯 ${S.lit.length} / ${G.w.lights.length}`); };
const keep = () => { if (N) S0.nights[N.who] = N; save(); };
function tab(v) { S0.tab = v; N = v === 'night' ? NIGHT.load(S0.nights[S0.team[0]], S0.team[0]) : null; }

// 話す：1行ずつ。押すと次へ
let rows = [], done = null, row = 0, rowT = 0;
function talk(list, end, each) { mode = 'talk'; inp.calm(); rows = list; row = -1; done = end; talk.each = each; for (const i of ['bar', 'chips', 'act', 'crew']) $(i).hidden = true; $('ride').hidden = $('wake').hidden = true; $('say').style.opacity = 0; sayQ = []; sayT = 0; $('talk').hidden = false; line(); }
function line() { if (++row >= rows.length) { $('talk').hidden = true; quietly(); const f = done; done = null; f(); return; } const r = rows[row]; $('talk').children[0].textContent = NAME[r.who]; $('talk').children[1].textContent = r.text; quietly(); if (vo) vo.say(r.who, r.text); rowT = performance.now(); if (talk.each) talk.each(row, r); $('talk').focus({ preventScroll: true }); }
$('wake').addEventListener('click', () => travel('home')); $('skip').addEventListener('click', () => { if ($('talk').hidden) return; row = rows.length; line(); });
$('talk').addEventListener('click', () => { if (performance.now() - rowT > 200) line(); });
// 暗くして、つぎの場面へ
function cut(f) { mode = 'cut'; inp.calm(); quietly(); $('fade').className = 'on'; setTimeout(() => { f(); clear(); }, 480); }
// 実在の町は、組み立てに数秒かかる。そのあいだ、読みこみ中と出してから始める
const cast0 = () => [...team(), ...(N ? [N.who, SCRIPT[N.who].partner] : [])];
// 絵を描く準備（色の計算の部品づくり）が終わるまで、暗いまま待って、終わったら見せる
const clear = () => V.warm().then(() => { $('fade').className = ''; });
function build(f) { const ready = cast0().every(has); $('fade').className = 'on now'; const go = () => setTimeout(() => { f(); clear(); }, 60); if (ready) go(); else need(cast0()).then(go, () => { $('fade').className = ''; mode = 'top'; $('top').hidden = false; $('lead').textContent = '読みこめませんでした。もう一度押してください'; }); }
// 札：見出し、文、ボタン。[ラベル, 小さい文, する事, 押せるか]
function card(title, html, list) { mode = 'card'; inp.calm(); const box = $('card').firstElementChild; box.innerHTML = `<h2 id="ct">${title}</h2>${html}` + list.map((b, i) => `<button class="${i ? '' : 'main'}" ${b[3] === false ? 'disabled' : ''}>${b[0]}${b[1] ? `<span>${b[1]}</span>` : ''}</button>`).join(''); [...box.querySelectorAll('button')].forEach((e, i) => e.addEventListener('click', () => { $('card').hidden = true; list[i][2](); })); $('card').hidden = false; box.querySelector('button:not(:disabled)').focus({ preventScroll: true }); }

// 夜
const travel = (k) => { NIGHT.go(N, k); keep(); cut(() => { put(); play(); }); };
const PLACE = { tria: '夢の町', home: '朝の駅' };
function where() { card('メニュー', '', [['ここにもどる', '', play], ...Object.keys(PLACE).filter((k) => k !== N.at && N.at !== 'home').map((k) => { const on = N.open.includes(k); return [PLACE[k], !on ? '灯を1つともすと、目をさませる' : `目をさまして、${NAME[SCRIPT[N.who].partner]}に会う`, () => travel(k), on]; }), ...(N.skip && N.at === 'tria' ? [['はじまりの駅の話を聞く', '眠る前の、ビモナとの話'.replace('ビモナ', NAME[SCRIPT[N.who].partner]), () => cut(() => { N.at = 'real'; N.skip = false; put(); begin(); })]] : []), ['キャラを選ぶ', '', () => { title(); pick(); }], [S0.voice ? '声を消す' : '声を出す', '', () => { $('vo').click(); where(); }], ...(window.TriLang ? [[TriLang.lang === 'en' ? '日本語' : 'English', '', () => $('lang').click()]] : []), ['題の画面へ', 'ここまでの灯は残る', () => title()]]); }
function begin() {
  if (N.end) NIGHT.next(N); keep(); if (N.at !== 'real') { put(); play(); if (N.at === 'tria' && N.night > 1) say(`${N.night}つめの夜`, 3); then(HELP[G.b.mode][coarse()], 6); return; }
  // はじまり：夜の駅で話す → 暗くなって、ふとんの中 → 夢の町へ
  const s = SCRIPT[N.who], b = G.b, g = G.w.meet || G.w.gate, last = s.start.map((r) => r.who).lastIndexOf(s.partner); b.x = g.x; b.y = g.y; b.z = g.z; b.yaw = g.yaw + (G.w.meet ? 1.9 : -1.9); G.space.move(b, true); hush(); const p = { x: b.x + Math.sin(b.yaw) * 1.7, z: b.z + Math.cos(b.yaw) * 1.7 }; p.y = G.w.P.floor(p.x, p.z, b.y + 1); scene(p, b.yaw + Math.PI);
  talk([...s.start, { who: N.who, text: s.real.gate }], () => { part(); NIGHT.go(N, 'tria'); keep(); $('fade').className = 'on'; setTimeout(() => { put(); play(); clear(); }, 60); }, (i) => { if (i === last + 2) { mode = 'dark'; $('fade').className = 'on'; setTimeout(part, 480); } });
}
function scene(p, yaw) { meet(p, yaw); const b = G.b; b.yaw = face(b, p); const m = G.w.meet, side = m && Math.cos(b.yaw - 1.25 - m.yaw) < Math.cos(b.yaw + 1.25 - m.yaw) ? -1.25 : 1.25; C.reset(b); C.yaw = b.yaw + side; C.pitch = 0.04; C.talk = 1; C.span = Math.hypot(b.x - p.x, b.z - p.z); C.mid = { x: (b.x + p.x) / 2, y: p.y, z: (b.z + p.z) / 2 }; $('top').hidden = true; document.body.className = 'play'; }
const hush = () => { if (S0.sound && ready) { snd.start(); snd.world(G.w.sound); } speak(); around(); };
function reunion() { const s = SCRIPT[N.who], g = G.w.gate; scene(g, face(g, G.b)); talk(morning(N), () => { NIGHT.finish(N); keep(); const n = NIGHT.count(N), all = n >= NIGHT.MOST; const to = s.partner; card('朝になった', `<p>${s.end}</p><p>届けた言葉 ${n}つ</p>`, [all ? [`つぎは、${NAME[to]}の夜へ`, '', () => { S0.team = [to, ...S0.team.filter((v) => v !== to)].slice(0, MANY); tab('night'); save(); if (N.end) NIGHT.next(N); build(() => { put(); launch(); }); }] : ['次の夜へ', 'のこりの灯をさがす。いまの灯は残る', () => { NIGHT.next(N); travel('tria'); }], ...(all && N.found.length < QUEST.FIND.total ? [['もう一度、夢の町へ', '町に残った、小さな光をさがす', () => { NIGHT.next(N); travel('tria'); }]] : []), ['題の画面へ', '', () => title()]]); }); }
function tooLate() { const r = late(N), n = NIGHT.count(N); NIGHT.next(N); keep(); hud(false); card('朝になった', `<p>寝坊した。始発は、もう出たあと。</p><p class="mail"><b>${NAME[r.who]}から</b>${r.text}</p><p>${n ? `ともした灯${n}つは、そのまま残っている。` : 'また、夢の続きへ。'}</p>`, [[`${N.night}つめの夜へ`, '', () => travel('tria')], ['題の画面へ', '', () => title()]]); }

const inp = input({ canvas: $('cv'), stick: $('stick'), button: $('act'), on: () => mode === 'play', look: (a, b) => C.look(a, b) });
// 寄る・引く：歩く時、会話の時、選ぶ画面で、倍率を別に持つ。2本指は、右がわに2本置いた時か、ほぼ同時に置いた時だけ（左で動きながら右で見まわす操作とぶつからないように）
const wide = () => mode === 'pick' && innerWidth >= innerHeight, Z = zoom($('cv'), { lim: () => mode === 'pick' ? [0.36, 1.15] : C.mid ? [0.72, 1.35] : ZOOM, home: 1, on: () => mode === 'play' || mode === 'pick' || mode === 'talk', read: () => mode === 'pick' ? boothZ : C.mid ? C.talk : C.zoom,
  write: (v) => { if (mode === 'pick') boothZ = v; else if (C.mid) C.talk = v; else C.zoom = v; }, hit: (e) => !(wide() && e.clientX < $('pp').getBoundingClientRect().right), take: (id) => inp.drop(id), pair: (a, b) => mode !== 'play' || (a.x0 > innerWidth / 2 && b.x0 > innerWidth / 2) || (Math.abs(a.t - b.t) < 300 && Math.hypot(a.x - a.x0, a.y - a.y0) < 12),
  mid: () => wide() ? ($('pp').getBoundingClientRect().right + innerWidth) / 2 : innerWidth / 2, low: () => mode === 'pick' && !wide() ? $('pp').getBoundingClientRect().top : mode === 'talk' ? $('talk').getBoundingClientRect().top : innerHeight - 24 });
const coarse = () => (matchMedia('(pointer:coarse)').matches ? 1 : 0), hud = (on) => { for (const i of ['bar', 'chips', 'act']) $(i).hidden = !on; $('ride').hidden = $('wake').hidden = true; if (on) faces(); else $('crew').hidden = true; };
function play() { hush(); const back = mode === 'card'; mode = 'play'; document.body.className = 'play'; $('top').hidden = true; hud(true); $('act').textContent = actName(); document.activeElement.blur(); if (back) return; C.reset(G.b); if (N && N.at === 'tria' && !S.lit.length) { say(QUEST.TEXT.start[0], 3.5); then(HELP[G.b.mode][coarse()], 6); } else say(N && N.at === 'home' ? `駅で、${NAME[SCRIPT[N.who].partner]}が待っている` : HELP[G.b.mode][coarse()], 7); if (N && N.at !== 'real' && !S.lit.length) { const s = SCRIPT[N.who][N.at]; if (N.at === 'home') for (const x of s.wake) then(x, 4); then(s.enter, 5); if (G.echo && !N.seen) { N.seen = true; then('物に近づくと押せる。押した力は、少しおくれて、もう一度とどく', 6); } } }
function title(msg) { mode = 'top'; inp.calm(); quietly(); part(); document.body.className = ''; $('top').hidden = false; hud(false); $('say').style.opacity = 0; sayQ = []; $('lead').textContent = msg || LEAD[S0.tab]; snd.stop && snd.on && quiet(); put(); paint(); $('go').focus({ preventScroll: true }); }
const quiet = () => { try { snd.stop(); if (amb) { amb.stop(0.6); amb = ambW = null; } if (fld) fld.stop(); } catch (e) { /* まだ鳴らしていない */ } };

// 乗り物：近くにいる時だけ「のる」、乗っている間は「おりる」。キーは F
const actName = () => G.ride ? G.ride.K.act : G.b.mode === 'swim' ? '強くかく' : 'とぶ', aboard = () => { if (mode === 'play') toggle(G); }; let close = null;
$('ride').addEventListener('click', () => { aboard(); $('ride').blur(); }); addEventListener('keydown', (e) => { if (e.code === 'KeyF' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) aboard(); });
function rides() { const o = nearby(G), r = G.ride, s = r ? (r.off ? '止まる…' : 'おりる') : o ? 'のる' : '', a = actName(); $('ride').hidden = !s; if (s && $('ride').firstChild.data !== s) $('ride').firstChild.data = s; if ($('act').textContent !== a) $('act').textContent = a; if (o && o !== close && sayT <= 0) show(`${o.K.name}がある。${coarse() ? '「のる」' : 'F '}で乗る`, 3); close = o; }

const EV = {
  ride: (o) => { snd.jump(); then(o.ride === 'scooter' ? '引いた方へ進む。階段はのぼれない' : '引いた方へ進む。浮き舟は、水の上も渡れる', 4); }, noexit: () => say('ここでは、おりる所がない', 3), walk: () => then('灯は、おりて自分の足でともす', 4), notme: () => then(`この灯は、${NAME[G.star]}がともす`, 3),
  light: (n) => { dots(); snd.lamp(S.lit.length); HB.get(G.id).relief(); if (!N) { say(`灯がともった。のこり${G.w.lights.length - S.lit.length}つ`); return; } then(SCRIPT[N.who].tria.lit[n], 4); raise(); snd.gate(); { const k = S.lit.length; if (k < 3 || N.who) then(QUEST.TEXT['up' + k][0], 4); } after = { n, open: NIGHT.unlock(N) }; keep(); },
  open: () => { if (!N) say('灯がともって、門が開いた。のこりの灯は寄り道', 5); }, shut: () => say('門は、まだ閉じている。灯を1つともすと開く'), splash: () => { snd.swish(); say('海に落ちた。さっきの場所へもどる', 2); }, push: (v) => { snd.bump(v.no ? 9 : 4); if (v.no && near !== 'heavy') { near = 'heavy'; then('重い。おくれて届く力と、いっしょに押せれば', 4); } }, echo: (v) => (v.both ? snd.gate() : snd.ring()), jump: () => snd.jump(), land: (v) => { snd.land(v); const b = G.b, g = G.w.P.ground, wet = !!g && g(b.x, b.z) === 'wet'; if (fld) fld.step(v + 2, { wet, gain: 1.2 }); V.puff(b.x, b.y, b.z, v, wet); if (v > 5) HB.get(G.id).startle(Math.min(1, v / 10)); }, bump: (v) => snd.bump(v), swish: () => snd.swish(), ring: () => snd.ring(),
  gate: () => { snd.gate(); if (N) { if (N.at === 'home') reunion(); else { const k = NIGHT.after(N.at); travel(k); } return; } mode = 'end'; setTimeout(() => title('門をくぐった。つぎは、どの世界へ行く？'), 1400); } };
// 選ぶ画面：1人ずつ3Dで見て、1〜3人を決める。夜は、台本のある人が主役（先頭）になる
let who = 'nagi', spin = 0.35;
function pick() { mode = 'pick'; inp.calm(); $('top').hidden = true; $('pick').hidden = false; who = team()[0]; look(who); $('pgo').focus({ preventScroll: true }); }
function look(id) { who = id; spin = 0.35; if (has(id)) V.pick(cast1(id)); chosen(has(id) ? '' : '読みこみ中…'); if (!has(id)) need([id]).then(() => { if (mode === 'pick' && who === id) { V.pick(cast1(id)); chosen(); } }, () => chosen('読みこめませんでした。もう一度押してください')); }
const pool = () => (S0.tab === 'night' ? HEROES : ALL);
function chosen(msg) {
  const L = team(), night = S0.tab === 'night', p = PICK[who], i = L.indexOf(who), lead = night && i === 0, row = (a, b) => `<dt>${a}</dt><dd>${b}</dd>`;
  $('pinfo').innerHTML = `<h3>${NAME[who]}<small>${lead ? 'この夜の主役' : night && !SCRIPT[who] ? 'この人が主役の夜は、準備中' : i >= 0 ? 'いっしょに行く' : ''}</small></h3><dl>${p ? row('悩み', p.worry) + row('願い', p.wish) + row('得意', p.good) : row('悩みと願い', '準備中')}</dl>`;
  const only = i >= 0 && L.length === 1; $('padd').textContent = i < 0 ? 'いっしょに行く' : only ? (night ? '1人で行く' : 'この人が行く') : 'はずす'; $('padd').disabled = only; $('pstar').hidden = !night || lead || !SCRIPT[who];
  $('pgrid').className = night ? '' : 'many'; const left = $('pgrid').scrollLeft; $('pgrid').style.gridTemplateColumns = `repeat(${night ? 3 : 4},minmax(0,1fr))`; $('pgrid').innerHTML = pool().map((k) => { const n = L.indexOf(k); return `<button data-v="${k}" aria-pressed="${n >= 0}" ${k === who ? 'aria-current="true"' : ''}>${NAME[k]}<small>${n < 0 ? '―' : night && !n ? '主役' : 'いっしょに'}</small></button>`; }).join(''); $('pgrid').scrollLeft = left;
  $('pmsg').textContent = msg || `${MANY}人まで選べる。いま${L.length}人`; $('pgo').textContent = `${L.length > 1 ? L.length + '人' : NAME[L[0]]}で${N ? go() === '夜をはじめる' ? '夜をはじめる' : 'つづける' : '歩く'}`;
}
function choose() { const L = team(), i = L.indexOf(who); if (i >= 0) L.splice(i, 1); else if (L.length >= MANY) { chosen(`${MANY}人までです。だれかをはずすと、入れられます`); return; } else L.push(who); if (S0.tab === 'night') { const k = L.findIndex((v) => SCRIPT[v]); if (k > 0) L.unshift(...L.splice(k, 1)); } picked(); }
const picked = () => { save(); tab(S0.tab); chosen(); };
// 主役にする。1人だけの時は入れかわり、いっしょに行く人がいる時は先頭になる
function star() { const L = team(), i = L.indexOf(who); if (i >= 0) L.splice(i, 1); else if (L.length === 1) L.length = 0; else if (L.length >= MANY) L.pop(); L.unshift(who); picked(); }
function unpick(start) { S0.picked = true; save(); V.pick(null); $('pick').hidden = true; tab(S0.tab); if (start) build(() => { put(); launch(); }); else build(title); }
const launch = () => { if (N) begin(); else play(); };
$('pgrid').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) look(b.dataset.v); }); $('padd').addEventListener('click', choose); $('pstar').addEventListener('click', star); $('pgo').addEventListener('click', () => unpick(true)); $('pback').addEventListener('click', () => unpick(false)); $('team').addEventListener('click', pick);
$('cv').addEventListener('pointermove', (e) => { if (mode === 'pick' && e.buttons && !Z.two) spin += e.movementX * 0.012; });
function posed(dt) { if (!has(who)) return; const h = cast1(who); pose(h, { mode: 'run', x: 0, y: 0, z: 0, yaw: spin, v: 0, vy: 0, air: false, slope: 0, bank: 0, pitch: 0, tilt: 0 }, t, dt); }
// 縦長は、文の上のあいた所に合わせて（せまければ上半身だけ）、横長は右がわに立たせる
const mix = (a, b, k) => a + (b - a) * k; let boothZ = 1;
function booth() { const c = V.cam, port = c.aspect < 1, H = innerHeight, room = Math.max(90, $('pp').getBoundingClientRect().top - 72), tall = room < 210 ? 0.8 : 1.86; c.fov = 28; const n = closer(boothZ), face = has(who) ? cast1(who).head().y : 1.5, top = mix(1.76, face + 0.2, n), see = (port ? tall * H / room : 2.15) * boothZ, far = see / 2 / Math.tan(14 * Math.PI / 180), x = port ? 0 : -see * c.aspect * 0.22, y = port ? top - (H / 2 - 66) * see / H : mix(0.86, face, n); c.position.set(x, y + 0.25 * (1 - n), far); c.lookAt(x, y, 0); c.updateProjectionMatrix(); }
// 顔のボタン：短く押すと替わる、0.5秒押し続けると、みんなを呼ぶ
let held = null; $('crew').addEventListener('pointerdown', (e) => { const b = e.target.closest('button'); if (!b) return; clearTimeout(held); held = setTimeout(() => { held = null; come(); }, 500); }); $('crew').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (held == null && e.detail) return; clearTimeout(held); held = null; to(b.dataset.v); if (document.activeElement) document.activeElement.blur(); });
addEventListener('keydown', (e) => { if (mode !== 'play' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const n = /^Digit([1-3])$/.exec(e.code); if (n && team()[n[1] - 1]) to(team()[n[1] - 1]); if (e.code === 'KeyC') come(); });
let now = ''; const REST = { x: 0, y: 0, z: 0, hold: false };
function tick(dt) {
  t += dt; const b = G.b;
  if (mode === 'pick') { posed(dt); return; }
  if (G.crew.length && (mode === 'play' || mode === 'talk')) together(G, dt, C.yaw);
  if (mode === 'play') { const i = inp.read(); if (b.mode !== 'swim' && i.qe) C.look(-i.qe * 1.9 * dt, 0); step(G, S, C.steer(i, b.mode), dt); C.step(b, i, dt); if (N) night(dt); for (const e of G.ev.splice(0)) if (EV[e.type]) EV[e.type](e.v); snd.speed(b.v); if (vo) vo.move(G.id, G.ride || b.air ? REST : b, dt, chest); if (mode === 'play') rides(); }
  else if (mode === 'talk') { const y = b.yaw; step(G, S, REST, dt); b.yaw = y; C.step(b, REST, dt); G.ev.length = 0; }
  const eyes = (s) => (mode === 'talk' && friend ? [s.x, s.y + 1.45, s.z] : null); pose(hero, { ...b, ride: G.ride ? b.ride : null, joy: b.joy > 0, look: friend && eyes(friend.s) }, t, dt); if (friend) pose(friend.h, { ...friend.s, look: eyes(b) }, t, dt);
  for (const c of G.crew) { const o = c.out || {}; pose(c.h, { ...c.b, joy: c.b.joy > 0, look: o.look, feel: o.feel }, t, dt); if (o.say && mode === 'play' && sayT <= 0 && (bubbles -= dt) <= 0) { const s = G.minds[c.id].line(o.say); if (s) { show(`${NAME[c.id]}「${s}」`, 2.6); bubbles = 6; } } } bubbles -= dt; if (mode === 'play' && hero.hit && b.mode === 'run' && !b.air) foot(b); if (sayT > 0 && (sayT -= dt) <= 0) { const q = sayQ.shift(); if (q) show(...q); else $('say').style.opacity = 0; }
}
// 夜の1コマ：灯の目ざめ、町の人、空の明るさ、朝
function night(dt) {
  const s = SCRIPT[N.who], b = G.b, g = G.w.gate, f = G.ride || G.id !== N.who ? { wake: -1, recall: -1, catch: -1 } : find(N.who, G, S, dt); if (f.wake >= 0) { snd.ring(); say(s.tria.wake[f.wake], 4); } if (f.recall >= 0) { if (f.wake < 0 && N.who !== 'nagi') snd.ring(); say(s.tria.recall[f.recall], 4); } if (f.catch >= 0) kindle(G, S, f.catch);
  if (after && sayT <= 0) { const { n, open } = after, o = () => { const k = S.lit.length; if (open) then(s.tria.open, 4); then(k < 3 ? QUEST.text('left', 0, 3 - k) : QUEST.TEXT.leftAll[0], 4); }; after = null; if (friend && !G.ride && away(G.w.lights[n], b) < 9) { chat(s.tria.chat[n], o); return; } o(); }
  if ((skyT -= dt) < 0) { skyT = 0.5; V.light(sky(NIGHT.dawn(N))); if (Math.floor(N.t / 5) !== Math.floor((N.t - 0.5) / 5)) keep(); if (N.at === 'tria') town();
    wait = N.at !== 'tria' || S.lit.length || !G.w.lights.some((l) => !l.awake && away(l, b) < NEAR[b.mode]) ? 0 : wait + 0.5; if (wait === 7) then(s.hint, 5); }
  if (G.finds) G.finds.forEach((q, i) => { if (q.got || Math.hypot(q.x - b.x, q.y - b.y, q.z - b.z) > QUEST.FIND.near) return; q.got = true; N.found.push(i); keep(); snd.ring(); HB.get(G.id).relief(); if (N.who === 'nagi') then(QUEST.SMALL[i][0], 4); then(QUEST.text('found', 0, N.found.length), 2.5); });
  if (NIGHT.tick(N, dt)) tooLate();
}
// 灯のそばに、町の人を1人立たせる。いちばん近い灯の人だけ
function town() { let k = -1, d = 75; G.w.lights.forEach((l, i) => { const e = away(l, G.b); if (e < d) { d = e; k = i; } }); if (k >= 0 && !has(TOWN[k])) { need([TOWN[k]]).catch(() => {}); k = -1; } if (k < 0) { if (friend) part(); return; } const l = G.w.lights[k]; if (!friend || friend.n !== k) { const p = beside(l); meet(p, face(p, l), TOWN[k]); friend.n = k; } if (d < 14) friend.s.yaw = face(friend.s, G.b); }
const beside = (l) => { const f = l.from[0], a = Math.atan2(f[0] - l.x, f[2] - l.z) + 1.9, P = G.w.P, p = { x: l.x + Math.sin(a) * 2.6, z: l.z + Math.cos(a) * 2.6 }; p.y = P.floor(p.x, p.z, l.y + 1); return p; };
function chat(list, end) { const b = G.b, p = friend.s; p.yaw = face(p, b); b.yaw = face(b, p); C.span = Math.hypot(b.x - p.x, b.z - p.z); C.talk = 1; C.mid = { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, z: (b.z + p.z) / 2 }; C.yaw = face(b, p) + 1.25; C.pitch = 0.04; C.k = 1; talk(list, () => { C.mid = null; C.reset(b); mode = 'play'; hud(true); document.activeElement.blur(); end(); }); }
function chip(id, p, text) { const e = $(id); e.hidden = !p; if (!p) return; const b = G.b; e.lastElementChild.textContent = text(Math.round(Math.hypot(p.x - b.x, p.z - b.z, b.mode === 'swim' ? p.y - b.y : 0))) + (b.mode === 'swim' && Math.abs(p.y - b.y) > 4 ? (p.y > b.y ? '（上）' : '（下）') : ''); e.querySelector('path').setAttribute('transform', `rotate(${(-wrap(Math.atan2(p.x - b.x, p.z - b.z) - C.yaw) * 57.2958).toFixed(1)})`); }
// いまやること：矢印、1行、距離を、いつも出す。光の柱は、次の灯に1本だけ
let toldGoal = '';
function quest() {
  const b = G.b, n = N.at === 'tria' ? QUEST.target(S.lit) : -1, l = n >= 0 ? G.w.lights[n] : null, again = N.night > 1 && !after, d = l ? away(l, b) : 0, k = QUEST.goal({ at: N.at, who: N.who, lit: S.lit, found: N.found.length, awake: l && l.awake, close: l && d < NEAR[b.mode], high: l && l.high, again });
  const f = k === 'again' && G.finds.filter((q) => !q.got).sort((p, q) => Math.hypot(p.x - b.x, p.z - b.z) - Math.hypot(q.x - b.x, q.z - b.z))[0], to = l || f || exit(G); G.aim = l || (k === 'home' || k === 'all' ? exit(G) : null);
  const s = k === 'meet' ? `駅で待つ${NAME[SCRIPT[N.who].partner]}と話す` : QUEST.TEXT[k][0]; chip('near', to, (m) => `${s}　${m}m`); $('near').firstElementChild.style.display = ''; $('door').hidden = true; $('wake').hidden = !(N.at === 'tria' && n < 0);
  if (toldGoal !== k) { if (toldGoal && !matchMedia('(prefers-reduced-motion:reduce)').matches) $('near').animate([{ transform: 'scale(1.12)' }, { transform: 'none' }], 500); toldGoal = k; }
}
function draw(dt) {
  if (now !== mode && mode === 'pick') { now = mode; Z.rest(); } if (mode === 'pick') { booth(); V.draw(G, S, t, dt); return; }
  C.place(V.cam, G, dt, mode === 'top', t); const e = V.cam.position; for (const c of G.crew) c.h.root.visible = Math.hypot(e.x - c.b.x, e.y - c.b.y - 1.2, e.z - c.b.z) > 1.1; if (now !== mode) { now = mode; Z.rest(); } V.draw(G, S, t, dt); if (mode !== 'play') return; if (G.w.note && sayT <= 0 && G.w.note !== G.w.told) { G.w.told = G.w.note; say(G.w.note, 4); } if (N) { quest(); return; } const n = next(G, S), l = n.n >= 0 ? G.w.lights[n.n] : null, dim = l && l.awake === false, close = dim && away(l, G.b) < NEAR[G.b.mode];
  chip('near', l && n, (d) => (close ? '灯は、この近く' : dim ? `${l.name || '灯'}のほうへ ${d}m` : `灯まで ${d}m`)); $('near').firstElementChild.style.display = close ? 'none' : ''; chip('door', open(S) && exit(G), (d) => `${N && N.at !== 'tria' ? '駅' : '門'}まで ${d}m`);
}

// 重い端末では、細かさを下げる
// 重い端末では、絵の細かさを自動で下げ、動く物の影も休ませる。次に開いた時は、その軽さから始める
let ease = Math.max(0, Math.min(3, S0.lite | 0)); const paces = []; const fit = () => { V.cheap(ease > 1); V.size(innerWidth, innerHeight, [1.6, 1.1, 0.8, 0.6][ease]); };
// 0.6秒ごとの「まん中の1コマ」で決める。町に立ってから3秒は、準備の引っかかりがあるので数えない。3回続けて重ければ1段下げ、7秒ほど余裕があれば1段もどす。もどしてまた重くなった時は、次にもどすまでを倍にする
let bad = 0, good = 0, wait0 = 3000, need0 = 12, up = false; function pace(real) {
  if (wait0 > 0) { wait0 -= Math.min(real, 100); return; }
  paces.push(real); let s = 0; for (const v of paces) s += v; if (s < 600 || paces.length < 4) return; const m = paces.sort((a, b) => a - b)[paces.length >> 1]; paces.length = 0; const to = (v) => { ease = v; S0.lite = ease; save(); fit(); };
  if (m > 26) { good = 0; if (++bad > 2 && ease < 3) { bad = 0; if (up) need0 = Math.min(200, need0 * 2); up = false; to(ease + 1); } } else { bad = 0; if (m < 18 && ++good > need0 && ease > 0) { good = 0; up = true; to(ease - 1); } }
}
function frame(now) { requestAnimationFrame(frame); const real = now - last, dt = Math.min(0.05, real / 1000); last = now; if (document.hidden || !G) return; pace(real); tick(dt); draw(dt); if (mode === 'play') nature(); }

$('worlds').innerHTML = Object.entries(WORLDS).map(([k, w]) => `<button data-v="${k}"><b>${w[0]}</b><span>${w[1]}</span></button>`).join('');
$('top').addEventListener('click', (e) => { const b = e.target.closest('button[data-v]'); if (!b || mode !== 'top') return; if (!ready) return; if (b.parentNode.id === 'tabs') { if (S0.tab === b.dataset.v) return; tab(b.dataset.v); save(); $('lead').textContent = LEAD[S0.tab]; paint(); build(put); return; } if (S0.world === b.dataset.v) return; S0.world = b.dataset.v; save(); paint(); build(put); });
$('go').addEventListener('click', () => { snd.start(); if (mode === 'top') { if (cast0().every(has)) launch(); else build(launch); } }); $('back').addEventListener('click', () => (N ? where() : S0.world === 'start' ? location.assign('first.html') : title()));
$('vo').addEventListener('click', () => { S0.voice = !S0.voice; save(); paint(); if (vo) vo.set(S0.sound && S0.voice); });
$('limit').addEventListener('click', () => { N.limit = !N.limit; keep(); paint(); }); $('again').addEventListener('click', (e) => { if (e.target.dataset.sure) { delete e.target.dataset.sure; const l = N.limit; N = NIGHT.fresh(N.who); N.limit = l; keep(); put(); paint(); } else { paint(); e.target.dataset.sure = 1; e.target.textContent = '灯を全部消して、はじめから？'; } });
 $('snd').addEventListener('click', () => { S0.sound = !S0.sound; save(); paint(); snd.set(S0.sound); if (S0.sound) snd.world(G.w.sound); speak(); around(); $('snd').blur(); });
addEventListener('keydown', (e) => { if (e.code === 'Escape' && mode === 'play') { if (N) where(); else title(); } }); addEventListener('resize', () => V && fit()); document.addEventListener('visibilitychange', () => snd.hide(document.hidden));

$('piano').textContent = CREDIT;
// 起動：すぐ町に立つ（本人 2026-12-25「最初にすぐ世界に入る。」）。題の画面・キャラ選択・設定は「行き先」から開く。?title は、題の画面から（確かめ用）
// 人の塗りの準備は時間がかかるので、町の組み立てと同時に進める。進み具合は、絵の上に1行で出す
let ready = false, done0 = 0; const swift = !Q.has('title'), pause = () => new Promise((r) => setTimeout(r, 0));
const bar = (v) => { done0 = v; $('load').style.setProperty('--p', `${Math.round(v * 100)}%`); $('load').firstElementChild.textContent = `町へ向かっています ${Math.round(v * 100)}%`; };
// 音は、はじめの操作のあとに鳴らす。歩き出した人の数も、ここで数える（share.js）
function first() { for (const e of ['pointerdown', 'keydown']) removeEventListener(e, first, true); if (mode === 'play') hush(); else snd.start(); if (window.playStart) window.playStart(); }
(async () => {
  tab(S0.tab); if (swift && N && N.at === 'real') { NIGHT.go(N, 'tria'); N.skip = true; } $('lead').textContent = LEAD[S0.tab]; mode = 'boot'; paint(); bar(0.04); const sorry = (s) => { $('load').className = 'ng'; $('load').firstElementChild.textContent = s; }; try { V = view($('cv')); } catch (e) { sorry('この端末では、3Dの絵を出せませんでした'); return; }
  const step = (p, v) => p.then((r) => { bar(Math.min(1, done0 + v)); return r; });
  try {
    const id = team()[0], robeP = step(wardrobe().catch(() => null), 0.14), phys = step(import(new URL(RAPIER, location.href).href).then(async (m) => { await m.default.init(); return m; }), 0.24); fit();
    K = await step(cast(body(id)), 0.14); await robeP; const h = cast1(id); h.robed = !!robe[id]; clothe(h, h.robed); await pause(); const paintP = V.warm(h.root); RA = (await phys).default; if (!swift || team().length > 1) await need(swift ? team() : cast0());
    await pause(); if (!S0.sound) snd.set(false); put(); bar(0.74); await pause(); pose(hero, G.b, 0, 1 / 60); await pause(); const mate = !swift && N && !friend && cast1(SCRIPT[N.who].partner); if (mate) V.meet(mate); await Promise.all([step(paintP, 0.1), step(V.warm(), 0.1)]); if (mate) V.meet(null);
  } catch (e) { sorry('読みこめませんでした。開き直してください'); console.error(e); return; }
  setTimeout(() => need([...cast0(), ...HEROES]).catch(() => {}), 2500);
  ready = true; mode = 'top'; paint(); window.__tri = { V, C, inp, tick, draw, play, title, snd, get G() { return G; }, get S() { return S; }, get mode() { return mode; }, get N() { return N; }, get friend() { return friend; }, nature, get amb() { return amb; }, get vo() { return vo; }, pick, to, come };
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, first, true); if (swift) { keep(); play(); } else $('top').hidden = false; tick(1 / 60); draw(1 / 60); $('cv').className = 'on'; $('load').hidden = true; if (!Q.has('still')) requestAnimationFrame((n) => { last = n; frame(n); });
})();
