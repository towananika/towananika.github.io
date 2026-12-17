// フォローしてくれる見込み（owner/tasks/odds-core.js）。2026-12-17
// 仮のアカウント名だけを使う（公開リポジトリ）
import test from 'node:test';
import assert from 'node:assert/strict';
import { whyNums, wilson, features, histIndex, model, predict, verdict, cleanJudge, fmtPct, MIN_N } from '../owner/tasks/odds-core.js';

// 決まった乱数（毎回同じ結果）
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }

test('wilson: 3/100 の95%区間は教科書の値（0.0103–0.0845）', () => {
  const [lo, hi] = wilson(3, 100, 1.96);
  assert.ok(Math.abs(lo - 0.0103) < 0.0005, lo);
  assert.ok(Math.abs(hi - 0.0845) < 0.0005, hi);
  assert.deepEqual(wilson(0, 0), [0, 1]);
});

test('cleanJudge: 知らない判断・自動の判断・へんな数は捨てる', () => {
  assert.deepEqual(cleanJudge({ rs: ['notif', 'zzz', 'multi', 'notif'], tf: '1200', tg: '', age: '20.25', est: '6.24' }), { rs: ['notif'], tf: 1200, age: 20.3, est: 6.2 });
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
  assert.equal(fmtPct(0.0623), 6.2);
  assert.equal(fmtPct(0.236), 24);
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
