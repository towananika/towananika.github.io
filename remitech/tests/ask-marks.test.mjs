import test from 'node:test';
import assert from 'node:assert/strict';
import { koreanHoliday } from '../korean-holidays.mjs';
import { askOf, mediaOf, askLevel } from '../owner/board/rules.js';
test('素材が足りない印の種類は、書いてある理由で決まる', () => {
  const ig = { platforms: ['IG'], label: 'IG フィード' }, tt = { platforms: ['TT'], label: 'TikTok 動画' };
  assert.equal(askOf(ig, 'Notionの文が空'), 'txt');
  assert.equal(askOf(tt, '文の確認（#nahcaの誤字）'), 'txt');
  assert.equal(askOf(ig, '進行中（代表の確認待ち）'), 'wait');
  assert.equal(askOf(ig, '動画なし'), 'vid');
  assert.equal(askOf(tt, '画像がない'), 'img');
});
test('理由がなければ行の種類で決まる', () => {
  assert.equal(mediaOf({ platforms: ['YT'], label: '' }), 'vid');
  assert.equal(askOf({ platforms: ['IG'], label: 'IG 動画' }, ''), 'vid');
  assert.equal(askOf({ platforms: ['X'], label: 'X 投稿' }), 'img');
});
test('期限の色は営業日で決まる（土日・韓国の祝日は数えない）', () => {
  const off = (x) => [0, 6].includes(new Date(x + 'T00:00:00Z').getUTCDay()) || !!koreanHoliday(x), lv = (d) => askLevel(d, '2026-12-29', off);
  assert.equal(lv('2026-12-20'), 'due');  // 過ぎた日
  assert.equal(lv('2026-12-29'), 'due');
  assert.equal(lv('2026-12-31'), 'due');
  assert.equal(lv('2027-01-03'), 'due');  // 1/1 と土日を挟むだけ
  assert.equal(lv('2027-01-04'), 'soon');
  assert.equal(lv('2027-01-05'), 'soon');
  assert.equal(lv('2027-01-06'), '');
  assert.equal(askLevel('2027-01-11', '2027-01-07', off), 'due');  // 月曜の投稿は木曜から
  assert.equal(askLevel('2027-01-11', '2027-01-06', off), 'soon');
});
