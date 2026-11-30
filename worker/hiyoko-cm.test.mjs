import test from 'node:test';
import assert from 'node:assert/strict';
import { cmHandle, cmRun } from './hiyoko-cm.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'o@example.com' };
const NOW = Date.parse('2026-12-01T10:00:00Z');
const TOK = { token: 'EAA' + 'x'.repeat(60), fb: true, igid: '178', user: 'hiyoko_global' };
const KEY = 'sk-ant-' + 'k'.repeat(40);

function fake(calls = [], opts = {}) {
  return async (u, o) => {
    calls.push({ u, o });
    const url = new URL(u);
    const ok = (b) => new Response(JSON.stringify(b), { status: 200 });
    if (url.host === 'api.anthropic.com' && url.pathname === '/v1/models') return new Response('{}', { status: opts.badKey ? 401 : 200 });
    if (url.host === 'api.anthropic.com') {
      const body = JSON.parse(o.body);
      assert.equal(body.model, 'claude-opus-5-5');
      assert.match(body.system, /WHO IS TALKING/);
      const ids = [...body.messages[0].content.matchAll(/"id":"([^"]+)"/g)].map(m => m[1]);
      const items = ids.map(id => ({ id, kind: id === 'c3' ? 'bot' : 'love', lang: 'en', draft: id === 'c3' ? 'x' : 'ok hiyoko is blushing — now', ja: '大好き' }));
      return ok({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ items }) }] });
    }
    if (url.pathname.endsWith('/178/media')) return ok({ data: [
      { id: 'p1', caption: 'do u luv me?', permalink: 'https://ig/p1', timestamp: '2026-11-30T10:00:00+0000', comments_count: 3, media_type: 'VIDEO', thumbnail_url: 'https://cdn/t.jpg' },
      { id: 'p0', caption: 'none', timestamp: '2026-11-29T10:00:00+0000', comments_count: 0 },
      { id: 'old', caption: 'old', timestamp: '2026-09-01T10:00:00+0000', comments_count: 9 }] });
    if (url.pathname.endsWith('/p1/comments')) return ok({ data: [
      { id: 'c1', text: 'yes love you😍', username: 'fan1', timestamp: '2026-11-30T11:00:00+0000' },
      { id: 'c2', text: 'cutie', username: 'fan2', timestamp: '2026-11-30T12:00:00+0000', replies: { data: [{ id: 'r', text: 'aww', username: 'hiyoko_global' }] } },
      { id: 'c3', text: 'Dm me', username: 'spam', timestamp: '2026-11-30T13:00:00+0000' },
      { id: 'c4', text: 'own', username: 'hiyoko_global', timestamp: '2026-11-30T13:00:00+0000' }] });
    return new Response(JSON.stringify({ error: { message: 'nope ' + url.pathname } }), { status: 400 });
  };
}

test('管理者未満は使えない', async () => {
  const s = store();
  for (const a of ['cm_list', 'cm_run', 'cm_key', 'cm_set'])
    assert.deepEqual(await cmHandle(s, a, {}, { email: 'm@example.com' }, 2, fake()), { error: 'forbidden' });
});

test('キーは確かめてから置き、どこにも返さない', async () => {
  const s = store();
  assert.equal((await cmHandle(s, 'cm_key', { key: 'nope' }, OWNER, 4, fake())).error, 'bad_key');
  assert.equal((await cmHandle(s, 'cm_key', { key: KEY }, OWNER, 4, fake([], { badKey: true }))).error, 'bad_key');
  assert.deepEqual(await cmHandle(s, 'cm_key', { key: KEY }, OWNER, 4, fake()), { ok: true });
  await s.put('ig:token', TOK);
  const l = await cmHandle(s, 'cm_list', {}, OWNER, 4, fake());
  assert.equal(l.key, true); assert.equal(JSON.stringify(l).includes(KEY), false);
});

test('集める：自分の返信は済み、自分のコメントは入れない、下書きはダッシュなし、業者は空', async () => {
  const s = store();
  await s.put('ig:token', TOK); await s.put('cm:key', KEY);
  const calls = [];
  const out = await cmRun(s, fake(calls), NOW);
  assert.equal(out.ok, true);
  const items = await s.get('cm:items');
  assert.deepEqual(Object.keys(items).sort(), ['c1', 'c2', 'c3']);
  assert.equal(items.c2.status, 'done'); assert.equal(items.c2.reply, 'aww');
  assert.equal(items.c1.status, 'open'); assert.equal(items.c1.draft, 'ok hiyoko is blushing, now');
  assert.equal(items.c3.kind, 'bot'); assert.equal(items.c3.draft, '');
  assert.equal(calls.some(c => c.u.includes('/old/comments') || c.u.includes('/p0/comments')), false);
  // 2回目：コメント数が同じでも未対応があるので見る。下書きは書き直さない
  const calls2 = [];
  await cmRun(s, fake(calls2), NOW + 600000);
  assert.equal(calls2.filter(c => c.u.includes('anthropic')).length, 0);
});

test('状態を変える・書き直す', async () => {
  const s = store();
  await s.put('ig:token', TOK); await s.put('cm:key', KEY);
  await cmRun(s, fake(), NOW);
  const r = await cmHandle(s, 'cm_set', { id: 'c1', status: 'done', draft: 'thanks' }, OWNER, 4, fake(), NOW);
  assert.equal(r.item.status, 'done'); assert.equal(r.item.draft, 'thanks');
  const calls = [];
  const d = await cmHandle(s, 'cm_redraft', { id: 'c1', hint: 'shorter' }, OWNER, 4, fake(calls), NOW);
  assert.equal(d.ok, true);
  assert.match(JSON.parse(calls[0].o.body).messages[0].content, /shorter/);
  assert.equal((await cmHandle(s, 'cm_set', { id: 'zz' }, OWNER, 4, fake())).error, 'none');
});

test('トークンがなければ止まる', async () => {
  assert.deepEqual(await cmRun(store(), fake(), NOW), { error: 'no_token' });
});
