// AIの作業記録（owner/ai/ai-core.js）。2026-12-24。例の中身は仮のもの
import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../owner/ai/ai-core.js';

const NOW = Date.parse('2026-12-24T09:14:00Z');
const full = { p: 'ret', kind: 'book', ch: 'X', title: '予約', at: NOW, ask: { t: '予約して', by: 'remitech' }, saw: [{ t: '企画', url: 'https://example.com/a' }], picks: [{ t: '英語の文', why: '投稿は英語だけの決まり' }, { t: '別の画像', act: 'skip', why: '比率がちがう' }], ops: ['予約した'], res: { st: 'ok', t: '入った', check: '一覧で見た' }, keys: ['ret|2026-12-26|X|09:00'] };

test('全部の欄があれば保存でき、id は韓国時間の日付', () => {
  const e = C.clean(full, NOW); C.assertFull(e);
  assert.match(e.id, /^2026-12-24_ret_181400-/); assert.equal(e.src, 'live'); assert.equal(e.picks[1].act, 'skip');
});
test('理由・見たもの・確かめ方がなければ保存しない', () => {
  for (const [k, v] of [['picks', []], ['picks', [{ t: 'x' }]], ['saw', []], ['ask', ''], ['ops', []], ['res', { st: 'ok', t: '入った' }]]) assert.throws(() => C.assertFull(C.clean({ ...full, [k]: v }, NOW)), /足りない欄/, k);
});
test('あとから写したものは、欄がなくても保存し、足りない欄が分かる', () => {
  const e = C.clean({ ...full, src: 'back', picks: [{ t: '英語の文' }], res: { st: 'ok', t: '入った' } }, NOW); C.assertFull(e);
  assert.deepEqual(C.missing(e), ['why', 'check']);
});
test('作業中は結果なしで保存でき、2時間で「結果の記録なし」', () => {
  const e = C.clean({ ...full, ops: [], res: { st: 'run' } }, NOW); C.assertFull(e);
  assert.equal(C.result(e, NOW + 1000), 'run'); assert.equal(C.result(e, NOW + 3 * 36e5), 'lost');
  const d = C.amend(e, { ops: ['予約した'], res: { st: 'ok', t: 'a', check: 'b' } }, NOW + 5000); assert.equal(d.rev, undefined);
});
test('終わった記録を直すと前の中身が残り、人の確認はやり直しになる', () => {
  let e = C.confirm(C.clean(full, NOW), 'ok', '', NOW + 1000); assert.equal(C.checked(e, null), 'ok');
  e = C.amend(e, { res: { st: 'ng', t: '消えていた', check: '一覧' }, hc: null, rev: [] }, NOW + 2000);
  assert.equal(e.rev[0].was.res.t, '入った'); assert.equal(C.checked(e, null), 'again');
  assert.equal(C.amend(e, { title: '予約' }), e);
  const n = C.confirm(e, 'ng', '画像がちがう', NOW + 3000); assert.equal(C.checked(n, null), 'ng'); assert.equal(n.hl.length, 1);
});
test('https でないリンクは捨てる', () => { const e = C.clean({ ...full, saw: [{ t: 'a', url: 'javascript:alert(1)' }] }, NOW); assert.equal(e.saw[0].url, undefined); });
test('2つの写しを合わせても、どちらの記録も消えない', () => {
  const a = C.clean(full, NOW), b = C.clean({ ...full, at: NOW + 1000 }, NOW), a2 = C.confirm(a, 'ok', '', NOW + 9000);
  const m = C.mergeDays([{ acts: [a, b] }], [{ acts: [a2] }]); assert.equal(m[0].acts.length, 2); assert.equal(m[0].acts[0].hc.st, 'ok');
});
const K = 'ret|2026-12-26|X|09:00', K2 = 'ret|2027-01-09|X|09:00';
const book = { slots: { [K]: { scheduled: true }, [K2]: { scheduled: true }, 'nacha|2026-12-20|X|20:00': { scheduled: true } }, memos: { ['go|' + K]: 'X 予約|https://x.com/a', 'ok|nacha|2026-12-20|X|20:00': 'owner:2026-12-18' }, links: { 'rep:2026-12-24|nacha|X|reply': { url: 'https://x.com/b', at: '2026-12-24T02:30:00Z' } } };
test('予約管理の印だけのもの：はじめる前＝記録なし、あと＝記録もれ、記録があるもの・人が確定してAIの跡がないものは出さない', () => {
  const r = C.fromBoard(book, new Set(), new Set([K])); assert.deepEqual(r.map((e) => [e.keys[0], e.gap]), [[K, false], [K2, true]]);
  assert.equal(r[0].links[0].url, 'https://x.com/a'); assert.equal(C.fromBoard(book, new Set([K, K2]), new Set()).length, 0);
});
test('予約管理で全部の枠を確定したら、確認した扱い', () => {
  const e = C.clean(full, NOW); assert.equal(C.checked(e, book), '');
  assert.equal(C.checked(e, { ...book, memos: { ['ok|' + K]: 'owner:2026-12-25' } }), 'ok');
  assert.equal(C.checked(e, { ...book, memos: { ['post|' + K]: 'miss' } }), 'ng');
});
test('リプライの記録から出す', () => {
  const ch = { done: { '2026-12-24': { 'nacha|X|reply': true, 'hiyoko|X|reply': true, 'reel|X|reply': true, 'ai:reel|X|reply': true } }, at: { '2026-12-24': { 'ai:reel|X|reply': '2026-12-24T03:00:00Z' } } };
  assert.deepEqual(C.fromReplies(ch, book, new Set(), new Set()).map((e) => [e.p, e.ok, e.gap]), [['nacha', true, true], ['reel', false, true]]);
});
test('いいね・フォロー・解除は、結果と確かめ方だけで保存できる（相手と理由はタスクの記録）。ほかの作業は今までどおり', () => {
  const s = { p: 'hiyoko', ch: 'IG', title: 'フォロー 10人', res: { st: 'ok', t: '10人、警告なし', check: '一覧で見た' } };
  for (const kind of ['like', 'follow', 'unfollow']) { const e = C.clean({ ...s, kind }, NOW); C.assertFull(e); assert.equal(C.isTask(e), true); }
  assert.throws(() => C.assertFull(C.clean({ ...s, kind: 'follow', res: { st: 'ok', t: 'x' } }, NOW)), /check/);
  assert.throws(() => C.assertFull(C.clean({ ...s, kind: 'book' }, NOW)), /足りない欄/); assert.equal(C.isTask(C.clean(full, NOW)), false);
});
