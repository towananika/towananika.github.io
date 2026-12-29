import test from "node:test";
import assert from "node:assert/strict";
import { boardRole } from "./board-role.js";
const env = (level, ok = true) => ({ HUB: { fetch: async (u, o) => { assert.equal(o.headers.Authorization, "Bearer t"); return { ok, json: async () => ({ level }) }; } } });
const ask = (e, p) => boardRole(e, p, "Bearer t");
test("REMITECH の役割で、REMITECH と NACHA の鍵の段階が決まる", async () => {
  assert.equal(await ask(env("staff"), "remitech"), "member");
  assert.equal(await ask(env("admin"), "remitech"), "admin");
  assert.equal(await ask(env("admin"), "nacha"), "member");
  assert.equal(await ask(env("staff"), "nacha"), "member");
});
test("役割のない人、ほかのプロジェクト、答えのない時は、鍵を渡さない", async () => {
  assert.equal(await ask(env("general"), "remitech"), "");
  assert.equal(await ask(env("owner"), "remitech"), "");
  for (const p of ["yuyu", "triathlon", "play", ""]) assert.equal(await ask(env("admin"), p), "");
  assert.equal(await ask(env("staff", false), "remitech"), "");
  assert.equal(await ask({}, "remitech"), "");
  assert.equal(await ask({ HUB: { fetch: async () => { throw new Error("x"); } } }, "remitech"), "");
});
