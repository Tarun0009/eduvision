import test from "node:test";
import assert from "node:assert/strict";
import { notificationPayload, processNotification } from "./notification.mjs";

const lead = { name: "Test <person>\nInjected header", email: "learner@example.com", phone: "+12025550123", goal: "Study abroad", country: "Canada", interest: "Design" };
const config = { apiKey: "test-only", inbox: "team@agency.edu", sender: "website@agency.edu" };
const create = (overrides = {}) => ({ id: "test-lead", lead, createdAt: 1000, now: 2000, config, writeStatus: async () => {}, ...overrides });

test("notification uses a fixed team recipient, plain text and stable subject", () => {
  const payload = notificationPayload("test", lead, config);
  assert.deepEqual(payload.to, [config.inbox]); assert.equal(payload.subject, "New EduVision website enquiry");
  assert.equal(payload.html, undefined); assert.ok(payload.text.includes("Test <person> Injected header"));
  assert.throws(() => notificationPayload("test", lead, { ...config, inbox: "enquiries@example.com" }));
});
test("delivery retries reuse the same idempotency key and record provider success", async () => {
  const requests = []; const states = [];
  const args = create({ writeStatus: async (value) => states.push(value), fetchImpl: async (_url, request) => { requests.push(request); return { ok: true, json: async () => ({ id: "message-1" }) }; } });
  await processNotification(args); await processNotification(args);
  assert.equal(requests[0].headers["Idempotency-Key"], requests[1].headers["Idempotency-Key"]);
  assert.equal(requests[0].body, requests[1].body); assert.equal(states[0].notificationStatus, "sent");
});
test("visitor messages retain paragraphs and the full allowed length in plain-text alerts", () => {
  const message = "My study plans\n<script>not HTML</script>\n" + "a".repeat(1900);
  const payload = notificationPayload("message-test", { ...lead, message }, config);
  assert.ok(payload.text.includes("Message:\n" + message));
  assert.equal(payload.html, undefined);
  assert.equal(payload.subject, "New EduVision website enquiry");
  assert.deepEqual(payload.to, [config.inbox]);
  const oversized = notificationPayload("message-test", { ...lead, message: "z".repeat(2001) }, config);
  assert.ok(oversized.text.includes("z".repeat(2000)));
  assert.ok(!oversized.text.includes("z".repeat(2001)));
  assert.ok(!notificationPayload("old-enquiry", lead, config).text.includes("Message:"));
});
test("saved success, demos, placeholders and expired events never send mail", async () => {
  let calls = 0; const states = [];
  for (const overrides of [{ previousStatus: "sent" }, { config: { demo: true } }, { config: { ...config, inbox: "enquiries@example.com" } }, { now: 24 * 60 * 60 * 1000 }]) {
    await processNotification(create({ ...overrides, fetchImpl: async () => { calls++; }, writeStatus: async (value) => states.push(value.notificationStatus) }));
  }
  assert.equal(calls, 0); assert.deepEqual(states, ["demo", "not_configured", "expired"]);
});
test("transient failures retry but permanent provider errors are recorded without retrying", async () => {
  const states = [];
  await assert.rejects(processNotification(create({ fetchImpl: async () => ({ ok: false, status: 503 }), writeStatus: async (value) => states.push(value.notificationStatus) })));
  await processNotification(create({ fetchImpl: async () => ({ ok: false, status: 422 }), writeStatus: async (value) => states.push(value.notificationStatus) }));
  assert.deepEqual(states, ["retrying", "failed"]);
});
