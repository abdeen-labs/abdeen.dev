import type { NextConfig } from "next";

// Static export to out/, served by Cloudflare Workers static assets. Redirects
// and response headers live in public/_redirects and public/_headers; the
// Worker in worker/ handles /api/* only.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
