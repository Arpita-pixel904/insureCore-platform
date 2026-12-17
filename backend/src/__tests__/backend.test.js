import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

const server = app.listen(0);
const { port } = server.address();
const BASE_URL = `http://localhost:${port}`;

test.after(() => server.close());

test("GET /health returns ok", async () => {
  const res = await fetch(`${BASE_URL}/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
});

test("POST /api/quotes creates a quote with riskScore", async () => {
  const res = await fetch(`${BASE_URL}/api/quotes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      applicantName: "Meera Rao",
      product: "Health",
      coverageAmount: 1000000,
    }),
  });
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.ok(body.data.riskScore > 0);
  assert.ok(body.data.estimatedPremium > 0);
});

test("GET /api/policies returns seeded policies", async () => {
  const res = await fetch(`${BASE_URL}/api/policies`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.ok(Array.isArray(body.data) && body.data.length >= 1);
});