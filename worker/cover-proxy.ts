// Same-origin proxy for CoverQuad's cover art, so the canvas can read the
// pixels. Only allowlisted Cover Art Archive / Internet Archive URLs pass.
import { isAllowedUrl } from './allowed-url';

// Full-size cover art tops out around a few MB; refuse to pass on anything
// implausibly large from the (allowlisted) upstream.
const MAX_BYTES = 15 * 1024 * 1024;
// Don't leave the client's slot spinner hanging on a stalled upstream.
const TIMEOUT_MS = 15_000;
const USER_AGENT = 'CoverQuad/1.0 (https://abdeen.dev/coverquad)';
// s-maxage also sets how long caches.default keeps the image at the edge.
const CACHE_CONTROL = 'public, max-age=86400, s-maxage=86400';

// public/_headers does not reach Worker responses; keep these in step with it.
export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
} as const;

const json = (error: string, status: number) =>
  Response.json({ error }, { status, headers: SECURITY_HEADERS });

const empty = (status: number, headers: HeadersInit = {}) =>
  new Response(null, { status, headers: { ...SECURITY_HEADERS, ...headers } });

export async function coverProxy(request: Request, ctx: ExecutionContext): Promise<Response> {
  if (request.method === 'OPTIONS') return empty(204, { Allow: 'GET, HEAD, OPTIONS' });
  if (request.method !== 'GET' && request.method !== 'HEAD') return empty(405);

  const url = new URL(request.url).searchParams.get('url');
  if (!url) return json('Missing url parameter', 400);
  if (!isAllowedUrl(url)) return json('URL not allowed', 403);

  // A hit skips the slow Cover Art Archive -> archive.org redirect chain.
  // The cache lives in the serving data center only, and only on the custom
  // domain; elsewhere match() misses and put() is a no-op.
  const cache = caches.default;
  const cacheKey = new Request(request.url);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const upstream = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      redirect: 'follow',
      // Covers the body as well as the headers.
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!upstream.ok) {
      await upstream.body?.cancel();
      return empty(upstream.status);
    }

    const declared = upstream.headers.get('content-length');
    if (Number(declared) > MAX_BYTES) {
      await upstream.body?.cancel();
      return json('Image too large', 502);
    }

    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': upstream.headers.get('content-type') || 'image/jpeg',
      'Cache-Control': CACHE_CONTROL,
    };

    // An unencoded body with a declared length is already within the cap, so
    // it streams straight through without passing through JS. Otherwise the
    // size is only known once read: buffer it, stopping at the cap.
    const encoding = upstream.headers.get('content-encoding');
    const lengthKnown = declared !== null && (!encoding || encoding === 'identity');
    let body: ReadableStream | Blob | null = upstream.body;
    if (!lengthKnown && upstream.body) {
      const chunks = await readCapped(upstream.body);
      if (!chunks) return json('Image too large', 502);
      body = new Blob(chunks);
    }

    const response = new Response(body, { headers });
    ctx.waitUntil(cache.put(cacheKey, response.clone()).catch(() => {}));
    return response;
  } catch (err) {
    if (err instanceof Error && err.name === 'TimeoutError') {
      return json('Upstream timed out', 504);
    }
    return json('Failed to fetch image', 502);
  }
}

/** The body's chunks, or null as soon as it passes MAX_BYTES. */
async function readCapped(stream: ReadableStream<Uint8Array>): Promise<Uint8Array[] | null> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return chunks;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}
