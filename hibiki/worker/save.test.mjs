import test from 'node:test';
import assert from 'node:assert/strict';
import { saveHandle, SAVE_MAX } from './save.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, v); }, delete: async k => { m.delete(k); } }; }
const game = 'triathlon', town = (at, x = {}) => ({ v: 1, id: 'mio', day: 3, n: 2, built: [{ o: 'bench', p: 'saka', s: 0, d: 2 }], done: [], log: [], at, ...x });

test('新しいほうが残り、別の端末でも同じ町になる', async () => {
  const s = store();
  assert.deepEqual(await saveHandle(s, 'town', { game }), { s: null });
  assert.equal((await saveHandle(s, 'town', { game, s: town(100) }, 1000)).s.at, 100);
  assert.equal((await saveHandle(s, 'town', { game, s: town(50, { day: 99 }) }, 1000)).s.day, 3);
  assert.equal((await saveHandle(s, 'town', { game, s: town(200, { day: 9 }) }, 1000)).s.day, 9);
  assert.equal((await saveHandle(s, 'town', { game })).s.day, 9);
});

test('別々に始めた町は、新しくても、たくさん話したほうを消さない', async () => {
  const s = store(); await saveHandle(s, 'town', { game, s: town(100, { born: 1, n: 50 }) }, 1000);
  assert.equal((await saveHandle(s, 'town', { game, s: town(900, { born: 2, n: 3 }) }, 1000)).s.born, 1);
  assert.equal((await saveHandle(s, 'town', { game, s: town(950, { born: 2, n: 51 }) }, 1000)).s.born, 2);
});

test('よけいな物（名前、会話）と、先の時刻は残さない', async () => {
  const s = store(), r = await saveHandle(s, 'town', { game, s: town(9e15, { chat: ['a'], email: 'b' }) }, 1000);
  assert.equal(r.s.at, 1000); assert.equal(r.s.chat, undefined); assert.equal(r.s.email, undefined);
});

test('知らない作品・おかしな形・大きすぎる物は置かない', async () => {
  const s = store();
  assert.deepEqual(await saveHandle(s, 'town', { game: 'x', s: town(1) }), { error: 'bad' });
  assert.deepEqual(await saveHandle(s, 'town', null), { error: 'bad' });
  for (const v of [null, [], 'a', {}, { ...town(1), v: 2 }, { ...town(1), built: 1 }, { ...town(1), at: '1' }, { ...town(1), log: ['x'.repeat(SAVE_MAX)] }]) assert.deepEqual(await saveHandle(s, 'town', { game, s: v }), { error: 'bad' });
  assert.equal(s.m.size, 0);
});

test('消すとなくなる', async () => {
  const s = store(); await saveHandle(s, 'town', { game, s: town(1) });
  assert.deepEqual(await saveHandle(s, 'wipe', { game }), { ok: true });
  assert.equal(s.m.size, 0); assert.deepEqual(await saveHandle(s, 'nope', { game }), { error: 'bad' });
});
