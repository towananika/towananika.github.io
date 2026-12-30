// あと何人フォローできるか（見た目なし。テスト tests/room-core.test.mjs）
// 2026-12-30 remitech「フォローできる人数をアルゴリズム的にいいレート？とかあれば適用したい」→ カードで「90%まで」。
// 公式に「よい割合」の数はない。90% はうちの目安（返事を待つ7〜14日はフォローだけが先に増えるので、1割の余裕を残す）。
// X はフォロー500超なら フォロワー×0.6 も目安（2026-12-17「その基準案を採用する」）。根拠は2023年の公開コード（Tweepcred の UserMass）で、2026年の公開コードにはこの決まりは見つからない。IG は対象外
export const GOOD_RATIO = 0.9, X_FOLLOW_SOFT = 500, X_RATIO = 0.6;
export function roomOf(ch, followers, following) {
  const base = Math.min(Math.floor(followers * GOOD_RATIO), followers - 1) - following;
  if (ch !== 'X') return { room: base, ratio: false };
  const cap = Math.max(X_FOLLOW_SOFT - following, Math.floor(followers * X_RATIO) - following);
  return cap < base ? { room: cap, ratio: true } : { room: base, ratio: false };
}
// 自動の X の数は、前の日の古い値に戻ることがある（12/25〜28 の値が 12/29 をはさんで 12/30 にまた出た）。
// フォロワーとフォローの組が、間に違う値をはさんで前と同じなら、古い値とみて外す。日付の古い順で返す
export function freshRows(rows) {
  const a = [...rows].sort((x, y) => (x.date < y.date ? -1 : 1)), seen = new Set(), out = [];
  let last = null;
  for (const r of a) {
    if (typeof r.following !== 'number') { out.push(r); continue; }
    const key = r.followers + '/' + r.following;
    if (key !== last && seen.has(key)) continue;
    seen.add(key); last = key; out.push(r);
  }
  return out;
}
