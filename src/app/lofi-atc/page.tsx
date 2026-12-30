import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ToolPageShell from "@/components/ToolPageShell";
import { entryEnabled } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import LofiAtcRadio from "./LofiAtcRadio";

// Toggled via `status: "retired"` on the /lofi-atc entry in src/lib/catalog.ts,
// which drives the homepage index, footer, sitemap, and JSON-LD at once.
const ENABLED = entryEnabled("/lofi-atc");

export const metadata: Metadata = ENABLED
  ? pageMetadata({
    title: "Lo-fi ATC Radio",
    description:
      "Mix lo-fi music with the live JFK Tower air-traffic control feed, with independent volume controls for each channel.",
    shareDescription:
      "Mix lo-fi music with the live JFK Tower air-traffic control feed.",
    path: "/lofi-atc",
  })
  : { robots: { index: false, follow: false } };

export default function LofiAtcPage() {
  if (!ENABLED) notFound();

  return (
    <ToolPageShell
      currentPath="/lofi-atc"
      eyebrow="REF / ATC"
      title="Lo-fi ATC Radio"
      description="Mix lo-fi music with the live JFK Tower air-traffic control feed, with separate volume controls for each channel."
    >
      <LofiAtcRadio />
    </ToolPageShell>
  );
}
