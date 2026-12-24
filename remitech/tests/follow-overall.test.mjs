import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// ブラウザ用の ?v= を外して読む
const dir = mkdtempSync(join(tmpdir(), 'overall-'));
const src = new URL('../owner/tasks/', import.meta.url);
for (const f of ['odds-core.js', 'overall-core.js']) writeFileSync(join(dir, f.replace('.js', '.mjs')), readFileSync(new URL(f, src), 'utf8').replace(/\.js\?v=\d+/g, '.mjs'));
const { overall, gainOf, sureOf, effectOf } = await import(pathToFileURL(join(dir, 'overall-core.mjs')));

const T = '2026-12-24';
const day = (date, ch, items) => ({ date, rounds: [{ ch, items }] });
const docs = Object.assign([['hiyoko', { counts: { IG: { '2026-12-24': { followers: 1100 } } }, days: [
  day('2026-12-17', 'IG', [{ act: 'both', w7: {} }, { act: 'follow', res: { fb: true, early: '2026-12-31' } }, { act: 'like', res: { fb: false } }]),
  day('2026-12-22', 'IG', [{ act: 'both', res: { fb: true } }, { act: 'like' }]),
  day('2026-12-17', 'X', [{ act: 'follow', w7: {} }]),
] }]], { kpi: { rows: [{ channel: 'hiyoko', platform: 'IG', date: '2026-12-10', followers: 1000 }, { channel: 'hiyoko', platform: 'IG', date: '2026-12-24', followers: 1090 }] },
  regs: { hiyoko: { people: { IG: { a: { from: 'fb', since: '2026-12-24', note: 'リールからフォロー' }, b: { from: 'fb', since: '2026-12-23', bot: true, note: 'リール' }, c: { from: 'fb', since: '2026-12-01' }, d: { from: 'follow', since: '2026-12-24' } } } } } });

test('7日たった相手だけを数え、早く分かった「返した」は待つ', () => {
  const [ig, x] = overall(docs, [{ p: 'hiyoko', ch: 'X' }, { p: 'hiyoko', ch: 'IG' }], T);
  assert.equal(ig.ch, 'IG');
  assert.deepEqual(ig.fol, { n: 2, k: 1, wait: 1 });
  assert.deepEqual(ig.like, { n: 1, k: 0, wait: 1 });
  assert.deepEqual(x.fol, { n: 1, k: 0, wait: 0 });
  assert.equal(x.gain, null);
});
test('増えは作業で読んだ数を先に使い、向こうから先の人は期間内だけ', () => {
  const [ig] = overall(docs, [{ p: 'hiyoko', ch: 'IG' }], T);
  assert.equal(ig.gain.n, 100);
  assert.deepEqual(ig.came, { n: 2, reel: 1, bot: 1 });
  assert.equal(gainOf([], [], 'hiyoko', 'IG', T), null);
});
test('人数が足りないうちは信頼度が低く、効果を言わない', () => {
  assert.deepEqual([19, 20, 59, 60].map(sureOf), ['low', 'mid', 'mid', 'high']);
  assert.equal(effectOf(2, 10), null);
  assert.equal(effectOf(0, 40), 'low'); assert.equal(effectOf(2, 40), 'mid'); assert.equal(effectOf(4, 40), 'high');
});
