import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

const server = app.listen(0);
const { port } = server.address();
const BASE_URL = `http://localhost:${port}`;

test.after(() => server.close());

test("POST /api/integrations/webhooks/payment handles idempotency", async () => {
  const payload = {
    eventId: "evt-payout-001",
    eventType: "settlement.completed",
    payload: { claimNumber: "CLM-2026-509" },
  };

  const first = await fetch(`${BASE_URL}/api/integrations/webhooks/payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  assert.equal(first.status, 201);

  const second = await fetch(`${BASE_URL}/api/integrations/webhooks/payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  assert.equal(second.status, 200);
  const body = await second.json();
  assert.equal(body.status, "ignored_duplicate");
});

test("GET /api/integrations/analytics/summary returns summary data", async () => {
  const res = await fetch(`${BASE_URL}/api/integrations/analytics/summary`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(body.data.total_claims >= 1);
});