import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'fan-')), src = new URL('../owner/tasks/', import.meta.url);
for (const f of ['odds-core.js', 'fan-core.js', 'overall-core.js']) writeFileSync(join(dir, f.replace('.js', '.mjs')), readFileSync(new URL(f, src), 'utf8').replace(/\.js\?v=\d+/g, '.mjs'));
const { isFan, markFans, fanShare, pickFans, weave, countOn, growth } = await import(pathToFileURL(join(dir, 'fan-core.mjs')));
const { overall } = await import(pathToFileURL(join(dir, 'overall-core.mjs')));

test('フォロワーの枠は、どのアカウントも1割', () => {
  assert.equal(fanShare('hiyoko', 'X', 60), 6); assert.equal(fanShare('nacha', 'X', 40), 4); assert.equal(fanShare('yuyu', 'X', 20), 2); assert.equal(fanShare('hiyoko', 'IG', 40), 4);
});
test('フォロワーを選ぶ：フォロワーと分かる人だけ、2週間に1回まで、渡した順', () => {
  const r = pickFans([{ acct: '@a' }, { acct: '@b', fol: true }, { acct: '@c' }, { acct: '@A' }, { acct: '@d' }, { acct: '@e' }], { size: 2, today: '2026-12-30', known: new Set(['a', 'd', 'e']), last: (k) => ({ a: '2026-12-17', d: '2026-12-16' }[k] || '') });
  assert.deepEqual(r.list, [{ acct: '@b', act: 'like', aud: 'fan' }, { acct: '@d', act: 'like', aud: 'fan' }]);
  assert.deepEqual(r.skip, [{ acct: '@a', why: 'gap' }, { acct: '@c', why: 'not-follower' }, { acct: '@e', why: 'full' }]);
});
test('新規の間に散らす：全員が1回ずつ入る', () => {
  const w = weave([...Array(16).keys()], ['a', 'b', 'c', 'd']); assert.equal(w.length, 20); assert.equal(new Set(w).size, 20);
  assert.ok(w.slice(0, 10).filter((x) => typeof x === 'string').length === 2);
  assert.deepEqual(weave([1, 2], []), [1, 2]);
});
test('フォロワーの数：記録のない日は線でつなぎ、外は出さない', () => {
  const p = [['2026-12-01', 10], ['2026-12-11', 20]];
  assert.equal(countOn(p, '2026-12-06'), 15); assert.equal(countOn(p, '2026-11-30'), null); assert.equal(countOn(p, '2026-12-12'), null);
});
test('増え方：4週そろうまで判定しない。前のどの週よりも多いときだけ「多い」', () => {
  const start = '2026-12-30', day = (n) => new Date(Date.parse('2026-12-29') + n * 864e5).toISOString().slice(0, 10);
  const b = [[day(-28), 0], [day(-21), 5], [day(-14), 20], [day(-7), 25], [day(0), 30]];
  assert.equal(growth(b, start).v, 'wait'); assert.equal(growth(b, start).before, 7.5); assert.equal(growth(b, start).after, null); assert.equal(growth(b, start).end, day(28));
  assert.equal(growth([...b, [day(28), 70]], start).v, 'same');   // 週10＝前の最高15の中
  assert.equal(growth([...b, [day(28), 100]], start).v, 'up'); assert.equal(growth([...b, [day(28), 30]], start).v, 'down');
  assert.equal(growth(b.slice(1), start).v, 'none');
});
test('フォロー「分析」の「いいねだけ」に、フォロワーへのいいねを入れない', () => {
  const doc = { days: [{ date: '2026-12-01', rounds: [{ ch: 'X', items: [{ acct: '@a', act: 'like', aud: 'fan', res: { fb: true } }, { acct: '@b', act: 'like', res: { fb: false } }] }] }] };
  assert.deepEqual(overall([['nacha', doc]], [{ p: 'nacha', ch: 'X' }], '2026-12-29')[0].like, { n: 1, k: 0, wait: 0 });
});
test('理由の最初が「フォロワー」のいいねは、フォロワーとして読む（人数の話・前の日・フォローは入れない）', () => {
  const on = (why, date = '2026-12-29', act = 'like') => isFan(markFans({ days: [{ date, rounds: [{ items: [{ acct: '@a', act, why }] }] }] }).days[0].rounds[0].items[0]);
  for (const w of ['フォロワー', 'フォロワー：最近いいねをくれた', 'フォロワー 昨日コメント', 'フォロワー（12/28に返信）', 'フォロワー・ゆるい絵']) assert.equal(on(w), true, w);
  for (const w of ['フォロワー300人', 'フォロワー 1,200', 'フォロワー：800', 'フォロワー約500', 'フォロワー1.2万', 'フォロワー数が近い', 'フォロワー少なめ', 'フォロワーが少ない作家', '個人の作家']) assert.equal(on(w), false, w);
  assert.equal(on('フォロワー：返信', '2026-12-28'), false); assert.equal(on('フォロワー：返信', '2026-12-29', 'both'), false);
});
const { isFol, folShare, pickFols } = await import(pathToFileURL(join(dir, 'fan-core.mjs')));
test('フォロー中の人の枠は1割', () => {
  assert.deepEqual([20, 40, 60].map(folShare), [2, 4, 6]);
});
test('フォロー中の人を選ぶ：フォローして14日以内の人を先に。解除する人・週1回をこえる人・確かめていない人は入れない', () => {
  const S = { a: { st: 'following', since: '2026-11-01' }, b: { st: 'following', since: '2026-12-22' }, c: { st: 'cut' }, d: { st: 'following', since: '2026-12-22' }, f: { st: 'following', since: '2026-12-01' } };
  const r = pickFols([{ acct: '@a' }, { acct: '@C' }, { acct: '@d' }, { acct: '@x' }, { acct: '@y', me: true }, { acct: '@b', post: 'p' }, { acct: '@f' }, { acct: '@b' }], { size: 3, today: '2026-12-29', state: (k) => S[k] || { st: '' }, last: (k) => (k === 'd' ? '2026-12-23' : '') });
  assert.deepEqual(r.list, [{ acct: '@b', post: 'p', act: 'like', aud: 'fol' }, { acct: '@a', act: 'like', aud: 'fol' }, { acct: '@y', act: 'like', aud: 'fol' }]);
  assert.deepEqual(r.skip, [{ acct: '@C', why: 'cut' }, { acct: '@d', why: 'week' }, { acct: '@x', why: 'not-following' }, { acct: '@f', why: 'full' }]);
});
test('理由の最初が「フォロー中」のいいねは、フォロー中の人として読む', () => {
  const on = (why) => isFol(markFans({ days: [{ date: '2026-12-29', rounds: [{ items: [{ acct: '@a', act: 'like', why }] }] }] }).days[0].rounds[0].items[0]);
  for (const w of ['フォロー中', 'フォロー中：ゆるい絵', 'フォロー中の人', 'フォロー中（12/20にフォロー）']) assert.equal(on(w), true, w);
  for (const w of ['フォロー中300人', 'フォロー中 1,200', 'フォロー中が多い', 'フォロー中のほうが多い', 'フォロー中＞フォロワー', 'フォロワー：返信']) assert.equal(on(w), false, w);
});
const { isOurs, audAt } = await import(pathToFileURL(join(dir, 'fan-core.mjs')));
test('相手の分け方：前の「フォロワー」の印は、いいねの前からうちもフォローしていた人だけ相互フォローと読む', () => {
  const f = { aud: 'fan' }, d = '2026-12-29';
  assert.equal(audAt(f, d, { since: '2026-12-20', state: 'watch' }), 'mut'); assert.equal(audAt(f, d, { since: d, state: 'watch' }), 'fan'); assert.equal(audAt(f, d, null), 'fan');
  assert.equal(audAt(f, d, { since: '2026-12-01', state: 'gone', goneAt: '2026-12-10' }), 'fan'); assert.equal(audAt(f, d, { since: '2026-12-01', state: 'gone', goneAt: '2027-01-10' }), 'mut');
  assert.equal(audAt(f, d, { since: '2026-12-20' }, true), 'fan');
  assert.equal(audAt({ aud: 'fol' }, d, { since: '2026-12-20' }), 'fol'); assert.equal(audAt({}, d, { since: '2026-12-20' }), '');   // 決めた分け方は、あとで変わっても直さない
});
test('理由の最初が「相互フォロー」のいいねは相互フォローと読む（募集などは入れない）', () => {
  const on = (why) => markFans({ days: [{ date: '2026-12-29', rounds: [{ items: [{ acct: '@a', act: 'like', why }] }] }] }).days[0].rounds[0].items[0];
  for (const w of ['相互フォロー', '相互フォロー：返信をくれた', '相互フォローの人', '相互フォロー中']) { assert.equal(on(w).aud, 'mut', w); assert.equal(isOurs(on(w)), true); }
  for (const w of ['相互フォロー募集', '相互フォロー希望の作家', '相互フォロータグ']) assert.equal(on(w).aud, undefined, w);
});
