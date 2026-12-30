import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ToolPageShell from "@/components/ToolPageShell";
import { entryEnabled } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import SafeStay from "./SafeStay";

// Toggled via `status: "retired"` on the /safestay entry in src/lib/catalog.ts,
// which drives the homepage index, footer, sitemap, and JSON-LD at once.
const ENABLED = entryEnabled("/safestay");

export const metadata: Metadata = ENABLED
  ? pageMetadata({
    title: "SafeStay Scanner",
    description:
      "Command-line network scanner for short-term rentals. Maps the local WiFi via ARP, checks MAC vendors against a camera OUI table, probes camera ports, and includes a physical-sweep guide.",
    shareDescription:
      "Command-line scanner that checks rental WiFi for network cameras using ARP, MAC vendor lookup, and port probes, with a physical-sweep guide.",
    path: "/safestay",
  })
  : { robots: { index: false, follow: false } };

export default function SafeStayPage() {
  if (!ENABLED) notFound();

  return (
    <ToolPageShell
      eyebrow="REF / SAFESTAY"
      currentPath="/safestay"
      title="SafeStay Scanner"
      description="Command-line network scanner for short-term rentals. Maps local WiFi devices, resolves MAC vendors, flags camera ports, and includes a physical-sweep guide."
    >
      <SafeStay />
    </ToolPageShell>
  );
}
