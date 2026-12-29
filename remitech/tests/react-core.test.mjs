import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// ブラウザ用の ?v= を外して読む
const dir = mkdtempSync(join(tmpdir(), 'react-'));
const src = new URL('../owner/tasks/', import.meta.url);
for (const f of ['odds-core.js', 'react-core.js']) writeFileSync(join(dir, f.replace('.js', '.mjs')), readFileSync(new URL(f, src), 'utf8').replace(/\.js\?v=\d+/g, '.mjs'));
const { langOf, viaOf, cleanWho, covered, addSeen, rxKinds, people, reactStats, split, LANGS } = await import(pathToFileURL(join(dir, 'react-core.mjs')));

test('言語・見つけ方：記録があればそれ、なければタグ・メモから', () => {
  assert.equal(langOf({ lg: 'ko', tag: 'お守り' }), 'ko'); assert.equal(langOf({ tag: 'お守り' }), 'ja'); assert.equal(langOf({ tag: 'おすすめ' }), '');
  assert.equal(langOf({ tag: 'chibi 等', why: '英語の作家' }), 'en'); assert.equal(langOf({ tag: 'chibi' }), ''); assert.equal(langOf({ rs: ['en'] }), 'en');
  assert.equal(viaOf({ tag: 'chibi' }), 'tag'); assert.equal(viaOf({ tag: 'おすすめ' }), 'rec'); assert.equal(viaOf({ tag: 'chibi', rs: ['nlike'] }), 'notif'); assert.equal(viaOf({ via: 'search', tag: 'chibi' }), 'search'); assert.equal(viaOf({}), '');
  assert.deepEqual(cleanWho({ lg: 'ja', via: 'x' }), { lg: 'ja' });
});

test('通知を読んだ期間：すき間があれば「読んだ」としない', () => {
  const s = [['2026-12-29', '2026-12-31'], ['2026-12-31', '2027-01-06']];
  assert.equal(covered(s, '2026-12-30', '2027-01-06'), true); assert.equal(covered(s, '2026-12-30', '2027-01-07'), false); assert.equal(covered(s, '2026-12-28', '2027-01-04'), false);
  assert.equal(covered([['2026-12-29', '2026-12-30'], ['2027-01-02', '2027-01-06']], '2026-12-29', '2027-01-05'), false);
  const daily = (a) => a.map((d) => ['2026-12-' + d, '2026-12-' + d]);
  assert.equal(covered(daily([18, 19, 20, 21]), '2026-12-18', '2026-12-21'), true); assert.equal(covered(daily([18, 19, 21]), '2026-12-18', '2026-12-21'), false);
  assert.equal(covered([], '2026-12-29', '2027-01-05'), false);
  assert.equal(addSeen(addSeen([], '2026-12-29', '2026-12-30'), '2026-12-29', '2026-12-30').length, 1);
});

test('反応の種類と期間', () => {
  const rx = { '2026-12-30': { like: 1 }, '2026-12-31': { reply: 1 }, '2027-01-20': { repost: 1 } };
  assert.deepEqual(rxKinds(rx, '2026-12-29', '2027-01-05'), { like: true, talk: true, share: false });
  assert.deepEqual(rxKinds(rx, '2026-12-31', '2027-01-05'), { like: false, talk: true, share: false });
});

test('1人は1回だけ数え、確かめた人だけを率に入れる', () => {
  const T = '2027-01-10', seen = () => [['2026-12-29', '2027-01-06']], b = { p: 'nacha', ch: 'IG', act: 'like' };
  const L = people([
    { ...b, acct: '@a', date: '2026-12-29', lg: 'ja', rx: { '2026-12-30': { like: 1 } } }, { ...b, acct: '@A', date: '2026-12-30', res: { fb: true, lb: false } },
    { ...b, acct: '@b', date: '2026-12-30', lg: 'en' },
    { ...b, acct: '@c', date: '2027-01-02', lg: 'en', rx: { '2027-01-03': { comment: 1 } } },          // 7日分を読み終えていない
    { ...b, acct: '@d', date: '2026-12-30', lg: 'en', res: { fb: true, early: '2027-01-13' } },          // 返したが、まだ数える日ではない
    { ...b, acct: '@e', date: '2026-12-20', lg: 'en', res: { fb: false, lb: false, cm: true, by: 'owner' } },   // 人が選んだ結果
  ], seen, T);
  assert.deepEqual(reactStats(L), { n: 5, fchk: 2, fb: 1, rchk: 4, like: 1, talk: 1, share: 0, any: 3, chk: 4, ret: 3, back: 4 });
  const S = split(L, (x) => x.lang, LANGS); assert.deepEqual(S.map(([k, s]) => [k, s.n, s.any]), [['ja', 1, 1], ['en', 4, 2]]);
});
