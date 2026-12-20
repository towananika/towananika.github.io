import test from 'node:test';
import assert from 'node:assert/strict';
import { towanaSeen, towanaStats } from './towana-stats.js';

// Durable Object の storage のまね（list は Map を返す）
function store() {
  const m = new Map();
  return { m, get: async k => m.get(k), put: async o => { for (const [k, v] of Object.entries(o)) m.set(k, structuredClone(v)); },
    list: async ({ prefix }) => new Map([...m].filter(([k]) => k.startsWith(prefix))) };
}
const D = 86400000, A = 'a'.repeat(16), B = 'b'.repeat(16), O = '0'.repeat(16);

test('はじめての日と最後の日だけを持つ。同じ日は書かない', async () => {
  const s = store();
  await towanaSeen(s, A, 100 * D);
  await towanaSeen(s, A, 100 * D + 5);
  assert.deepEqual(s.m.get('st:' + A), [100, 100]);
  await towanaSeen(s, A, 130 * D);
  assert.deepEqual(s.m.get('st:' + A), [100, 130]);
  assert.equal(s.m.get('st-n'), 1);
});

test('おかしな鍵は断る', async () => {
  const s = store();
  assert.deepEqual(await towanaSeen(s, 'xyz'), { error: 'bad' });
  assert.deepEqual(await towanaSeen(s, 'A'.repeat(16)), { error: 'bad' });
});

test('4週つづいた人をオーナー以外で数える', async () => {
  const s = store();
  await towanaSeen(s, A, 100 * D); await towanaSeen(s, A, 129 * D);   // 29日あとにも来た → 続いた
  await towanaSeen(s, B, 100 * D); await towanaSeen(s, B, 110 * D);   // 10日で止まった
  await towanaSeen(s, O, 100 * D); await towanaSeen(s, O, 140 * D);   // オーナー
  const r = await towanaStats(s, O, 140 * D);
  assert.deepEqual(r.others, { learners: 2, active7: 0, active28: 1, cohort28: 2, kept28: 1 });
  assert.deepEqual(r.all, { learners: 3, active7: 1, active28: 2, cohort28: 3, kept28: 2 });
  assert.equal(r.asOf, 140 * D);
});
