import test from 'node:test';
import assert from 'node:assert/strict';
import { peopleHandle } from './people.js';
import { hiyokoHandle, OWNER_HASHES } from './hiyoko.js';
const OE = 'boss@example.com';
OWNER_HASHES.push(Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('owner|' + OE))).toString('hex'));

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'owner@example.com' };

test('名簿：どのサイトに来たかを1人1行で残す（オーナーだけが見る）', async () => {
  const s = store();
  assert.deepEqual(await peopleHandle(s, 'seen', { site: 'nacha' }, {}), { error: 'login' });
  await peopleHandle(s, 'seen', { site: 'nacha' }, { email: 'a@example.com', name: 'A' }, 1000);
  await peopleHandle(s, 'seen', { site: 'hiyoko' }, { email: 'a@example.com', name: 'A' }, 2000);
  assert.deepEqual(await peopleHandle(s, 'list', {}, { email: 'a@example.com' }), { error: 'forbidden' });
  const l = await peopleHandle(s, 'list', {}, OWNER);
  assert.deepEqual(Object.keys(l.people['a@example.com'].sites).sort(), ['hiyoko', 'nacha']);
  assert.equal(l.people['a@example.com'].first, 1000);
  // NACHA に来ただけでは HIYOKO の関係者ではない
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'a@example.com' })).member, false);
});

test('役割：プロジェクトごと、オーナーは全プロジェクト一律にも', async () => {
  const s = store();
  await peopleHandle(s, 'role', { email: 'a@example.com', project: 'nacha', role: 'admin' }, OWNER);
  let l = await peopleHandle(s, 'list', {}, OWNER);
  assert.deepEqual(l.roles['a@example.com'], { nacha: 'admin' });
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'a@example.com' })).member, false);
  await peopleHandle(s, 'role', { email: 'a@example.com', project: 'all', role: 'admin' }, OWNER);
  l = await peopleHandle(s, 'list', {}, OWNER);
  for (const p of l.projects) assert.equal(l.roles['a@example.com'][p], 'admin');
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'a@example.com' })).admin, true);
  await peopleHandle(s, 'role', { email: 'a@example.com', project: 'hiyoko', role: 'member' }, OWNER);
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'a@example.com' })).admin, false);
  await peopleHandle(s, 'role', { email: 'a@example.com', project: 'all', role: '' }, OWNER);
  l = await peopleHandle(s, 'list', {}, OWNER);
  assert.equal(l.roles['a@example.com'], undefined);
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'a@example.com' })).member, false);
  assert.deepEqual(await peopleHandle(s, 'role', { email: OE, project: 'all', role: '' }, OWNER), { error: 'owner' });
  assert.deepEqual(await peopleHandle(s, 'role', { email: 'a@example.com', project: 'all', role: 'admin' }, { email: 'x@example.com' }), { error: 'forbidden' });
});

test('mine：1つのプロジェクトの役割だけを返す。登録しただけの人は一般（空）', async () => {
  const s = store(), P = { project: 'triathlon-game' }, A = { email: 'a@example.com' };
  await peopleHandle(s, 'seen', { site: 'triathlon-game' }, { ...A, name: 'A' }, 1);
  assert.deepEqual(await peopleHandle(s, 'mine', P, A), { role: '' });
  await peopleHandle(s, 'role', { ...A, project: 'triathlon', role: 'admin' }, OWNER);
  assert.deepEqual(await peopleHandle(s, 'mine', P, A), { role: '' });   // 別のゲームの管理者は、ここでは一般
  await peopleHandle(s, 'role', { ...A, ...P, role: 'admin' }, OWNER);
  assert.deepEqual(await peopleHandle(s, 'mine', P, A), { role: 'admin' });
  assert.deepEqual(await peopleHandle(s, 'role', { ...A, ...P, role: 'admin' }, { ...A }), { error: 'forbidden' });
  await peopleHandle(s, 'role', { ...A, ...P, role: '' }, OWNER);
  assert.deepEqual(await peopleHandle(s, 'mine', P, A), { role: '' });
  for (const who of [{}, { email: '' }, { email: 'constructor' }]) assert.deepEqual(await peopleHandle(s, 'mine', P, who), { role: '' });
  assert.deepEqual(await peopleHandle(s, 'mine', { project: 'x' }, A), { role: '' });
});
