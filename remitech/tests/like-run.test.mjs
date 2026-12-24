import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const R = await import('data:text/javascript,' + encodeURIComponent(read('owner/tasks/like-run-core.js')));
const chores = JSON.parse(read('chores.json')), tags = JSON.parse(read('like-tags.json'));
const accs = R.accounts(chores.lists);

test('X の検索：最新順・英語・画像つき・返信なし、タグはまとめて1つ', () => {
  const u = new URL(R.xUrl(['artmoots', 'cuteart']));
  assert.equal(u.origin + u.pathname, 'https://x.com/search'); assert.equal(u.searchParams.get('f'), 'live');
  assert.equal(u.searchParams.get('q'), '(#artmoots OR #cuteart) lang:en filter:images -filter:replies -crypto -nft -web3 -airdrop');
  assert.match(new URL(R.xUrl(['kawaii'])).searchParams.get('q'), /^#kawaii lang:en/);
});
test('IG はタグのページを1つずつ、X だけ「まとめて」がある', () => {
  assert.deepEqual(R.linksOf('IG', ['kawaii']).map((l) => l.url), ['https://www.instagram.com/explore/tags/kawaii/']);
  assert.equal(R.linksOf('X', ['a', 'b'])[0].all, true); assert.equal(R.linksOf('X', ['a']).length, 1); assert.equal(R.linksOf('IG', []).length, 0);
});
test('いいねの回があるアカウント全部に、回数ぶんのタグがある', () => {
  assert.deepEqual(accs.map((a) => a.key), ['hiyoko|X', 'hiyoko|IG', 'nacha|X', 'nacha|IG', 'yuyu|X']);
  assert.deepEqual(accs.map((a) => a.tasks[0].goal), [60, 40, 40, 40, 20]);
  for (const a of accs) { const t = tags.run[a.p][a.pf]; assert.ok(t.length); if (a.pf === 'IG') assert.ok(t.length * 10 >= a.tasks[0].goal); assert.ok(R.xUrl(t).length < 500); }
  // 同じ投稿に2つのアカウントで押さないよう、X のタグは重ねない
  assert.equal(tags.run.hiyoko.X.filter((t) => tags.run.nacha.X.includes(t)).length, 0);
});
test('いまの回と、次のまだのアカウント', () => {
  const s = R.slotsOf(accs); assert.deepEqual(s, ['09:00', '13:00', '17:00']);
  assert.equal(R.slotNow(s, '08:10'), '09:00'); assert.equal(R.slotNow(s, '16:59'), '13:00'); assert.equal(R.slotNow(s, '23:00'), '17:00');
  assert.equal(R.nextUndone(accs, '17:00', {}).key, 'hiyoko|X');
  assert.equal(R.nextUndone(accs, '17:00', { 'hiyoko|X|7': true }, 'hiyoko|X').key, 'hiyoko|IG');
  assert.equal(R.nextUndone(accs, '17:00', { 'yuyu|X|6': true }, 'yuyu|X').key, 'hiyoko|X');
  assert.equal(R.nextUndone(accs, '17:00', Object.fromEntries(accs.flatMap((a) => a.tasks.map((t) => [t.id, true])))), null);
});
test('時間は開いてから終わるまで。2時間を超えたら出さない', () => {
  assert.equal(R.minutes('2026-12-24T08:00:00Z', '2026-12-24T08:09:20Z'), 9);
  assert.equal(R.minutes('2026-12-24T00:00:00Z', '2026-12-24T08:00:00Z'), null); assert.equal(R.minutes(undefined, '2026-12-24T08:00:00Z'), null);
});
test('記録は新しいほうを残し、取り消しも消えない', () => {
  const a = { id: '1', date: '2026-12-24', n: 60, at: '1' }, d = { ...a, del: true, at: '2' };
  assert.deepEqual(R.mergeRuns([a], [d]), [d]); assert.deepEqual(R.mergeRuns([d], [a]), [d]);
  assert.deepEqual(R.fromDays(R.toDays([a])), [a]);
});
test('X・Instagram を自動で開く・読む・時間で進むコードを入れない', () => {
  const s = read('owner/tasks/like-run.js') + read('owner/tasks/like-run-core.js');
  assert.doesNotMatch(s, /window\.open|location\.(href|assign|replace)|setInterval|\.click\(\)|<iframe/);
});
