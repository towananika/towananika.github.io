// 投稿分析（owner/posts/analysis/stats-core.js）。2026-12-18。仮の投稿だけを使う（公開リポジトリ）
import test from 'node:test';
import assert from 'node:assert/strict';
import { score, metric, median, features, select, rows, compare, findings, topBottom, draftBrief, designMemo, bodyOf } from '../owner/posts/analysis/stats-core.js';

const NOW = Date.UTC(2026, 11, 18) / 1000;
const post = (i, o = {}) => ({ ch: 'p', id: String(i), url: 'https://x.com/a/status/' + i, at: '2026-12-10 20:00', ts: NOW - 86400 * (3 + i), text: 'hello', media: {}, ...o });

test('score: 返信と引用は いいねの10倍', () => {
  assert.equal(score({ l: 2, r: 1, q: 1, rp: 1, b: 1 }), 2 * 0.5 + 5 + 5 + 1 + 1);
  assert.equal(score(null), 0);
});

test('metric: 48時間の数があればそれ、なければ今の数（young）', () => {
  assert.deepEqual(metric({ h48: { l: 1 }, now: { l: 5 } }), { m: { l: 1 }, young: false, late: false });
  assert.equal(metric({ now: { l: 5 } }).young, true);
  assert.equal(median([3, 1, 2]), 2); assert.equal(median([1, 2, 3, 4]), 2.5); assert.equal(median([]), 0);
});

test('features: 問いかけ・タグ・長さ・時刻・シリーズ', () => {
  const f = Object.fromEntries(features({ text: "🏮 NACHA's Word | Which path do you take?\n\n#NACHA #Temple https://nacha.club/", at: '2026-12-10 09:30', media: { photo: 1 } }));
  assert.equal(f.kind, 'photo'); assert.equal(f.ask, 'yes'); assert.equal(f.cta, 'yes');
  assert.equal(f.tags, '2'); assert.equal(f.link, 'yes'); assert.equal(f.time, 'am'); assert.equal(f.len, 'short');
  assert.equal(f.series, "NACHA's Word");
  assert.equal(bodyOf('a #b $C https://x.y/z  d'), 'a d');
  const g = Object.fromEntries(features({ text: 'x'.repeat(200), at: '2026-12-10 23:30' }));
  assert.equal(g.len, 'long'); assert.equal(g.time, 'night'); assert.equal(g.kind, 'text'); assert.equal(g.series, '-');
});

test('compare と findings: 問いかけありが高いと出る。本数が少ないと出ない', () => {
  const ps = [];
  for (let i = 0; i < 5; i++) ps.push(post(i, { text: 'what do you think?', h48: { v: 100, l: 4, r: 3 } }));
  for (let i = 5; i < 10; i++) ps.push(post(i, { text: 'nice day', h48: { v: 100, l: 4, r: 0 } }));
  ps.push(post(20, { ts: NOW - 3600, text: 'young', now: { v: 5, l: 1 } }));
  const data = { posts: Object.fromEntries(ps.map((p) => ['p:' + p.id, p])) };
  const rs = rows(select(data, 'p', 0, NOW * 1000));
  assert.equal(rs.length, 11); assert.equal(rs[0].young, true);
  const cmp = compare(rs);
  assert.equal(cmp.n, 10);
  const f = findings(cmp);
  const ask = f.find((x) => x.g === 'ask');
  assert.ok(ask && ask.better === 'yes' && ask.worse === 'no', JSON.stringify(f));
  // 3本ずつでは出ない
  const few = rows(ps.slice(0, 3).concat(ps.slice(5, 8)));
  assert.equal(findings(compare(few)).find((x) => x.g === 'ask'), undefined);
  const tb = topBottom(rs, 2);
  assert.equal(tb.top[0].p.text, 'what do you think?');
  assert.equal(tb.bottom[0].p.text, 'nice day');
  // 期間で絞る
  assert.equal(select(data, 'p', 4.5, NOW * 1000).length, 3);
});

test('draftBrief と designMemo: コインを入れない一言・画像のある投稿だけ', () => {
  const ps = [post(1, { text: 'A?', img: 'https://pbs.twimg.com/a.jpg', h48: { v: 50, r: 2 } }), post(2, { text: 'B', h48: { v: 10, l: 1 } })];
  const rs = rows(ps), cmp = compare(rs);
  const t = draftBrief({ name: 'P', days: 30, rs, cmp, finds: findings(cmp), checklist: ['c1'], labels: () => 'x' });
  assert.match(t, /手本/); assert.match(t, /c1/); assert.match(t, /コイン/);
  const d = designMemo({ name: 'P', rs, from: '2026-12-01', to: '2026-12-31' });
  assert.equal(d.top.length, 1); assert.match(d.text, /status\/1/); assert.doesNotMatch(d.text, /status\/2/);
});
