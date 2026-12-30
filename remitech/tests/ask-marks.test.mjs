import test from 'node:test';
import assert from 'node:assert/strict';
import { askOf, mediaOf } from '../owner/board/rules.js';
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
