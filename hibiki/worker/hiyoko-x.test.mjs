import test from 'node:test';
import assert from 'node:assert/strict';
import { xHandle } from './hiyoko-x.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'o@example.com' };
const NOW = Date.parse('2026-12-04T00:00:00Z');

test('管理者だけが入れられ、関係者だけが読める', async () => {
  const s = store();
  assert.deepEqual(await xHandle(s, 'x_put', { days: {} }, { email: 'm@example.com' }, 2, NOW), { error: 'forbidden' });
  assert.deepEqual(await xHandle(s, 'x_data', {}, { email: 'g@example.com' }, 0, NOW), { error: 'forbidden' });
  const r = await xHandle(s, 'x_put', { days: { '2026-12-01': { imp: 300, follows: 5, unfollows: 1 } } }, { email: 'a@example.com' }, 3, NOW);
  assert.equal(r.ok, true); assert.equal(r.days, 1);
  const d = await xHandle(s, 'x_data', {}, { email: 'm@example.com' }, 2, NOW);
  assert.deepEqual(d.days['2026-12-01'], { imp: 300, likes: 0, follows: 5, unfollows: 1, pv: 0 });
});

test('同じ日・同じ投稿は上書き、変な値と古い投稿は捨てる', async () => {
  const s = store();
  await xHandle(s, 'x_put', { days: { '2026-12-01': { follows: 5 }, 'bad': { follows: 9 } }, posts: [{ id: '123456', at: '2026-12-01', text: 'a', imp: 10 }] }, OWNER, 4, NOW);
  await xHandle(s, 'x_put', { days: { '2026-12-01': { follows: 7, imp: -3 } }, posts: [{ id: '123456', at: '2026-12-01', text: 'b', imp: 20, url: 'javascript:alert(1)' }, { id: '999999', at: '2026-01-01' }, { id: 'x', at: '2026-12-01' }],
    followers: { n: 360, date: '2026-12-03' } }, OWNER, 4, NOW);
  const d = await xHandle(s, 'x_data', {}, OWNER, 4, NOW);
  assert.deepEqual(Object.keys(d.days), ['2026-12-01']); assert.equal(d.days['2026-12-01'].follows, 7); assert.equal(d.days['2026-12-01'].imp, 0);
  assert.equal(d.posts.length, 1); assert.equal(d.posts[0].text, 'b'); assert.equal(d.posts[0].url, 'https://x.com/HiyokoGlobal/status/123456');
  assert.equal(d.account.followers, 360);
});
