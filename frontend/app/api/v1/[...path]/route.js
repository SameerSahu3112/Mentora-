// Server-side proxy for the Mentora API.
//
// Everything under /api/v1 is forwarded to the FastAPI backend from the
// Next server, so the browser only ever talks to this origin: session cookies
// stay same-origin and no CORS configuration is required on the backend.
//
// Redirects are rewritten to relative paths instead of being followed blindly,
// which keeps the proxy transparent when the backend redirects a path that is
// missing its trailing slash.

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultApiOrigin =
  process.env.NODE_ENV === "production"
    ? "https://mentora-1-gkgq.onrender.com"
    : "http://localhost:8000";

const configured = (process.env.NEXT_PUBLIC_API_URL || defaultApiOrigin).replace(/\/+$/, "");
const API_ORIGIN = configured.endsWith("/api/v1")
  ? configured.slice(0, -"/api/v1".length)
  : configured;

const HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "content-length",
  "content-encoding",
  "host",
]);

async function proxy(request) {
  // Use the raw pathname so trailing slashes survive the hop.
  const { pathname, search } = new URL(request.url);

  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key)) headers.set(key, value);
  });

  const init = {
    method: request.method,
    headers,
    redirect: "manual",
    cache: "no-store",
  };

  if (!["GET", "HEAD"].includes(request.method)) {
    init.body = await request.arrayBuffer();
  }

  let upstream;
  try {
    upstream = await fetch(`${API_ORIGIN}${pathname}${search}`, init);

    // Follow same-origin redirects internally. Next normalises trailing
    // slashes before this handler runs, while FastAPI redirects to the
    // slash-suffixed route, so following here avoids a redirect loop.
    for (let hop = 0; hop < 2; hop += 1) {
      if (!(upstream.status >= 300 && upstream.status < 400)) break;
      if (!["GET", "HEAD"].includes(request.method)) break;

      const location = upstream.headers.get("location");
      if (!location) break;

      const target = new URL(location, API_ORIGIN);
      if (target.origin !== new URL(API_ORIGIN).origin) break;

      upstream = await fetch(target.toString(), init);
    }
  } catch (error) {
    return Response.json(
      { title: "Backend unavailable", detail: "Could not reach the Mentora API." },
      { status: 502 }
    );
  }

  const responseHeaders = new Headers();
  upstream.headers.forEach((value, key) => {
    if (!HOP_BY_HOP.has(key) && key !== "set-cookie") {
      responseHeaders.set(key, value);
    }
  });

  const cookies =
    typeof upstream.headers.getSetCookie === "function"
      ? upstream.headers.getSetCookie()
      : upstream.headers.get("set-cookie")
        ? [upstream.headers.get("set-cookie")]
        : [];
  for (const cookie of cookies) {
    responseHeaders.append("set-cookie", cookie);
  }

  // Make backend redirects same-origin so the browser stays on this proxy.
  if (upstream.status >= 300 && upstream.status < 400) {
    const location = upstream.headers.get("location");
    if (location) {
      try {
        const target = new URL(location, API_ORIGIN);
        responseHeaders.set("location", `${target.pathname}${target.search}`);
      } catch {
        responseHeaders.set("location", location);
      }
    }
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export {
  proxy as GET,
  proxy as POST,
  proxy as PUT,
  proxy as PATCH,
  proxy as DELETE,
  proxy as OPTIONS,
  proxy as HEAD,
};
