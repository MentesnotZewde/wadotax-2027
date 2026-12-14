import { NextResponse } from "next/server";
import { englishPath, localPath } from "./i18n/routes";

export function proxy(request) {
  const url = request.nextUrl.clone();
  const path = url.pathname;
  const base = englishPath(path);
  if (path === "/" && request.cookies.get("WADO_LANGUAGE")?.value === "fr") {
    url.pathname = "/fr";
    const response = NextResponse.redirect(url);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  const locale = path === localPath(base, "fr") || path.startsWith("/fr/") ? "fr" : "en";
  const canonical = localPath(base, locale);
  if (path !== canonical) {
    url.pathname = canonical;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
