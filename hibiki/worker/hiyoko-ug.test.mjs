import test from 'node:test';
import assert from 'node:assert/strict';
import { ugHandle } from './hiyoko-ug.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const IMG = 'data:image/jpeg;base64,' + 'A'.repeat(400);
const FAN = { email: 'fan@example.com' }, ADMIN = { email: 'a@example.com' };

test('ログインした人だけが出せて、承認するまで公開されない', async () => {
  const s = store();
  assert.deepEqual(await ugHandle(s, 'ug_post', { data: IMG }, {}, 0), { error: 'login' });
  assert.deepEqual(await ugHandle(s, 'ug_post', { data: 'javascript:1' }, FAN, 0), { error: 'img_type' });
  const r = await ugHandle(s, 'ug_post', { data: IMG, name: '<b>ぴよ</b>', chick: 'gym' }, FAN, 0);
  assert.equal(r.st, 'wait');
  assert.deepEqual((await ugHandle(s, 'ug_list', {}, {}, 0)).items, []);
  assert.deepEqual(await ugHandle(s, 'ug_set', { id: r.id, st: 'ok' }, FAN, 2), { error: 'forbidden' });
  assert.equal((await ugHandle(s, 'ug_admin', {}, ADMIN, 3)).items[0].st, 'wait');
  await ugHandle(s, 'ug_set', { id: r.id, st: 'ok' }, ADMIN, 3);
  const l = (await ugHandle(s, 'ug_list', {}, {}, 0)).items;
  assert.equal(l.length, 1); assert.equal(l[0].name, 'bぴよ/b'); assert.equal(l[0].uid, undefined);
  assert.equal(JSON.stringify(s.m.get('ug:list')).includes('fan@example.com'), false);
  assert.equal((await ugHandle(s, 'ug_mine', {}, FAN, 0)).items.length, 1);
});

test('1日5つまで。消すと画像も消える', async () => {
  const s = store();
  let id;
  for (let i = 0; i < 5; i++) id = (await ugHandle(s, 'ug_post', { data: IMG }, FAN, 0)).id;
  assert.deepEqual(await ugHandle(s, 'ug_post', { data: IMG }, FAN, 0), { error: 'too_many_today' });
  assert.ok(s.m.get('img:' + id));
  await ugHandle(s, 'ug_set', { id, st: 'del' }, ADMIN, 4);
  assert.equal(s.m.get('img:' + id), undefined);
});
