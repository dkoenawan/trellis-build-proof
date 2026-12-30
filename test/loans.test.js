import { test } from "node:test";
import assert from "node:assert/strict";
import { memoryStore } from "../src/adapters/memory-store.js";
import { server } from "../src/adapters/http.js";

async function app(t) {
  const running = server(memoryStore([
    { id: "drill", name: "Cordless drill" },
    { id: "ladder", name: "Step ladder" },
    { id: "saw", name: "Hand saw" },
  ]), () => new Date("2026-03-01T00:00:00Z"));
  await new Promise((done) => running.listen(0, done));
  t.after(() => running.close());
  const url = `http://localhost:${running.address().port}`;
  const lend = (body) => fetch(`${url}/loans`, { method: "POST", body: JSON.stringify(body) });
  lend.loansOf = (memberId) => fetch(`${url}/members/${memberId}/loans`);
  return lend;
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

test("a member with two tools out is refused a third, and nothing is lent", async (t) => {
  const lend = await app(t);
  assert.equal((await lend({ toolId: "drill", memberId: "sam" })).status, 201);
  assert.equal((await lend({ toolId: "ladder", memberId: "sam" })).status, 201);
  const refused = await lend({ toolId: "saw", memberId: "sam" });
  assert.equal(refused.status, 409);
  assert.deepEqual(await refused.json(), { error: "sam already has 2 tools out, so Hand saw was not lent" });
  assert.equal((await lend({ toolId: "saw", memberId: "alex" })).status, 201);
});

test("a member's open loans are listed with their due dates", async (t) => {
  const lend = await app(t);
  await lend({ toolId: "drill", memberId: "sam" });
  await lend({ toolId: "ladder", memberId: "alex" });
  const res = await lend.loansOf("sam");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), [{ toolId: "drill", memberId: "sam", due: "2026-03-08" }]);
});

test("a member with nothing out gets an empty list", async (t) => {
  const lend = await app(t);
  const res = await lend.loansOf("sam");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), []);
});

test("a loan without a member's name as text is refused", async (t) => {
  const lend = await app(t);
  for (const memberId of [["sam"], 5, "", undefined]) {
    assert.equal((await lend({ toolId: "drill", memberId })).status, 400);
  }
  assert.equal((await lend({ toolId: "drill", memberId: "sam" })).status, 201);
});

test("a member whose name has a space sees what they have out", async (t) => {
  const lend = await app(t);
  await lend({ toolId: "drill", memberId: "Sam Lee" });
  const res = await lend.loansOf("Sam%20Lee");
  assert.deepEqual(await res.json(), [{ toolId: "drill", memberId: "Sam Lee", due: "2026-03-08" }]);
});
