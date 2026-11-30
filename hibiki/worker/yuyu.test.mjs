import test from 'node:test';
import assert from 'node:assert/strict';
import { yuyuHandle } from './yuyu.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); } }; }
const OWNER = { owner: true };

test('管理者が登録した md を管理者は読める', async () => {
  const s = store();
  assert.deepEqual(await yuyuHandle(s, 'put', { id: 'draft', md: '# 12月の下書き\n本文' }, OWNER, 9), { ok: true, at: 9, title: '12月の下書き' });
  assert.deepEqual(await yuyuHandle(s, 'doc', { id: 'draft' }, OWNER), { md: '# 12月の下書き\n本文', title: '12月の下書き', at: 9, marks: {} });
});

test('管理者でなければ読めないし登録できない', async () => {
  const s = store();
  await yuyuHandle(s, 'put', { id: 'draft', md: '# x' }, OWNER, 1);
  for (const who of [{}, { owner: false }, { email: 'x@example.com' }]) {
    assert.deepEqual(await yuyuHandle(s, 'doc', { id: 'draft' }, who), { error: 'forbidden' });
    assert.deepEqual(await yuyuHandle(s, 'put', { id: 'draft', md: '# y' }, who), { error: 'forbidden' });
  }
  assert.equal((await yuyuHandle(s, 'doc', { id: 'draft' }, OWNER)).title, 'x');
});

test('まだ無い・知らない id・空・大きすぎ', async () => {
  const s = store();
  assert.deepEqual(await yuyuHandle(s, 'doc', { id: 'draft' }, OWNER), { error: 'none', marks: {} });
  assert.deepEqual(await yuyuHandle(s, 'doc', { id: 'other' }, OWNER), { error: 'bad' });
  assert.deepEqual(await yuyuHandle(s, 'put', { id: 'draft', md: '  ' }, OWNER), { error: 'bad' });
  assert.deepEqual(await yuyuHandle(s, 'put', { id: 'draft', md: 'a'.repeat(900 * 1024 + 1) }, OWNER), { error: 'too_big' });
});

test('予約した印をつけて外せる。管理者だけ、形が正しいものだけ', async () => {
  const s = store();
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '2026-12-1:x', on: true }, OWNER, 3), { marks: { '2026-12-1:x': 3 } });
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '2026-12-1:ig', on: true }, OWNER, 4), { marks: { '2026-12-1:x': 3, '2026-12-1:ig': 4 } });
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '2026-12-1:x', on: false }, OWNER), { marks: { '2026-12-1:ig': 4 } });
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '2026-12-1:tiktok', on: true }, OWNER), { error: 'bad' });
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '12-1:x', on: true }, OWNER), { error: 'bad' });
  assert.deepEqual(await yuyuHandle(s, 'mark', { key: '2026-12-1:x', on: true }, {}), { error: 'forbidden' });
  await yuyuHandle(s, 'put', { id: 'draft', md: '# d' }, OWNER, 5);
  assert.deepEqual((await yuyuHandle(s, 'doc', { id: 'draft' }, OWNER)).marks, { '2026-12-1:ig': 4 });
});
