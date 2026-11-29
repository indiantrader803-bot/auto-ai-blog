import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  const { pathname, search } = req.nextUrl;

  // Instant 200 OK ads.txt delivery for Google AdSense verification across all subdomains & root
  if (pathname === "/ads.txt") {
    return new NextResponse("google.com, pub-9768860457233655, DIRECT, f08c47fec0942fa0\n", {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    });
  }

  // Instant 200 OK BingSiteAuth.xml delivery for Bing Webmaster Tools verification
  if (pathname === "/BingSiteAuth.xml") {
    return new NextResponse('<?xml version="1.0"?>\n<users>\n\t<user>79328ACF010CF94BBE0BA125939AA19B</user>\n</users>\n', {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    });
  }

  // 1. Permanent 301 Canonical Redirect for www.thesmartmag.com -> https://thesmartmag.com
  if (host.startsWith("www.thesmartmag.com")) {
    const targetUrl = new URL(`https://thesmartmag.com${pathname}${search}`);
    return NextResponse.redirect(targetUrl, 301);
  }

  // 2. 301 Permanent Redirect all *.onrender.com traffic to official https://thesmartmag.com
  if (host.includes("onrender.com") && !pathname.startsWith("/api/health")) {
    const targetUrl = new URL(`https://thesmartmag.com${pathname}${search}`);
    return NextResponse.redirect(targetUrl, 301);
  }

  // =========================================================================
  // SUBDOMAIN REWRITES: Transparently serve vertical routes on subdomains
  // =========================================================================

  // 3. blog.thesmartmag.com -> Serves /blog exclusively (URL stays blog.thesmartmag.com)
  if (host.startsWith("blog.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      // If user accesses /category/*, /author/*, /tag/*, /search, or /vip/* on blog subdomain, serve them directly without prepending /blog
      if (
        pathname.startsWith("/category") ||
        pathname.startsWith("/author") ||
        pathname.startsWith("/tag") ||
        pathname.startsWith("/search") ||
        pathname.startsWith("/vip") ||
        pathname.startsWith("/login") ||
        pathname.startsWith("/register")
      ) {
        return NextResponse.rewrite(new URL(pathname + search, req.url));
      }
      const rewrittenPath = pathname === "/" ? "/blog" : pathname.startsWith("/blog") ? pathname : `/blog${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 4. store.thesmartmag.com -> Serves /store exclusively (URL stays store.thesmartmag.com)
  if (host.startsWith("store.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      const rewrittenPath = pathname === "/" ? "/store" : pathname.startsWith("/store") ? pathname : `/store${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 5. travel.thesmartmag.com -> Serves /travel exclusively (URL stays travel.thesmartmag.com)
  if (host.startsWith("travel.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      const rewrittenPath = pathname === "/" ? "/travel" : pathname.startsWith("/travel") ? pathname : `/travel${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 6. trade.thesmartmag.com -> Serves /trade exclusively (URL stays trade.thesmartmag.com)
  if (host.startsWith("trade.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      const rewrittenPath = pathname === "/" ? "/trade" : pathname.startsWith("/trade") ? pathname : `/trade${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 7. tools.thesmartmag.com & app.thesmartmag.com -> Serves SmartMag AI Hub exclusively
  if (host.startsWith("tools.") || host.startsWith("app.") || host.startsWith("hub.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      const rewrittenPath = pathname === "/" ? "/hub" : pathname.startsWith("/hub") ? pathname : `/hub${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 7. business.thesmartmag.com -> Serves /business exclusively (URL stays business.thesmartmag.com)
  if (host.startsWith("business.")) {
    if (!pathname.startsWith("/api") && !pathname.startsWith("/_next") && !pathname.includes(".")) {
      const rewrittenPath = pathname === "/" ? "/business" : pathname.startsWith("/business") ? pathname : `/business${pathname}`;
      return NextResponse.rewrite(new URL(rewrittenPath + search, req.url));
    }
  }

  // 8. Clean 301 Redirects for Legacy / Removed Routes to prevent 404s
  if (pathname === "/best-prop-firms" || pathname.startsWith("/reviews/") || pathname === "/tools") {
    return NextResponse.redirect(new URL(`https://thesmartmag.com/best-ai-tools`, req.url), 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
