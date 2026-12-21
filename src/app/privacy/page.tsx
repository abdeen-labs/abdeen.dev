import type { Metadata } from "next";
import { apps, tools, type CatalogEntry } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

const INTRO =
  "See where your data stays and what gets sent when you use our sites, apps, and tools.";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: INTRO,
  path: "/privacy",
});

const LAST_UPDATED = "December 21, 2026";

type PrivacyEntry = Pick<CatalogEntry, "title" | "meta" | "href" | "privacyUrl"> & {
  privacy: string;
};

/** One entry for abdeen.dev and every app's own site: they all count visits
 *  the same way and collect nothing else. */
const sitesEntry: PrivacyEntry = {
  title: "abdeen.dev and our app sites",
  meta: "Websites",
  href: "/privacy",
  privacy:
    "Our sites use Umami, which we host at stats.abdeen.industries, to record anonymous page views, link and button clicks, and page performance. On a not-found page, Umami also records the missing address and the page that linked to it. We use no cookies, cross-site tracking, or ads.",
};

const privacyEntries = [sitesEntry, ...apps, ...tools].filter(
  (entry): entry is PrivacyEntry => Boolean(entry.privacy),
);

/** The anchor each entry's own page links to: its route for pages of this
 *  site, its title for apps on their own sites (espalier.abdeen.dev →
 *  #espalier). */
const slugOf = (entry: PrivacyEntry) =>
  entry.href === "/privacy"
    ? "site"
    : entry.href.startsWith("/")
      ? entry.href.slice(1)
      : entry.title.toLowerCase();

/** The entry's paragraph, with its own policy's address made a link. */
function Summary({ entry }: { entry: PrivacyEntry }) {
  const address = entry.privacyUrl?.replace(/^https:\/\//, "");
  if (!entry.privacyUrl || !address || !entry.privacy.includes(address)) {
    return <p>{entry.privacy}</p>;
  }
  const [before, after] = entry.privacy.split(address);
  return (
    <p>
      {before}
      <a
        href={entry.privacyUrl}
        data-umami-event="privacy"
        data-umami-event-app={entry.title.toLowerCase()}
      >
        {address}
      </a>
      {after}
    </p>
  );
}

export default function PrivacyPage() {
  return (
    <div className="site-frame site-frame--reading privacy-page">
      <header className="privacy-intro motion-block">
        <h1>Privacy policy</h1>
        <p>{INTRO}</p>
        <p className="privacy-updated">Last updated {LAST_UPDATED}</p>
      </header>

      <section className="privacy-details" aria-labelledby="privacy-details-title">
        <h2 id="privacy-details-title">Websites and products</h2>
        <div className="privacy-details__list">
          {privacyEntries.map((entry, index) => (
            <article
              id={slugOf(entry)}
              className="privacy-detail motion-row"
              key={entry.href}
              style={{
                animationDelay: `calc(var(--route-hold) + ${80 + index * 45}ms)`,
              }}
            >
              <div className="privacy-detail__heading">
                <h3>{entry.title}</h3>
                <span className="registry-meta">{entry.meta}</span>
              </div>
              <Summary entry={entry} />
            </article>
          ))}
        </div>
      </section>

      <section className="privacy-contact motion-block" aria-labelledby="privacy-contact-title">
        <h2 id="privacy-contact-title">Questions?</h2>
        <p>
          Email us at{" "}
          <a href="mailto:help@abdeen.dev" data-umami-event="email" data-umami-event-location="legal">
            help@abdeen.dev
          </a>
          .
        </p>
      </section>
    </div>
  );
}
