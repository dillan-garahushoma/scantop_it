import test from "node:test";
import assert from "node:assert/strict";
import {
  consumeCallback,
  createAccountApi,
  validatePasswords,
} from "../src/commerce/account.js";
import {
  canOrder,
  cartLines,
  orderPayload,
  paynowUrl,
} from "../src/commerce/checkout-model.js";

test("recovery credentials never become a normal login or persist in storage", () => {
  const saved = new Map([["scantop-staff", "prior-session"]]);
  const storage = { removeItem: (k) => saved.delete(k) };
  const history = { replaceState: (_, __, url) => assert.equal(url, "/admin") };
  const result = consumeCallback(
    { hash: "#type=recovery&access_token=reset", pathname: "/admin" },
    history,
    storage,
  );
  assert.deepEqual(result, { recovery: "reset" });
  assert.equal(saved.size, 0);
});
test("password reset uses recovery verification and the verified token", async () => {
  const calls = [];
  const api = createAccountApi(
    (...args) => calls.push(args),
    "https://scantop-it.pages.dev/admin",
  );
  await api.recover("demo@example.invalid");
  await api.verify("demo@example.invalid", "00123456");
  assert.throws(() => api.update("", "fake password"));
  await api.update("verified-test-token", "new test password");
  assert.ok(
    calls[0][0].endsWith(
      encodeURIComponent("https://scantop-it.pages.dev/admin"),
    ),
  );
  assert.deepEqual(calls[1][1], {
    email: "demo@example.invalid",
    type: "recovery",
    token: "00123456",
  });
  assert.deepEqual(calls[2].slice(2), [
    "verified-test-token",
    undefined,
    "PUT",
  ]);
  assert.ok(validatePasswords("short", "short"));
  assert.ok(validatePasswords("long enough example", "different"));
  assert.equal(
    validatePasswords("long enough example", "long enough example"),
    "",
  );
});
const sample = { available: true, sell: true, usd: 2500, zig: 79990 };
const rows = cartLines([{ id: "s1", n: 2 }], () => sample, "ZiG");
const buyer = {
  name: " Customer ",
  email: "demo@example.invalid",
  phone: "000000000",
  cvv: "ignore",
};
test("checkout sends integer currency units and no card fields", () => {
  const p = orderPayload(buyer, "ZiG", "offline", rows, []);
  assert.deepEqual(p.items, [{ id: "s1", n: 2, price: 79990 }]);
  assert.equal(p.name, "Customer");
  assert.ok(!("cvv" in p));
  assert.throws(() => orderPayload(buyer, "ZiG", "online", rows, ["USD"]));
  assert.equal(
    orderPayload(buyer, "ZiG", "online", rows, ["ZiG"]).method,
    "online",
  );
});
test("invalid quantities, missing stock and oversized baskets block checkout", () => {
  for (const n of [0, 1.2, "", -1, 1000])
    assert.equal(canOrder([{ ...rows[0], n }]), false);
  assert.equal(
    canOrder([{ ...rows[0], p: { ...sample, available: false } }]),
    false,
  );
  assert.equal(canOrder(Array(41).fill(rows[0])), false);
  assert.equal(canOrder([]), false);
});
test("only secure provider URLs can receive the customer", () => {
  assert.equal(
    paynowUrl("https://www.paynow.co.zw/test"),
    "https://www.paynow.co.zw/test",
  );
  for (const bad of [
    "http://www.paynow.co.zw",
    "https://other.example",
    "https://user@www.paynow.co.zw",
  ])
    assert.throws(() => paynowUrl(bad));
});
