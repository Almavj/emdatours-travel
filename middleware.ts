import { NextRequest, NextResponse } from "next/server";

const SESSION_DURATION_SECONDS = 60 * 60 * 8;

function decodeBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function hasValidSession(token: string | undefined) {
  const secret = process.env.EMDA_SESSION_SECRET;
  if (!token || !secret || token.length > 4096) return false;

  const [payload, encodedSignature, ...extra] = token.split(".");
  if (!payload || !encodedSignature || extra.length > 0) return false;

  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const verified = await crypto.subtle.verify(
      "HMAC",
      key,
      decodeBase64Url(encodedSignature),
      new TextEncoder().encode(payload)
    );
    if (!verified) return false;

    const session: unknown = JSON.parse(new TextDecoder().decode(decodeBase64Url(payload)));
    if (!session || typeof session !== "object") return false;

    const { sub, iat, exp } = session as { sub?: unknown; iat?: unknown; exp?: unknown };
    const now = Math.floor(Date.now() / 1000);
    return typeof sub === "string"
      && sub.length > 0
      && typeof iat === "number"
      && typeof exp === "number"
      && iat <= now
      && exp > now
      && exp - iat === SESSION_DURATION_SECONDS;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/emda-studio-control") || pathname === "/emda-studio-control/login") {
    return NextResponse.next();
  }

  const session = request.cookies.get("emda_admin_session")?.value;
  if (!(await hasValidSession(session))) {
    const loginUrl = new URL("/emda-studio-control/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/emda-studio-control/:path*"]
};
