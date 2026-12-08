// 共有リンク（board-roles.mjs の makeInvite / joinInvite / cleanInvites）。2026-12-08
import test from 'node:test';
import assert from 'node:assert/strict';
import { makeInvite, joinInvite, cleanInvites, inviteView, cleanConfig, whoIs, OWNER_UID } from '../worker/board-roles.mjs';

const H = 'a'.repeat(64), H2 = 'b'.repeat(64), NOW = Date.UTC(2026, 11, 8);
const cfg = cleanConfig({ roles: [{ name: '関係者', emails: [], accounts: [] }, { name: 'ジソン', emails: ['j@example.com'], accounts: ['*'], green: true }] });
const who = (email, ok = true, sub = 'u1') => ({ sub, email, email_verified: ok });

test('make: role must exist, days and uses from the fixed choices', () => {
  assert.equal(makeInvite({ role: 'ない', days: 7, uses: 5 }, cfg, H, NOW).error, 'role');
  assert.equal(makeInvite({ role: '関係者', days: 3, uses: 5 }, cfg, H, NOW).error, 'bad');
  assert.equal(makeInvite({ role: '関係者', days: 7, uses: 999 }, cfg, H, NOW).error, 'bad');
  const v = makeInvite({ role: '関係者', days: 7, uses: 5 }, cfg, H, NOW).invite;
  assert.equal(v.exp, NOW + 7 * 864e5); assert.equal(v.max, 5); assert.equal(v.id, H.slice(0, 10));
  assert.equal('hash' in inviteView(v, NOW), false);
});

test('join adds the verified email to the role, counts the use, and gives the role', () => {
  const inv = [makeInvite({ role: '関係者', days: 7, uses: 1 }, cfg, H, NOW).invite];
  const r = joinInvite(cfg, inv, H, who('New@Example.com'), NOW + 1000);
  assert.equal(r.error, undefined); assert.equal(r.role, '関係者');
  assert.deepEqual(r.cfg.roles[0].emails, ['new@example.com']);
  assert.equal(r.invites[0].used, 1); assert.equal(r.invites[0].joined[0].email, 'new@example.com');
  assert.equal(whoIs(who('new@example.com'), r.cfg).role.name, '関係者');
  // 1人用なので次の人は入れない
  assert.equal(joinInvite(r.cfg, r.invites, H, who('other@example.com', true, 'u2'), NOW + 2000).error, 'full');
});

test('join refuses unverified mail, wrong link, expired and revoked links; owner is not added', () => {
  const inv = [makeInvite({ role: '関係者', days: 1, uses: 5 }, cfg, H, NOW).invite];
  assert.equal(joinInvite(cfg, inv, H, who('x@example.com', false), NOW).error, 'verify');
  assert.equal(joinInvite(cfg, inv, H2, who('x@example.com'), NOW).error, 'invalid');
  assert.equal(joinInvite(cfg, inv, H, who('x@example.com'), NOW + 2 * 864e5).error, 'expired');
  assert.equal(joinInvite(cfg, [{ ...inv[0], revokedAt: NOW }], H, who('x@example.com'), NOW).error, 'revoked');
  assert.equal(joinInvite(cfg, inv, H, who('o@example.com', true, OWNER_UID), NOW).error, 'owner');
  assert.equal(joinInvite(cfg, inv, H, null, NOW).error, 'login');
});

test('someone already in a role keeps that role and does not use up the link', () => {
  const inv = [makeInvite({ role: '関係者', days: 7, uses: 1 }, cfg, H, NOW).invite];
  const r = joinInvite(cfg, inv, H, who('j@example.com'), NOW);
  assert.equal(r.already, true); assert.equal(r.role, 'ジソン'); assert.equal(r.invites[0].used, 0);
});

test('old links are cleaned 30 days after they end', () => {
  const v = makeInvite({ role: '関係者', days: 1, uses: 1 }, cfg, H, NOW).invite;
  assert.equal(cleanInvites([v], NOW + 10 * 864e5).length, 1);
  assert.equal(cleanInvites([v], NOW + 40 * 864e5).length, 0);
  assert.equal(cleanInvites([{ hash: 'x' }], NOW).length, 0);
});
