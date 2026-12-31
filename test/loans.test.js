import { test } from "node:test";
import assert from "node:assert/strict";
import { memoryStore } from "../src/adapters/memory-store.js";
import { server } from "../src/adapters/http.js";

async function app(t) {
  const running = server(memoryStore([{ id: "drill", name: "Cordless drill" }]), () => new Date("2026-03-01T00:00:00Z"));
  await new Promise((done) => running.listen(0, done));
  t.after(() => running.close());
  const url = `http://localhost:${running.address().port}`;
  return (body) => fetch(`${url}/loans`, { method: "POST", body: JSON.stringify(body) });
}

test("a member borrows a tool for seven days", async (t) => {
  const lend = await app(t);
  const res = await lend({ toolId: "drill", memberId: "sam" });
  assert.equal(res.status, 201);
  assert.equal((await res.json()).due, "2026-03-08");
});

test("a tool that is out cannot be borrowed again", async (t) => {
  const lend = await app(t);
  await lend({ toolId: "drill", memberId: "sam" });
  assert.equal((await lend({ toolId: "drill", memberId: "alex" })).status, 409);
});

test("a loan with no member is refused, and nothing is lent", async (t) => {
  const lend = await app(t);
  assert.equal((await lend({ toolId: "drill" })).status, 400);
  assert.equal((await lend({ toolId: "drill", memberId: "sam" })).status, 201);
});
