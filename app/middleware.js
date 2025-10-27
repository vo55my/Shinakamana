import { NextResponse } from "next/server";
import crypto from "crypto";

export function middleware(request) {
  // generate nonce per request
  const nonce = crypto.randomBytes(16).toString("base64");

  const cspHeader = `
    default-src 'self';
    img-src 'self' data: https://cdn.myanimelist.net;
    script-src 'self' 'nonce-${nonce}';
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    font-src 'self' https://fonts.gstatic.com;
    connect-src 'self' https://api.jikan.moe;
    object-src 'none';
    frame-ancestors 'none';
    base-uri 'self';
    form-action 'self';
  `
    .replace(/\n/g, "")
    .replace(/\s{2,}/g, " ");

  // attach nonce to downstream request headers (so headers() in server components can read it)
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  // also attach nonce to response headers (helpful for debugging & scanners)
  response.headers.set("x-nonce", nonce);
  // set CSP on the response (ensures browsers and scanners see it)
  response.headers.set("Content-Security-Policy", cspHeader);
  // recommend adding Vary header to be safe
  response.headers.set("Vary", "Accept-Encoding, x-nonce");

  return response;
}

export const config = {
  // matcher should include HTML pages. This is a reasonable matcher:
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
