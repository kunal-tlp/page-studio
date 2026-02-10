import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const role = request.cookies.get("role")?.value;
    const path = request.nextUrl.pathname;

    if (path.startsWith("/studio")) {
        if (!role || (role !== "editor" && role !== "publisher")) {
            const url = request.nextUrl.clone();
            url.pathname = "/login";
            return NextResponse.redirect(url);
        }
    }

    if (path.startsWith("/api/publish")) {
        if (!role || role !== "publisher") {
            return new NextResponse(JSON.stringify({ error: "Unauthorized" }), { status: 403, headers: { 'content-type': 'application/json' } });
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/studio/:path*", "/api/publish/:path*"],
};
