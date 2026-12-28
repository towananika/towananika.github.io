import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'pick-'));
const src = new URL('../owner/tasks/', import.meta.url);
for (const f of ['odds-core.js', 'react-core.js', 'pick-core.js']) writeFileSync(join(dir, f.replace('.js', '.mjs')), readFileSync(new URL(f, src), 'utf8').replace(/\.js\?v=\d+/g, '.mjs'));
const { pickModel, scoreOne, topTraits, choose, cleanPick, compare, backN } = await import(pathToFileURL(join(dir, 'pick-core.mjs')));

const P = (p, ch, o = {}) => ({ p, ch, acct: '@x', follow: false, lang: '', via: '', tags: [], tf: null, tg: null, fchk: true, fb: false, rchk: false, like: false, talk: false, share: false, ...o });
const many = (n, k, f) => Array.from({ length: n }, (_, i) => f(i < k));
let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

test('記録がなければ、みんな同じ点', () => {
  const m = pickModel([]);
  assert.equal(scoreOne(m, P('a', 'X', { lang: 'ja' })).score, scoreOne(m, P('b', 'IG', { lang: 'en' })).score);
});

test('返しやすい条件の点が上がり、アカウントごとに違う', () => {
  const list = [...many(100, 20, (y) => P('a', 'X', { lang: 'en', fb: y })), ...many(100, 2, (y) => P('a', 'X', { lang: 'ja', fb: y })),
    ...many(100, 2, (y) => P('b', 'X', { lang: 'en', fb: y })), ...many(100, 20, (y) => P('b', 'X', { lang: 'ja', fb: y }))];
  const m = pickModel(list), sc = (p, lang) => scoreOne(m, P(p, 'X', { lang })).score;
  assert.ok(sc('a', 'en') > sc('a', 'ja') + 3); assert.ok(sc('b', 'ja') > sc('b', 'en') + 3);
  assert.equal(topTraits(m, 'a|X')[0].t, 'lang:en'); assert.equal(topTraits(m, 'b|X')[0].t, 'lang:ja');
});

test('1人だけ返した条件で、点が大きく上がらない', () => {
  const m = pickModel([...many(100, 5, (y) => P('a', 'X', { fb: y })), P('a', 'X', { tags: ['rare'], fb: true })]);
  assert.ok(scoreOne(m, P('a', 'X', { tags: ['rare'] })).score < 3 * scoreOne(m, P('a', 'X')).score);
});

test('だれも返していない記録で、条件の点が下がらない。全員同じ条件なら差は0', () => {
  const m = pickModel(many(100, 0, () => P('a', 'X', { lang: 'ja', rchk: true })));
  assert.equal(topTraits(m, 'a|X').length, 0); assert.equal(scoreOne(m, P('a', 'X', { lang: 'ja' })).score, scoreOne(m, P('a', 'X', { lang: 'en' })).score);
  assert.equal(topTraits(pickModel(many(100, 6, (y) => P('a', 'X', { lang: 'ja', fb: y }))), 'a|X').length, 0);
});

test('いいね返し・コメントも点に入る', () => {
  const m = pickModel([...many(60, 20, (y) => P('a', 'X', { via: 'notif', fchk: false, rchk: true, like: y })), ...many(60, 1, (y) => P('a', 'X', { via: 'tag', fchk: false, rchk: true, talk: y }))]);
  assert.ok(scoreOne(m, P('a', 'X', { via: 'notif' })).score > scoreOne(m, P('a', 'X', { via: 'tag' })).score);
});

test('20人＝点数順15人＋残りからくじ5人。重なりと外す相手は入れない', () => {
  const m = pickModel([...many(80, 20, (y) => P('a', 'X', { lang: 'en', fb: y })), ...many(80, 1, (y) => P('a', 'X', { lang: 'ja', fb: y }))]);
  const c = [...many(30, 15, (y) => ({ lg: y ? 'en' : 'ja' }))].map((x, i) => ({ ...x, acct: '@u' + i }));
  const r = choose(m, 'a', 'X', [...c, { acct: 'U3' }, { acct: '@fan' }], { rnd, skip: (k) => (k === 'fan' ? 'follower' : '') });
  const top = r.list.filter((x) => x.pk === 'top'), lot = r.list.filter((x) => x.pk === 'lot');
  assert.equal(top.length, 15); assert.equal(lot.length, 5); assert.ok(top.every((x) => x.lg === 'en')); assert.ok(lot.every((x) => x.lg === 'ja'));
  assert.deepEqual(r.skip, [{ acct: '@fan', why: 'follower' }]); assert.equal(r.left, 10);
  assert.notDeepEqual(r.list.map((x) => x.pk), [...Array(15).fill('top'), ...Array(5).fill('lot')]);
  assert.equal(new Set(r.list.map((x) => x.acct)).size, 20);
  const few = choose(m, 'a', 'X', c.slice(0, 4), { rnd }).list; assert.equal(few.filter((x) => x.pk === 'top').length, 3); assert.equal(few.length, 4);
});

test('比べ方：少ないうちは決めない', () => {
  assert.equal(compare(5, 40, 0, 10).v, 'few'); assert.equal(compare(0, 0, 0, 0).v, 'few');
  assert.equal(compare(15, 150, 4, 50).v, 'same'); assert.equal(compare(60, 300, 5, 100).v, 'good'); assert.equal(compare(5, 300, 20, 100).v, 'bad');
  assert.deepEqual(cleanPick({ pk: 'top', ps: 8.26 }), { pk: 'top', ps: 8.3 }); assert.deepEqual(cleanPick({ pk: 'x', ps: 1 }), {}); assert.deepEqual(cleanPick({ pk: 'lot', ps: null }), { pk: 'lot' });
  assert.equal(backN([P('a', 'X', { fb: true, like: true }), P('a', 'X'), P('a', 'X', { talk: true })]), 2);
});
