// 「今日のいいね回り」の作業画面の計算（見た目・通信なし。テスト tests/like-run.test.mjs）
// ここが作るのは検索・タグのページのリンクと件数の記録だけ。X・Instagram を開くのは人のクリックだけ（自動で開く・読む・押すものは入れない）
export const NG = ['crypto', 'nft', 'web3', 'airdrop'];
const ORDER = ['hiyoko', 'nacha', 'yuyu', 'reel', 'ret'];
export const pfOf = (li) => (li.platform === 'IG' ? 'IG' : 'X');

// X：最新順・英語・画像つき・返信なし。タグはまとめて1つの検索にする（1回開けば、その回の分を続けて見られる）
export function xUrl(tags) {
  const t = tags.map((x) => '#' + x), q = [t.length > 1 ? `(${t.join(' OR ')})` : t[0], 'lang:en', 'filter:images', '-filter:replies', ...NG.map((w) => '-' + w)].join(' ');
  return 'https://x.com/search?q=' + encodeURIComponent(q) + '&src=typed_query&f=live';
}
export const igUrl = (tag) => 'https://www.instagram.com/explore/tags/' + encodeURIComponent(tag) + '/';
// 開くリンク：X は「まとめて」1つ＋タグ別、IG はタグ別（IG はタグを1つずつしか開けない）
export function linksOf(pf, tags) {
  if (!tags?.length) return [];
  const one = tags.map((t) => ({ k: t, tag: t, url: pf === 'IG' ? igUrl(t) : xUrl([t]) }));
  return pf === 'X' && tags.length > 1 ? [{ k: '*', all: true, url: xUrl(tags) }, ...one] : one;
}
// いいねの回があるアカウント（HIYOKO X → HIYOKO IG → NACHA X → NACHA IG → …）
export function accounts(lists) {
  const at = (c) => (ORDER.indexOf(c) + 1 || 99);
  return (lists || []).filter((li) => !li.kind && !li.title).map((li) => {
    const tasks = (li.tasks || []).filter((t) => /^like\d+/i.test(t.task)).map((t) => ({ id: t.id, time: t.time, goal: +/\d+/.exec(t.task)[0] }));
    return { p: li.channel, pf: pfOf(li), key: li.channel + '|' + pfOf(li), tasks };
  }).filter((a) => a.tasks.length).sort((a, b) => at(a.p) - at(b.p) || (a.pf === b.pf ? 0 : a.pf === 'X' ? -1 : 1));
}
export const slotsOf = (accs) => [...new Set(accs.flatMap((a) => a.tasks.map((t) => t.time)))].sort();
// いまの回＝始まっている回のうち最後（9時より前は最初の回）
export const slotNow = (slots, hm) => [...slots].reverse().find((s) => s <= hm) || slots[0] || '';
// その回でまだのアカウント（from の次から順に、最後まで行ったら先頭に戻る）
export function nextUndone(accs, slot, done, from = '') {
  const i = accs.findIndex((a) => a.key === from), ring = [...accs.slice(i + 1), ...accs.slice(0, i + 1)];
  return ring.find((a) => a.tasks.some((t) => t.time === slot && !done[t.id])) || null;
}
// 開いてから終わるまでの分。2時間を超えたら途中で離れたとみなして出さない
export const MAX_MIN = 120;
export function minutes(st, en) { const m = Math.max(1, Math.round((Date.parse(en) - Date.parse(st)) / 6e4)); return st && m <= MAX_MIN ? m : null; }
// 同じ回の記録は、書いた時刻の新しいほう（取り消し del も1つの記録）
export function mergeRuns(...lists) {
  const m = new Map();
  for (const r of lists.flat()) if (r && r.id && (!m.has(r.id) || (r.at || '') > (m.get(r.id).at || ''))) m.set(r.id, r);
  return [...m.values()].sort((a, b) => (a.id < b.id ? -1 : 1));
}
export const toDays = (runs) => { const o = {}; for (const r of runs) (o[r.date] = o[r.date] || []).push(r); return Object.keys(o).sort().map((date) => ({ date, runs: o[date] })); };
export const fromDays = (days) => (days || []).flatMap((d) => d.runs || []);
