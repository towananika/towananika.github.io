// 組織図（owner/org/org-text.js と worker/board-roles.mjs の cleanOrg）。2026-12-08
// 本物の名前はここに書かない（公開リポジトリ）。A・B などの仮の名前で確かめる
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOrg, formatOrg, byPerson } from '../owner/org/org-text.js';
import { cleanOrg } from '../worker/board-roles.mjs';

const TEXT = `# 上
代表: A(総括)
# 部門
開発: B
秘書1室（Xさん）: C(室長、X担当)
MM: C, B
# プロジェクト
P1：D（総括）、E`;

test('parse: sections, boxes, members with positions; commas inside parentheses stay', () => {
  const o = parseOrg(TEXT);
  assert.deepEqual(o.sections.map((s) => s.name), ['上', '部門', 'プロジェクト']);
  assert.deepEqual(o.sections[0].boxes[0], { name: '代表', members: [{ name: 'A', pos: '総括' }] });
  assert.deepEqual(o.sections[1].boxes[1], { name: '秘書1室（Xさん）', members: [{ name: 'C', pos: '室長、X担当' }] });
  assert.deepEqual(o.sections[1].boxes[2].members, [{ name: 'C', pos: '' }, { name: 'B', pos: '' }]);
  assert.deepEqual(o.sections[2].boxes[0].members, [{ name: 'D', pos: '総括' }, { name: 'E', pos: '' }]);
});

test('format and parse go back and forth', () => {
  const o = parseOrg(TEXT);
  assert.deepEqual(parseOrg(formatOrg(o)), o);
});

test('by person lists every place a person appears', () => {
  const p = byPerson(parseOrg(TEXT));
  assert.deepEqual(p.find((x) => x.name === 'C').roles.map((r) => r.box), ['秘書1室（Xさん）', 'MM']);
  assert.equal(p.length, 5);
});

test('server cleaning drops tags, empty names and empty sections, and stamps the time', () => {
  const o = cleanOrg({ sections: [{ name: '<b>上</b>', boxes: [{ name: '代表', members: [{ name: '', pos: 'x' }, { name: 'A<script>', pos: '総括' }] }] }, { name: '空', boxes: [] }] }, 5);
  assert.deepEqual(o, { sections: [{ name: 'b上/b', boxes: [{ name: '代表', members: [{ name: 'Ascript', pos: '総括' }] }] }], updated: 5 });
  assert.deepEqual(cleanOrg(null), { sections: [], updated: 0 });
});
