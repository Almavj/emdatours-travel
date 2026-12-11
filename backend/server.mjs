import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { createServer as createHttpServer } from "node:http";
import { pathToFileURL } from "node:url";

const SESSION_DURATION_SECONDS = 60 * 60 * 8;
const MAX_BODY_BYTES = 10 * 1024;

function json(response, status, body) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify(body));
}

function constantTimeEqual(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function createSessionToken(email, secret, now = Math.floor(Date.now() / 1000)) {
  const payload = Buffer.from(JSON.stringify({
    sub: email,
    iat: now,
    exp: now + SESSION_DURATION_SECONDS
  })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      return { error: "Request body is too large.", status: 413 };
    }
    chunks.push(chunk);
  }

  try {
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return { error: "A JSON object is required.", status: 400 };
    }
    return { body };
  } catch {
    return { error: "Request body must be valid JSON.", status: 400 };
  }
}

export function createServer(environment = process.env) {
  return createHttpServer(async (request, response) => {
    const pathname = new URL(request.url ?? "/", "http://localhost").pathname;

    if (pathname === "/health") {
      if (request.method !== "GET") {
        response.setHeader("Allow", "GET");
        return json(response, 405, { ok: false, error: "Method not allowed." });
      }
      return json(response, 200, { ok: true, service: "emda-api" });
    }

    if (pathname !== "/api/admin-login") {
      return json(response, 404, { ok: false, error: "Not found." });
    }
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return json(response, 405, { ok: false, error: "Method not allowed." });
    }

    const { body, error, status } = await readJsonBody(request);
    if (error) {
      return json(response, status, { ok: false, error });
    }

    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";
    const validEmail = environment.EMDA_ADMIN_EMAIL;
    const validPassword = environment.EMDA_ADMIN_PASSWORD;
    const sessionSecret = environment.EMDA_SESSION_SECRET;

    if (!validEmail || !validPassword || !sessionSecret) {
      return json(response, 503, { ok: false, error: "The login service is not configured." });
    }
    const emailMatches = constantTimeEqual(email, validEmail);
    const passwordMatches = constantTimeEqual(password, validPassword);
    if (!emailMatches || !passwordMatches) {
      return json(response, 401, { ok: false, error: "Invalid studio credentials." });
    }

    return json(response, 200, {
      ok: true,
      token: createSessionToken(email, sessionSecret),
      expiresIn: SESSION_DURATION_SECONDS
    });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }

  createServer().listen(port, "0.0.0.0", () => {
    console.log(`Emda API listening on port ${port}`);
  });
}
