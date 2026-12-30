import Image from "next/image";
import Link from "next/link";
import EntryLink from "@/components/EntryLink";
import Icon from "@/components/Icon";
import { SealKey } from "@/components/Seal";
import { apps, tools } from "@/lib/catalog";

/** Rows shown in the homepage index; the full index lives on /projects. */
const INDEX_ROWS = 5;

/** The spotlight's screenshot, for the apps that have one, by title. */
const SPOTLIGHT_IMAGES: Record<string, { src: string; width: number; height: number; alt: string }> = {
  Yoink: {
    src: "/projects/yoink.webp",
    width: 1180,
    height: 738,
    alt: "The Yoink editor with a 1080p60 Geometry Dash clip open, showing the video above a timeline trimmed to 27.5 of 30 seconds and a waveform lane each for Game, Comms turned down to -8 dB, and Mic.",
  },
  Encore: {
    src: "/projects/encore.webp",
    width: 1180,
    height: 780,
    alt: "Encore Studio with a script, voice settings, and recorded takes.",
  },
};

export default function HomePage() {
  const spotlight = apps[0];
  const spotlightImage = SPOTLIGHT_IMAGES[spotlight.title];

  return (
    <div className="site-frame site-frame--wide">
      <section className="home-hero motion-block" aria-labelledby="home-title">
        <div className="home-hero__copy">
          <h1 id="home-title">Open-source apps and browser tools.</h1>
          <p>Software from Abdeen Labs. Each release states what runs on your device, what goes online, and why.</p>
        </div>
        <div className="home-hero__seal" aria-hidden="true">
          <SealKey size={144} decorative />
        </div>
      </section>

      <section className="project-showcase" aria-label="Projects">
        <article
          className="project-spotlight motion-row"
          style={{ animationDelay: "calc(var(--route-hold) + 80ms)" }}
        >
          <div className="project-spotlight__header">
            <span className="page-kicker">Latest release</span>
            <span className="registry-meta">{spotlight.meta}</span>
          </div>
          {spotlightImage && (
            <Image
              className="project-spotlight__image"
              src={spotlightImage.src}
              width={spotlightImage.width}
              height={spotlightImage.height}
              alt={spotlightImage.alt}
            />
          )}
          <div className="project-spotlight__copy">
            <h2>{spotlight.title}</h2>
            <p>{spotlight.title === "Encore"
                ? "Write a script, generate voices, and transcribe audio on your Mac."
                : spotlight.description}</p>
            <EntryLink item={spotlight} className="text-link project-spotlight__link">
              {spotlight.external ? `Visit ${spotlight.title}` : `View ${spotlight.title}`}
              <Icon name={spotlight.external ? "arrow-up-right" : "arrow-right"} size={16} />
            </EntryLink>
          </div>
        </article>

        <div className="project-ledger motion-block" style={{ animationDelay: "calc(var(--route-hold) + 140ms)" }}>
          <div className="project-ledger__header">
            <h2>More apps</h2>
          </div>
          <div className="project-ledger__list">
            {apps.slice(1, INDEX_ROWS + 1).map((item) => (
              <EntryLink
                item={item}
                className="project-ledger__row motion-row"
                key={item.href}
              >
                <span className="project-ledger__name">
                  <strong>{item.title}</strong>
                </span>
                <span className="registry-meta">{item.meta}</span>
                <Icon name={item.external ? "arrow-up-right" : "arrow-right"} size={16} />
              </EntryLink>
            ))}
            <Link href="/projects" className="project-ledger__row project-ledger__row--all motion-row">
              <span className="project-ledger__name">
                <strong>View every project</strong>
              </span>
              <span className="registry-meta" aria-hidden="true" />
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-tools motion-block" aria-labelledby="home-tools-title" style={{ animationDelay: "calc(var(--route-hold) + 190ms)" }}>
        <div>
          <h2 id="home-tools-title">Browser tools</h2>
        </div>
        <div className="home-tools__list">
          {tools.slice(0, 4).map((tool, index) => (
            <Link
              href={tool.href}
              className="home-tool-row motion-row"
              key={tool.href}
              style={{ animationDelay: `calc(var(--route-hold) + ${230 + index * 45}ms)` }}
            >
              <span>{tool.title}</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          ))}
          <Link href="/tools" className="home-tool-row home-tool-row--all motion-row" style={{ animationDelay: "calc(var(--route-hold) + 410ms)" }}>
            <span>View every tool</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
}
