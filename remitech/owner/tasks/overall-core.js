// フォロー分析の「全体」：アカウントごとに、どの行動がフォロワーにつながったかを数える（見た目なし。テスト tests/follow-overall.test.mjs）
// 2026-12-24 remitech「フォロー増やすための結果につながる行動を分析、まとめよう」「フォロー作業に関する全体で必要かもね」「かくアカウントごとに効果が高い低いって結果になるとおもう」
//   gain  フォロワーの増え：この DAYS 日の、いちばん古い数といちばん新しい数の差（作業のときに読んだ数 counts を、KPI の自動の数より先に使う）
//   fol   フォローした相手：フォローから7日たった相手のうち、返してくれた人（14日の確定より前の、途中の数）
//   like  いいねだけの相手：7日たった相手のうち、フォローしてくれた人
//   came  向こうから先にフォローしてくれて、こちらが返した人（うちリールから・BOTかも）
import { plusDays, UNF_DAYS, MIN_N, TRUST_HIGH_N } from './odds-core.js?v=21';

export const DAYS = 14;
const chOf = (c) => (c === 'IG' ? 'IG' : 'X');
// 信頼度（2026-12-24 remitech「確率の信頼度は標本が十分でないと使えないので、数字の表示はあってもいいけど、それが信頼度が低いことは示すべきかも」）
export const sureOf = (n) => (n < MIN_N ? 'low' : n < TRUST_HIGH_N ? 'mid' : 'high');
// 効果の高い・低いは、答えが MIN_N 人そろってから言う（見知らぬ相手が返すのは約3%が土台：3%未満＝低い、6%以上＝高い）
export const effectOf = (k, n) => (n < MIN_N ? null : k / n < 0.03 ? 'low' : k / n < 0.06 ? 'mid' : 'high');

export function gainOf(kpiRows, counts, p, ch, today, days = DAYS) {
  const m = new Map();
  for (const r of kpiRows || []) if (r.channel === p && r.platform === ch && typeof r.followers === 'number') m.set(r.date, r.followers);
  for (const c of counts || []) for (const [d, v] of Object.entries(c || {})) if (typeof v?.followers === 'number') m.set(d, v.followers);
  const from = plusDays(today, -days), l = [...m].filter(([d]) => d >= from && d <= today).sort((a, b) => (a[0] < b[0] ? -1 : 1));
  if (l.length < 2) return null;
  const [d0, v0] = l[0], [d1, v1] = l[l.length - 1];
  return { from: d0, to: d1, a: v0, b: v1, n: v1 - v0 };
}

// docs＝[[project, likes の文書]]（kpi・regs つき）、accs＝[{p, ch}]
export function overall(docs, accs, today) {
  const ripe = plusDays(today, -UNF_DAYS), from = plusDays(today, -DAYS);
  return accs.map(({ p, ch }) => {
    const mine = docs.filter(([q]) => q === p).map(([, d]) => d);
    const fol = { n: 0, k: 0, wait: 0 }, like = { n: 0, k: 0, wait: 0 };
    for (const doc of mine) for (const d of doc.days || []) for (const r of d.rounds || []) if (chOf(r.ch) === ch) for (const it of r.items || []) {
      if (it.aud === 'fan' || it.aud === 'fol') continue;   // もうフォロワー・フォロー中の人へのいいね（fan-core.js）
      const t = it.act === 'like' ? like : fol;
      // 7日たつ前に分かった「返した」だけ先に数えると率が高く出るので、その日まで待つ
      if (d.date > ripe || (!it.res && !it.w7)) { t.wait++; continue; }
      t.n++; if (it.res?.fb) t.k++;
    }
    const came = { n: 0, reel: 0, bot: 0 };
    for (const e of Object.values(docs.regs?.[p]?.people?.[ch] || {})) if (e.from === 'fb' && e.since >= from) {
      came.n++; if (e.bot) came.bot++; else if (/リール/.test(e.note || '')) came.reel++;
    }
    return { p, ch, gain: gainOf(docs.kpi?.rows, mine.map((d) => d.counts?.[ch]), p, ch, today), fol, like, came };
  }).sort((a, b) => (b.gain?.n ?? -1e9) - (a.gain?.n ?? -1e9));
}
