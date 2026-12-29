// フォローしてくれる見込み（owner/tasks/odds-core.js）。2026-12-17
// 仮のアカウント名だけを使う（公開リポジトリ）
import test from 'node:test';
import assert from 'node:assert/strict';
import { FB_WAIT_DAYS, backAt, REFOLLOW_DAYS, refollowAt, notFollowing, followedAfterCut, LIFT, scoreOf, badOf, hurtSince, scoreNext, scoreGap, scoreStep, mustCut, NEW_DAYS, RX_READY, scoreReview, improved, cleanRx, rxSum, rxMax, toRule, toFollower, SCORE_OK, folStage, dayResult, settled, topStage, kindOf, matchDue, followersComplete, level5, ODDS_CUTS, TRUST_CUTS, trustScore, trustOf, trustSet, rowTrust, minLevel, whyNums, wilson, features, histIndex, model, predict, verdict, cleanJudge, fmtPct, MIN_N } from '../owner/tasks/odds-core.js';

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

test('フォローした相手：7日で返したかを見て、14日で解除の判断と返し率の答え', () => {
  const T = '2026-12-30', st = (o) => folStage({ date: '2026-12-23', ...o }, T);
  assert.equal(folStage({ date: '2026-12-24' }, T), 'wait');
  assert.equal(st({}), 'day7');                      // 12/23 にフォロー → 12/30 が7日後
  assert.equal(st({ w7: {} }), 'wait');              // 7日で返していなくても、14日までは解除にしない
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

test('最優先解除：予定の日の前は待ち、来たら解除。返してくれた・解除しない・解除済みは対象外', () => {
  const e = { top: '2026-12-24', from: 'old', since: '2026-12-17', state: 'watch', mutual: false };
  assert.equal(topStage(e, '2026-12-23'), 'wait'); assert.equal(topStage(e, '2026-12-24'), 'now'); assert.equal(topStage(e, '2026-12-26'), 'now');
  for (const o of [{ top: undefined }, { keep: true }, { state: 'gone' }, { mutual: true }]) assert.equal(topStage({ ...e, ...o }, '2026-12-24'), null);
});

test('相手の種類：個人・ビジネスだけを残し、ほかの値は未記入にする', () => {
  assert.equal(cleanJudge({ kd: 'person' }).kd, 'person'); assert.equal(cleanJudge({ kd: 'biz' }).kd, 'biz');
  for (const kd of ['', 'x', null, undefined]) assert.equal('kd' in cleanJudge({ kd }), false);
  assert.equal(kindOf({ kd: 'biz' }), 'biz'); assert.equal(kindOf({}), ''); assert.equal(kindOf(null), '');
});

test('点数：反応・フォロー・活動・雰囲気を足し、BOT・詐欺・交換目的を引く', () => {
  const pt = (o) => scoreOf({ ch: 'X', date: '2026-12-31', rel: null, lastPost: '2026-12-20', ...o }).pt;
  assert.equal(pt({}), 45);                                              // 投稿しているフォロワーは、反応がなくても残る
  assert.equal(pt({ rel: false }), 40);                                  // 雰囲気が合わなくても、投稿しているフォロワーは残る（線はゆるめ）
  assert.ok(pt({ rel: false }) >= SCORE_OK && pt({ lastPost: null }) < SCORE_OK && pt({ bot: true }) < SCORE_OK && pt({ ex: true }) < SCORE_OK);
  assert.equal(pt({ rel: false, rx: { like: 1 } }), 45);
  assert.equal(pt({ rel: false, bot: true }), 10); assert.equal(pt({ rel: false, bot: true, rx: { reply: 1 } }), 75);   // BOT でも反応があれば引かない
  assert.equal(pt({ bot: true, scam: true }), 0); assert.equal(pt({ bot: true, scam: true, rel: true, rx: { quote: 1 } }), 55);   // 反応があれば BOT の分は引かない（詐欺の30だけ）
  assert.equal(pt({ harm: true }), 15);                                  // 前の印（詐欺・成人向け）も同じ点
  assert.equal(pt({ ex: true }), 25);
  assert.equal(pt({ lastPost: null }), 25); assert.equal(pt({ lastPost: '2026-11-10' }), 35);
  assert.equal(pt({ lastPost: null, rx: { like: 1 } }), 50);             // 投稿しない人でも反応があれば活動あり
  assert.equal(pt({ lastPost: null, priv: true, posts: 12 }), 45); assert.equal(pt({ lastPost: null, priv: true, posts: 0 }), 25);
  assert.equal(pt({ mutual: false }), 25); assert.equal(pt({ mutual: false, rx: { reply: 1 } }), 60);
  assert.equal(pt({ rel: true, rx: { quote: 3 } }), 100);
  assert.equal(pt({ ch: 'IG', rx: { like: 1, comment: 1 } }), 90);
});

test('点数：何日も反応をくれた人に加点、上限100、引用は返信と同じ', () => {
  const pt = (o) => scoreOf({ ch: 'X', date: '2026-12-31', rel: null, lastPost: '2026-12-20', ...o }).pt;
  assert.equal(pt({ rx: { quote: 1 } }), pt({ rx: { reply: 1 } }));
  assert.deepEqual([1, 2, 3, 4, 9].map((days) => pt({ rx: { like: 2 }, days })), [55, 60, 60, 65, 65]);
  assert.equal(pt({ days: 5 }), 45);                                     // 反応がなければ足さない
  assert.equal(pt({ rel: true, rx: { quote: 3 }, days: 5 }), 100);
});

test('害がはっきりした人：点数に関係なく解除候補、7日後も印がそのままなら解除', () => {
  const D = '2026-12-31', kinds = (o) => mustCut(o, D);
  assert.deepEqual([kinds({ copy: true }), kinds({ scam: true }), kinds({ adult: true }), kinds({ harm: true })], [['copy'], ['scam'], ['adult'], ['harm']]);
  assert.deepEqual([kinds({ bot: true, ex: true }), kinds({ spam: ['2026-12-30'] }), kinds({ spam: ['2026-11-01', '2026-12-30'] })], [[], [], []]);
  assert.deepEqual(kinds({ spam: ['2026-12-20', '2026-12-30'] }), ['spam']);
  const s = (o) => scoreStep({ pt: 100, date: D, must: true, react: 5, unk: true, ...o });
  assert.equal(s({}), 'low'); assert.equal(s({ lowAt: '2026-12-25' }), 'wait'); assert.equal(s({ lowAt: '2026-12-24', better: true }), 'cut');
});

test('反応がある人は候補にしない、記録が足りない人は「まだわからない」', () => {
  const s = (o) => scoreStep({ pt: 10, date: '2026-12-31', ...o });
  assert.equal(s({ react: 1 }), 'keep'); assert.equal(s({ react: 1, lowAt: '2026-12-01' }), 'keep');
  assert.equal(s({ unk: true }), 'unk'); assert.equal(s({ unk: true, lowAt: '2026-12-01' }), 'unk');
  assert.equal(s({}), 'low'); assert.equal(s({ lowAt: '2026-12-01' }), 'cut'); assert.equal(s({ pt: 40 }), 'keep');
  assert.equal(NEW_DAYS, 14); assert.equal(RX_READY, '2027-01-16');
  const g = (o) => scoreGap({ ch: 'X', date: '2026-12-31', rel: null, ...o });
  assert.deepEqual([g({}).unk, g({}).miss], [true, ['fol', 'act', 'vibe', 'react']]);
  assert.equal(g({ mutual: true, lastPost: '2026-12-20' }).unk, false);                                       // いちばん悪くても40点
  assert.equal(g({ mutual: false, rel: false, lastPost: '2026-10-01' }).unk, true);                           // 反応の記録がまだ30日分ない
  assert.deepEqual([g({ mutual: false, rel: false, lastPost: '2026-10-01', seen: true })].map((x) => [x.unk, x.max]), [[false, 0]]);   // 反応を見たと分かっていれば決められる
  assert.equal(g({ mutual: false, rel: false, lastPost: '2026-10-01', date: RX_READY }).unk, false);
  assert.equal(g({ mutual: true, seen: true }).unk, true);                                                    // 投稿しているかが不明
  assert.equal(g({ mutual: true, seen: true, posts: 0 }).unk, false); assert.equal(g({ mutual: true, seen: true, posts: 9, same: true }).unk, false);
});

test('反応の数：種類の決まり、日ごとの合計、二重に数えない', () => {
  assert.deepEqual(cleanRx('X', 2), { like: 2 }); assert.deepEqual(cleanRx('IG', { comment: 1, like: 0 }), { comment: 1 }); assert.deepEqual(cleanRx('X', ''), {});
  assert.throws(() => cleanRx('X', { comment: 1 })); assert.throws(() => cleanRx('IG', { reply: 1 }));
  const days = { '2026-12-01': { like: 1 }, '2026-12-02': { like: 2 }, '2026-12-31': { reply: 1 } };
  assert.deepEqual(rxSum(days, '2026-12-31', 30), { like: 2, reply: 1 });
  assert.deepEqual(rxMax({ like: 2 }, { like: 1, reply: 1 }), { like: 2, reply: 1 });
});

test('解除候補：7日後は30日の点数でなく、その7日間によくなったかで決める', () => {
  assert.equal(scoreNext(SCORE_OK, null, '2026-12-31'), 'keep'); assert.equal(scoreNext(SCORE_OK - 1, null, '2026-12-31'), 'low');
  assert.equal(scoreNext(10, '2026-12-31', '2027-01-06'), 'wait'); assert.equal(scoreNext(10, '2026-12-31', '2027-01-07'), 'cut');
  assert.equal(scoreNext(10, '2026-12-31', '2027-01-07', true), 'keep');
  const b = { act: 0, fol: 20 };
  assert.equal(improved({ react: 1, before: b, now: b }), true); assert.equal(improved({ react: 0, before: b, now: b }), false);
  assert.equal(improved({ before: b, now: { act: 20, fol: 20 } }), true); assert.equal(improved({ before: { act: 20, fol: 0 }, now: { act: 20, fol: 20 } }), true);
  assert.equal(improved({ before: { act: 20, fol: 20 }, now: { act: 20, fol: 0 } }), false);
});

test('今の決まりに乗せる：A は7日ごと、B は30日ごと、前からの相手は30日に散らす', () => {
  const r = (e) => toRule({ state: 'watch', since: '2026-12-24', next: '2026-12-31', ...e }, 'abc');
  assert.deepEqual([r({ from: 'fb', rule: 'score' }).rule, r({ from: 'fb', rule: 'score' }).next], ['s30', '2027-01-23']);
  assert.deepEqual([r({ from: 'react' }).rule, r({ from: 'react' }).next], ['react', '2026-12-31']);
  const e = r({ from: 'react' }); toFollower(e, '2027-01-10'); assert.deepEqual([e.rule, e.from, e.next], ['s30', 'follow', '2027-02-09']);
  assert.equal(r({ from: 'fb', state: 'cand', next: null }).next, null); assert.equal('rule' in r({ from: 'fb', state: 'gone' }), false);
  const n = {}; for (let i = 0; i < 900; i++) { const d = toRule({ state: 'watch', from: 'old', since: '2026-12-17' }, 'user' + i).next; n[d] = (n[d] || 0) + 1; }
  const ds = Object.keys(n).sort(); assert.equal(ds.length, 30); assert.ok(ds[0] >= '2026-12-25' && ds[29] <= '2027-01-23'); assert.ok(Math.max(...Object.values(n)) < 60);
  const same = { rule: 's30', from: 'fb', state: 'watch', since: '2026-12-24', next: '2027-03-01' }; assert.equal(toRule(same, 'x').next, '2027-03-01');
});

test('点数の答え合わせ：採点から30日たった人だけ数える', () => {
  const R = scoreReview([
    { hist: [{ date: '2026-12-25', pt: 80 }], rx: { '2027-01-02': { like: 1 } } },
    { hist: [{ date: '2026-12-25', pt: 30 }], leftAt: '2027-01-05' },
    { hist: [{ date: '2027-01-20', pt: 50 }] },
    { state: 'gone', goneAt: '2027-01-08', leftAt: '2027-01-12', hist: [{ date: '2026-12-25', pt: 10 }], rx: { '2027-01-10': { like: 1 } } },
  ], '2027-01-30');
  assert.deepEqual(R.bands.map((b) => [b.n, b.react, b.left]), [[1, 1, 0], [0, 0, 0], [1, 0, 1], [1, 1, 1]]);
  assert.deepEqual(R.cut, { n: 1, react: 1, left: 1 }); assert.equal(R.first, '2027-02-19');
});

test('減点：種類ごとの点、宣伝は30日の回数、なりすましは0点', () => {
  const pt = (o) => scoreOf({ ch: 'X', date: '2026-12-31', rel: null, lastPost: '2026-12-20', ...o }).pt;
  assert.equal(pt({ scam: true }), 15); assert.equal(pt({ adult: true }), 15); assert.equal(pt({ ex: true }), 25);
  assert.equal(pt({ spam: ['2026-12-30'] }), 25); assert.equal(pt({ spam: ['2026-12-28', '2026-12-29', '2026-12-30'] }), 5);   // 2回分まで
  assert.equal(pt({ spam: ['2026-11-30'] }), 45); assert.equal(pt({ spam: ['2027-01-02'] }), 45);                          // 30日より前・採点の後は数えない
  assert.equal(pt({ copy: true, rel: true, rx: { quote: 3 } }), 0);
  assert.deepEqual(scoreOf({ ch: 'X', date: '2026-12-31', lastPost: '2026-12-20' }).parts.bad, 0);
  assert.deepEqual(badOf({ bot: true, ex: true }, '2026-12-31'), [['bot', 30], ['ex', 20]]);
  assert.equal(improved({ react: 2, hurt: true }), false); assert.equal(improved({ react: 2 }), true);
  assert.equal(hurtSince({ spam: ['2026-12-24'] }, '2026-12-24'), false); assert.equal(hurtSince({ spam: ['2026-12-25'] }, '2026-12-24'), true); assert.equal(hurtSince({ copy: true }, '2026-12-24'), true);
  const R = scoreReview([{ rx: { '2026-11-10': { like: 1 } }, hist: [{ date: '2026-11-01', pt: 15, bad: ['bot'] }] }, { hist: [{ date: '2026-11-01', pt: 15, bad: ['bot'] }] }], '2026-12-31');
  assert.deepEqual(R.bad, { bot: { n: 2, react: 1, left: 0 } });
});

test('refollowAt: 解除した相手は90日のあいだフォローしない', () => {
  const e = { acct: '@a', state: 'gone', goneAt: '2026-12-24' };
  assert.equal(REFOLLOW_DAYS, 90);
  assert.equal(refollowAt(e, '2026-12-24'), '2027-03-24');
  assert.equal(refollowAt(e, '2027-03-23'), '2027-03-24');
  assert.equal(refollowAt(e, '2027-03-24'), null);
  assert.equal(refollowAt(e, '2026-12-20'), null);   // 解除より前の日の記録は止めない
  assert.equal(refollowAt({ ...e, state: 'watch' }, '2026-12-25'), null);
  assert.equal(refollowAt(undefined, '2026-12-25'), null);
});

test('backAt: 解除したことがある人へのフォローバックは、1回なら30日、2回以上なら90日おく', () => {
  const e = { acct: '@a', state: 'gone', goneAt: '2026-12-01', mutual: false }, fb = { fb: true };
  assert.equal(FB_WAIT_DAYS, 30);
  assert.equal(backAt(e, '2026-12-29', fb), '2026-12-31'); assert.equal(backAt(e, '2026-12-31', fb), null);
  assert.equal(backAt({ ...e, cuts: ['2026-09-01'] }, '2026-12-31', fb), '2027-03-01'); assert.equal(backAt({ ...e, cuts: ['2026-09-01'] }, '2027-03-01', fb), null);
  assert.equal(backAt({ ...e, mutual: true }, '2026-12-31', fb), '2027-03-01');   // 解除する前からのフォロー
  assert.equal(backAt({ ...e, mutual: true, fbAt: '2026-12-20' }, '2026-12-31'), null);
  assert.equal(backAt({ ...e, state: 'watch' }, '2026-12-02', fb), null); assert.equal(backAt(undefined, '2026-12-02', fb), null);   // 解除したことがない人はすぐ返す
});

test('followedAfterCut: 解除したあとのフォローだけ数える', () => {
  const e = { acct: '@a', state: 'gone', goneAt: '2026-12-24', from: 'fb', since: '2026-12-01' };
  assert.equal(followedAfterCut({ ...e, mutual: false }), false);                       // まだフォローしてくれていない
  assert.equal(followedAfterCut({ ...e, mutual: false }, { fb: true }), true);          // 通知に出た
  assert.equal(followedAfterCut({ ...e, mutual: true, fbAt: '2026-12-26' }), true);     // フォロワー一覧で気づいた
  assert.equal(followedAfterCut({ ...e, mutual: true }, { fb: true }), false);          // 解除する前からのフォロー
  assert.equal(followedAfterCut(e, { fb: true }), false);                               // 分からないときは止めたまま
  assert.equal(followedAfterCut(e, { fb: true, at: '2026-12-25' }), true); assert.equal(followedAfterCut({ ...e, mutual: false }, { fb: true, at: '2026-12-20' }), false);
  assert.equal(followedAfterCut({ ...e, state: 'watch', mutual: false }, { fb: true }), false);
  // 2回解除した人は、相手からフォローしてくれても待つ
  assert.equal(followedAfterCut({ ...e, mutual: false, fbAt: '2026-12-26', cuts: ['2026-09-01'] }, { fb: true }), false);
  assert.equal(followedAfterCut({ ...e, cuts: ['2026-09-01'] }, { fb: true, at: '2026-12-26' }), false);
  assert.equal(notFollowing({ ...e, from: 'follow', since: '2026-12-24' }), true); assert.equal(notFollowing({ ...e, from: 'follow' }), false);
  assert.equal(refollowAt({ ...e, mutual: true, fbAt: '2026-12-26' }, '2026-12-27'), '2027-03-24');   // こちらから新しくフォローする90日はそのまま
  // 点は足さなくても、投稿しているフォロワーは線に届く
  assert.ok(scoreOf({ ch: 'X', date: '2026-12-31', rel: null, lastPost: '2026-12-20', mutual: true }).pt >= SCORE_OK);
});
