import type { CSSProperties } from "react";
import Image from "next/image";

/**
 * Labs Key and Roundel. The Key sets the mark live in Aref Ruqaa 700 inside a
 * thin red outline; the Roundel uses the supplied one-ink SVG.
 */

interface SealKeyProps {
  /** Plate size in px. The mark reads as a motif below 24. */
  size?: number;
  /** carbon: one ink on red. mono: inherit the surrounding ink. */
  variant?: "carbon" | "mono";
  /** Hide from assistive tech when a labelled parent already names it. */
  decorative?: boolean;
  className?: string;
}

/** B · Key — a red outline with a chamfered top-left corner. */
export function SealKey({
  size = 40,
  variant,
  decorative = false,
  className,
}: SealKeyProps) {
  const classes = [
    "seal-key",
    variant ? `seal-key--${variant}` : null,
    className ?? null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={classes}
      style={{ "--seal-size": `${size}px` } as CSSProperties}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "Abdeen Labs seal" })}
    >
      <span className="seal-mark" aria-hidden="true">
        عابدين
      </span>
    </span>
  );
}

interface SealRoundelProps {
  /** Diameter in px. The ring lettering wants display sizes. */
  size?: number;
  /** Hide from assistive tech when adjacent text already names the studio. */
  decorative?: boolean;
  className?: string;
}

/** A · Roundel — the exact generated asset in the page's primary ink: chalk on
 * carbon, carbon on chalk. Never reconstruct its mark, ring type, or baseline
 * in consumer code. */
export function SealRoundel({
  size = 96,
  decorative = false,
  className,
}: SealRoundelProps) {
  return (
    <picture>
      <source media="(prefers-color-scheme: light)" srcSet="/brand/seal-roundel-carbon.svg" />
      <Image
        className={["seal-roundel", className].filter(Boolean).join(" ")}
        src="/brand/seal-roundel-chalk.svg"
        width={size}
        height={size}
        alt={decorative ? "" : "Abdeen Labs engraved roundel seal"}
        aria-hidden={decorative || undefined}
        unoptimized
      />
    </picture>
  );
}
