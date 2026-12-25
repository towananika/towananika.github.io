// 台本（script/）から、場面ごとの行を取り出す。画面なし・node でも動く（test/night.mjs）
'use strict';
import { EXTRA } from './quest.js';
import { nagi } from './script/nagi.js';
import { ren } from './script/ren.js';
import { kaya } from './script/kaya.js';
export const SCRIPT = { nagi, ren, kaya };
export const HEROES = ['nagi', 'ren', 'kaya']; // 選べる主人公。SCRIPT にない人は「準備中」
// 朝の駅：first、ともした灯の分の言葉、last の順に言う。返事は灯の数で変わる
export function morning(N) { const s = SCRIPT[N.who], row = (text) => ({ who: N.who, text }), L = N.lit.tria.slice().sort(); return [...s.meet, row(s.words.first), ...L.map((i) => row(s.words.tria[i])), ...(N.who === 'nagi' && N.found.includes(0) ? EXTRA.map(({ who, text }) => ({ who, text })) : []), row(s.words.last), ...s.reply[['few', 'few', 'many', 'all'][L.length]]]; }
export const late = (N) => { const L = SCRIPT[N.who].late; return L[Math.min(N.night, L.length) - 1]; }; // 最後の1つは、くり返す
// 台本の形の確かめ。まちがいの一覧を返す
export function check(s, ids) {
  const bad = [], row = (r, at) => { if (!r || !(ids.includes(r.who) || r.who === 'town') || typeof r.text !== 'string' || !r.text || [...r.text].length > 40) bad.push(at); }, line = (t, at, max) => { if (typeof t !== 'string' || !t || [...t].length > max) bad.push(at); };
  if (!ids.includes(s.partner)) bad.push('partner'); line(s.hint, 'hint', 30); line(s.end, 'end', 40); s.start.forEach((r, i) => row(r, 'start' + i)); for (const g of ['meet', 'late']) s[g].forEach((r, i) => row(r, g + i));
  line(s.words.first, 'first', 40); line(s.words.last, 'last', 40); line(s.real.gate, 'real.gate', 30); [...s.home.wake, s.home.enter].forEach((t, i) => line(t, 'home' + i, 30)); s.mayoi.forEach((t, i) => line(t, 'mayoi' + i, 30));
  for (const g of ['wake', 'recall', 'lit']) for (let i = 0; i < 3; i++) line(s.tria[g][i], `tria.${g}${i}`, 30); line(s.tria.enter, 'tria.enter', 30); line(s.tria.open, 'tria.open', 30); for (let i = 0; i < 3; i++) { line(s.words.tria[i], `words.tria${i}`, 40); s.tria.chat[i].forEach((r, j) => row(r, `chat${i}.${j}`)); }
  for (const g of ['few', 'many', 'all']) s.reply[g].forEach((r, i) => row(r, g + i)); return bad;
}
