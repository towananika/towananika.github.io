// フォロワーへのいいね（見た目なし。テスト tests/fan-core.test.mjs）
// 2026-12-29 本人「そうしよう。これが結果としてフォロワー上昇につながるなら」→ 12/29 17:00 の回から（同日「今日の17時いいねからやってみるのはどう」）、1回の約2割をフォロワーに向ける。数の合計は増やさない
// 記録の印は item の aud:'fan'。なければ新規の相手。フォロワーはもうフォローしてくれているので、フォローが返る率には入れない
import { plusDays } from './odds-core.js?v=21';

// 相手の分け方は3つ（2026-12-29 本人「新規、フォロー中（うちが）、相互フォローにわけ、すこしつづやりながらデータを詰めよう」）：印なし＝新規、'fol'＝フォロー中（うちだけ）、'mut'＝相互フォロー。
//   'fan'＝そのほか（フォロワーだが、うちはフォローしていない・分からない）。いいねした時点の分け方で、あとで変わっても直さない
export const AUDS = ['', 'fol', 'mut', 'fan'];
export const isMut = (it) => it?.aud === 'mut';
export const isFan = (it) => it?.aud === 'fan';
// aud:'fol'＝うちがもうフォローしていて、まだフォローを返していない（または不明の）人（2026-12-29 本人「既存フォローのユーザーにもいいねしてあげよう。IGも」）
export const isFol = (it) => it?.aud === 'fol';
export const isOurs = (it) => isFan(it) || isFol(it) || isMut(it);   // 新規ではない相手
// 印がなくても、理由の最初に「フォロワー」と書いたいいね（12/29 から）はフォロワーとして読む。「フォロワー300人」「フォロワー少なめ」のような人数の話は入れない
export const FAN_FROM = '2026-12-29';
const FAN_WHY = /^フォロワー(?!\s*[（(:：]?\s*約?[\d０-９][\d０-９,，.]*\s*(?:人|万|千|k|$|[、・）)\s])|\s*約|\s*(?:数|少|多|が|は|の|より|以|＞|>|＜|<))/i;
// 「フォロー中」も同じ。「フォロー中300人」「フォロー中が多い」「フォロー中のほうが多い」は入れない
const FOL_WHY = /^フォロー中(?!\s*[（(:：]?\s*約?[\d０-９][\d０-９,，.]*\s*(?:人|万|千|k|$|[、・）)\s])|\s*約|\s*(?:数|少|多|が|は|より|以|の(?:ほう|方|数)|＞|>|＜|<))/i;
const MUT_WHY = /^相互フォロー(?=$|[\s：:・、（(]|中|の人)/;
export function markFans(doc) {
  for (const d of doc?.days || []) if (d.date >= FAN_FROM) for (const r of d.rounds || []) for (const it of r.items || []) if (it.act === 'like' && !it.aud) { const w = String(it.why || '').trim(); if (MUT_WHY.test(w)) it.aud = 'mut'; else if (FAN_WHY.test(w)) it.aud = 'fan'; else if (FOL_WHY.test(w)) it.aud = 'fol'; }
  return doc;
}
// 3つに分ける前（12/29 の途中まで）の 'fan' は、フォロー管理の人（e）と照らし、いいねの前の日までにうちもフォローしていた人を「相互フォロー」と読む。記録は書きかえない
export const audAt = (it, date, e, notBack) => (isFan(it) && e && e.since && e.since < date && (e.state !== 'gone' || (e.goneAt || '') > date) && !notBack ? 'mut' : it?.aud || '');
export const FAN_GAP = 14, FOL_GAP = 7;   // 同じ人へのいいね：フォロワーは2週間に1回まで（2026-12-29 本人「すでにフォローされた人にはたまにすることを提案するがどうだろう」）、フォロー中（うちだけ）は週1回まで
export const FAN_WEEKS = 4; // 始める前の4週と、始めたあとの4週を比べる
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();

// n 人のうちフォロワーの枠は1割（「たまに」。はじめは2割だった）。減らした分は新規へ
export const fanShare = (p, ch, n) => Math.round(n * 0.1);

// 候補 fans（渡した順に優先）から size 人。known＝フォロワーと分かっている人、fol:true＝お知らせなどで今フォローしてくれていると確かめた人、last(key)＝最後に記録した日
export function pickFans(fans, { size, today, known = new Set(), last = () => '' }) {
  const list = [], skip = [], seen = new Set();
  for (const c of fans || []) {
    const k = keyOf(c?.acct); if (!k || seen.has(k)) continue; seen.add(k);
    const d = last(k), why = !known.has(k) && c.fol !== true ? 'not-follower' : d && d > plusDays(today, -FAN_GAP) ? 'gap' : list.length >= size ? 'full' : '';
    if (why) skip.push({ acct: c.acct, why }); else { const { fol, me, ...o } = c; list.push({ ...o, act: 'like', aud: 'fan' }); }
  }
  return { list, skip };
}
// フォロー中の人の枠は1割。フォロワーも1割、残りの約8割が新規（新規を減らしすぎると、点数とくじの比較の結果が遅れる）
export const folShare = (n) => Math.round(n * 0.1);
// 候補 fols から size 人。state(key)＝{ st:'following'|'cut'|'follower'|'own'|'', since }。me:true＝うちがフォロー中と画面で確かめた人。last(key)＝最後にいいねした日
// フォローして14日たっていない人（返すかどうかがまだ決まっていない）を先に。解除する人（cut）には使わない
export const FOL_NEW = 14;
export function pickFols(fols, { size, today, state = () => ({ st: '' }), last = () => '' }) {
  const list = [], skip = [], seen = new Set(), ok = [];
  for (const c of fols || []) {
    const k = keyOf(c?.acct); if (!k || seen.has(k)) continue; seen.add(k);
    const s = state(k), d = last(k), why = s.st === 'following' || (!s.st && c.me === true) ? (d && d > plusDays(today, -FOL_GAP) ? 'week' : '') : s.st || 'not-following';
    if (why) skip.push({ acct: c.acct, why }); else ok.push([s.since && s.since > plusDays(today, -FOL_NEW) ? 0 : 1, c]);
  }
  for (const [, c] of ok.sort((a, b) => a[0] - b[0])) if (list.length >= size) skip.push({ acct: c.acct, why: 'full' }); else { const { me, fol, ...o } = c; list.push({ ...o, act: 'like', aud: 'fol' }); }
  return { list, skip };
}
// フォロワーを新規の間に、だいたい等しい間隔で入れる（途中でやめても、片方だけにならないように）
export function weave(news, fans) {
  const out = [...news], step = (news.length + fans.length) / (fans.length || 1);
  fans.forEach((f, i) => out.splice(Math.min(out.length, Math.round(step * i + step / 2)), 0, f));
  return out;
}

// フォロワーの数（[日, 数] の記録）を、その日の数にする。記録のない日は前後から線でつなぐ。記録の外は null
export function countOn(pts, d) {
  let a = null;
  for (const x of pts) {
    if (x[0] === d) return x[1];
    if (x[0] < d) a = x; else return a ? a[1] + (x[1] - a[1]) * (Date.parse(d) - Date.parse(a[0])) / (Date.parse(x[0]) - Date.parse(a[0])) : null;
  }
  return null;
}
// 始めた日 start の前4週と、始めたあとの週ごとの増え方。
// v：wait＝あと4週たっていない、none＝前の数が足りない、up＝前のどの週よりも平均が多い、down＝前のどの週よりも少ない、same＝前の週のばらつきの中
export function growth(pts, start) {
  const base = plusDays(start, -1), week = (k) => { const a = countOn(pts, plusDays(base, 7 * k)), b = countOn(pts, plusDays(base, 7 * (k + 1))); return a === null || b === null ? null : b - a; };
  const before = [], after = [];
  for (let k = -FAN_WEEKS; k < 0; k++) { const g = week(k); if (g !== null) before.push(g); }
  for (let k = 0; k < FAN_WEEKS; k++) { const g = week(k); if (g === null) break; after.push(g); }
  const avg = (l) => (l.length ? l.reduce((s, x) => s + x, 0) / l.length : null), b = avg(before), a = avg(after);
  const v = before.length < FAN_WEEKS ? 'none' : after.length < FAN_WEEKS ? 'wait' : a > Math.max(...before) ? 'up' : a < Math.min(...before) ? 'down' : 'same';
  return { v, before: b, after: a, weeks: after.length, end: plusDays(base, 7 * FAN_WEEKS) };
}
