import type { Metadata } from "next";
import { apps, tools } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

/** What every site counts, the ones on other domains by name. The app sites link here for it. */
const NOTICE =
  "abdeen.dev, every site under it, getworkouts.app, and strobefast.app collect anonymous usage stats with no cookies. This applies to the websites only.";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: NOTICE,
  path: "/privacy",
});

const LAST_UPDATED = "December 28, 2026";

export default function PrivacyPage() {
  return (
    <div className="site-frame site-frame--reading privacy-page">
      <header className="privacy-intro motion-block">
        <h1>Privacy policy</h1>
        <p>{NOTICE}</p>
        <p className="privacy-updated">Last updated {LAST_UPDATED}</p>
      </header>

      <section className="privacy-details motion-block" aria-labelledby="privacy-tools-title">
        <h2 id="privacy-tools-title">Browser tools</h2>
        <p className="privacy-details__lead">
          The browser tools run in your browser, and what you put in them stays there, except as listed below.
        </p>
        <div className="privacy-details__list">
          {tools
            .filter((tool) => tool.privacy)
            .map((tool) => (
              <article id={tool.href.slice(1)} className="privacy-detail" key={tool.href}>
                <h3>{tool.title}</h3>
                <p>{tool.privacy}</p>
              </article>
            ))}
        </div>
      </section>

      <section className="privacy-details motion-block" aria-labelledby="privacy-apps-title">
        <h2 id="privacy-apps-title">Apps</h2>
        <p className="privacy-details__lead">
          Each app has its own privacy policy on its own site.
        </p>
        <div className="privacy-details__list">
          {/* The ids keep older links to an app's part of this page working. */}
          {apps.map((app) => (
            <article id={app.title.toLowerCase()} className="privacy-detail" key={app.href}>
              <h3>{app.title}</h3>
              <p>
                <a
                  href={app.privacyUrl}
                  data-umami-event="privacy"
                  data-umami-event-app={app.title.toLowerCase()}
                >
                  {app.privacyUrl?.replace("https://", "")}
                </a>
              </p>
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
