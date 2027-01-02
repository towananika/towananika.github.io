import test from 'node:test';
import assert from 'node:assert/strict';
import { saveHandle, SAVE_MAX_N } from './save.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async k => { m.delete(k); } }; }
const game = 'densha-ame';

test('多いほうが残り、別の端末でも同じ回数になる', async () => {
  const s = store();
  assert.deepEqual(await saveHandle(s, 'sync', { game, n: 2 }), { n: 2 });
  assert.deepEqual(await saveHandle(s, 'sync', { game, n: 0 }), { n: 2 });
  assert.deepEqual(await saveHandle(s, 'sync', { game, n: 3 }), { n: 3 });
});

test('はじめての人は0で、何も置かない', async () => {
  const s = store();
  assert.deepEqual(await saveHandle(s, 'sync', { game, n: 0 }), { n: 0 });
  assert.equal(s.m.size, 0);
});

test('知らない作品・おかしな数・よけいな物は置かない', async () => {
  const s = store();
  assert.deepEqual(await saveHandle(s, 'sync', { game: 'x', n: 1 }), { error: 'bad' });
  assert.deepEqual(await saveHandle(s, 'sync', null), { error: 'bad' });
  for (const n of ['5', -1, 1.5, NaN, null, {}]) assert.deepEqual(await saveHandle(s, 'sync', { game, n }), { n: 0 });
  assert.deepEqual(await saveHandle(s, 'sync', { game, n: 1e9, name: 'a', email: 'b' }), { n: SAVE_MAX_N });
  assert.deepEqual([...s.m], [['save:densha-ame', SAVE_MAX_N]]);
});

test('消すとなくなる', async () => {
  const s = store();
  await saveHandle(s, 'sync', { game, n: 4 });
  assert.deepEqual(await saveHandle(s, 'wipe', { game }), { ok: true });
  assert.equal(s.m.size, 0);
  assert.deepEqual(await saveHandle(s, 'nope', { game }), { error: 'bad' });
});
