import test from 'node:test';
import assert from 'node:assert/strict';
import { towanaHandle } from './towana.js';

// Durable Object の storage のまね（put はオブジェクトでまとめて、delete は配列でも）
function store() {
  const m = new Map();
  return { m, get: async k => m.get(k), put: async o => { for (const [k, v] of Object.entries(o)) m.set(k, structuredClone(v)); },
    delete: async k => { for (const x of [].concat(k)) m.delete(x); } };
}

test('置いた記録が別の端末から読める', async () => {
  const s = store();
  assert.deepEqual(await towanaHandle(s, 'get'), { s: null });
  await towanaHandle(s, 'put', { s: '{"xp":5}', x: { 'towana-lang-name': 'A' } }, 100);
  assert.deepEqual(await towanaHandle(s, 'get'), { s: '{"xp":5}', x: { 'towana-lang-name': 'A' }, at: 100 });
});

test('大きい記録は分けて置き、小さくなったら余りを消す', async () => {
  const s = store(), big = JSON.stringify({ a: 'x'.repeat(350 * 1024) });
  await towanaHandle(s, 'put', { s: big }, 1);
  assert.ok(s.m.get('tw:meta').n >= 4);
  assert.equal((await towanaHandle(s, 'get')).s, big);
  await towanaHandle(s, 'put', { s: '{}' }, 2);
  assert.equal(s.m.get('tw:meta').n, 1);
  assert.equal(s.m.has('tw:1'), false);
});

test('ほかの鍵・大きすぎる記録・おかしな形は断る', async () => {
  const s = store();
  await towanaHandle(s, 'put', { s: '{}', x: { 'hibiki-x': 'no', 'towana-lang-ok': 'yes', 'towana-lang-n': 3 } });
  assert.deepEqual((await towanaHandle(s, 'get')).x, { 'towana-lang-ok': 'yes' });
  assert.deepEqual(await towanaHandle(s, 'put', { s: 'x'.repeat(3 * 1024 * 1024) }), { error: 'too_big' });
  assert.deepEqual(await towanaHandle(s, 'put', { s: 5 }), { error: 'bad' });
  assert.deepEqual(await towanaHandle(s, 'nope'), { error: 'bad' });
});

test('消すと空になる', async () => {
  const s = store();
  await towanaHandle(s, 'put', { s: JSON.stringify({ a: 'x'.repeat(250 * 1024) }) });
  assert.deepEqual(await towanaHandle(s, 'wipe'), { ok: true });
  assert.equal(s.m.size, 0);
  assert.deepEqual(await towanaHandle(s, 'get'), { s: null });
});
