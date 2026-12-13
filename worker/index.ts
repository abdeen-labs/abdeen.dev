// Worker for abdeen.dev. Static assets in out/ are served without invoking it;
// assets.runWorkerFirst in cloudflare.config.ts routes only /api/* here.
import { coverProxy } from './cover-proxy';

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Paths never end in a slash (public/_redirects does the same for assets).
    if (url.pathname.endsWith('/')) {
      return new Response(null, {
        status: 308,
        headers: { Location: url.pathname.replace(/\/+$/, '') + url.search },
      });
    }

    if (url.pathname === '/api/cover-proxy') return coverProxy(request, ctx);

    // Any other /api/* path: the static 404 page with status 404.
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
