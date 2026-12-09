const SECURITY_HEADERS = {
  "cache-control": "private, no-store",
  "cdn-cache-control": "no-store",
  "cloudflare-cdn-cache-control": "no-store",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
} as const;

export function htmlHeaders(): Headers {
  return new Headers({
    ...SECURITY_HEADERS,
    "content-type": "text/html; charset=utf-8",
    "x-robots-tag": "noindex, nofollow",
  });
}

export function textHeaders(contentType: string, robots = false): Headers {
  const headers = new Headers({
    ...SECURITY_HEADERS,
    "content-type": contentType,
  });

  if (robots) {
    headers.set("x-robots-tag", "noindex, nofollow");
  }

  return headers;
}

export function imageHeaders(contentType: string): Headers {
  return new Headers({
    "cache-control": "private, no-store",
    "cdn-cache-control": "no-store",
    "cloudflare-cdn-cache-control": "no-store",
    "content-type": contentType,
    "content-disposition": "inline",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-content-type-options": "nosniff",
    "x-robots-tag": "noindex, nofollow",
  });
}

export function htmlResponse(body: string, status: number, extra?: HeadersInit): Response {
  const headers = htmlHeaders();

  if (extra) {
    new Headers(extra).forEach((value, key) => headers.set(key, value));
  }

  return new Response(body, { status, headers });
}

export function allowsRead(method: string): boolean {
  return method === "GET" || method === "HEAD";
}

export function methodNotAllowed(): Response {
  const headers = htmlHeaders();
  headers.set("allow", "GET, HEAD");
  return new Response(null, { status: 405, headers });
}
