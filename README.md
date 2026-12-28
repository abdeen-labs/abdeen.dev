# abdeen.dev

Private software. Clear boundaries. This repository powers [abdeen.dev](https://abdeen.dev), the home of Abdeen Labs, the open-source and experimental division of Abdeen Industries. It hosts the project index, the privacy policy for the websites, and browser tools; each app has its own site, with its own privacy policy, at `<app>.abdeen.dev`.

Built with [Next.js](https://nextjs.org) (App Router), Tailwind CSS v4, and TypeScript, exported as a static site and served by [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/). The interface uses fine rules for structure, mixed-case Schibsted Grotesk 750 display headings (−0.04em tracking, 1.05 line height) and the official Iconoir React package. Carbon is the default ground. Chalk follows the operating system’s light preference.

`src/lib/brand.ts` holds the brand copy used across the site.

## Development

This project uses [Bun](https://bun.sh):

```bash
bun install
bun run dev      # dev server at http://localhost:3000
bun run lint     # eslint
bun test         # unit tests
bun run build    # static export to out/
npx vite build   # Build Output for Cloudflare in .cloudflare/output/
npx vite preview # serves the Build Output and the Worker locally (http://localhost:4173)
```

## Hosting

The site deploys to Cloudflare Workers through Workers Builds on every push to `main`: the build command is `bun run build && npx vite build` and the deploy command is `npx cf deploy --prebuilt`. `cloudflare.config.ts` configures the Worker on the `abdeen.dev` custom domain. `vite.config.ts` hands `out/` to the Cloudflare Vite plugin, and `npx vite build` turns `out/` and `worker/` into the Build Output in `.cloudflare/output/`, which is what deploys.

`bun run build && npx vite build && npx vite preview` serves exactly that Build Output locally, with `public/_headers`, `public/_redirects`, the trailing-slash handling, the 404 page and the `/api` Worker applied as Cloudflare applies them. After the two builds, `npx cf deploy --prebuilt --dry-run` checks the Build Output without credentials. To deploy by hand, sign in with `cf auth login` and run `bun run build && npx vite build && npx cf deploy --prebuilt`. Always deploy with `--prebuilt`: `npx cf build` and a plain `cf deploy` detect Next.js and run `next build`, which writes no Build Output. The global `cf` comes from Homebrew (`brew install cloudflare-cli`); inside the repo, `npx cf` runs the version pinned in `package.json`.

- Pages, scripts, fonts, and data are static assets. Unmatched paths get `out/404.html` with status 404, and paths never end in a slash.
- Only `/api/*` runs the Worker in `worker/`, which hosts the CoverQuad cover-art proxy (`/api/cover-proxy`). It fetches allowlisted Cover Art Archive and Internet Archive images and caches them at the edge for a day.
- `public/_headers` sets the security headers and long-lived caching for hashed build output and `/data/`; `public/_redirects` holds the permanent redirects, including each app's address on this site (`/frost`, `/hush`, …) to the app's own site.
- `scripts/prune-not-found.ts` runs after `next build` and removes pages that render the 404 UI (retired catalog entries), so they answer with a real 404.

## Layout

- `src/app/` · routes. Each browser tool is a folder with a `page.tsx` (metadata + shell) and one client component.
- `src/components/` · shared UI (tool page shell, Seal, catalog link, icons).
- `src/lib/catalog.ts` · the single index of apps and tools that drives the homepage, footer, and cross-links.
- `src/app/globals.css` · coat and role tokens, site layouts, and shared tool controls.
- `src/app/font-files/` · canonical local webfonts loaded through `next/font/local`.
- `public/brand/` · generated Labs assets: lockups, the mark, the Key and the Roundel.
- `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/opengraph-image.png` · the generated favicons and site card.
- `public/data/` · word lists and lookup data fetched by the tools at runtime.
- `public/_headers`, `public/_redirects` · response headers and redirects for the static assets.
- `worker/` · the Cloudflare Worker for `/api/*` and its upstream allowlist.
- `scripts/` · build steps that run after `next build`.

The live interface mark `عابدين` is set in Aref Ruqaa 700 on the Key, a fine red outline with its top-left corner cut and lettering that follows the page ink. `src/lib/seal-geometry.ts` holds the shaped mark, wordmark and Key plate as paths for renderers that cannot set Arabic type.

## License

The code is under the [MIT license](LICENSE). Content and branding, including everything in `public/brand/`, are © Abdeen Industries and not covered by it. Fonts, icons, and word lists have their own licenses; see [LICENSE-THIRD-PARTY](LICENSE-THIRD-PARTY). See individual tool pages for third-party data credits (EFF word list, BIP-39, MusicBrainz/Cover Art Archive).
