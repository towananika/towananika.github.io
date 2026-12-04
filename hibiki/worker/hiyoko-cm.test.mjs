import test from 'node:test';
import assert from 'node:assert/strict';
import { cmHandle, cmRun, classify, draft, TEMPLATES, options, combos } from './hiyoko-cm.js';

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'o@example.com' };
const NOW = Date.parse('2026-12-01T10:00:00Z');
const TOK = { token: 'EAA' + 'x'.repeat(60), fb: true, igid: '178', user: 'hiyoko_global' };

function fake(calls = []) {
  return async (u) => {
    calls.push(u);
    const url = new URL(u);
    assert.notEqual(url.host, 'api.anthropic.com');
    const ok = (b) => new Response(JSON.stringify(b), { status: 200 });
    if (url.pathname.endsWith('/178/media')) return ok({ data: [
      { id: 'p1', caption: 'do u luv me?', permalink: 'https://ig/p1', timestamp: '2026-11-30T10:00:00+0000', comments_count: 4, media_type: 'VIDEO', thumbnail_url: 'https://cdn/t.jpg' },
      { id: 'p0', caption: 'none', timestamp: '2026-11-29T10:00:00+0000', comments_count: 0 },
      { id: 'old', caption: 'old', timestamp: '2026-09-01T10:00:00+0000', comments_count: 9 }] });
    if (url.pathname.endsWith('/p1/comments')) return ok({ data: [
      { id: 'c1', text: 'yes love you😍', username: 'fan1', timestamp: '2026-11-30T11:00:00+0000' },
      { id: 'c2', text: 'cutie', from: { id: '9', username: 'fan2' }, timestamp: '2026-11-30T12:00:00+0000', replies: { data: [{ id: 'r', text: 'aww', from: { id: '178' } }] } },
      { id: 'c3', text: 'Dm me to promote your page', username: 'spam', timestamp: '2026-11-30T13:00:00+0000' },
      { id: 'c4', text: 'own', from: { id: '178' }, timestamp: '2026-11-30T13:00:00+0000' }] });
    return new Response(JSON.stringify({ error: { message: 'nope ' + url.pathname } }), { status: 400 });
  };
}

test('管理者未満は使えない', async () => {
  const s = store();
  for (const a of ['cm_list', 'cm_run', 'cm_set', 'cm_redraft'])
    assert.deepEqual(await cmHandle(s, a, {}, { email: 'm@example.com' }, 2, fake()), { error: 'forbidden' });
  assert.equal((await cmHandle(s, 'cm_key', {}, OWNER, 4, fake())).error, 'bad');
});

test('種類と言語を見分ける', () => {
  assert.equal(classify('yes love you😍').kind, 'love');
  assert.equal(classify('🐣🥰').kind, 'emoji');
  assert.equal(classify('so cute').word, 'cute');
  assert.equal(classify('will HYK go up?').kind, 'price');
  assert.equal(classify('how to buy HYK').kind, 'buy');
  assert.equal(classify('app doesnt work scam').kind, 'complaint');
  assert.equal(classify('DM me for promo').kind, 'bot');
  assert.equal(classify('너무 귀여워요ㅠㅠ').lang, 'ko');
  assert.equal(classify('かわいすぎる').lang, 'ja');
  assert.equal(classify('what is vitalis?').kind, 'appq'); assert.equal(classify('when is the next video?').kind, 'question');
  assert.equal(classify('').kind, 'gif');
  assert.equal(classify('@mina_k lol').kind, 'tag');
  assert.equal(classify('@mina_k lol').friend, '@mina_k');
  assert.equal(classify('I got it').kind, 'answer');
  assert.equal(classify('egg 2').kind, 'answer');
  assert.equal(classify('literally me').kind, 'same');
  assert.equal(classify('drinking water now').kind, 'did');
  assert.equal(classify('gm hiyoko').kind, 'hi');
  assert.equal(classify('gm hiyoko, pls check dm').kind, 'bot');
  assert.equal(classify('please make a plush').kind, 'want');
  assert.equal(classify('who is this?').kind, 'who');
  assert.equal(classify('how to play happy chick?').kind, 'appq');
});

test('同じ投稿では同じ文がかぶらない', async () => {
  const s = store();
  await s.put('ig:token', TOK);
  const f = async (u) => {
    const url = new URL(u);
    if (url.pathname.endsWith('/178/media')) return new Response(JSON.stringify({ data: [{ id: 'p1', timestamp: '2026-11-30T10:00:00+0000', comments_count: 3 }] }));
    return new Response(JSON.stringify({ data: ['a', 'b', 'c'].map((id, i) => ({ id, text: 'I love you too', username: 'u' + i, timestamp: '2026-11-30T1' + i + ':00:00+0000' })) }));
  };
  await cmRun(s, f, NOW);
  const d = Object.values(await s.get('cm:items')).map(x => x.draft);
  assert.equal(new Set(d).size, 3);
});

test('下書き：ダッシュなし、業者は空、別の案で替わる', () => {
  for (const t of ['love u', 'so cute', 'hi', '🐣', 'price?', 'how do i buy', 'scam', 'what?', '大好き', '귀여워', '', '@a', 'I got it', 'same', 'drinking', 'who is this?', 'make a plush', 'how to play?'])
    for (let n = 0; n < 4; n++) { const o = draft({ id: 'x' + t, text: t }, n).draft; assert.doesNotMatch(o, /[—–]|\{[wf]\}/); }
  assert.equal(draft({ id: 'a', text: 'dm me' }).draft, '');
  assert.notEqual(draft({ id: 'a', text: 'love you' }, 0).draft, draft({ id: 'a', text: 'love you' }, 1).draft);
});

test('集める：自分の返信は済み（from で判定）、自分のコメントは入れない、有料APIは呼ばない', async () => {
  const s = store();
  await s.put('ig:token', TOK);
  const calls = [];
  const out = await cmRun(s, fake(calls), NOW);
  assert.equal(out.ok, true);
  const items = await s.get('cm:items');
  assert.deepEqual(Object.keys(items).sort(), ['c1', 'c2', 'c3']);
  assert.equal(items.c2.status, 'done'); assert.equal(items.c2.user, 'fan2');
  assert.equal(items.c1.kind, 'love'); assert.ok(items.c1.draft.length > 0);
  assert.equal(items.c3.kind, 'bot'); assert.equal(items.c3.draft, '');
  assert.equal(calls.some(c => c.includes('/old/comments') || c.includes('/p0/comments')), false);
});

test('状態を変える・別の案', async () => {
  const s = store();
  await s.put('ig:token', TOK);
  await cmRun(s, fake(), NOW);
  const before = (await s.get('cm:items')).c1.draft;
  const d = await cmHandle(s, 'cm_redraft', { id: 'c1' }, OWNER, 4, fake(), NOW);
  assert.notEqual(d.item.draft, before);
  const r = await cmHandle(s, 'cm_set', { id: 'c1', status: 'done', draft: 'thanks' }, OWNER, 4, fake(), NOW);
  assert.equal(r.item.status, 'done'); assert.equal(r.item.draft, 'thanks');
  assert.equal((await cmHandle(s, 'cm_set', { id: 'zz' }, OWNER, 4, fake())).error, 'none');
});

test('作り話・はしゃぎすぎの文を入れない', () => {
  const all = JSON.stringify(TEMPLATES);
  for (const bad of [/fridge|team smile|whole team|big head|blushing|honestly|summoned|bold guess|照れて|저장각|부끄러워/i, /!!|！！/])
    assert.doesNotMatch(all, bad);
});

test('候補の一覧と、種類を手で直す', async () => {
  assert.ok(options({ id: 'z', text: 'so cute' }).length >= 3);
  assert.equal(options({ text: 'dm me' }).length, 0);
  const s = store(); await s.put('ig:token', TOK); await cmRun(s, fake(), NOW);
  const l = await cmHandle(s, 'cm_list', {}, OWNER, 4, fake(), NOW);
  const c1 = l.items.find(x => x.id === 'c1');
  assert.ok(c1.opts.length >= 3 && c1.opts.includes(c1.draft));
  assert.equal((await s.get('cm:items')).c1.opts, undefined);
  const r = await cmHandle(s, 'cm_set', { id: 'c1', kind: 'question' }, OWNER, 4, fake(), NOW);
  assert.equal(r.item.kind, 'question'); assert.ok(r.item.opts.includes(r.item.draft));
  assert.ok(r.item.opts.every(t => combos('en', 'question').some(c => c.t === t)));
  const d = await cmHandle(s, 'cm_redraft', { id: 'c1' }, OWNER, 4, fake(), NOW);
  assert.equal(d.item.kind, 'question');
});

test('トークンがなければ止まる', async () => {
  assert.deepEqual(await cmRun(store(), fake(), NOW), { error: 'no_token' });
});

test('そのまま貼れる文だけ（書きかえる所がない）・絵文字は1つまで', () => {
  const all = JSON.stringify(TEMPLATES);
  assert.doesNotMatch(all, /\{[wf]\}|（相手の言葉）|（友だち）|@（/);
  for (const lang of ['en', 'ja', 'ko']) for (const k of Object.keys(TEMPLATES[lang])) for (const c of combos(lang, k)) {
    assert.ok([...new Intl.Segmenter().segment(c.t)].filter(g => /\p{Extended_Pictographic}/u.test(g.segment)).length <= 1, c.t);
    assert.doesNotMatch(c.t, /\.\s*$|\s{2}|^\s|[—–]/, c.t);
  }
});

test('同じ種類が続いても、書き出しか本文が前とちがう', async () => {
  const s = store();
  await s.put('ig:token', TOK);
  const f = async (u) => {
    const url = new URL(u);
    if (url.pathname.endsWith('/178/media')) return new Response(JSON.stringify({ data: [{ id: 'p1', timestamp: '2026-11-30T10:00:00+0000', comments_count: 6 }] }));
    return new Response(JSON.stringify({ data: ['a', 'b', 'c', 'd', 'e', 'f'].map((id, i) => ({ id, text: 'I love you', username: 'u' + i, timestamp: '2026-11-30T1' + i + ':00:00+0000' })) }));
  };
  await cmRun(s, f, NOW);
  const xs = Object.values(await s.get('cm:items')).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const C = new Map(combos('en', 'love').map(c => [c.t, c.p]));
  assert.equal(new Set(xs.map(x => x.draft)).size, 6);
  for (let i = 1; i < xs.length; i++) {
    const p = C.get(xs[i].draft), q = C.get(xs[i - 1].draft);
    assert.ok(p[0] !== q[0] && p[1] !== q[1], xs[i - 1].draft + ' / ' + xs[i].draft);
  }
});

test('テスト用コメント：足せる・候補がつく・消せる', async () => {
  const s = store();
  const r = await cmHandle(s, 'cm_test', { text: 'so cute' }, OWNER, 4, fake(), NOW);
  assert.equal(r.item.test, true); assert.equal(r.item.kind, 'praise'); assert.ok(r.item.opts.includes(r.item.draft));
  const d = await cmHandle(s, 'cm_set', { id: r.item.id, del: true }, OWNER, 4, fake(), NOW);
  assert.equal(d.deleted, r.item.id);
  assert.deepEqual(await s.get('cm:items'), {});
  const x = await cmHandle(s, 'cm_test', { pf: 'x', n: 3 }, OWNER, 4, fake(), NOW);
  assert.equal(x.items.length, 3); assert.ok(x.items.every((i) => i.pf === 'x' && i.test && i.user));
  assert.equal(new Set(x.items.map((i) => i.text)).size, 3);
  assert.equal(Object.keys(await s.get('cm:items')).length, 3);
  assert.equal(classify('おはよう').kind, 'hi'); assert.equal(classify('gm hiyoko').kind, 'hi');
});
