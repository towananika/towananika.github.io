import test from 'node:test';
import assert from 'node:assert/strict';
import { roomOf, freshRows } from '../owner/tasks/room-core.js';

test('フォローはフォロワーの90%まで', () => {
  assert.deepEqual(roomOf('IG', 400, 340), { room: 20, ratio: false });
  assert.ok(roomOf('X', 140, 150).room < 0);
  assert.equal(roomOf('IG', 5, 4).room, 0);
});
test('X はフォロー500超なら60%も目安、IG は対象外', () => {
  assert.deepEqual(roomOf('X', 1000, 550), { room: 50, ratio: true });
  assert.deepEqual(roomOf('X', 700, 450), { room: 50, ratio: true });
  assert.deepEqual(roomOf('IG', 1000, 550), { room: 350, ratio: false });
});
test('前の古い値に戻った行は使わない', () => {
  const R = (date, followers, following) => ({ date, followers, following });
  const d = (rows) => freshRows(rows).map((r) => r.date);
  assert.deepEqual(d([R('04', 10, 5), R('01', 10, 5), R('02', 10, 5), R('03', 12, 8)]), ['01', '02', '03']);
  assert.deepEqual(d([R('01', 10, 5), R('02', 12, 8), R('03', 10, 5), R('04', 10, 5), R('05', 13, 9)]), ['01', '02', '05']);
  assert.deepEqual(d([R('01', 10), R('02', 12), R('03', 10)]), ['01', '02', '03']);
});
