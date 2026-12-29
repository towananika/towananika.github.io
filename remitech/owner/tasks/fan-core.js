// フォロワーへのいいね（見た目なし。テスト tests/fan-core.test.mjs）
// 2026-12-29 本人「そうしよう。これが結果としてフォロワー上昇につながるなら」→ 12/30 の回から、1回の約2割をフォロワーに向ける。数の合計は増やさない
// 記録の印は item の aud:'fan'。なければ新規の相手。フォロワーはもうフォローしてくれているので、フォローが返る率には入れない
import { plusDays } from './odds-core.js?v=21';

export const isFan = (it) => it?.aud === 'fan';
export const FAN_GAP = 7;   // 同じフォロワーへのいいねは週1回まで
export const FAN_WEEKS = 4; // 始める前の4週と、始めたあとの4週を比べる
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();

// n 人のうちフォロワーの枠。ひよこXは60人中10人、ほかは2割
export const fanShare = (p, ch, n) => Math.round(n * (p === 'hiyoko' && ch === 'X' ? 1 / 6 : 0.2));

// 候補 fans（渡した順に優先）から size 人。known＝フォロワーと分かっている人、fol:true＝お知らせなどで今フォローしてくれていると確かめた人、last(key)＝最後に記録した日
export function pickFans(fans, { size, today, known = new Set(), last = () => '' }) {
  const list = [], skip = [], seen = new Set();
  for (const c of fans || []) {
    const k = keyOf(c?.acct); if (!k || seen.has(k)) continue; seen.add(k);
    const d = last(k), why = !known.has(k) && c.fol !== true ? 'not-follower' : d && d > plusDays(today, -FAN_GAP) ? 'week' : list.length >= size ? 'full' : '';
    if (why) skip.push({ acct: c.acct, why }); else { const { fol, ...o } = c; list.push({ ...o, act: 'like', aud: 'fan' }); }
  }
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
