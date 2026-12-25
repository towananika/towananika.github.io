import test from 'node:test';
import assert from 'node:assert/strict';
import { playCount } from './play-count.js';

function store() {
  const m = new Map();
  return { m, get: async k => m.get(k), put: async o => { for (const [k, v] of Object.entries(o)) m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } };
}
const T = Date.UTC(2026, 11, 25, 16), ua = 'Mozilla/5.0 (iPhone) Safari', g = 'triathlon'; // 日本時間 2026-12-26 01:00

test('日本時間の日ごとに数え、stats で読める', async () => {
  const s = store();
  for (const e of ['open', 'new', 'open']) await playCount(s, 'hit', { g, e, ua }, T);
  assert.deepEqual(await playCount(s, 'stats', { g }, T), { days: { '2026-12-26': { open: 2, new: 1 } } });
});

test('ボットは人と分けて数え、知らない名前は断り、60日より前は消す', async () => {
  const s = store();
  await playCount(s, 'hit', { g, e: 'open', ua: 'Googlebot/2.1' }, T);
  await playCount(s, 'hit', { g, e: 'open', ua: '' }, T);
  assert.deepEqual((await playCount(s, 'stats', { g }, T)).days, { '2026-12-26': { bot: 2 } });
  for (const i of [{ g: 'x', e: 'open', ua }, { g, e: 'x', ua }]) assert.deepEqual(await playCount(s, 'hit', i, T), { error: 'bad' });
  await playCount(s, 'hit', { g, e: 'open', ua }, T);
  await playCount(s, 'hit', { g, e: 'open', ua }, T + 60 * 864e5);
  assert.equal(s.m.size, 1);
});
