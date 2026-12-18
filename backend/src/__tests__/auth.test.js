import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

const server = app.listen(0);
const { port } = server.address();
const BASE_URL = `http://localhost:${port}`;

test.after(() => server.close());

test("GET /api/auth/me rejects missing token with 401", async () => {
  const res = await fetch(`${BASE_URL}/api/auth/me`);
  assert.equal(res.status, 401);
});

test("POST /api/auth/register -> login -> /me flow works", async () => {
  const email = `tester_${Date.now()}@insurecore.test`;
  const password = "StrongPassword123!";

  const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Test Adjuster",
      email,
      password,
      role: "adjuster",
    }),
  });
  assert.equal(regRes.status, 201);
  const regBody = await regRes.json();
  assert.ok(regBody.token);
  assert.equal(regBody.user.role, "adjuster");

  const dupRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Test Adjuster",
      email,
      password,
      role: "adjuster",
    }),
  });
  assert.equal(dupRes.status, 409);

  const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  assert.equal(loginRes.status, 200);
  const loginBody = await loginRes.json();

  const meRes = await fetch(`${BASE_URL}/api/auth/me`, {
    headers: { Authorization: `Bearer ${loginBody.token}` },
  });
  assert.equal(meRes.status, 200);
  const meBody = await meRes.json();
  assert.equal(meBody.user.email, email);
});