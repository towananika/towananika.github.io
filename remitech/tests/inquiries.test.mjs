// HIYOKO の問い合わせ（worker/inquiries.mjs と /board/inquiries・/board/inquiry-shares・/inquiry-view）。2026-12-24
// 本物の名前・本文は書かない（公開リポジトリ）。A さんなどの仮のもので確かめる
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { cleanItem, applyWrite, sharedView, makeShare, editShare, findShare, cleanShares } from '../worker/inquiries.mjs';

const base = new URL('../worker/', import.meta.url);
const source = (await readFile(new URL('chores-worker.js', base), 'utf8'))
  .replace('import { DurableObject } from "cloudflare:workers";', 'class DurableObject { constructor(ctx) { this.ctx = ctx; } }')
  .replace(/from "\.\/([^"]+)"/g, (_, f) => `from ${JSON.stringify(new URL(f, base).href)}`);
globalThis.WebSocketRequestResponsePair = class {};
const mod = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

const OWNER = { owner: true, role: null }, ADMIN = { owner: false, role: { name: '管理', level: 'admin', accounts: ['hiyoko|X'] } }, STAFF = { owner: false, role: { name: '関係', level: 'staff' } };
const item = () => ({
  id: 'a', name: { ja: 'Aさん' }, status: 'new', subject: { ja: '質問', ko: '질문' }, points: { ja: '1. 質問 a@example.com' }, memo: { ja: '社内メモ' }, draft: { ja: '下書き' }, person: '担当者',
  mails: [{ at: '2026-12-02T10:00', from: 'a@example.com', subject: { ja: '2通目' }, body: { ja: '返信先は a@example.com です' }, lang: 'ja' }, { at: '2026-12-01T10:00', subject: { ja: '1通目' }, body: { ja: '本文' } }, { at: 'きのう', body: { ja: 'x' } }],
});
function hub() {
  const rows = new Map([['meta:migrated', 'x']]);
  const s = {
    get: async (k) => structuredClone(rows.get(k)), delete: async (k) => rows.delete(k),
    put: async (k, v) => { for (const [a, b] of typeof k === 'string' ? [[k, v]] : Object.entries(k)) rows.set(a, structuredClone(b)); },
    list: async ({ prefix, limit = 1e9 }) => new Map(structuredClone([...rows].filter(([k]) => k.startsWith(prefix)).sort().slice(0, limit))),
    transaction: (fn) => fn(s),
  };
  return { rows, h: new mod.HubDO({ storage: s, getWebSockets: () => [], setWebSocketAutoResponse() {} }, {}) };
}
const req = (body, path = '/') => new Request('https://x' + path, body ? { method: 'POST', body: JSON.stringify(body) } : {});
const out = async (p) => { const r = await p; return { status: r.status, ...(await r.json()) }; };

test('clean: mails are sorted, bad times are dropped, unknown status becomes 未返信', () => {
  const it = cleanItem({ ...item(), status: '?' });
  assert.deepEqual(it.mails.map((m) => m.subject.ja), ['1通目', '2通目']);
  assert.equal(it.status, 'new');
  assert.equal(cleanItem({ id: 'A/../b', name: { ja: 'x' } }), null);
  assert.equal(cleanItem({ id: 'a' }), null);
});

test('write: a stale save is refused; reply goes to history, sets 返信ずみ and empties the draft', () => {
  const a = applyWrite(null, { op: 'save', item: item() }, 'オーナー', 1).item;
  assert.equal(a.rev, 1);
  const b = applyWrite(a, { op: 'patch', id: 'a', draft: { ja: '新しい下書き' } }, '管理', 2).item;
  assert.equal(b.draft.ja, '新しい下書き'); assert.equal(b.mails.length, 2); assert.equal(b.memo.ja, '社内メモ');
  assert.equal(applyWrite(b, { op: 'save', item: item(), rev: 1 }, 'x').error, 'stale');
  assert.equal(applyWrite(b, { op: 'patch', id: 'a', status: 'zzz' }, 'x').error, 'bad');
  const c = applyWrite(b, { op: 'reply', id: 'a', at: '2026-12-03T15:37', body: { ja: '返事' } }, 'x', 3).item;
  assert.equal(c.status, 'done'); assert.equal(c.draft.ja, ''); assert.equal(c.replies[0].body.ja, '返事');
  assert.equal(applyWrite(b, { op: 'reply', id: 'a', at: '2026-12-03T15:37', body: { ja: ' ' } }, 'x').error, 'bad');
});

test('shared view has no addresses, memo, draft or person', () => {
  const s = JSON.stringify(sharedView(cleanItem({ ...item(), replies: [{ at: '2026-12-03T15:37', by: '社員', body: { ja: '返事 b@example.co.jp' } }] })));
  assert.doesNotMatch(s, /example|社内メモ|下書き|担当者|社員/);
  assert.match(s, /返事/); assert.match(s, /返信先は/);
});

test('shares: only the fixed days, expire and can be revoked', () => {
  const H = 'a'.repeat(64);
  assert.equal(makeShare({ days: 365 }, H, 0).error, 'bad');
  const v = makeShare({ days: 7, note: 'x' }, H, 0).share;
  assert.ok(findShare([v], H, 1)); assert.equal(findShare([v], H, 7 * 864e5), null);
  assert.equal(findShare([{ ...v, revokedAt: 1 }], H, 2), null); assert.equal(findShare([v], 'b'.repeat(64), 1), null);
  assert.equal(cleanShares([v, { ...v, revokedAt: 1 }], 400 * 864e5).length, 2);   // 履歴は残す
  const many = [v, ...Array.from({ length: 250 }, () => ({ ...v, revokedAt: 1 }))];
  assert.equal(cleanShares(many, 1).length, 200); assert.equal(cleanShares(many, 1)[0].revokedAt, 0);   // 使えるリンクは消さない
});

test('shares: note, end date (or no end) and the link itself can be edited; a revoked one cannot', () => {
  const H = 'a'.repeat(64), N = 'b'.repeat(64), now = Date.parse('2026-12-29T00:00:00Z');
  const v = makeShare({ days: 7, note: 'x' }, H, now).share;
  assert.deepEqual(editShare(v, { note: 'y' }, '', now).share, { ...v, note: 'y' });
  assert.equal(editShare(v, { until: '2030-01-31' }, '', now).share.exp, Date.parse('2030-01-31T23:59:59+09:00'));
  const inf = editShare(v, { until: '' }, '', now).share;
  assert.ok(findShare([inf], H, now + 9999 * 864e5)); assert.ok(findShare([makeShare({ days: 0 }, H, now).share], H, now + 9999 * 864e5));
  assert.equal(editShare(v, { until: '2026-12-28' }, '', now).error, 'past');
  for (const until of [null, 5, 'x', '2027-99-99']) assert.equal(editShare(v, { until }, '', now).error, 'bad');
  const r = editShare(v, {}, N, now).share;
  assert.equal(r.id, v.id); assert.equal(findShare([r], H, now), null); assert.ok(findShare([r], N, now));
  assert.equal(editShare(v, {}, N, now + 8 * 864e5).error, 'past');
  assert.equal(editShare({ ...v, revokedAt: 1 }, { note: 'y' }, '', now).error, 'revoked');
});

test('server: staff read only, admins write, only the owner deletes; no role and no login get nothing', async () => {
  const { h } = hub();
  assert.equal((await out(h.boardInquiries(req({ op: 'save', item: item() }), '', STAFF))).status, 403);
  assert.equal((await out(h.boardInquiries(req({ op: 'save', item: item() }), '', ADMIN))).item.savedBy, '管理');
  assert.equal((await out(h.boardInquiries(req(), '', null))).status, 403);
  const s = await out(h.boardInquiries(req(), '', STAFF));
  assert.equal(s.items.length, 1); assert.equal(s.write, false);
  assert.equal((await out(h.boardInquiries(req({ op: 'del', id: 'a' }), '', ADMIN))).status, 403);
  for (const p of ['/board/inquiries', '/board/inquiry-shares']) assert.equal((await out(h.fetch(req(null, p)))).status, 401);
  assert.equal((await out(h.boardInquiries(req({ op: 'del', id: 'a' }), '', OWNER))).ok, true);
  assert.equal((await out(h.boardInquiries(req(), '', OWNER))).items.length, 0);
});

test('server: a share link opens without login until it is revoked; only the owner list shows it, and revoking erases it', async () => {
  const { h, rows } = hub();
  await h.boardInquiries(req({ op: 'save', item: item() }), '', OWNER);
  const m = await out(h.shareLinks(req({ op: 'make', days: 30, note: 'テスト' }), '', 'board:inqshares', 'inquiry:'));
  assert.match(m.token, /^[0-9a-f]{48}$/); assert.equal('hash' in m.shares[0], false);
  assert.equal(m.shares[0].token, m.token);
  const view = (token) => out(h.fetch(req({ token }, '/inquiry-view')));
  const v = await view(m.token);
  assert.ok(!JSON.stringify(v).includes(m.token));
  const [k, old] = ['board:inqshares', rows.get('board:inqshares')]; rows.set(k, old.map(({ token, ...x }) => x));   // 合言葉を残していなかったころのリンク
  assert.equal((await out(h.shareLinks(req(), '', 'board:inqshares', 'inquiry:'))).shares[0].token, ''); await view(m.token); assert.equal((await out(h.shareLinks(req(), '', 'board:inqshares', 'inquiry:'))).shares[0].token, m.token);
  assert.equal(v.status, 200); assert.equal(v.items[0].name.ja, 'Aさん'); assert.equal('memo' in v.items[0], false);
  assert.equal((await view('0'.repeat(48))).status, 404); assert.equal((await view('x')).status, 404);
  const id = m.shares[0].id, e = await out(h.shareLinks(req({ op: 'edit', id, note: '直した', until: '' }), '', 'board:inqshares', 'inquiry:'));
  assert.equal(e.shares[0].note, '直した'); assert.equal(e.shares[0].exp, 0); assert.equal('token' in e, false); assert.equal((await view(m.token)).status, 200);
  const n = await out(h.shareLinks(req({ op: 'edit', id, renew: true }), '', 'board:inqshares', 'inquiry:'));
  assert.equal(n.shares.length, 1); assert.equal((await view(m.token)).status, 404); assert.equal((await view(n.token)).status, 200);
  assert.equal(n.shares[0].token, n.token);
  const d = await out(h.shareLinks(req({ op: 'revoke', id }), '', 'board:inqshares', 'inquiry:'));
  assert.ok(!JSON.stringify([...rows]).includes(n.token)); assert.equal(d.shares[0].state, 'revoked'); assert.equal((await view(n.token)).status, 404);
});
