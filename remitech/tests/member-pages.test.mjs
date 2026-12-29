// 会員ごとの閲覧権限（/board/members・/board/me・/posts・/posts-img・/board/inquiries）。2026-12-29
// 本物のトークンと同じ形（RS256）の仮の鍵で、Worker の入口から確かめる
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { OWNER_UID, FIREBASE_PROJECT, cleanPages, setGrant, grantsOf, grantReads } from '../worker/board-roles.mjs';

const base = new URL('../worker/', import.meta.url);
const source = (await readFile(new URL('chores-worker.js', base), 'utf8'))
  .replace('import { DurableObject } from "cloudflare:workers";', 'class DurableObject { constructor(ctx) { this.ctx = ctx; } }')
  .replace(/from "\.\/([^"]+)"/g, (_, f) => `from ${JSON.stringify(new URL(f, base).href)}`);
globalThis.WebSocketRequestResponsePair = class {};
const mod = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k' };
globalThis.fetch = async () => new Response(JSON.stringify({ keys: [jwk] }));
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : new Uint8Array(x)).toString('base64url');
async function token(email, extra = {}) {
  const now = Math.floor(Date.now() / 1000);
  const t = b64('{"alg":"RS256","kid":"k"}') + '.' + b64(JSON.stringify({ sub: 'u-' + email, email, email_verified: true, aud: FIREBASE_PROJECT, iss: 'https://securetoken.google.com/' + FIREBASE_PROJECT, iat: now, exp: now + 3600, ...extra }));
  return t + '.' + b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, Buffer.from(t)));
}
const owner = await token('owner@x.com', { sub: OWNER_UID });

function hub() {
  const rows = new Map([['meta:migrated', 'x'], ['board:roles', { roles: [{ name: '関係', level: 'staff', emails: ['staff@x.com'] }] }], ['inq:d:a', { id: 'a' }]]);
  const s = {
    get: async (k) => structuredClone(rows.get(k)), delete: async (k) => rows.delete(k),
    put: async (k, v) => { for (const [a, b] of typeof k === 'string' ? [[k, v]] : Object.entries(k)) rows.set(a, structuredClone(b)); },
    list: async ({ prefix, limit = 1e9 }) => new Map(structuredClone([...rows].filter(([k]) => k.startsWith(prefix)).sort().slice(0, limit))),
    transaction: (fn) => fn(s),
  };
  const docs = new Map(['x-2026-12', 'aisite-2026-12', 'likes-2026-12', 'lkrun-2026-12', 'other-2026-12'].map((n) => ['posts:hiyoko:' + n, { days: [], n }]));
  const kv = { get: async (k) => docs.get(k) || null, put: async (k, v) => docs.set(k, JSON.parse(v)), list: async ({ prefix }) => ({ keys: [...docs.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
  const h = new mod.HubDO({ storage: s, getWebSockets: () => [], setWebSocketAutoResponse() {} }, { CHORES: kv });
  return async (path, tk, body) => { const r = await h.fetch(new Request('https://x' + path, { method: body ? 'POST' : 'GET', headers: tk ? { Authorization: 'Bearer ' + tk } : {}, body: body && JSON.stringify(body) })); return { status: r.status, ...(await r.json()) }; };
}
const DOCS = ['x-2026-12', 'aisite-2026-12', 'likes-2026-12', 'lkrun-2026-12', 'other-2026-12'];
const readable = async (go, tk) => { const out = []; for (const n of DOCS) if ((await go('/posts', tk, { op: 'get', project: 'hiyoko', name: n })).status === 200) out.push(n.split('-')[0]); return out; };

test('pages: unknown names are dropped, inquiries brings tasks, an unverified mail gets nothing', () => {
  assert.deepEqual(cleanPages(['inquiries', 'members', 'x']), ['tasks', 'inquiries']);
  const { grants } = setGrant([], { email: ' A@X.com ', pages: ['ai'] }, 1);
  assert.deepEqual(grants, [{ email: 'a@x.com', pages: ['ai'], at: 1 }]);
  assert.deepEqual(grantsOf({ email: 'A@x.com', email_verified: true }, grants), ['ai']);
  assert.deepEqual(grantsOf({ email: 'a@x.com', email_verified: false }, grants), []);
  assert.deepEqual(setGrant(grants, { email: 'a@x.com', pages: [] }).grants, []);
  assert.equal(setGrant([], { email: 'a@x.com', pages: ['members'] }).error, 'pages');
  assert.equal(setGrant([], { email: 'bad', pages: ['ai'] }).error, 'email');
  assert.equal(grantReads(['posts', 'ai', 'tasks', 'inquiries'], 'other-2026-12'), false);
});

test('only the owner can see or change who has what', async () => {
  const go = hub(), body = { email: 'm@x.com', pages: ['posts'] };
  assert.equal((await go('/board/members')).status, 401);
  for (const e of ['m@x.com', 'staff@x.com']) { const tk = await token(e); assert.equal((await go('/board/members', tk)).status, 403); assert.equal((await go('/board/members', tk, body)).status, 403); }
  assert.equal((await go('/board/members', owner, body)).status, 200);
  assert.equal((await go('/board/members', await token('m@x.com'), { email: 'm@x.com', pages: ['ai'] })).status, 403);
  const l = await go('/board/members', owner); assert.deepEqual(l.grants.map((g) => [g.email, g.pages]), [['m@x.com', ['posts']]]); assert.equal(l.roles[0].emails[0], 'staff@x.com');
});

test('each page opens only its own data, and nothing can be written', async () => {
  const go = hub(), m = await token('m@x.com');
  const set = (pages) => go('/board/members', owner, { email: 'm@x.com', pages });
  const inq = async () => (await go('/board/inquiries', m)).status;
  assert.deepEqual(await readable(go, m), []); assert.equal(await inq(), 403); assert.deepEqual((await go('/board/me', m)).pages, []);
  for (const [pages, docs, i, me] of [[['posts'], ['x'], 403, ['posts']], [['ai'], ['aisite', 'likes'], 403, ['ai']], [['tasks'], ['likes', 'lkrun'], 403, ['tasks']], [['inquiries'], ['likes', 'lkrun'], 200, ['tasks', 'inquiries']]]) {
    await set(pages);
    assert.deepEqual(await readable(go, m), docs); assert.equal(await inq(), i); assert.deepEqual((await go('/board/me', m)).pages, me);
    assert.deepEqual((await go('/posts', m, { op: 'list', project: 'hiyoko' })).list.map((x) => x.name.split('-')[0]), docs);
    assert.equal((await go('/posts', m, { op: 'me' })).projects.length, pages[0] === 'posts' ? 5 : 0);
    for (const n of DOCS) assert.equal((await go('/posts', m, { op: 'put', project: 'hiyoko', name: n, doc: { days: [] } })).status, 403);
    assert.equal((await go('/board/inquiries', m, { op: 'patch', id: 'a', status: 'done' })).status, 403);
    assert.equal((await go('/posts-img', m, { op: 'list', project: 'hiyoko', name: 'x-2026-12' })).status, pages[0] === 'posts' ? 200 : 403);
    assert.equal((await go('/posts-img', m, { op: 'delete', project: 'hiyoko', sns: 'x', date: '2026-12-01' })).status, 403);
  }
  assert.equal((await go('/board/me', m)).level, 'general');
  await set([]); assert.deepEqual(await readable(go, m), []); assert.equal(await inq(), 403);
});

test('staff and owner keep what they had', async () => {
  const go = hub(), s = await token('staff@x.com');
  assert.deepEqual((await go('/board/me', s)).pages, ['tasks', 'inquiries']);
  assert.equal((await go('/board/inquiries', s)).status, 200); assert.deepEqual(await readable(go, s), []);
  assert.equal((await readable(go, owner)).length, 5);
  assert.equal((await go('/posts', owner, { op: 'put', project: 'hiyoko', name: 'x-2026-12', doc: { days: [] } })).status, 200);
  const o = await go('/board/inquiries', owner); assert.equal(o.write, true); assert.equal(o.owner, true);
});
