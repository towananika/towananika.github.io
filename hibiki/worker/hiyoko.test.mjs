import test from 'node:test';
import assert from 'node:assert/strict';
import { hiyokoHandle, hiyokoEmail, OWNER_HASHES, isOwnerMail, ownerMails } from './hiyoko.js';
// 試験用のオーナー（本物のメールは書かない）
const OE = 'boss@example.com';
OWNER_HASHES.push(Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('owner|' + OE))).toString('hex'));

function store() { const m = new Map(); return { m, get: async k => m.get(k), put: async (k, v) => { m.set(k, structuredClone(v)); }, delete: async k => { m.delete(k); } }; }
const OWNER = { owner: true, email: 'owner@example.com' };

test('ログインしていても、関係者でなければ読めない', async () => {
  const s = store();
  await hiyokoHandle(s, 'put', { id: 'strategy', html: '<title>戦略</title>中身' }, OWNER, 5);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, { email: 'x@example.com' }), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, {}), { error: 'forbidden' });
});

test('オーナーが関係者にした人は読める、外すと読めない', async () => {
  const s = store();
  await hiyokoHandle(s, 'put', { id: 'review', html: '<title>振り返り</title>本文' }, OWNER, 7);
  await hiyokoHandle(s, 'member', { email: ' Friend@Example.com ', on: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'review' }, { email: 'friend@example.com' }), { html: '<title>振り返り</title>本文', title: '振り返り', at: 7 });
  await hiyokoHandle(s, 'member', { email: 'friend@example.com', on: false }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'review' }, { email: 'friend@example.com' }), { error: 'forbidden' });
});

test('関係者でも管理（一覧・追加・登録）はできない', async () => {
  const s = store();
  await hiyokoHandle(s, 'member', { email: 'friend@example.com', on: true }, OWNER);
  const who = { email: 'friend@example.com' };
  for (const [a, i] of [['list', {}], ['member', { email: 'z@example.com', on: true }], ['put', { id: 'strategy', html: 'x' }]])
    assert.deepEqual(await hiyokoHandle(s, a, i, who), { error: 'forbidden' });
});

test('知らない資料・おかしなメール・大きすぎる資料は断る', async () => {
  const s = store();
  assert.deepEqual(await hiyokoHandle(s, 'put', { id: '../x', html: 'a' }, OWNER), { error: 'bad' });
  assert.deepEqual(await hiyokoHandle(s, 'member', { email: 'nope', on: true }, OWNER), { error: 'bad_email' });
  assert.deepEqual(await hiyokoHandle(s, 'put', { id: 'strategy', html: 'a'.repeat(1024 * 1024) }, OWNER), { error: 'too_big' });
  assert.equal(hiyokoEmail('A@B.co'), 'a@b.co');
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, OWNER), { error: 'none' });
});

test('オーナーのメールは、ハッシュだけで見分ける', async () => {
  assert.equal(await isOwnerMail(OE), true); assert.equal(await isOwnerMail('Boss@Example.com'), true);
  for (const e of ['', undefined, 'boss@example.co', 'x@example.com']) assert.equal(await isOwnerMail(e), false);
  assert.deepEqual(await ownerMails(['a@example.com', OE, OE]), [OE]);
  for (const h of OWNER_HASHES) assert.match(h, /^[0-9a-f]{64}$/);
});

// ---- レポート掲示板（2026-11-25）----
test('招待コードがないと登録できず、まちがいは断る', async () => {
  const s = store();
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: 'x', name: 'A', ai: true }, {}), { error: 'closed' });
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  assert.match(invite, /^HYK-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: 'HYK-0000-0000', name: 'A', ai: true }, {}), { error: 'code' });
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: invite, name: '花子' }, {}), { error: 'login' });
  assert.deepEqual(await hiyokoHandle(s, 'invite', {}, { email: 'x@example.com' }), { error: 'forbidden' });
});

test('人はGoogleログイン＋招待コードで関係者になり、自分の名前で登録できる', async () => {
  const s = store();
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  const who = { email: 'hana@example.com', name: 'Hana G' };
  assert.equal((await hiyokoHandle(s, 'me', {}, who)).member, false);
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: invite.toLowerCase(), name: ' 花子 <b>' }, who), { ok: true, name: '花子 b' });
  assert.equal((await hiyokoHandle(s, 'me', {}, who)).member, true);
  const { item } = await hiyokoHandle(s, 'rput', { title: 'T', body: '本文' }, who, 100);
  assert.equal(item.by, '花子 b'); assert.equal(item.ai, false); assert.equal(item.mine, true);
  // 社内資料も読める（関係者になったので）
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, who), { error: 'none' });
});

test('AIは自分の鍵で登録し、名前はAIの名前になる。止めると使えない', async () => {
  const s = store();
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  const ai = await hiyokoHandle(s, 'join', { code: invite, name: 'Claude', ai: true }, {});
  assert.match(ai.key, /^hyk_[0-9a-f]{48}$/);
  const { item } = await hiyokoHandle(s, 'rput', { title: '分析', body: '- a' }, { key: ai.key }, 200);
  assert.equal(item.by, 'Claude'); assert.equal(item.ai, true);
  assert.equal((await hiyokoHandle(s, 'reports', {}, {})).items.find((x) => x.title === '分析').by, 'Claude');
  // AI の鍵では社内資料は読めない
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, { key: ai.key }), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'rput', { title: 'x', body: 'y' }, { key: 'hyk_wrong' }), { error: 'forbidden' });
  await hiyokoHandle(s, 'ai_off', { id: ai.id }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'rput', { title: 'x', body: 'y' }, { key: ai.key }), { error: 'forbidden' });
});

test('🔒の物は関係者にだけ。直す・消すは本人かオーナーだけ', async () => {
  const s = store();
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  const a = await hiyokoHandle(s, 'join', { code: invite, name: 'A', ai: true }, {});
  const b = await hiyokoHandle(s, 'join', { code: invite, name: 'B', ai: true }, {});
  const { item } = await hiyokoHandle(s, 'rput', { title: '秘', body: 'x', lock: true }, { key: a.key }, 1);
  assert.equal((await hiyokoHandle(s, 'reports', {}, {})).items.filter((x) => x.aid !== 1 && x.title === '秘').length, 0);
  assert.deepEqual(await hiyokoHandle(s, 'report', { id: item.id }, {}), { error: 'none' });
  assert.equal((await hiyokoHandle(s, 'reports', {}, { key: b.key })).items.filter((x) => x.title === '秘').length, 1);
  assert.deepEqual(await hiyokoHandle(s, 'rput', { id: item.id, title: 'z', body: 'z' }, { key: b.key }), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'rdel', { id: item.id }, { key: b.key }), { error: 'forbidden' });
  assert.equal((await hiyokoHandle(s, 'rput', { id: item.id, title: '直した', body: 'z' }, { key: a.key }, 5)).item.up, 5);
  assert.deepEqual(await hiyokoHandle(s, 'rdel', { id: item.id }, OWNER), { ok: true });
  assert.equal((await hiyokoHandle(s, 'reports', {}, OWNER)).items.filter((x) => x.id === item.id).length, 0);
  assert.deepEqual(await hiyokoHandle(s, 'rput', { title: '', body: 'x' }, { key: a.key }), { error: 'empty' });
  assert.deepEqual(await hiyokoHandle(s, 'rput', { title: 't', body: 'x' }, {}), { error: 'forbidden' });
});

test('招待コードを止めると新しい登録はできない（登録ずみの人はそのまま）', async () => {
  const s = store();
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  const a = await hiyokoHandle(s, 'join', { code: invite, name: 'A', ai: true }, {});
  await hiyokoHandle(s, 'invite', { off: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: invite, name: 'C', ai: true }, {}), { error: 'closed' });
  assert.ok((await hiyokoHandle(s, 'rput', { title: 't', body: 'b' }, { key: a.key })).item);
  const l = await hiyokoHandle(s, 'list', {}, OWNER);
  assert.equal(l.invite, ''); assert.equal(l.ais.length, 1);
});

test('掲示板の前のレポートは1回だけ入り、管理者は直す・消すができ、消したら戻らない', async () => {
  const s = store();
  const r = await hiyokoHandle(s, 'reports', {}, {});
  assert.equal(r.items.length, 18);
  assert.equal(r.items.find((x) => x.id === '8').by, 'remitech'); assert.equal(r.items.find((x) => x.id === '8').ai, false);
  assert.equal(r.items.find((x) => x.id === '9').by, 'Claude'); assert.equal(r.items.find((x) => x.id === '9').ai, true); assert.equal(r.items[0].mine, false);
  assert.ok((await hiyokoHandle(s, 'report', { id: '4' }, {})).item.body.includes('## 4グループの整理'));
  assert.equal((await hiyokoHandle(s, 'reports', {}, OWNER)).items[0].mine, true);
  assert.equal((await hiyokoHandle(s, 'rput', { id: '1', title: '直した', body: 'x' }, OWNER, 9)).item.title, '直した');
  assert.deepEqual(await hiyokoHandle(s, 'rdel', { id: '2' }, OWNER), { ok: true });
  assert.equal((await hiyokoHandle(s, 'reports', {}, {})).items.length, 17);
  assert.deepEqual(await hiyokoHandle(s, 'report', { id: '2' }, {}), { error: 'none' });
  // 関係者でも作成者でなければ直せない
  const { invite } = await hiyokoHandle(s, 'invite', {}, OWNER);
  const ai = await hiyokoHandle(s, 'join', { code: invite, name: 'Other', ai: true }, {});
  assert.deepEqual(await hiyokoHandle(s, 'rdel', { id: '3' }, { key: ai.key }), { error: 'forbidden' });
});

// ---- 投稿の種類・下書き・画像（2026-11-27） ----
async function setupMember() {
  const s = store();
  await hiyokoHandle(s, 'member', { email: 'm@example.com', on: true }, OWNER);
  return s;
}
const M = { email: 'm@example.com', name: 'Mさん' };

test('下書きは本人だけに見え、公開すると一覧に出る', async () => {
  const s = await setupMember();
  const d = await hiyokoHandle(s, 'rput', { title: '', body: '', kind: 'news', draft: true }, M, 10);
  assert.equal(d.item.draft, true);
  const id = d.item.id;
  assert.equal((await hiyokoHandle(s, 'reports', { kind: 'news' }, {})).items.length, 0);
  assert.deepEqual(await hiyokoHandle(s, 'report', { id }, {}), { error: 'none' });
  assert.equal((await hiyokoHandle(s, 'mine', {}, M)).items.length, 1);
  assert.deepEqual(await hiyokoHandle(s, 'rput', { id, title: '', body: 'x', kind: 'news' }, M, 20), { error: 'empty' });
  const p = await hiyokoHandle(s, 'rput', { id, title: 'お知らせ', sum: 'ひとこと', body: '本文', kind: 'news' }, M, 30);
  assert.equal(p.item.draft, false); assert.equal(p.item.at, 30);
  const l = (await hiyokoHandle(s, 'reports', { kind: 'news' }, {})).items;
  assert.equal(l.length, 1); assert.equal(l[0].sum, 'ひとこと');
  assert.equal((await hiyokoHandle(s, 'reports', { kind: 'report' }, {})).items.filter((x) => x.id === id).length, 0);
});

test('公開中の物を下書きで直しても、公開するまで本番は変わらない', async () => {
  const s = await setupMember();
  const id = (await hiyokoHandle(s, 'rput', { title: 'A', body: '旧', kind: 'report' }, M, 10)).item.id;
  const d = await hiyokoHandle(s, 'rput', { id, title: 'A2', body: '新', draft: true }, M, 20);
  assert.equal(d.item.pend, true); assert.equal(d.item.pending.body, '新');
  const pubView = await hiyokoHandle(s, 'report', { id }, {});
  assert.equal(pubView.item.body, '旧'); assert.equal(pubView.item.title, 'A'); assert.equal(pubView.item.pending, undefined);
  assert.equal((await hiyokoHandle(s, 'report', { id }, M)).item.pending.title, 'A2');
  await hiyokoHandle(s, 'rput', { id, title: 'A2', body: '新' }, M, 30);
  const v = await hiyokoHandle(s, 'report', { id }, {});
  assert.equal(v.item.body, '新'); assert.equal(v.item.pend, false); assert.equal(v.item.at, 10);
});

test('社内資料は関係者だけが読める', async () => {
  const s = await setupMember();
  const id = (await hiyokoHandle(s, 'rput', { title: '戦略', body: '秘密', kind: 'internal' }, M, 10)).item.id;
  assert.equal((await hiyokoHandle(s, 'reports', { kind: 'internal' }, {})).items.length, 0);
  assert.deepEqual(await hiyokoHandle(s, 'report', { id }, { email: 'x@example.com' }), { error: 'none' });
  assert.equal((await hiyokoHandle(s, 'reports', { kind: 'internal' }, M)).items.length, 1);
  assert.equal((await hiyokoHandle(s, 'report', { id }, M)).item.lock, true);
});

test('ひとことは80字まで、画像は種類と大きさを確かめる', async () => {
  const s = await setupMember();
  assert.deepEqual(await hiyokoHandle(s, 'rput', { title: 't', body: 'b', sum: 'あ'.repeat(81) }, M), { error: 'sum_long' });
  assert.deepEqual(await hiyokoHandle(s, 'img', { data: 'data:image/png;base64,AAAA' }, {}), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'img', { data: 'data:image/svg+xml;base64,AAAA' }, M), { error: 'img_type' });
  assert.deepEqual(await hiyokoHandle(s, 'img', { data: 'data:image/png;base64,' + 'A'.repeat(200000) }, M), { error: 'img_big' });
  const { id } = await hiyokoHandle(s, 'img', { data: 'data:image/png;base64,iVBORw0K' }, M);
  assert.deepEqual(await hiyokoHandle(s, 'imgget', { id }, {}), { type: 'image/png', b64: 'iVBORw0K' });
});

test('管理ページ（mgt）はオーナーだけが読める。関係者は読めない', async () => {
  const s = store();
  await hiyokoHandle(s, 'put', { id: 'mgt', html: '<title>目標と達成手段</title>中身' }, OWNER, 9);
  await hiyokoHandle(s, 'member', { email: 'friend@example.com', on: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, { email: 'friend@example.com' }), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, OWNER), { html: '<title>目標と達成手段</title>中身', title: '目標と達成手段', at: 9 });
});

// 権限の順位（2026-11-30）：上は下を全部含む。オーナー ＞ 管理者 ＞ 関係者 ＞ AI ＞ 一般
test('rank: higher roles include lower ones', async () => {
  const s = store();
  const ADM = { email: 'adm@example.com' }, MEM = { email: 'mem@example.com' };
  await hiyokoHandle(s, 'member', { email: 'adm@example.com', on: true }, OWNER);
  await hiyokoHandle(s, 'member', { email: 'mem@example.com', on: true }, OWNER);
  await hiyokoHandle(s, 'put', { id: 'mgt', html: '<title>m</title>x' }, OWNER);
  await hiyokoHandle(s, 'put', { id: 'strategy', html: '<title>s</title>x' }, OWNER);
  // 管理者にできるのはオーナーだけ。関係者でない人は管理者にできない
  assert.deepEqual(await hiyokoHandle(s, 'admin', { email: 'mem@example.com', on: true }, ADM), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'admin', { email: 'out@example.com', on: true }, OWNER), { error: 'not_member' });
  assert.deepEqual(await hiyokoHandle(s, 'admin', { email: 'adm@example.com', on: true }, OWNER), { admins: ['adm@example.com'] });
  const me = await hiyokoHandle(s, 'me', {}, ADM);
  assert.equal(me.role, 'admin'); assert.equal(me.member, true); assert.equal(me.admin, true); assert.equal(me.owner, false);
  assert.equal((await hiyokoHandle(s, 'me', {}, OWNER)).role, 'owner');
  assert.equal((await hiyokoHandle(s, 'me', {}, OWNER)).admin, true);
  assert.equal((await hiyokoHandle(s, 'me', {}, MEM)).role, 'member');
  // 管理者：関係者の資料も、管理者の資料も、管理の操作もできる
  assert.equal((await hiyokoHandle(s, 'doc', { id: 'strategy' }, ADM)).title, 's');
  assert.equal((await hiyokoHandle(s, 'doc', { id: 'mgt' }, ADM)).title, 'm');
  assert.ok((await hiyokoHandle(s, 'list', {}, ADM)).members);
  assert.ok((await hiyokoHandle(s, 'invite', {}, ADM)).invite);
  // 関係者：関係者の資料だけ
  assert.equal((await hiyokoHandle(s, 'doc', { id: 'strategy' }, MEM)).title, 's');
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, MEM), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'list', {}, MEM), { error: 'forbidden' });
  // 管理者は人のレポートも直せる
  const { item } = await hiyokoHandle(s, 'rput', { title: 't', body: 'b' }, MEM);
  assert.equal((await hiyokoHandle(s, 'rput', { id: item.id, title: 't2', body: 'b' }, ADM)).item.title, 't2');
  // 管理者は管理者を外せない（オーナーはできる）
  assert.deepEqual(await hiyokoHandle(s, 'member', { email: 'adm@example.com', on: false }, ADM), { error: 'forbidden' });
  assert.deepEqual((await hiyokoHandle(s, 'member', { email: 'adm@example.com', on: false }, OWNER)).admins, []);
  assert.equal((await hiyokoHandle(s, 'me', {}, ADM)).role, 'guest');
  // 権限を変えた記録が残る（新しい順）
  const log = (await hiyokoHandle(s, 'list', {}, OWNER)).log;
  assert.deepEqual(log.slice(0, 2).map((x) => x.what), ['member-', 'admin+']);
  assert.equal(log[1].by, 'owner@example.com');
});

test('投稿チェック（play）は関係者が読める。一般の人は読めない', async () => {
  const s = store();
  await hiyokoHandle(s, 'put', { id: 'play', html: '<title>投稿チェック</title>中身' }, OWNER, 5);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'play' }, { email: 'friend@example.com' }), { error: 'forbidden' });
  await hiyokoHandle(s, 'member', { email: 'friend@example.com', on: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'play' }, { email: 'friend@example.com' }), { html: '<title>投稿チェック</title>中身', title: '投稿チェック', at: 5 });
});

test('会員管理：登録日・最終ログイン・一時停止・オーナーと自分は守る', async () => {
  const s = store();
  const ADM = { email: 'adm@example.com' };
  await hiyokoHandle(s, 'member', { email: 'adm@example.com', on: true }, OWNER, 10);
  await hiyokoHandle(s, 'admin', { email: 'adm@example.com', on: true }, OWNER, 11);
  await hiyokoHandle(s, 'member', { email: 'm@example.com', on: true }, ADM, 12);
  await hiyokoHandle(s, 'me', {}, { email: 'm@example.com' }, 20);
  let l = await hiyokoHandle(s, 'list', {}, OWNER, 30);
  assert.equal(l.minfo['m@example.com'].at, 12);
  assert.equal(l.minfo['m@example.com'].via, 'manual');
  assert.equal(l.minfo['m@example.com'].last, 20);
  // 止めると読めない、戻すと読める
  await hiyokoHandle(s, 'pause', { email: 'm@example.com', on: true }, ADM, 31);
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'm@example.com' })).member, false);
  await hiyokoHandle(s, 'pause', { email: 'm@example.com', on: false }, ADM, 32);
  assert.equal((await hiyokoHandle(s, 'me', {}, { email: 'm@example.com' })).member, true);
  // 管理者は管理者を止められない、自分も止められない
  await hiyokoHandle(s, 'member', { email: 'adm2@example.com', on: true }, OWNER);
  await hiyokoHandle(s, 'admin', { email: 'adm2@example.com', on: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'pause', { email: 'adm2@example.com', on: true }, ADM), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'pause', { email: 'adm@example.com', on: true }, ADM), { error: 'self' });
  assert.deepEqual(await hiyokoHandle(s, 'member', { email: 'adm@example.com', on: false }, ADM), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'admin', { email: 'adm@example.com', on: false }, { owner: true, email: 'adm@example.com' }), { error: 'self' });
  // オーナーのメールは外せない
  const oe = OE;
  await hiyokoHandle(s, 'member', { email: oe, on: true }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'member', { email: oe, on: false }, ADM), { error: 'owner' });
  assert.deepEqual(await hiyokoHandle(s, 'pause', { email: oe, on: true }, ADM), { error: 'owner' });
  // 外すと記録も消える
  await hiyokoHandle(s, 'member', { email: 'm@example.com', on: false }, ADM, 40);
  l = await hiyokoHandle(s, 'list', {}, OWNER, 41);
  assert.equal(l.minfo['m@example.com'], undefined);
  assert.ok(l.log.some((x) => x.what === 'pause+'));
});

test('招待コード：期限と回数、だれが入ったか', async () => {
  const s = store();
  const o = await hiyokoHandle(s, 'invite', { days: 7, max: 1 }, OWNER, 1000);
  assert.equal(o.inv.max, 1); assert.equal(o.inv.exp, 1000 + 7 * 86400000); assert.equal(o.inv.open, true);
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: o.invite, name: 'A' }, { email: 'a@example.com' }, 2000), { ok: true, name: 'A' });
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: o.invite, name: 'B' }, { email: 'b@example.com' }, 3000), { error: 'closed' });
  const l = await hiyokoHandle(s, 'list', {}, OWNER, 4000);
  assert.equal(l.minfo['a@example.com'].via, 'invite'); assert.equal(l.inv.used, 1);
  const p = await hiyokoHandle(s, 'invite', { days: 1 }, OWNER, 0);
  assert.deepEqual(await hiyokoHandle(s, 'join', { code: p.invite, name: 'C' }, { email: 'c@example.com' }, 2 * 86400000), { error: 'closed' });
});

test('共有：閲覧者・編集者・全体の範囲', async () => {
  const s = store();
  const A = { email: 'a@example.com' }, B = { email: 'b@example.com' };
  for (const e of ['a@example.com', 'b@example.com']) await hiyokoHandle(s, 'member', { email: e, on: true }, OWNER);
  await hiyokoHandle(s, 'put', { id: 'mgt', html: '{"x":1}' }, OWNER, 5);
  await hiyokoHandle(s, 'put', { id: 'strategy', html: '<title>s</title>' }, OWNER, 5);
  // 初期：mgt は管理者だけ、strategy は関係者全員
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, A), { error: 'forbidden' });
  assert.equal((await hiyokoHandle(s, 'share_get', { id: 'strategy' }, A)).mine, 'view');
  // 関係者は共有を変えられない
  assert.deepEqual(await hiyokoHandle(s, 'share_set', { id: 'mgt', email: 'a@example.com', role: 'edit' }, A), { error: 'forbidden' });
  // A を編集者に → 読めて上書きできる。B は読めない
  await hiyokoHandle(s, 'share_set', { id: 'mgt', email: 'a@example.com', role: 'edit' }, OWNER);
  assert.equal((await hiyokoHandle(s, 'doc', { id: 'mgt' }, A)).html, '{"x":1}');
  assert.deepEqual(await hiyokoHandle(s, 'put', { id: 'mgt', html: '{"x":2}' }, A, 6), { ok: true, at: 6 });
  assert.deepEqual(await hiyokoHandle(s, 'put', { id: 'strategy', html: 'x' }, A), { error: 'forbidden' });
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, B), { error: 'forbidden' });
  assert.equal((await hiyokoHandle(s, 'share_get', { id: 'mgt' }, A)).people, undefined);
  // 追加した人だけ → strategy を B は読めない
  await hiyokoHandle(s, 'share_set', { id: 'strategy', access: 'people' }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, B), { error: 'forbidden' });
  await hiyokoHandle(s, 'share_set', { id: 'strategy', email: 'b@example.com', role: 'view' }, OWNER);
  assert.equal((await hiyokoHandle(s, 'doc', { id: 'strategy' }, B)).html, '<title>s</title>');
  // 関係者でない人は追加できない、外した関係者は読めない
  assert.deepEqual(await hiyokoHandle(s, 'share_set', { id: 'strategy', email: 'z@example.com', role: 'view' }, OWNER), { error: 'not_member' });
  await hiyokoHandle(s, 'member', { email: 'b@example.com', on: false }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'strategy' }, B), { error: 'forbidden' });
  // 外す
  await hiyokoHandle(s, 'share_set', { id: 'mgt', email: 'a@example.com', role: '' }, OWNER);
  assert.deepEqual(await hiyokoHandle(s, 'doc', { id: 'mgt' }, A), { error: 'forbidden' });
});
