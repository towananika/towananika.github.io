import test from 'node:test';
import assert from 'node:assert/strict';
import { igHandle, igRun } from './hiyoko-ig.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'o@example.com' };
const TOKEN = 'IGAA' + 'x'.repeat(60);
const NOW = Date.parse('2026-12-01T21:00:00Z');
function fake(calls = []) {
  return async (u) => {
    calls.push(u);
    const url = new URL(u); let body;
    if (url.pathname.endsWith('/me')) body = { user_id: '1', username: 'hiyoko_global', followers_count: 5000, follows_count: 3, media_count: 200 };
    else if (url.pathname.endsWith('/me/insights') && url.searchParams.get('metric') === 'follows_and_unfollows')
      body = { data: [{ name: 'follows_and_unfollows', total_value: { breakdowns: [{ results: [{ dimension_values: ['FOLLOWER'], value: 12 }, { dimension_values: ['NON_FOLLOWER'], value: 2 }] }] } }] };
    else if (url.pathname.endsWith('/me/insights')) body = { data: [{ name: 'reach', total_value: { value: 900 } }, { name: 'views', total_value: { value: 2000 } }] };
    else if (url.pathname.endsWith('/me/media')) body = { data: [
      { id: 'r1', media_product_type: 'REELS', media_type: 'VIDEO', timestamp: '2026-11-30T10:00:00+0000', caption: 'hehe', like_count: 5, comments_count: 1 },
      { id: 'old', media_product_type: 'FEED', timestamp: '2026-08-01T10:00:00+0000' }] };
    else if (url.pathname.endsWith('/r1/insights')) body = { data: [{ name: 'reach', values: [{ value: 1500 }] }, { name: 'shares', values: [{ value: 9 }] }] };
    else return new Response(JSON.stringify({ error: { message: 'nope' } }), { status: 400 });
    return new Response(JSON.stringify(body), { status: 200 });
  };
}

test('オーナーだけがトークンを入れられる。関係者だけが数字を読める', async () => {
  const s = store();
  assert.deepEqual(await igHandle(s, 'ig_token', { token: TOKEN }, { email: 'm@example.com' }, true, fake()), { error: 'forbidden' });
  assert.deepEqual(await igHandle(s, 'ig_data', {}, { email: 'x@example.com' }, false, fake()), { error: 'forbidden' });
  assert.deepEqual(await igHandle(s, 'ig_token', { token: 'short' }, OWNER, false, fake()), { error: 'bad_token' });
  const r = await igHandle(s, 'ig_token', { token: TOKEN }, OWNER, false, fake(), NOW);
  assert.equal(r.user, 'hiyoko_global');
  const st = await igHandle(s, 'ig_status', {}, OWNER, false, fake());
  assert.equal(st.connected, true); assert.equal(JSON.stringify(st).includes(TOKEN), false);
});

test('取り込み：前日のフォロー・解除と、60日以内の投稿だけ', async () => {
  const s = store();
  await igHandle(s, 'ig_token', { token: TOKEN }, OWNER, false, fake(), NOW);
  const out = await igRun(s, fake(), NOW);
  assert.deepEqual(out, { ok: true, n: 1 });
  const d = await igHandle(s, 'ig_data', {}, { email: 'm@example.com' }, true);
  assert.deepEqual(d.days['2026-11-30'], { followers: 5000, follows: 12, unfollows: 2, reach: 900, views: 2000 });
  assert.equal(d.posts.length, 1); assert.equal(d.posts[0].reach, 1500); assert.equal(d.posts[0].shares, 9);
  assert.equal(JSON.stringify(d).includes(TOKEN), false);
});

test('7日たったらトークンを延長する。失敗は記録する', async () => {
  const s = store();
  await igHandle(s, 'ig_token', { token: TOKEN }, OWNER, false, fake(), NOW);
  const calls = [];
  const f = fake(calls);
  const g = async (u) => u.includes('refresh_access_token') ? new Response(JSON.stringify({ access_token: 'IGAA' + 'y'.repeat(60), expires_in: 5184000 })) : f(u);
  await igRun(s, g, NOW + 2 * 86400000);
  assert.equal((await s.get('ig:token')).token.startsWith('IGAAy'), true);
  const bad = async () => new Response(JSON.stringify({ error: { message: 'Session expired' } }), { status: 400 });
  assert.equal((await igRun(s, bad, NOW + 3 * 86400000)).error, 'ig');
  assert.match((await igHandle(s, 'ig_status', {}, OWNER, false)).err, /expired/);
});

test('Facebook の道：EAA トークンから IG つきのページを見つけ、/<igid> で取り込む', async () => {
  const s = store(); const calls = [];
  const PAGE = 'EAAP' + 'p'.repeat(60);
  const f = async (u) => {
    calls.push(u); const url = new URL(u);
    if (url.pathname.endsWith('/me/accounts')) return new Response(JSON.stringify({ data: [{ name: 'other', access_token: 'EAAx' }, { name: 'HIYOKO', access_token: PAGE, instagram_business_account: { id: '178', username: 'hiyoko_global' } }] }));
    assert.equal(url.host, 'graph.facebook.com'); assert.equal(url.searchParams.get('access_token'), PAGE);
    return fake()(u.replace('/178', '/me'));
  };
  const r = await igHandle(s, 'ig_token', { token: 'EAAU' + 'u'.repeat(60) }, OWNER, false, f, NOW);
  assert.deepEqual(r, { ok: true, user: 'hiyoko_global', exp: 0 });
  assert.deepEqual(await igRun(s, f, NOW + 30 * 86400000 - 86400000 * 28), { ok: true, n: 1 });
  assert.equal(calls.some((u) => u.includes('refresh_access_token')), false);
  assert.equal(JSON.stringify(await igHandle(s, 'ig_status', {}, OWNER, false)).includes(PAGE), false);
});

test('Facebook の道：ページのトークンそのものでもつながる', async () => {
  const s = store(); const PAGE = 'EAAP' + 'q'.repeat(60);
  const f = async (u) => {
    const url = new URL(u);
    if (url.pathname.endsWith('/me/accounts')) return new Response(JSON.stringify({ error: { message: '(#100) Tried accessing nonexisting field (accounts) on node type (Page)' } }), { status: 400 });
    if (url.pathname.endsWith('/me')) return new Response(JSON.stringify({ name: 'HIYOKO', instagram_business_account: { id: '178', username: 'hiyoko_global' } }));
    return new Response('{}', { status: 400 });
  };
  assert.deepEqual(await igHandle(s, 'ig_token', { token: PAGE }, OWNER, false, f, NOW), { ok: true, user: 'hiyoko_global', exp: 0 });
  assert.equal((await s.get('ig:token')).igid, '178');
});

test('Facebook の道：ページがなくても IG の ID で直接つながる', async () => {
  const s = store(); const T = 'EAAW' + 'w'.repeat(60);
  const f = async (u) => {
    const url = new URL(u);
    if (url.pathname.endsWith('/me/accounts')) return new Response(JSON.stringify({ data: [] }));
    if (url.pathname.endsWith('/17841458627277547')) return new Response(JSON.stringify({ id: '17841458627277547', username: 'hiyoko_global' }));
    return new Response('{}', { status: 400 });
  };
  const r = await igHandle(s, 'ig_token', { token: T }, OWNER, false, f, NOW);
  assert.equal(r.user, 'hiyoko_global');
  assert.equal((await s.get('ig:token')).igid, '17841458627277547');
});

test('投稿が多くても外部呼び出しは45件まで（一覧にインサイトをまとめる）', async () => {
  const s = store(); let calls = 0;
  const media = Array.from({ length: 80 }, (_, i) => ({ id: 'p' + i, media_product_type: i % 2 ? 'REELS' : 'FEED', timestamp: new Date(NOW - i * 3600000).toISOString(), insights: { data: [{ name: 'reach', values: [{ value: i }] }] } }));
  const f = async (u) => {
    calls++; const url = new URL(u);
    if (url.pathname.endsWith('/me/media')) { assert.match(url.searchParams.get('fields'), /insights\.metric\(/); return new Response(JSON.stringify({ data: media })); }
    return fake()(u);
  };
  await igHandle(s, 'ig_token', { token: TOKEN }, OWNER, false, fake(), NOW);
  const r = await igRun(s, f, NOW);
  assert.equal(r.n, 80); assert.ok(calls <= 45, 'calls=' + calls);
  const d = await igHandle(s, 'ig_data', {}, OWNER, false);
  assert.equal(d.posts.find((p) => p.id === 'p5').reach, 5);
});
