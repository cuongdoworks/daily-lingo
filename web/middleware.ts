import { NextRequest, NextResponse } from "next/server";
import { ROUTES } from "@/constants/routes";
import { AUTH_COOKIE_NAME } from "@/constants/auth";

const protectedPaths = ["/dashboard"];
const authPaths = ["/login"];

export function middleware(req: NextRequest) {
  const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;
  const { pathname } = req.nextUrl;

  const isProtected = protectedPaths.some((p) => pathname.startsWith(p));
  const isAuthPage = authPaths.some((p) => pathname.startsWith(p));

  if (isProtected && !token) {
    return NextResponse.redirect(new URL(ROUTES.LOGIN, req.url));
  }

  if (isAuthPage && token) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
