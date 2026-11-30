// node --test yuyu/admin/posts.test.cjs （実物のドラフトがあれば YUYU_DRAFT=パス で一緒に確かめる）
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { parsePosts } = require('./posts.js');

const SAMPLE = [
  '# 下書き 2026-12 v1.0', '', '## 📋 12월 게시 목록 (복사)', '', '> 메모', '',
  '### 12/1 (화) — X · IG · FB', '- 이미지: 📸 6771 → `사진원본_20260724/DSC06771.JPG`', '- X:', '```', 'December begins.', '', 'May your day be a peaceful one.', '#yuyukannondo', '```', '- IG · FB:', '```', 'The pond.', '```', '',
  '### 12/4 (금) — X · IG · FB', '- 이미지: 🎨 구아슈 (원본 6774) → 제작본 (원본 `사진원본_20260724/DSC06774.JPG`, 프롬프트 J-3)', '- X:', '```', 'Small things.', '```', '- IG · FB:', '```', 'White flowers.', '```',
  '### 12/22 (화) — X · IG · FB ★절기', '- 이미지: 📸 `a/DSC06749.JPG` 또는 `a/DSC06750.JPG`', '- X (이날은 IG·FB와 같은 문안):', '```', 'Solstice.', '```', '- IG · FB:', '```', 'Solstice.', '```',
  '', '---', '', '### 1/1 (금) — 다음 장은 읽지 않는다',
].join('\n');

test('月と投稿を読み出す', () => {
  const r = parsePosts(SAMPLE);
  assert.equal(r.year, 2026);
  assert.equal(r.month, '12');
  assert.equal(r.posts.length, 3);
  assert.deepEqual(r.posts.map(p => [p.day, p.dow, p.kind]), [[1, '화', 'photo'], [4, '금', 'art'], [22, '화', 'photo']]);
  assert.equal(r.posts[0].x, 'December begins.\n\nMay your day be a peaceful one.\n#yuyukannondo');
  assert.equal(r.posts[0].ig, 'The pond.');
  assert.deepEqual(r.posts[1].files, ['사진원본_20260724/DSC06774.JPG']);
  assert.deepEqual(r.posts[2].files, ['a/DSC06749.JPG', 'a/DSC06750.JPG']);
  assert.equal(r.posts[2].same, true);
  assert.equal(r.posts[2].star, '절기');
});

test('一覧が無い md は空', () => {
  assert.deepEqual(parsePosts('# x 2027-01\n## ほか'), { year: 2027, month: '', posts: [] });
});

test('実物のドラフト（あれば）', { skip: !process.env.YUYU_DRAFT }, () => {
  const r = parsePosts(fs.readFileSync(process.env.YUYU_DRAFT, 'utf8'));
  assert.equal(r.month, '12');
  assert.equal(r.posts.length, 10);
  for (const p of r.posts) { assert.ok(p.x && p.ig, p.day + ' の文案'); assert.ok(p.files.length >= 1, p.day + ' の画像'); }
});
