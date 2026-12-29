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

test('段階：関係者、管理者、オーナーに、それぞれの鍵だけ。一般には何も渡さない', async () => {
  const s = store(), A = 'cd'.repeat(32), M = 'ef'.repeat(32), admin = { owner: false, role: 'admin' }, member = { role: 'member' };
  assert.deepEqual(await notesHandle(s, 'keys', {}, OWNER), { level: 'owner', keys: {} });
  assert.deepEqual(await notesHandle(s, 'put', { key: K }, OWNER, 1), { ok: true, at: 1 });
  assert.deepEqual(await notesHandle(s, 'put', { key: A, for: 'admin' }, OWNER, 2), { ok: true, at: 2 });
  assert.deepEqual(await notesHandle(s, 'keys', {}, member), { level: 'member', keys: {} });
  assert.deepEqual(await notesHandle(s, 'put', { key: M, for: 'member' }, OWNER, 3), { ok: true, at: 3 });
  assert.deepEqual(await notesHandle(s, 'keys', {}, OWNER), { level: 'owner', keys: { owner: K, admin: A, member: M } });
  assert.deepEqual(await notesHandle(s, 'keys', {}, admin), { level: 'admin', keys: { admin: A, member: M } });
  assert.deepEqual(await notesHandle(s, 'keys', {}, member), { level: 'member', keys: { member: M } });
  for (const who of [undefined, {}, { role: '' }, { role: 'owner' }, { role: 'constructor' }, { owner: 'yes' }]) assert.deepEqual(await notesHandle(s, 'keys', {}, who), { error: 'forbidden' });
  for (const who of [admin, member]) for (const a of ['key', 'put']) assert.deepEqual(await notesHandle(s, a, { key: A, for: 'admin' }, who), { error: 'forbidden' });
  for (const f of ['', null, 'constructor', 'user']) assert.deepEqual(await notesHandle(s, 'put', { key: A, for: f }, OWNER), { error: 'bad' });
});

test('site：そのプロジェクトの段階の鍵だけを渡す。鍵はオーナーの鍵から毎回同じに作る', async () => {
  const m = new Map(), s = { get: async k => m.get(k), put: async (k, v) => { m.set(k, v); } }, S = { site: 'nacha' };
  assert.deepEqual(await notesHandle(s, 'site', S, { owner: true }), { error: 'none' });
  m.set('key', { key: 'ab'.repeat(32) });
  const o = await notesHandle(s, 'site', S, { owner: true }), a = await notesHandle(s, 'site', S, { role: 'admin' }), b = await notesHandle(s, 'site', S, { role: 'member' });
  assert.deepEqual(Object.keys(b.keys), ['member']); assert.deepEqual(a.keys, o.keys); assert.equal(a.keys.member, b.keys.member); assert.notEqual(a.keys.admin, a.keys.member);
  assert.notEqual((await notesHandle(s, 'site', { site: 'hiyoko' }, { role: 'member' })).keys.member, b.keys.member);
  for (const w of [{}, { role: '' }, { role: 'x' }]) assert.deepEqual(await notesHandle(s, 'site', S, w), { error: 'forbidden' });
  assert.deepEqual(await notesHandle(s, 'site', { site: '../x' }, { owner: true }), { error: 'bad' });
  for (const n of ['member', 'admin']) assert.match(o.keys[n], /^[0-9a-f]{64}$/);
});
