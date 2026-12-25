// 台本（script/）から、場面ごとの行を取り出す。画面なし・node でも動く（test/night.mjs）
'use strict';
import { nagi } from './script/nagi.js';
import { ORDER } from './night.js';
export const SCRIPT = { nagi };
export const HEROES = ['nagi', 'ren', 'kaya']; // 選べる主人公。SCRIPT にない人は「準備中」
// 朝の駅：ともした灯の分だけ言葉を言い、最後に last を言う。返事はトライアの灯の数で変わる
export function morning(N) { const s = SCRIPT[N.who], row = (text) => ({ who: N.who, text }), said = ORDER.flatMap((k) => (N.lit[k] || []).slice().sort().map((i) => row(s.words[k][i]))); return [...s.meet, ...said, row(s.words.last), ...s.reply[['few', 'few', 'many', 'all'][N.lit.tria.length]]]; }
export const late = (N) => { const L = SCRIPT[N.who].late; return L[Math.min(N.night, L.length) - 1]; }; // 最後の1つは、くり返す
// 台本の形の確かめ。まちがいの一覧を返す
export function check(s, ids) {
  const bad = [], row = (r, at) => { if (!r || !ids.includes(r.who) || typeof r.text !== 'string' || !r.text || [...r.text].length > 40) bad.push(at); }, line = (t, at, max) => { if (typeof t !== 'string' || !t || [...t].length > max) bad.push(at); };
  if (!ids.includes(s.partner)) bad.push('partner'); line(s.hint, 'hint', 30); line(s.end, 'end', 40); s.start.forEach((r, i) => row(r, 'start' + i)); for (const g of ['meet', 'late']) s[g].forEach((r, i) => row(r, g + i));
  line(s.words.last, 'last', 40); [...(s.home.wake || []), s.home.enter].forEach((t, i) => line(t, 'home' + i, 30)); for (const k of ['real', 'tria']) { for (const g of ['wake', 'lit']) for (let i = 0; i < 3; i++) line(s[k][g][i], `${k}.${g}${i}`, 30); line(s[k].open, k + '.open', 30); if (s[k].enter) line(s[k].enter, k + '.enter', 30); for (let i = 0; i < 3; i++) line(s.words[k][i], `words.${k}${i}`, 40); }
  for (const g of ['few', 'many', 'all']) s.reply[g].forEach((r, i) => row(r, g + i)); return bad;
}
