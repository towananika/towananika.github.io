import test from 'node:test';
import assert from 'node:assert/strict';
import { autoaiHandle, isAI } from './autoai.js';

function store() {
  const m = new Map();
  return { m, get: async k => m.get(k), put: async o => { for (const [k, v] of Object.entries(o)) m.set(k, structuredClone(v)); },
    delete: async k => { for (const x of [].concat(k)) m.delete(x); } };
}
const T = Date.UTC(2026, 11, 12, 3); // 日本時間 2026-12-12 12:00

test('見た・使ったを日ごとに数え、stats で読める', async () => {
  const s = store();
  await autoaiHandle(s, 'hit', { e: 'view:index' }, T);
  await autoaiHandle(s, 'hit', { e: 'view:index' }, T);
  await autoaiHandle(s, 'hit', { e: 'use:diag' }, T);
  assert.deepEqual((await autoaiHandle(s, 'stats', {}, T)).days, { '2026-12-12': { 'view:index': 2, 'use:diag': 1 } });
});

test('データの取得は人とAIに分けて数える', async () => {
  const s = store();
  await autoaiHandle(s, 'data', { f: 'ledger.json', ua: 'Mozilla/5.0 (iPhone) Safari' }, T);
  await autoaiHandle(s, 'data', { f: 'ledger.json', ua: 'Claude-User/1.0' }, T);
  await autoaiHandle(s, 'data', { f: 'prices.json', ua: '' }, T);
  assert.deepEqual(s.m.get('d:2026-12-12'), { 'data:ledger.json:human': 1, 'data:ledger.json:ai': 1, 'data:prices.json:ai': 1 });
  assert.equal(isAI('Mozilla/5.0 (compatible; GPTBot/1.2)'), true);
});

test('知らない名前・ファイルは断り、60日より前は消す', async () => {
  const s = store();
  assert.deepEqual(await autoaiHandle(s, 'hit', { e: 'x' }, T), { error: 'bad' });
  assert.deepEqual(await autoaiHandle(s, 'data', { f: '../secret' }, T), { error: 'bad' });
  await autoaiHandle(s, 'hit', { e: 'view:index' }, T);
  await autoaiHandle(s, 'hit', { e: 'view:index' }, T + 60 * 864e5);
  assert.equal(s.m.has('d:2026-12-12'), false);
});

test('存在証明：指紋だけを日ごとに入れ、同じものは1つ、形がちがえば断る', async () => {
  const s = store(), h = 'a'.repeat(64);
  assert.deepEqual(await autoaiHandle(s, 'stamp', { h }, T), { ok: true, day: '2026-12-12', n: 1 });
  assert.deepEqual(await autoaiHandle(s, 'stamp', { h: h.toUpperCase() }, T), { ok: true, day: '2026-12-12', n: 1 });
  assert.deepEqual(await autoaiHandle(s, 'stamp', { h: 'xyz' }, T), { error: 'bad' });
  await autoaiHandle(s, 'stamp', { h: 'b'.repeat(64) }, T + 864e5);
  assert.deepEqual((await autoaiHandle(s, 'stamps', {}, T + 864e5)).days, { '2026-12-13': ['b'.repeat(64)], '2026-12-12': [h] });
});
