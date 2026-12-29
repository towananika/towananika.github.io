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

const PROMPTS = [
  '# 下書き 2026-12 v1.0', '',
  '### I-3. 11월 스타일화 프롬프트', '', '**① 11/5 파스텔 — 원본 A.JPG (꽃)**', '```', 'pastel', '```', '',
  '**④ (11월 미사용 → 12월 예비) 구아슈 — 원본 DSC06774.JPG (흰 꽃)**', '```', 'gouache prompt', '```', '',
  '### J-3. 12월 스타일화 프롬프트 (메모)', '', '앞글.', '',
  '**① 12/4 구아슈 — 원본 DSC06774.JPG (흰 꽃)**: I-3 ④ 프롬프트 그대로 사용.', '',
  '**② 12/11 청화(푸른 안료) — 원본 photo_2026-10-23_14-23-16.jpg (P2, 연못)**', '```', 'blue and white', 'line 2', '```', '',
  '### J-4. 다음', '**③ 12/18 목탄 — 원본 B.jpg (x)**', '```', 'not this', '```',
  '## 📋 12월 게시 목록', '### 12/4 (금) — X', '- 이미지: 🎨 구아슈 `a/DSC06774.JPG`', '- X:', '```', 'a', '```', '- IG · FB:', '```', 'b', '```',
  '### 12/8 (화) — X', '- 이미지: 📸 `a/C.JPG`', '- X:', '```', 'a', '```', '- IG · FB:', '```', 'b', '```',
].join('\n');

test('その月のプロンプトを日付ごとに読む（別の節の参照もたどる）', () => {
  const { parsePrompts } = require('./posts.js');
  const pr = parsePrompts(PROMPTS, '12');
  assert.deepEqual(Object.keys(pr), ['12/4', '12/11']);
  assert.deepEqual(pr['12/4'], { style: '구아슈', source: 'DSC06774.JPG', note: '흰 꽃', text: 'gouache prompt', from: 'I-3 ④' });
  assert.equal(pr['12/11'].style, '청화(푸른 안료)');
  assert.equal(pr['12/11'].note, 'P2, 연못');
  assert.equal(pr['12/11'].text, 'blue and white\nline 2');
  const r = parsePosts(PROMPTS);
  assert.equal(r.posts[0].prompt.text, 'gouache prompt');
  assert.equal(r.posts[1].prompt, null);
});

test('実物のドラフト：絵の日にはプロンプトがある', { skip: !process.env.YUYU_DRAFT }, () => {
  const r = parsePosts(fs.readFileSync(process.env.YUYU_DRAFT, 'utf8'));
  for (const p of r.posts) {
    if (p.kind === 'art') assert.match(p.prompt && p.prompt.text, /^Transform this photograph/, p.day + ' のプロンプト');
    else assert.equal(p.prompt, null);
  }
  assert.equal(r.posts.filter(p => p.prompt).length, 4);
});

test('toMd で書き戻して読み直すと同じ（テンプレートの形）', () => {
  const { toMd, template } = require('./posts.js');
  const a = parsePosts(SAMPLE), b = parsePosts(toMd(a));
  const norm = r => r.posts.map(p => ({ ...p, x: p.same ? '' : p.x }));
  assert.deepEqual(norm(b), norm(a));
  const t = parsePosts(template(2027, 1));
  assert.equal(t.month, '1');
  assert.deepEqual(t.posts.map(p => p.dow), ['금', '화', '금', '화', '금', '화', '금', '화', '금']);
});

test('ページに入れる md に載せてはいけない言葉が無い', () => {
  const dir = '/mnt/project-files/locked/yuyu-src/data';  // 元は共有フォルダ（鍵つき）
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.md'))) {
    const s = fs.readFileSync(require('node:path').join(dir, f), 'utf8');
    assert.doesNotMatch(s, /로그인|비밀번호|담당자|nacha|토큰|코인|nft|AI\s*표시|메타데이터|password|token/i, f);
  }
});
