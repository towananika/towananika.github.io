// 反応をくれそうな相手のおすすめ（見た目なし。テスト tests/pick-core.test.mjs）
// 2026-12-28 本人「そのアカウントがいいねするとき良いねバック、フォロバックなどいい反応がもらえるアカウントをおすすめしてくれるのがよい」→ カードで「この案で始める」
//
// 点数 ＝ フォロー・いいね返し・コメントのどれかを返してくれる見込み（%）。アカウント（プロジェクト×SNS）ごとに出す。
//   ・全アカウントの率 → そのアカウントの率、の順にならす。人数が少ないうちは全アカウントの率に近い（PRIOR・SHRINK）
//   ・条件（言語・見つけ方・規模・フォロー比・タグ・いいねだけか）ごとの効きも、同じ順にならしてから足す。重なる分は DAMP で割り引く
// 選び方：20人なら15人は点数の高い順（top）、5人は残りからくじ（lot）。あとで返し率を比べ、おすすめに効果があったかを見る。
import { PRIOR, SHRINK, DAMP, wilson } from './odds-core.js?v=20';
import { people, sizeOf, ratioOf } from './react-core.js?v=2';

export const TOP_SHARE = 0.75, LEARN_N = 100, CMP_MIN = 50;   // LEARN_N＝機械学習を試す目安（返してくれた人）、CMP_MIN＝比べ始める人数（1組）
const lim = (p) => Math.min(0.99, Math.max(0.001, p));
const logit = (p) => Math.log(lim(p) / (1 - lim(p)));
const inv = (z) => 1 / (1 + Math.exp(-z));
const accOf = (x) => `${x.p}|${x.ch}`;
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();

// 条件（分からないものは入れない）
export function traits(x) {
  const o = [x.follow ? 'act:follow' : 'act:like'];
  if (x.lang) o.push('lang:' + x.lang);
  if (x.via) o.push('via:' + x.via);
  if (sizeOf(x)) o.push('size:' + sizeOf(x));
  if (ratioOf(x)) o.push('ratio:' + ratioOf(x));
  for (const t of x.tags || []) o.push('tag:' + t.toLowerCase());
  return o;
}
// 返してくれたもの2つ：フォロー（確認の日がすんだ人）と、いいね返し・コメント・拡散（通知を7日分読んだ人）
const GOALS = { fol: [(x) => x.fchk, (x) => x.fb], rx: [(x) => x.rchk, (x) => x.like || x.talk || x.share] };

function goalModel(list, [isChk, isBack]) {
  const chk = list.filter(isChk).map((x) => ({ a: accOf(x), t: traits(x), y: isBack(x) ? 1 : 0 }));
  const sum = (l, f) => l.reduce((s, r) => s + f(r), 0), k = sum(chk, (r) => r.y);
  const p0 = (k + PRIOR.p * PRIOR.n) / (chk.length + PRIOR.n), acc = new Map(), all = new Map(), own = new Map();
  const group = (f) => { const m = new Map(); for (const r of chk) for (const g of f(r)) { if (!m.has(g)) m.set(g, []); m.get(g).push(r); } return m; };
  const base = new Map(), mean = chk.length ? k / chk.length : 0;
  for (const [a, l] of group((r) => [r.a])) { const y = sum(l, (r) => r.y); acc.set(a, (y + PRIOR.n * p0) / (l.length + PRIOR.n)); base.set(a, (y + PRIOR.n * mean) / (l.length + PRIOR.n)); }
  if (!k) return { p0, acc, all, own, n: chk.length, k };   // まだだれも返していなければ、条件の差は分からない
  // base は実際の率からの平均（始めの3%をまぜた acc と比べると、返した人が少ないとき全部の条件が下がって見える）
  // 効き＝「そのアカウントの平均どおりなら」との差（返しやすいアカウントに多い条件が、よく見えすぎないように）
  const eff = (l, exp) => { const e = sum(l, exp) / l.length; return { n: l.length, z: logit((sum(l, (r) => r.y) + SHRINK * e) / (l.length + SHRINK)) - logit(e) }; };
  for (const [t, l] of group((r) => r.t)) all.set(t, eff(l, (r) => base.get(r.a)));
  for (const [g, l] of group((r) => r.t.map((t) => r.a + ' ' + t))) { const t = g.slice(g.indexOf(' ') + 1); own.set(g, eff(l, (r) => inv(logit(base.get(r.a)) + all.get(t).z))); }
  return { p0, acc, all, own, n: chk.length, k };
}
export function pickModel(list) { return { fol: goalModel(list, GOALS.fol), rx: goalModel(list, GOALS.rx) }; }

const effOf = (g, a, t) => (g.all.get(t)?.z || 0) + (g.own.get(a + ' ' + t)?.z || 0);
export function scoreOne(m, x) {
  const a = accOf(x), T = traits(x), tags = T.filter((t) => t.startsWith('tag:')), rest = T.filter((t) => !t.startsWith('tag:'));
  const p = {};
  for (const k of ['fol', 'rx']) {
    const g = m[k], avg = tags.length ? tags.reduce((s, t) => s + effOf(g, a, t), 0) / tags.length : 0;   // タグが多い人だけ点が動きすぎないよう平均する
    p[k] = inv(logit(g.acc.get(a) ?? g.p0) + DAMP * (rest.reduce((s, t) => s + effOf(g, a, t), 0) + avg));
  }
  return { score: Math.round((1 - (1 - p.fol) * (1 - p.rx)) * 1000) / 10, fol: p.fol, rx: p.rx };
}
// そのアカウントで点を上げている・下げている条件（効きの大きい順）。n＝確かめた人（全アカウント）、own＝うちそのアカウント
export function topTraits(m, a, minN = 5) {
  const keys = new Set([...m.fol.all.keys(), ...m.rx.all.keys()]);
  return [...keys].filter((t) => !t.startsWith('act:')).map((t) => { const z = effOf(m.fol, a, t) + effOf(m.rx, a, t), f = m.fol.all.get(t), r = m.rx.all.get(t);
    return { t, z, n: Math.max(f?.n || 0, r?.n || 0), own: Math.max(m.fol.own.get(a + ' ' + t)?.n || 0, m.rx.own.get(a + ' ' + t)?.n || 0) }; })
    .filter((x) => x.n >= minN && Math.abs(x.z) > 0.05).sort((x, y) => y.z - x.z);
}

// 候補（{ acct, tag, lg, via, tf, tg, … }）から n 人を選ぶ。skip(key) が理由を返した相手は入れない
export function choose(m, p, ch, cands, { n = 20, skip = () => '', rnd = Math.random } = {}) {
  const out = [], seen = new Set(), pool = [];
  for (const c of cands || []) {
    const k = keyOf(c?.acct); if (!k || seen.has(k)) continue; seen.add(k);
    const why = skip(k); if (why) { out.push({ acct: c.acct, why }); continue; }
    const x = people([{ act: 'like', ...c, p, ch, date: '2000-01-01', res: undefined, rx: undefined }], () => [])[0];
    pool.push({ ...c, ps: scoreOne(m, x).score, _r: rnd() });
  }
  pool.sort((a, b) => b.ps - a.ps || a._r - b._r);
  const size = Math.min(n, pool.length), nTop = Math.round(size * TOP_SHARE);
  const lot = pool.slice(nTop).map((c) => ({ ...c, _r: rnd() })).sort((a, b) => a._r - b._r).slice(0, size - nTop);
  // 出す順はまぜる（途中でやめても、片方の組だけにならないように）
  const list = [...pool.slice(0, nTop).map((c) => ({ ...c, pk: 'top', _r: rnd() })), ...lot.map((c) => ({ ...c, pk: 'lot' }))].sort((a, b) => a._r - b._r).map(({ _r, ...c }) => c);
  return { list, skip: out, left: pool.length - list.length };
}
export const cleanPick = (it) => (['top', 'lot'].includes(it?.pk) ? { pk: it.pk, ...(Number.isFinite(+it.ps) && it.ps !== null && it.ps !== '' ? { ps: Math.round(+it.ps * 10) / 10 } : {}) } : {});

// 2つの率の差の幅（95%、Newcombe）
export function diffCI(k1, n1, k2, n2) {
  if (!n1 || !n2) return null;
  const a = k1 / n1, b = k2 / n2, [l1, u1] = wilson(k1, n1, 1.96), [l2, u2] = wilson(k2, n2, 1.96), d = a - b;
  return { d, lo: d - Math.hypot(a - l1, u2 - b), hi: d + Math.hypot(u1 - a, b - l2) };
}
// おすすめ（top）とくじ（lot）を比べる：few＝まだ少ない、same＝差があるとは言えない、good＝おすすめのほうが返る、bad＝逆
export function compare(k1, n1, k2, n2) {
  const c = diffCI(k1, n1, k2, n2);
  return { ...(c || {}), v: !c || Math.min(n1, n2) < CMP_MIN ? 'few' : c.lo > 0 ? 'good' : c.hi < 0 ? 'bad' : 'same' };
}
// 返してくれた人の数（機械学習を試す目安の数え方）
export const backN = (list) => list.filter((x) => x.fb || x.like || x.talk || x.share).length;
