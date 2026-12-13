/**
 * Runs after `next build`. A static host answers 200 for every file it
 * serves, so pages that render the 404 UI must not ship as files: without
 * them the request falls through to out/404.html, which the host serves with
 * status 404 (assets.notFoundHandling in cloudflare.config.ts).
 *
 * Pruned: retired catalog entries, whose pages call notFound(), and Next's
 * internal /_not-found route, which the export also copies to 404.html.
 */
import { existsSync, readdirSync, rmdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { retiredRoutes } from '../src/lib/catalog';

const OUT = path.join(import.meta.dir, '..', 'out');

for (const route of [...retiredRoutes, '/_not-found']) {
  const base = path.join(OUT, route);
  const html = `${base}.html`;
  if (!existsSync(html)) {
    // Fail loudly: a silent skip would ship a 200 soft 404 if the export
    // layout ever changed.
    throw new Error(
      `Expected ${path.relative(process.cwd(), html)} in the static export. ` +
        "A retired entry keeps its page.tsx, which 404s itself (src/lib/catalog.ts).",
    );
  }
  // The page, its RSC payload, and the per-segment payloads Next writes
  // beside it for client navigation. Child routes in the folder are kept.
  rmSync(html);
  rmSync(`${base}.txt`, { force: true });
  if (existsSync(base)) {
    for (const file of readdirSync(base)) {
      if (file.startsWith('__next.')) rmSync(path.join(base, file));
    }
    if (readdirSync(base).length === 0) rmdirSync(base);
  }
  console.log(`pruned ${route}`);
}
