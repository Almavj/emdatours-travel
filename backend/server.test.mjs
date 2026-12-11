import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { after, before, test } from "node:test";
import { createServer } from "./server.mjs";

const server = createServer({
  EMDA_ADMIN_EMAIL: "studio@example.com",
  EMDA_ADMIN_PASSWORD: "correct-horse-battery",
  EMDA_SESSION_SECRET: "test-session-secret-with-sufficient-length"
});

let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("health endpoint reports the backend service", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, service: "emda-api" });
});

test("admin login issues a signed session only for configured credentials", async () => {
  const response = await fetch(`${baseUrl}/api/admin-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "studio@example.com", password: "correct-horse-battery" })
  });
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.expiresIn, 8 * 60 * 60);
  assert.match(body.token, /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
  const [payload, signature] = body.token.split(".");
  assert.equal(
    signature,
    createHmac("sha256", "test-session-secret-with-sufficient-length").update(payload).digest("base64url")
  );
  const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  assert.equal(session.sub, "studio@example.com");
  assert.equal(session.exp - session.iat, 8 * 60 * 60);
});

test("admin login rejects invalid credentials", async () => {
  const response = await fetch(`${baseUrl}/api/admin-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "studio@example.com", password: "incorrect" })
  });

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { ok: false, error: "Invalid studio credentials." });
});

test("admin login rejects malformed JSON", async () => {
  const response = await fetch(`${baseUrl}/api/admin-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{"
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { ok: false, error: "Request body must be valid JSON." });
});
