// 現来大学（/univ/）を「続けて使う人」の数（2026-12-20 ひびき「世界一のブランド価値を持つものを作ってみたい」→ 道は現来大学）。
// ブランドへの階段の2段目「自分以外の10人が4週つづける」を外の数字で測るためのもの。
// 名前もメールも持たない。ログインした人の uid を塩つきで SHA-256 にした先頭16字だけを鍵にし、
// 「はじめて記録を置いた日」と「最後に記録を置いた日」（日の番号）だけを持つ。
//   seen(hash)  … /towana/put がうまくいったときに呼ぶ（同じ日なら書かない）
//   stats(ownerHash) … オーナーだけ。人数の集計だけを返す（1人ずつの行は返さない）
const DAY = 86400000;
const MAX = 200000;

export async function towanaSeen(storage, hash, now = Date.now()) {
  if (!/^[0-9a-f]{16}$/.test(hash || "")) return { error: "bad" };
  const d = Math.floor(now / DAY), k = "st:" + hash;
  const r = await storage.get(k);
  if (r && r[1] === d) return { ok: true };
  if (!r) {
    const n = (await storage.get("st-n")) || 0;
    if (n >= MAX) return { error: "too_many" };
    await storage.put({ [k]: [d, d], "st-n": n + 1 });
  } else await storage.put({ [k]: [r[0], d] });
  return { ok: true };
}

// 数え方：
//   learners … 記録を置いたことのある人
//   active7 / active28 … 最近7日・28日に記録を置いた人
//   cohort28 … はじめてから28日以上たった人（4週つづいたかを判定できる人）
//   kept28 … そのうち、はじめての日から28日以上あとにも記録を置いた人
// どれも others（オーナー以外）と all（全員）の2つ
export async function towanaStats(storage, ownerHash, now = Date.now()) {
  const d = Math.floor(now / DAY);
  const z = () => ({ learners: 0, active7: 0, active28: 0, cohort28: 0, kept28: 0 });
  const all = z(), others = z();
  const rows = await storage.list({ prefix: "st:" });
  for (const [k, v] of rows) {
    if (!Array.isArray(v)) continue;
    const [f, l] = v, sets = k === "st:" + ownerHash ? [all] : [all, others];
    for (const s of sets) {
      s.learners++;
      if (d - l < 7) s.active7++;
      if (d - l < 28) s.active28++;
      if (d - f >= 28) { s.cohort28++; if (l - f >= 28) s.kept28++; }
    }
  }
  return { others, all, asOf: d * DAY };
}
