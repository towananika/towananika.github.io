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

test('stages: same form while learning, a little change after 2 correct, all forms after 4', () => {
  const ctx = { items: bank.items, pool: bank.pool }, it = bank.items.find(x => x.k === 'mc');
  assert.equal(G.stage(null), 0); assert.equal(G.stage({ ok: 2 }), 1); assert.equal(G.stage({ ok: 4 }), 2);
  for (let s = 1; s < 30; s++) assert.equal(G.make(it, ctx, rng(s), '4択', 0).f, '4択');
  const s1 = new Set(); for (let s = 1; s < 30; s++) s1.add(G.make(it, ctx, rng(s), null, 1).f);
  assert.deepEqual([...s1].sort(), ['4択', '○×'].sort());
  const s2 = new Set(); for (let s = 1; s < 60; s++) s2.add(G.make(it, ctx, rng(s), null, 2).f);
  assert.ok(s2.has('ない'));
  const c = G.CALC[0], a = G.make(c, {}, rng(1), null, 0), b = G.make(c, {}, rng(9), null, 0);
  assert.equal(a.q, b.q, 'calc numbers stay the same while learning');
});

test('a repeated question in the same set is not recorded twice', () => {
  const st = G.record(null, [{ id: 'x:1', f: '4択', right: false }, { id: 'x:1', f: '4択', right: true, rep: true }], 'all', Date.now());
  assert.equal(st.it['x:1'].n, 1); assert.equal(st.it['x:1'].ok, 0); assert.equal(st.log[0].r.length, 1);
});
