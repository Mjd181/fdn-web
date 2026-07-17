import createIntlMiddleware from "next-intl/middleware";
import NextAuth from "next-auth";
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { authConfig } from "@/lib/auth/config";
import { SECURITY_HEADERS } from "@/lib/api/security";

const intlMiddleware = createIntlMiddleware(routing);
const { auth } = NextAuth(authConfig);

const SESSION_COOKIE = "fdn_admin_session";
const PUBLIC_ADMIN_PATHS = ["/admin/login", "/admin/forgot-password", "/admin/reset-password"];

function getLegacySecret() {
  return new TextEncoder().encode(
    process.env.CMS_SESSION_SECRET ?? "fdn-dev-secret-change-in-production-min-32-chars!!",
  );
}

function applyHeaders(response: NextResponse) {
  Object.entries(SECURITY_HEADERS).forEach(([k, v]) => response.headers.set(k, v));
  return response;
}

async function handleAdminAuth(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_ADMIN_PATHS.some((p) => pathname.startsWith(p));

  const session = await auth();
  if (session?.user) {
    if (isPublic) return NextResponse.redirect(new URL("/admin", request.url));
    return applyHeaders(NextResponse.next());
  }

  const legacyToken = request.cookies.get(SESSION_COOKIE)?.value;
  if (legacyToken) {
    try {
      await jwtVerify(legacyToken, getLegacySecret());
      if (isPublic) return NextResponse.redirect(new URL("/admin", request.url));
      return applyHeaders(NextResponse.next());
    } catch {
      // fall through
    }
  }

  if (isPublic) return applyHeaders(NextResponse.next());
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    const response = NextResponse.next();
    applyHeaders(response);
    if (process.env.NODE_ENV === "production") {
      response.headers.set(
        "Access-Control-Allow-Origin",
        process.env.ALLOWED_ORIGIN ?? "https://fdn.org",
      );
      response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    }
    return response;
  }

  if (pathname.startsWith("/admin")) {
    return handleAdminAuth(request);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/",
    "/(en|ar)/:path*",
    "/admin/:path*",
    "/api/:path*",
  ],
};
