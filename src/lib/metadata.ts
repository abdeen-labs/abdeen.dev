import type { Metadata } from "next";
import shareImage from "@/app/opengraph-image.png";
import { identity } from "@/lib/brand";

const SITE = "https://abdeen.dev";

/**
 * A page's title, description, canonical address and share card. Next replaces
 * the layout's `openGraph` and `twitter` whole instead of merging them, so a
 * page that sets either has to carry the site name and image itself.
 */
export function pageMetadata({
  title,
  description,
  shareDescription = description,
  path,
}: {
  title: string;
  description: string;
  shareDescription?: string;
  path: `/${string}`;
}): Metadata {
  const url = `${SITE}${path}`;
  const share = {
    title: `${title} · ${identity.studio}`,
    description: shareDescription,
    images: [{ url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: `${identity.studio} · ${identity.positioning}` }],
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...share, siteName: "abdeen.dev", type: "website", url, locale: "en_US" },
    twitter: { ...share, card: "summary_large_image" },
  };
}
