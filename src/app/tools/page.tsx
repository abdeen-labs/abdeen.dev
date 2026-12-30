import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import { tools } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Tools",
  description: "Browser utilities from Abdeen Labs that run without an account.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <div className="site-frame site-frame--wide">
      <header className="registry-intro motion-block">
        <div>
          <span className="page-kicker">Tools</span>
          <h1>Browser tools.</h1>
          <p>Single-purpose utilities that run in your browser with no account required.</p>
        </div>
      </header>

      <section className="tool-gallery" aria-label="Available tools">
        {tools.map((tool, index) => (
          <Link
            href={tool.href}
            className="tool-gallery__card motion-row"
            key={tool.href}
            style={{ animationDelay: `calc(var(--route-hold) + ${80 + index * 45}ms)` }}
          >
            <span className="tool-gallery__topline">
              <span className="registry-meta">{String(index + 1).padStart(2, "0")}</span>
              <Icon name="arrow-right" size={20} />
            </span>
            <span className="tool-gallery__copy">
              <h2>{tool.title}</h2>
              <p>{tool.description}</p>
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
