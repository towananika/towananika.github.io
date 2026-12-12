const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const G = require('../gen.js');
const { build } = require('../gen-bank.cjs');
const bank = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'gen-bank.json'), 'utf8'));
function rng(seed) { return () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }

test('gen-bank.json is up to date with notes (run: node study/gen-bank.cjs)', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(build())), bank);
});

test('every item makes a valid question in every form, with the right answer among the choices', () => {
  const r = rng(7), ctx = { items: bank.items, pool: bank.pool };
  bank.items.concat(G.CALC).forEach(it => {
    const fs = G.forms(it, ctx);
    fs.forEach((f, fi) => {
      for (let k = 0; k < 4; k++) {
        let first = true; const pin = () => first ? (first = false, (fi + 0.5) / fs.length) : r();
        const Q = G.make(it, ctx, pin, null);
        assert.ok(Q.f === f || (f === '○×' && Q.f === '選ぶ'), it.i + ' form ' + f + ' got ' + Q.f);
        [Q].forEach(q => {
          assert.ok(q.q, it.i + ' has a prompt');
          if (q.write != null) assert.ok(String(q.write).length, it.i);
          else {
            assert.ok(q.ch.length >= 2, it.i + ' ' + q.f + ' choices');
            assert.ok(q.ok >= 0 && q.ok < q.ch.length, it.i + ' ' + q.f + ' answer index');
            assert.equal(new Set(q.ch).size, q.ch.length, it.i + ' ' + q.f + ' unique choices ' + q.ch.join('/'));
          }
        });
      }
    });
  });
});

test('the form changes from the last time when another form exists', () => {
  const ctx = { items: bank.items, pool: bank.pool }, it = bank.items.find(x => x.k === 'mc');
  for (let s = 1; s < 30; s++) assert.notEqual(G.make(it, ctx, rng(s), '4択').f, '4択');
});

test('calc questions change their numbers and the answer follows', () => {
  const c = G.CALC.find(x => x.i === 'calc:m-r'), seen = new Set(), r = rng(3);
  for (let k = 0; k < 20; k++) { const Q = G.make(c, {}, r, '書く'); seen.add(Q.q); assert.equal(Q.ch[Q.ok], Q.a); }
  assert.ok(seen.size > 2);
});

test('misses come back after 1, then 3, then 7 days, then are learned', () => {
  const D = G.DAY, t0 = new Date(2026, 11, 12, 21).getTime(), day0 = new Date(2026, 11, 12).getTime();
  let r = G.answer(null, false, t0, '4択');
  assert.equal(r.box, 1); assert.equal(r.due, day0 + D);
  r = G.answer(r, true, t0 + 3600e3, '○×'); assert.equal(r.box, 1, 'early correct does not advance');
  r = G.answer(r, true, day0 + D + 9 * 3600e3, '○×'); assert.equal(r.box, 2); assert.equal(r.due, day0 + 4 * D);
  r = G.answer(r, true, day0 + 4 * D + 1, '4択'); assert.equal(r.box, 3); assert.equal(r.due, day0 + 11 * D);
  r = G.answer(r, true, day0 + 11 * D + 1, '書く'); assert.equal(r.box, 0);
  r = G.answer(r, false, day0 + 12 * D, '4択'); assert.equal(r.box, 1);
});

test('due misses are asked first, within the chosen course', () => {
  const now = Date.now(), it = bank.items.find(x => G.course(x.l) === 'money'), other = bank.items.find(x => G.course(x.l) === 'macro');
  const st = { it: { [it.i]: { n: 1, ok: 0, box: 1, due: now - 1 }, [other.i]: { n: 1, ok: 0, box: 1, due: now - 1 } } };
  const set = G.pickSet(bank, st, 'money', 10, now, rng(5));
  assert.equal(set.due, 1); assert.ok(set.items.some(x => x.i === it.i)); assert.ok(!set.items.some(x => x.i === other.i));
  assert.equal(set.items.length, 10); assert.ok(set.items.every(x => G.course(x.l) === 'money'));
});

test('typed answers ignore width, spaces and punctuation', () => {
  assert.ok(G.check({ write: '流動性のわな' }, ' 流動性の罠。'));
  assert.ok(G.check({ write: '10', num: true }, '１０'));
  assert.ok(!G.check({ write: '恒常所得' }, '所得'));
});
