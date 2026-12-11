import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !("email" in body) || !("password" in body)) {
    return NextResponse.json({ ok: false, error: "Email and password are required." }, { status: 400 });
  }

  const backendUrl = process.env.BACKEND_API_URL;
  if (!backendUrl) {
    return NextResponse.json({ ok: false, error: "Login service is not configured." }, { status: 503 });
  }

  let backendResponse: Response;
  try {
    backendResponse = await fetch(`${backendUrl.replace(/\/+$/, "")}/api/admin-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store"
    });
  } catch (error) {
    console.error("Could not reach the Render login service:", error);
    return NextResponse.json({ ok: false, error: "Login service is temporarily unavailable." }, { status: 502 });
  }

  let result: { ok?: boolean; error?: string; token?: string; expiresIn?: number };
  try {
    result = await backendResponse.json();
  } catch {
    console.error("The Render login service returned invalid JSON.");
    return NextResponse.json({ ok: false, error: "Login service returned an invalid response." }, { status: 502 });
  }

  if (!backendResponse.ok) {
    return NextResponse.json(
      { ok: false, error: result.error || "Unable to sign in." },
      { status: backendResponse.status }
    );
  }
  if (typeof result.token !== "string" || result.expiresIn !== 60 * 60 * 8) {
    console.error("The Render login service returned an invalid session.");
    return NextResponse.json({ ok: false, error: "Login service returned an invalid session." }, { status: 502 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set("emda_admin_session", result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: result.expiresIn
  });
  return response;
}
