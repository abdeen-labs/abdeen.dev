import type { MetadataRoute } from 'next';

// Rendered once at build time for the static export.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: 'https://abdeen.dev/sitemap.xml',
  };
}
