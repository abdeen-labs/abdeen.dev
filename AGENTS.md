<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Hosting

The site is a Next.js static export (`output: "export"` to `out/`) served by Cloudflare Workers static assets, configured in `wrangler.jsonc`. Workers Builds deploys `main` with `bun run build` and `npx wrangler deploy`.

- Keep every route static. A static export has no request-time server: route handlers and metadata routes need `export const dynamic = 'force-static'`, and there is no proxy, `cookies()`, `headers()`, server actions, rewrites, or image optimization (`images.unoptimized`).
- Response headers live in `public/_headers` and redirects in `public/_redirects`. `headers()` and `redirects()` in `next.config.ts` do not apply to a static export.
- Server code lives in `worker/` and handles `/api/*` only, the one path set in `assets.run_worker_first`. Every other request is served as a static asset without invoking the Worker. Worker requests are metered and static asset requests are not, so don't widen that list or move page traffic into the Worker.
- `public/_headers` does not reach Worker responses; `worker/cover-proxy.ts` sets the same security headers itself.
- A page that renders the 404 UI at build time would ship as a file the host serves with status 200. `scripts/prune-not-found.ts` drops retired catalog entries and Next's internal `/_not-found` route from `out/` after `next build`, so unmatched paths get `out/404.html` with status 404.
- Paths never end in a slash: `assets.html_handling` redirects `/tools/` to `/tools`.
