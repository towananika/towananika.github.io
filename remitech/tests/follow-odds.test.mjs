// フォローしてくれる見込み（owner/tasks/odds-core.js）。2026-12-17
// 仮のアカウント名だけを使う（公開リポジトリ）
import test from 'node:test';
import assert from 'node:assert/strict';
import { LIFT, scoreOf, scoreNext, SCORE_OK, folStage, dayResult, settled, botStage, topStage, kindOf, matchDue, followersComplete, level5, ODDS_CUTS, TRUST_CUTS, trustScore, trustOf, trustSet, rowTrust, minLevel, whyNums, wilson, features, histIndex, model, predict, verdict, cleanJudge, fmtPct, MIN_N } from '../owner/tasks/odds-core.js';

// 決まった乱数（毎回同じ結果）
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }

test('wilson: 3/100 の95%区間は教科書の値（0.0103–0.0845）', () => {
  const [lo, hi] = wilson(3, 100, 1.96);
  assert.ok(Math.abs(lo - 0.0103) < 0.0005, lo);
  assert.ok(Math.abs(hi - 0.0845) < 0.0005, hi);
  assert.deepEqual(wilson(0, 0), [0, 1]);
});

test('cleanJudge: 知らない判断・自動の判断・へんな数は捨てる', () => {
  assert.deepEqual(cleanJudge({ rs: ['notif', 'zzz', 'multi', 'notif'], tf: '1200', tg: '', age: '20.25', est: '6.246' }), { rs: ['notif'], tf: 1200, age: 20.3, est: 6.25 });
  assert.deepEqual(cleanJudge({ rs: [], tf: -1, est: 140 }), {});
});

test('features: 数があれば数で決める・同じ相手2回以上は記録から', () => {
  const it = { p: 'hiyoko', ch: 'X', acct: '@a', date: '2026-12-10', rs: ['ratio', 'small', 'en'], tf: 50000, tg: 100 };
  const f = features(it, histIndex([it, { p: 'hiyoko', ch: 'X', acct: 'A', date: '2026-12-14' }]));
  assert.ok(!f.has('ratio') && !f.has('small'));
  assert.ok(f.has('en') && f.has('multi'));
  const g = features({ ...it, tf: 800, tg: 1500, age: 30 }, histIndex([it]));
  assert.ok(g.has('ratio') && g.has('small') && g.has('fresh') && !g.has('multi'));
  // まだ記録していない相手は、その分を1回足す
  assert.ok(features({ p: 'hiyoko', ch: 'X', acct: '@a', date: '2026-12-12', _new: true }, histIndex([it])).has('multi'));
});

test('verdict: 少ない数は「まだ分からない」', () => {
  const s = (k, n) => ({ k, n, est: (k + 1) / (n + 2) });
  assert.equal(verdict(s(3, 10), s(3, 100)), 'few');
  assert.equal(verdict(s(30, 100), s(30, 1000)), 'good');
  assert.equal(verdict(s(0, 200), s(100, 1000)), 'bad');
});

// 作った世界：返す率は全体3%、「通知から」の相手だけ12%。ほかの判断は関係なし。
function world(n, seed) {
  const r = rng(seed), items = [];
  for (let i = 0; i < n; i++) {
    const rs = [];
    if (r() < 0.25) rs.push('notif');
    if (r() < 0.5) rs.push('en');
    const p = rs.includes('notif') ? 0.12 : 0.03;
    items.push({ p: 'hiyoko', ch: r() < 0.5 ? 'X' : 'IG', acct: '@u' + i, act: 'follow', date: '2026-12-01', rs, res: { fb: r() < p } });
  }
  return items;
}

test('model: 効く判断を見つけ、関係ない判断は効くと言わない', () => {
  const m = model(world(2000, 7));
  assert.equal(m.rows.get('notif').verdict, 'good');
  assert.ok(['same', 'up', 'down'].includes(m.rows.get('en').verdict), m.rows.get('en').verdict);
  const pn = predict(m, { p: 'hiyoko', ch: 'X', act: 'follow', rs: ['notif'] }).p;
  const po = predict(m, { p: 'hiyoko', ch: 'X', act: 'follow', rs: [] }).p;
  assert.ok(pn > 0.07 && pn < 0.17, 'notif ' + pn);
  assert.ok(po < 0.06, 'other ' + po);
});

test('predict: 別の相手で確かめても、予想の合計と実際の人数が近い（見込みが当たる）', () => {
  const m = model(world(2000, 11));
  const test2 = world(2000, 99);
  const exp = test2.reduce((a, it) => a + predict(m, it).p, 0), act = test2.filter((it) => it.res.fb).length;
  const [lo, hi] = wilson(act, test2.length);
  assert.ok(exp / test2.length >= lo - 0.01 && exp / test2.length <= hi + 0.01, `exp ${exp.toFixed(1)} act ${act}`);
});

test('少ない記録：全体の率（3%）に寄せ、極端な見込みを出さない', () => {
  const items = [{ p: 'hiyoko', ch: 'X', acct: '@a', act: 'follow', date: '2026-12-01', rs: ['notif'], res: { fb: true } },
    { p: 'hiyoko', ch: 'X', acct: '@b', act: 'follow', date: '2026-12-01', rs: [], res: { fb: false } }];
  const m = model(items), r = predict(m, { p: 'hiyoko', ch: 'X', act: 'follow', rs: ['notif'] });
  assert.ok(r.p < 0.15, r.p);
  assert.equal(r.sure, 'low');
  assert.equal(m.rows.get('notif').verdict, 'few');
  assert.ok(MIN_N >= 20);
  assert.equal(fmtPct(0.0623), 6.23);
  assert.equal(fmtPct(0.23649), 23.65);
});

test('メモの数（数の欄ができる前の記録）も判断に使う', () => {
  assert.deepEqual(whyNums('いいね少なめ・漫画系で世界観が近い・フォロワー180・フォロー32でフォロー'), { tf: 180, tg: 32 });
  assert.deepEqual(whyNums('フォロワー1.2万・フォロー3,400'), { tf: 12000, tg: 3400 });
  assert.deepEqual(whyNums('팔로워 70・팔로우 555'), { tf: 70, tg: 555 });
  assert.deepEqual(whyNums('絵柄が近い'), { tf: null, tg: null });
  const f = features({ why: 'フォロワー70・フォロー555でフォロー' });
  assert.ok(f.has('ratio') && f.has('small'));
  // 数の欄があればそちらが先
  assert.ok(!features({ tf: 50000, tg: 10, why: 'フォロワー70・フォロー555' }).has('small'));
});

test('予測の信頼度：数が少ない・ずれている・合っている・見分けも当たる', () => {
  const mk = (n, est, fbN, ch = 'X') => Array.from({ length: n }, (_, i) => ({ ch, est, res: { fb: i < fbN } }));
  assert.equal(trustOf([]).level, 'low'); assert.equal(trustOf([]).why, 'none');
  assert.equal(trustOf(mk(10, 5, 1)).why, 'few');
  // 見込み30%なのに40人中1人 → 高すぎる
  const over = trustOf(mk(40, 30, 1)); assert.equal(over.level, 'low'); assert.equal(over.why, 'over');
  // 見込み5%で40人中2人 → 合っている（中）
  const ok = trustOf(mk(40, 5, 2)); assert.equal(ok.level, 'mid'); assert.equal(ok.why, 'some');
  // 全員同じ見込み・80人：合計は合うが見分けはない → 中（flat）
  assert.equal(trustOf(mk(80, 5, 4)).why, 'flat');
  // 返した人に高い見込み、返さない人に低い見込み → 高
  const good = [...Array.from({ length: 8 }, () => ({ est: 40, res: { fb: true } })), ...Array.from({ length: 12 }, () => ({ est: 40, res: { fb: false } })), ...Array.from({ length: 60 }, () => ({ est: 1, res: { fb: false } }))];
  const g = trustOf(good); assert.equal(g.level, 'high', JSON.stringify(g));
  // しくみ別：見込み（est）とAIの予測（pred だけ）を分ける
  const T = trustSet([...mk(30, 5, 1, 'IG'), { ch: 'X', pred: 30, res: { fb: false } }]);
  assert.equal(T.model.IG.n, 30); assert.equal(T.model.X.n, 0); assert.equal(T.ai.all.n, 1);
  assert.equal(minLevel('high', 'low'), 'low'); assert.equal(minLevel('mid', null), 'mid');
  // 1人の信頼度：AIの予測はそのしくみの信頼度
  assert.equal(rowTrust(null, { ch: 'X', pred: 30 }, T).src, 'ai');
  assert.equal(rowTrust(null, { ch: 'X' }, T), null);
});

test('言葉の5段階と信頼度の点', () => {
  assert.equal(level5(2, ODDS_CUTS), 'vlow'); assert.equal(level5(3, ODDS_CUTS), 'low'); assert.equal(level5(8, ODDS_CUTS), 'mid'); assert.equal(level5(18, ODDS_CUTS), 'high'); assert.equal(level5(30, ODDS_CUTS), 'vhigh');
  assert.equal(level5(0, TRUST_CUTS), 'vlow'); assert.equal(level5(85, TRUST_CUTS), 'vhigh');
  assert.equal(trustScore({ n: 0 }), 0.01);
  assert.equal(trustOf([]).score, 0.01);
  const mk = (n, est, fbN) => Array.from({ length: n }, (_, i) => ({ est, res: { fb: i < fbN } }));
  // 少ない人数は点が低い、合っていて多いほど高い
  assert.ok(trustOf(mk(10, 5, 1)).score < trustOf(mk(60, 5, 3)).score);
  // 見込みが高すぎると点が下がる
  assert.ok(trustOf(mk(60, 30, 1)).score < trustOf(mk(60, 5, 3)).score);
  const s = trustOf(mk(60, 5, 3)).score; assert.ok(s >= 60 && s <= 100, String(s));
});

test('答え合わせをまとめて：フォロワー一覧と反応に照らす、一覧が足りなければ止める', () => {
  const m = matchDue([{ acct: '@Abc' }, { acct: 'def' }, { acct: '@ghi' }], { followers: ['abc', '@zzz'], reacted: ['@DEF'] });
  assert.deepEqual(m.map((x) => x.back), [true, 'react', false]);
  assert.equal(followersComplete(990, 1000), true);
  assert.equal(followersComplete(900, 1000), false);
  assert.equal(followersComplete(10, undefined), false);
});

test('通知の反応：答えがなくても見込みを上げる（声かけ＞拡散＞いいね＞通知だけ＞なし）。通知と活発も付く', () => {
  const m = model([]);
  const P = (rs) => predict(m, { p: 'hiyoko', ch: 'X', act: 'follow', rs }).p;
  const none = P([]), n = P(['notif']), nl = P(['nlike']), ns = P(['nshare']), nt = P(['ntalk']);
  assert.ok(n > none * 1.4 && n < none * 2, `notif ${n} / ${none}`);
  assert.ok(nt > ns && ns > nl && nl > n, `${nt} ${ns} ${nl} ${n}`);
  assert.ok(nt < none * 3, 'ntalk ' + nt / none);
  const f = features({ rs: ['ntalk'] });
  assert.ok(f.has('notif') && f.has('active'));
  assert.equal(LIFT.notif, 2);
});

test('通知の反応：答えが集まると実際の数に置きかわる', () => {
  const items = [];
  for (let i = 0; i < 200; i++) items.push({ p: 'hiyoko', ch: 'X', acct: '@n' + i, act: 'follow', date: '2026-12-01', rs: i < 100 ? ['nlike'] : [], res: { fb: i >= 100 && i % 10 === 0 } });
  const m = model(items), P = (rs) => predict(m, { p: 'hiyoko', ch: 'X', act: 'follow', rs }).p;
  // 通知の100人が1人も返さず、ほかの100人は10%返したら、通知ありは なしより低くなる
  assert.ok(P(['nlike']) < P([]), `${P(['nlike'])} ${P([])}`);
});

test('フォローした相手：7日で解除の判断、14日で返し率の答え', () => {
  const T = '2026-12-30', st = (o) => folStage({ date: '2026-12-23', ...o }, T);
  assert.equal(folStage({ date: '2026-12-24' }, T), 'wait');
  assert.equal(st({}), 'day7');                      // 12/23 にフォロー → 12/30 が7日後
  assert.equal(st({ w7: {} }), 'unf');
  assert.equal(st({ w7: { react: true } }), 'held');
  assert.equal(folStage({ date: '2026-12-16', w7: {} }, T), 'final');
  assert.equal(folStage({ date: '2026-12-16' }, T), 'final');
  assert.equal(st({ res: { fb: true } }), 'back'); assert.equal(st({ res: { fb: false, lb: false } }), 'unf');
  // 結果の入れ方
  const it = { date: '2026-12-23' };
  assert.deepEqual(dayResult(it, false, T), { w7: {} });
  assert.deepEqual(dayResult(it, 'react', T), { w7: { react: true } });
  assert.deepEqual(dayResult(it, true, T), { res: { fb: true, lb: false, early: '2027-01-06' } });
  assert.equal(dayResult(it, false, '2026-12-29'), null);   // 7日たつ前に「返さない」は決めない
  assert.deepEqual(dayResult(it, false, '2027-01-06'), { res: { fb: false, lb: false } });
  assert.deepEqual(dayResult({ ...it, w7: { react: true } }, false, '2027-01-06'), { res: { fb: false, lb: true } });
  assert.deepEqual(dayResult(it, true, '2027-01-06'), { res: { fb: true, lb: false } });
});

test('返し率：7日で分かった「返した」は、14日の日が来るまで数えない（先に数えると高く出る）', () => {
  const x = { res: { fb: true, early: '2027-01-06' } };
  assert.equal(settled(x, '2027-01-05'), false); assert.equal(settled(x, '2027-01-06'), true);
  assert.equal(settled({ res: { fb: false } }, '2026-12-30'), true); assert.equal(settled({ w7: {} }), false);
  const m = model([{ p: 'hiyoko', ch: 'X', acct: '@a', act: 'follow', date: '2099-01-01', res: { fb: true, early: '2099-01-15' } }]);
  assert.equal(m.n, 0); assert.equal(m.fb, 0);
});

test('BOTかも：フォローした日から7日後に見て、フォローがなければ優先解除', () => {
  const e = { bot: true, from: 'fb', since: '2026-12-23', state: 'watch' };
  assert.equal(botStage(e, '2026-12-29'), 'wait'); assert.equal(botStage(e, '2026-12-30'), 'due');
  assert.equal(botStage({ ...e, fy: { ok: false }, state: 'cand' }, '2026-12-30'), 'cut');
  assert.equal(botStage({ ...e, fy: { ok: true } }, '2026-12-30'), 'kept');
  for (const o of [{ from: 'old' }, { keep: true }, { state: 'gone' }, { last: '2026-12-28' }, { bot: undefined }]) assert.equal(botStage({ ...e, ...o }, '2026-12-30'), null);
});

test('最優先解除：予定の日の前は待ち、来たら解除。返してくれた・解除しない・解除済みは対象外', () => {
  const e = { top: '2026-12-24', from: 'old', since: '2026-12-17', state: 'watch', mutual: false };
  assert.equal(topStage(e, '2026-12-23'), 'wait'); assert.equal(topStage(e, '2026-12-24'), 'now'); assert.equal(topStage(e, '2026-12-26'), 'now');
  for (const o of [{ top: undefined }, { keep: true }, { state: 'gone' }, { mutual: true }, { fy: { ok: true } }]) assert.equal(topStage({ ...e, ...o }, '2026-12-24'), null);
});

test('相手の種類：個人・ビジネスだけを残し、ほかの値は未記入にする', () => {
  assert.equal(cleanJudge({ kd: 'person' }).kd, 'person'); assert.equal(cleanJudge({ kd: 'biz' }).kd, 'biz');
  for (const kd of ['', 'x', null, undefined]) assert.equal('kd' in cleanJudge({ kd }), false);
  assert.equal(kindOf({ kd: 'biz' }), 'biz'); assert.equal(kindOf({}), ''); assert.equal(kindOf(null), '');
});

test('IG フォローバックのスコア：活動・反応・雰囲気を足し、BOTかも・交換目的・フォロー外しを引く', () => {
  const d = { date: '2026-12-31', rel: null };
  const pt = (o) => scoreOf({ ...d, ...o }).pt;
  assert.equal(pt({ lastPost: '2026-12-30' }), 50);
  assert.equal(pt({ lastPost: '2026-12-05' }), 40);
  assert.equal(pt({ lastPost: '2026-11-10' }), 25);
  assert.equal(pt({ posts: 0 }), 10);
  assert.equal(pt({ posts: 0, reacted: true }), 50);                    // 投稿しない人でも、こちらに反応があれば続ける
  assert.equal(pt({ priv: true, posts: 12 }), 40); assert.equal(pt({ priv: true, posts: 0 }), 10);
  assert.equal(pt({ lastPost: '2026-12-30', bot: true }), 20); assert.equal(pt({ lastPost: '2026-12-05', rel: false }), 30);
  assert.equal(pt({ lastPost: '2026-12-05', mutual: false }), 20); assert.equal(pt({ posts: 0, bot: true, ex: true }), 0);
  assert.equal(pt({ lastPost: '2026-12-30', reacted: true, rel: true }), 100);
});

test('解除候補：40点未満で入り、7日たっても改善がなければ解除、改善すれば続ける', () => {
  assert.equal(scoreNext(SCORE_OK, null, '2026-12-31'), 'keep'); assert.equal(scoreNext(SCORE_OK - 1, null, '2026-12-31'), 'low');
  assert.equal(scoreNext(10, '2026-12-31', '2027-01-06'), 'wait'); assert.equal(scoreNext(10, '2026-12-31', '2027-01-07'), 'cut');
  assert.equal(scoreNext(50, '2026-12-31', '2027-01-07'), 'keep');
});
