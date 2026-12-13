import test from "node:test";
import assert from "node:assert/strict";
import { cityHandle, CITY_MAX } from "./play-city.js";
function mem() { const m = new Map(); return { get: async k => m.get(k), put: async (k, v) => { m.set(k, v); } }; }
test("put → get で同じ町が返る", async () => {
  const s = mem();
  assert.deepEqual(await cityHandle(s, "get"), { s: null });
  const r = await cityHandle(s, "put", { s: '{"v":1}' }, 5);
  assert.deepEqual(r, { ok: true, at: 5 });
  assert.deepEqual(await cityHandle(s, "get"), { s: '{"v":1}', at: 5 });
});
test("こわれた中身・大きすぎ・知らない動きは断る", async () => {
  const s = mem();
  assert.equal((await cityHandle(s, "put", { s: "{bad" })).error, "bad");
  assert.equal((await cityHandle(s, "put", { s: '"' + "a".repeat(CITY_MAX) + '"' })).error, "too_big");
  assert.equal((await cityHandle(s, "wipe")).error, "bad");
});
