/**
 * Single source of truth for everything the site indexes: native apps and
 * browser tools. The homepage index, the /projects index, the ToolPageShell
 * "Related tools" strip, the sitemap, and the layout JSON-LD all render from
 * these arrays, so an entry added here appears everywhere at once. Apps
 * live on their own sites (`https://<app>.abdeen.dev`), so their entries are
 * external links; tools are routes of this site. Set `status: "retired"` to
 * pull an entry from every live surface; it keeps its row on /projects, and
 * the route's page.tsx reads the same flag via entryEnabled() to 404 itself.
 *
 * Copy stays specific: what the product does, where it runs when useful,
 * and what happens to the user's data.
 */
export interface CatalogEntry {
  title: string;
  description: string;
  href: string;
  /** Mono metadata shown next to the entry (platform or route). */
  meta: string;
  external?: boolean;
  /** Defaults to "live". Retired entries leave every live surface and their
   *  page 404s, but apps keep their row on the /projects index. */
  status?: "live" | "retired";
  /** schema.org application entry for the layout JSON-LD graph. Entries
   *  without one (external apps) stay out of the graph. */
  schema?: {
    type: "WebApplication" | "SoftwareApplication" | "MobileApplication";
    /** Override when the schema.org name differs from the catalog title. */
    name?: string;
    applicationCategory: string;
    operatingSystem: string;
    description?: string;
  };
  /** Sitemap priority; entries without one (external apps) are omitted. */
  sitemapPriority?: number;
  /** Plain-language boundary shown on the /tools registry. */
  boundary?: string;
  /** The entry's paragraph on /privacy: where its data lives, then only what
   *  leaves the device or server. Every app has one; a tool has one only
   *  when something leaves the browser. */
  privacy?: string;
  /** A policy the product keeps on its own site. /privacy links the address
   *  where the paragraph names it. */
  privacyUrl?: string;
}

// Newest first. The homepage's Latest release is the newest live app and its
// index shows the newest few; /projects renders the full list, retired
// entries included.
const allApps: CatalogEntry[] = [
  {
    title: "Yoink",
    description:
      "Instant-replay clipper for Windows 11. Keeps the last 5 to 600 seconds in memory and saves an MP4 on a hotkey, with separate Game, Comms, and Mic tracks. Includes a clip library, editor, and export to a chosen file size.",
    href: "https://yoink.abdeen.dev",
    meta: "Windows",
    external: true,
    privacy:
      "Your clips and settings stay on your PC, with no account and no telemetry. Yoink checks GitHub once a day for a new version, and you can turn that off. It downloads updates from GitHub when you choose to install them. GitHub sees your IP address when Yoink connects to it.",
  },
  {
    title: "Encore",
    description:
      "Local voice AI for the Mac. Text to speech, voice cloning, voice design, voice changing, multi-speaker scripts, and transcription, all on your own machine.",
    href: "https://encore.abdeen.dev",
    meta: "macOS",
    external: true,
    privacy:
      "Your work stays on your Mac, with no account needed. Encore connects only to Hugging Face to download the models you choose and check any token you add for a restricted model, and to updates.abdeen.industries to check for updates by sending only Encore’s version.",
  },
  {
    title: "Espalier",
    description:
      "A native Git client for the Mac. Keep track of your branches, stage individual lines, and clean up your commits before you push.",
    href: "https://espalier.abdeen.dev",
    meta: "macOS",
    external: true,
    privacy:
      "Espalier runs on your Mac without an account or analytics, and your tokens, API keys and passwords stay in your Mac’s Keychain. Git traffic, including Git LFS files, goes to your own remotes, and AI requests go only to a provider you add. If your Mac’s network settings use automatic proxy discovery or a proxy configuration file, Espalier looks up those proxy settings for Git. Whenever you browse commits, Espalier sends commit authors’ email addresses to GitHub’s avatar service to show profile pictures. Signing in to GitHub adds pull requests, checks and notifications, and Espalier loads any images in pull request descriptions. For updates, Espalier contacts updates.abdeen.industries when you check manually, once a day if you turn on automatic checks, and to download an update you install.",
  },
  {
    title: "Pocketful",
    description:
      "Create Apple Wallet passes with an AI agent and send them to your iPhone through Hark. Pocketful is an internal Abdeen Labs tool with public source.",
    href: "https://pocketful.abdeen.dev",
    meta: "Apple Wallet",
    external: true,
    privacy:
      "Your pass data lives on your own server, and anything you share with an AI client to describe a pass is covered by that client’s privacy policy. If you turn on Hark delivery, the pass description and download link go through your Hark server and Apple’s push network, which also carries pass update notifications.",
  },
  {
    title: "Hark",
    description:
      "Send notifications, Live Activities, questions, and Wallet passes to your iPhone through webhooks, REST, or MCP.",
    href: "https://hark.abdeen.dev",
    meta: "iOS",
    external: true,
    privacy:
      "Your data lives on your own server and database, and Abdeen Labs runs no Hark server. Hark sends notifications to your devices through Apple’s push network and sends replies to the webhook callback URLs you set.",
  },
  {
    title: "Frost",
    description:
      "Input locker for macOS. Freezes the keyboard, mouse, and trackpad while the screen stays visible. Unlocks with Touch ID.",
    href: "https://frost.abdeen.dev",
    meta: "macOS",
    external: true,
    privacy:
      "Frost runs on your Mac, collects nothing, and needs no account. It goes online only to check updates.abdeen.industries for updates and download them from GitHub.",
  },
  {
    title: "Hush",
    description:
      "Sound studio for iOS. Generates real-time noise and binaural beats, and layers 80+ recorded ambiences into one mix.",
    href: "https://hush.abdeen.dev",
    meta: "iOS",
    external: true,
    privacy:
      "Hush works offline without an account or analytics. Everything stays on your device.",
  },
  {
    title: "SafeStay Scanner",
    description:
      "Command-line network scanner for short-term rentals. Sweeps the local WiFi, resolves MAC vendors, and flags devices that look like network cameras.",
    href: "/safestay",
    meta: "macOS · Linux",
    status: "retired",
    sitemapPriority: 0.8,
    schema: {
      type: "SoftwareApplication",
      applicationCategory: "SecurityApplication",
      operatingSystem: "macOS, Linux",
      description:
        "CLI that inspects WiFi networks for hidden cameras: ARP scanning, MAC vendor lookup, and port detection.",
    },
  },
  {
    title: "Strobe",
    description:
      "Read books and documents one word at a time on iPhone, iPad, and Mac, with adjustable timing, chapter navigation, and searchable full text.",
    href: "https://strobefast.app",
    meta: "strobefast.app",
    external: true,
    privacy:
      "Strobe has its own privacy policy at strobefast.app/privacy.",
    privacyUrl: "https://strobefast.app/privacy",
  },
];

const allTools: CatalogEntry[] = [
  {
    title: "CoverQuad",
    description:
      "Brings back the classic 2×2 album-art playlist cover that Apple killed off. Drop in four covers, get one crisp square PNG.",
    href: "/coverquad",
    meta: "/coverquad",
    privacy:
      "CoverQuad runs in your browser, where your uploads and exports stay. Only album searches go online, sending your query to MusicBrainz and fetching covers from the Cover Art Archive through our proxy.",
    boundary: "Covers render locally; archive searches use the site proxy.",
    sitemapPriority: 0.8,
    schema: {
      type: "WebApplication",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "Regex Tester",
    description:
      "Tests a regular expression against sample text with live match highlighting, capture groups, and replacement previews.",
    href: "/regex",
    meta: "/regex",
    boundary: "Patterns and sample text stay in this browser.",
    sitemapPriority: 0.9,
    schema: {
      type: "WebApplication",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "Pomodoro Timer",
    description:
      "Interval timer for focused work with configurable work and break durations and a running session count.",
    href: "/pomodoro",
    meta: "/pomodoro",
    boundary: "Timing and session counts stay in this browser.",
    sitemapPriority: 0.8,
    schema: {
      type: "WebApplication",
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "Password Generator",
    description:
      "Generates random passwords and diceware passphrases with an entropy estimate for every result.",
    href: "/pwgen",
    meta: "/pwgen",
    boundary: "Generation and word lists stay on this device.",
    sitemapPriority: 0.9,
    schema: {
      type: "WebApplication",
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "2FA QR Generator",
    description:
      "Converts TOTP and HOTP secrets or otpauth links into authenticator-ready QR codes.",
    href: "/2fa",
    meta: "/2fa",
    boundary: "Secrets and QR rendering stay on this device.",
    sitemapPriority: 0.8,
    schema: {
      type: "WebApplication",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "QR Generator",
    description:
      "Renders customizable QR codes for links, WiFi, email, and phone, then exports them as images.",
    href: "/qr",
    meta: "/qr",
    boundary: "Content and QR rendering stay on this device.",
    sitemapPriority: 0.9,
    schema: {
      type: "WebApplication",
      name: "QR Code Generator",
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",
    },
  },
  {
    title: "Lo-fi ATC Radio",
    description:
      "Streams lo-fi beats mixed with live JFK Tower air-traffic control radio.",
    href: "/lofi-atc",
    meta: "/lofi-atc",
    status: "retired",
    sitemapPriority: 0.8,
    schema: {
      type: "WebApplication",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Any",
    },
  },
];

const isLive = (entry: CatalogEntry) => entry.status !== "retired";

/** Live entries only — what the site actually shows and indexes. */
export const apps: CatalogEntry[] = allApps.filter(isLive);
export const tools: CatalogEntry[] = allTools.filter(isLive);

/** The full studio index for /projects: every app, retired ones included. */
export const projectIndex: CatalogEntry[] = allApps;

/** Whether the catalog entry for `href` exists and is live. Route pages
 *  for retirable entries use this to decide between rendering and 404. */
export function entryEnabled(href: string): boolean {
  const entry = [...allApps, ...allTools].find((e) => e.href === href);
  return !!entry && isLive(entry);
}

/** On-site routes of retired entries. Their pages render the 404 UI, which a
 *  static host would serve with status 200, so scripts/prune-not-found.ts
 *  drops them from the export and the host's 404 page answers instead. */
export const retiredRoutes: string[] = [...allApps, ...allTools]
  .filter((entry) => !entry.external && !isLive(entry))
  .map((entry) => entry.href);

/**
 * Tools related to `currentHref`, in catalog order starting just after the
 * current tool (wrapping around), so every page cross-links a different trio.
 */
export function relatedTools(currentHref: string, limit = 3): CatalogEntry[] {
  const others = tools.filter((t) => t.href !== currentHref);
  const index = tools.findIndex((t) => t.href === currentHref);
  if (index === -1) return others.slice(0, limit);
  const start = index % others.length;
  return [...others.slice(start), ...others.slice(0, start)].slice(0, limit);
}
