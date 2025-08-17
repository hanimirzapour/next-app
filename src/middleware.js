// middleware.js
import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  const isLoggedIn = req.cookies.get("isLoggedIn")?.value;

  const publicPages = ["/auth"];

  if (!publicPages.includes(pathname) && !isLoggedIn) {
    return NextResponse.redirect(new URL("/auth", req.url));
  }

  if (isLoggedIn && publicPages.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|fonts|images|favicon.ico).*)"],
}
