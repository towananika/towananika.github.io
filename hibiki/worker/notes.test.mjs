import test from 'node:test';
import assert from 'node:assert/strict';
import { notesHandle } from './notes.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); } }; }
const OWNER = { owner: true }, K = 'ab'.repeat(32);

test('オーナーは鍵を置いて読める', async () => {
  const s = store();
  assert.deepEqual(await notesHandle(s, 'key', {}, OWNER), { error: 'none' });
  assert.deepEqual(await notesHandle(s, 'put', { key: K }, OWNER, 5), { ok: true, at: 5 });
  assert.deepEqual(await notesHandle(s, 'key', {}, OWNER), { key: K, at: 5 });
});

test('オーナーでなければ、読めないし置けない', async () => {
  const s = store();
  await notesHandle(s, 'put', { key: K }, OWNER, 1);
  for (const who of [undefined, {}, { owner: false }, { owner: 'yes' }, { email: 'x@example.com' }]) {
    assert.deepEqual(await notesHandle(s, 'key', {}, who), { error: 'forbidden' });
    assert.deepEqual(await notesHandle(s, 'put', { key: 'cd'.repeat(32) }, who), { error: 'forbidden' });
  }
  assert.equal((await notesHandle(s, 'key', {}, OWNER)).key, K);
});

test('形のちがう鍵と、知らない動きは断る', async () => {
  const s = store();
  for (const key of [undefined, '', 'ab', K + '0', K.toUpperCase(), { toString: () => K }]) assert.deepEqual(await notesHandle(s, 'put', { key }, OWNER), { error: 'bad' });
  assert.deepEqual(await notesHandle(s, 'wipe', {}, OWNER), { error: 'bad' });
  assert.equal(s.m.size, 0);
});
