// 段階（2026-12-08 remitech「一般ユーザー、関係者、管理者、オーナーであり、後者であるほど下の権限を持っている」）
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanConfig, whoIs, meOf, allowWrite, joinInvite, OWNER_UID } from '../worker/board-roles.mjs';

const cfg = cleanConfig({ baseAll: false, roles: [
  { name: 'ジソン', emails: ['a@x.com'], accounts: ['hiyoko|X'], green: true },            // level なし＝管理者（前からの役割）
  { name: '関係者', emails: ['s@x.com'], accounts: ['*'], green: true, level: 'staff' },   // 関係者に付けても押せない
] });
const c = (email, extra = {}) => ({ sub: 'u-' + email, email, email_verified: true, ...extra });
const slot = 'hiyoko|2026-12-08|X|17:00';

test('old roles read as 管理者, new ones keep 関係者', () => {
  assert.equal(cfg.roles[0].level, 'admin');
  assert.equal(cfg.roles[1].level, 'staff');
  assert.equal(cleanConfig({ roles: [{ name: 'x', level: 'boss' }] }).roles[0].level, 'admin');
});

test('each level has everything the level below has', () => {
  const general = whoIs(c('n@x.com'), cfg), staff = whoIs(c('s@x.com'), cfg), admin = whoIs(c('a@x.com'), cfg);
  const owner = whoIs({ sub: OWNER_UID, email_verified: true }, cfg);
  assert.deepEqual([meOf(general).level, meOf(staff).level, meOf(admin).level, meOf(owner).level], ['general', 'staff', 'admin', 'owner']);
  // 関係者以上のページ（組織図など）は役割があれば見られる
  assert.equal(general, null); assert.ok(staff && staff.role); assert.ok(admin && admin.role); assert.ok(owner.owner);
  // 予約管理の丸：関係者は押せない、管理者は付けたものだけ、オーナーは全部
  assert.equal(allowWrite(staff, 's', slot), false);
  assert.equal(allowWrite(staff, 'm', 'skip|' + slot), false);
  assert.equal(allowWrite(admin, 's', slot), true);
  assert.equal(allowWrite(admin, 's', 'nacha|2026-12-08|X|17:00'), false);
  assert.equal(allowWrite(owner, 's', 'nacha|2026-12-08|X|17:00'), true);
  assert.equal(meOf(staff).role.green, false);
});

test('基本の権限を「全部」にしても関係者は押せない', () => {
  const all = { ...cfg, baseAll: true };
  assert.equal(allowWrite(whoIs(c('s@x.com'), all), 's', slot), false);
  assert.equal(allowWrite(whoIs(c('a@x.com'), all), 's', 'nacha|2026-12-08|X|17:00'), true);
});

test('joining by link tells the level', () => {
  const inv = [{ id: 'h', hash: 'a'.repeat(64), role: '関係者', created: 0, exp: Date.now() + 864e5, max: 5, used: 0, joined: [], revokedAt: 0 }];
  const r = joinInvite(cfg, inv, 'a'.repeat(64), c('new@x.com'));
  assert.equal(r.level, 'staff'); assert.ok(r.cfg.roles[1].emails.includes('new@x.com'));
  assert.equal(joinInvite(cfg, inv, 'a'.repeat(64), c('a@x.com')).level, 'admin');
});
