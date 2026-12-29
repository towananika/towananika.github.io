import test from 'node:test';
import assert from 'node:assert/strict';
import { watchHandle, watchKind, watchHold } from './watch.js';
const store = () => { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); } }; };
const OWNER = { owner: true }, ADMIN = { role: 'admin' }, D = 86400000, T = 20000 * D;

test('見られるのは管理者以上だけ', async () => {
  const s = store();
  for (const w of [{}, { role: '' }, { role: 'member' }, { owner: 'yes' }]) assert.deepEqual(await watchHandle(s, 'list', {}, w), { error: 'forbidden' });
  assert.equal((await watchHandle(s, 'list', {}, ADMIN)).level, 'admin');
  assert.equal((await watchHandle(s, 'list', {}, OWNER)).level, 'owner');
});
test('まとめる、送られてきたものを残さない、日が変わると印も変わる、30日で消える', async () => {
  const s = store(), a = { k: 'login', p: 'notes/keys', who: 'iphash', c: 'KR' };
  await watchHandle(s, 'add', a, {}, T); await watchHandle(s, 'add', { ...a, n: 4 }, {}, T + 60000);
  let l = (await watchHandle(s, 'list', {}, OWNER, T + 60000)).events;
  assert.equal(l.length, 1); assert.equal(l[0].n, 5); assert.match(l[0].w, /^[0-9a-f]{4}$/);
  assert.ok(!JSON.stringify([...s.m]).includes('iphash'));
  await watchHandle(s, 'add', { ...a, p: '<b>X' }, {}, T + D);
  l = (await watchHandle(s, 'list', {}, OWNER, T + D)).events;
  assert.equal(l.length, 2); assert.equal(l[0].p, 'b'); assert.notEqual(l[0].w, l[1].w);
  assert.equal((await watchHandle(s, 'list', {}, OWNER, T + 32 * D)).events.length, 0);
  assert.deepEqual(await watchHandle(s, 'add', { k: 'x' }), { error: 'bad' });
});
test('すぐあとに正しく開けたら、印がつく', async () => {
  const s = store();
  await watchHandle(s, 'add', { k: 'login', p: 'notes/keys', who: 'a' }, {}, T); await watchHandle(s, 'add', { k: 'login', p: 'notes/keys', who: 'b' }, {}, T);
  await watchHandle(s, 'ok', { who: 'a' }, {}, T + 60000);
  assert.deepEqual((await watchHandle(s, 'list', {}, OWNER, T + 60000)).events.map(e => e.ok || 0).sort(), [0, 1]);
});
test('box はオーナーだけに見せる', async () => {
  const s = store(); await watchHandle(s, 'add', { k: 'box', p: 'notes/form', who: 'a' }, {}, T);
  assert.equal((await watchHandle(s, 'list', {}, ADMIN, T)).events.length, 0); assert.equal((await watchHandle(s, 'list', {}, OWNER, T)).events.length, 1);
});
test('返事を種類に変える', () => {
  assert.equal(watchKind('/notes/keys', 401).k, 'login'); assert.equal(watchKind('/notes/keys', 403, { error: 'origin' }).k, 'origin');
  assert.equal(watchKind('/notes/keys', 403, { error: 'forbidden' }).k, 'forbidden'); assert.equal(watchKind('/pull', 429).k, 'blocked');
  assert.equal(watchKind('/people/role', 200).k, 'role'); assert.equal(watchKind('/notes/put', 200).k, 'key'); assert.equal(watchKind('/notes/keys', 200), null); assert.equal(watchKind('/wx', 200), null);
});
test('続けて来た時は、20秒に1回だけ書く', () => { assert.equal(watchHold('z', 0), 1); assert.equal(watchHold('z', 5000), 0); assert.equal(watchHold('z', 6000), 0); assert.equal(watchHold('z', 21000), 3); });
