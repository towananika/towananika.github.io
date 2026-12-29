// /book・/chores は、まとめた写しだけを読む（無料枠の「1日500万行」を使い切ってサーバーが止まったため。2026-12-22）
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = new URL('../worker/', import.meta.url);
let source = await readFile(new URL('chores-worker.js', base), 'utf8');
source = source.replace('import { DurableObject } from "cloudflare:workers";', 'class DurableObject { constructor(ctx) { this.ctx = ctx; } }')
  .replace(/from "\.\/([^"]+)"/g, (_, f) => `from ${JSON.stringify(new URL(f, base).href)}`);
globalThis.WebSocketRequestResponsePair = class {};
const mod = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

function fake(rows) {
  const s = { rows, read: 0 };
  s.get = async (k) => { if (!Array.isArray(k)) { s.read++; return structuredClone(rows.get(k)); } s.read += k.length; return new Map(k.filter((x) => rows.has(x)).map((x) => [x, structuredClone(rows.get(x))])); };
  s.put = async (k, v) => { for (const [a, b] of typeof k === 'string' ? [[k, v]] : Object.entries(k)) rows.set(a, structuredClone(b)); };
  s.delete = async (k) => rows.delete(k);
  s.list = async ({ prefix }) => { const o = [...rows].filter(([k]) => k.startsWith(prefix)).sort(); s.read += o.length; return new Map(structuredClone(o)); };
  s.transaction = (fn) => fn(s);
  return s;
}
// 写しの確かめなので、社内の内容まで読める人として読む
const hub = (st) => Object.assign(new mod.HubDO({ storage: st, getWebSockets: () => [], setWebSocketAutoResponse() {} }, {}), { bookFull: async () => true });
const call = async (h, path, body) => (await h.fetch(new Request('https://x' + path, body ? { method: 'POST', body: JSON.stringify(body) } : {}))).json();

test('2回目からの読み込みは、行の数が増えても数行だけ', async () => {
  const rows = new Map([['meta:migrated', 'x']]);
  for (let i = 0; i < 3000; i++) rows.set('bk:m:k|' + i, 'v' + i);
  for (let i = 10; i < 30; i++) rows.set('d:2026-11-' + i, { a: true });
  const st = fake(rows), first = await call(hub(st), '/book'), c1 = await call(hub(st), '/chores');
  st.read = 0;
  const h = hub(st);   // 寝て起きた（メモリが空）あと
  assert.deepEqual(await call(h, '/book'), first);
  assert.deepEqual(await call(h, '/chores'), c1);
  assert.ok(st.read < 20, 'read ' + st.read);
});

test('同時に書いても、写しと元の行がそろう', async () => {
  const rows = new Map([['meta:migrated', 'x']]), st = fake(rows), h = hub(st);
  await Promise.all(Array.from({ length: 30 }, (_, i) => [call(h, '/book', { kind: 'm', key: 'k|' + i, value: 'v' + i }), call(h, '/book'), call(h, '/chores', { date: '2026-12-22', id: 'n' + i, on: true }), call(h, '/chores')]).flat());
  await call(h, '/book', { kind: 'l', key: 'a', value: { url: 'https://x.com/1' } });
  await call(h, '/book', { kind: 'l', key: 'a', value: null });
  const b = await call(hub(st), '/book');
  assert.equal(Object.keys(b.memos).length, 30);
  assert.deepEqual(b.links, {});
  rows.delete('bs1:ready');
  assert.deepEqual(await call(hub(st), '/book'), b);
});

test('Durable Object が落ちたら、CORS つきの 503 と理由を返す', async () => {
  const env = { HUB: { idFromName: () => 1, get: () => ({ fetch: async () => { throw new Error('Exceeded allowed rows read in Durable Objects free tier.'); } }) } };
  const r = await mod.default.fetch(new Request('https://x/book', { headers: { Origin: 'https://towananika.github.io' } }), env);
  assert.equal(r.status, 503);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), 'https://towananika.github.io');
  assert.equal((await r.json()).error, 'limit');
});
