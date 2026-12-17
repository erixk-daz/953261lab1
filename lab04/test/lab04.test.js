import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { app } from "../app.js";

let server, base;
before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.on("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => { server.closeAllConnections(); server.close(); });

async function ask(method, path, body) {
  const options = { method, signal: AbortSignal.timeout(1500) };
  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  const res = await fetch(base + path, options);
  const text = await res.text();
  if (res.status === 404 && text.includes(`Cannot ${method}`)) assert.fail(`${method} ${path}: no route yet`);
  if (res.status === 500) assert.fail(`${method} ${path}: route crashed: ${text.slice(0, 120)}`);
  let data = text;
  try { data = JSON.parse(text); } catch { /* response is text */ }
  return { status: res.status, type: res.headers.get("content-type") ?? "", data };
}

test("Task 1 public files are served", async () => {
  const page = await ask("GET", "/");
  assert.equal(page.status, 200);
  assert.match(page.type, /text\/html/);
  assert.match((await ask("GET", "/main.js")).type, /javascript/);
});
test("Task 2 shop is returned", async () => {
  const { status, data } = await ask("GET", "/api/shop");
  assert.equal(status, 200);
  assert.equal(data.name, "Kad Café");
});
test("Task 3 full menu and category filter", async () => {
  const all = await ask("GET", "/api/menu");
  assert.equal(all.data.length, 9);
  const drinks = await ask("GET", "/api/menu?category=drink");
  assert.ok(drinks.data.every((item) => item.category === "drink"));
});
test("Task 4 one item and missing item 404", async () => {
  assert.equal((await ask("GET", "/api/menu/F01")).data.name, "Khao Soi");
  const missing = await ask("GET", "/api/menu/X99");
  assert.equal(missing.status, 404);
  assert.equal(missing.data.error, "No menu item with id X99");
});
test("Task 5 order creation and validation", async () => {
  const created = await ask("POST", "/api/orders", { itemId: "D01", qty: 2 });
  assert.equal(created.status, 201);
  assert.deepEqual({ ...created.data, id: undefined }, {
    id: undefined, itemId: "D01", name: "Thai Iced Tea", qty: 2, total: 90,
  });
  for (const body of [{ itemId: "X99", qty: 1 }, { itemId: "D01", qty: 0 }, { itemId: "D01", qty: "two" }]) {
    const bad = await ask("POST", "/api/orders", body);
    assert.equal(bad.status, 400);
    assert.equal(typeof bad.data.error, "string");
  }
});
test("Task 6 lists saved orders", async () => {
  const { data } = await ask("GET", "/api/orders");
  assert.ok(Array.isArray(data));
  assert.ok(data.length > 0);
});
test("Task 7 unknown API path returns JSON 404", async () => {
  const { status, data } = await ask("GET", "/api/pizza");
  assert.equal(status, 404);
  assert.equal(data.error, "No route GET /api/pizza");
});
test("Task 8 DELETE /api/orders/:id (solo)", async () => {
  const created = await ask("POST", "/api/orders", { itemId: "D02", qty: 1 });
  const deleted = await ask("DELETE", `/api/orders/${created.data.id}`);
  assert.equal(deleted.status, 204);
});
test("app.js defines routes only", async () => {
  const code = (await readFile(new URL("../app.js", import.meta.url), "utf8")).replace(/\/\/.*$/gm, "");
  assert.ok(!/\.listen\(/.test(code));
});
