"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import { SealKey } from "@/components/Seal";

const navItems = [
  { label: "Projects", href: "/projects" },
  { label: "Tools", href: "/tools" },
  { label: "Privacy", href: "/privacy" },
  { label: "About", href: "/about" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" role="banner">
      <div className="site-header__main">
        <Link href="/" className="lockup site-lockup" aria-label="Abdeen Labs · Home">
          <SealKey size={30} decorative />
          <span className="lockup-divider" aria-hidden="true" />
          <span className="wordmark">Abdeen Labs</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "xmark" : "menu"} size={20} />
        </button>

        <nav
          id="site-navigation"
          aria-label="Main"
          className={`site-navigation${open ? " site-navigation--open" : ""}`}
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="site-navigation__link"
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
