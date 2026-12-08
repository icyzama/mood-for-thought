"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";

type Props = {
  /** The page's main call to action, shown at the end of the navigation. */
  action?: ReactNode;
  /** The first navigation link. Defaults to "How it works" on the landing page. */
  link?: { href: string; label: string };
  /** Plays the logo's intro. Only the landing page uses it, so it doesn't repeat on every page. */
  introLogo?: boolean;
};

const howItWorks = { href: "/#how-it-works", label: "HOW IT WORKS" };

export function SiteHeader({ action, link = howItWorks, introLogo = false }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Let Escape, or a tap anywhere outside the header, close the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeOnOutsideTap);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeOnOutsideTap);
    };
  }, [menuOpen]);

  // Moves keyboard focus past the header to the page's main content.
  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    const main = document.querySelector("main");
    if (!main) return;
    event.preventDefault();
    main.tabIndex = -1;
    main.focus();
  }

  // Close the mobile menu after any link or button inside it is used.
  function closeAfterChoice(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a, button")) {
      setMenuOpen(false);
    }
  }

  return (
    <header
      ref={headerRef}
      className="relative z-10 flex h-[61px] items-center justify-between border-b border-ink bg-cream px-[18px] md:h-[66px] md:px-[2.4%]"
    >
      {/* Hidden until a keyboard user tabs to it. */}
      <a
        href="#main-content"
        onClick={skipToContent}
        className="absolute top-2 left-2 z-20 inline-flex min-h-11 -translate-y-[200%] items-center rounded-[3px] border-[1.5px] border-ink bg-yellow px-3 font-label text-[11px] font-bold focus:translate-y-0"
      >
        SKIP TO CONTENT
      </a>
      <Link
        href="/"
        aria-label="Mood for Thought, home"
        className="inline-flex min-h-11 items-center"
      >
        <Logo intro={introLogo} />
      </Link>
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
        className="-mr-[10px] grid size-11 cursor-pointer place-items-center text-[22px] md:hidden"
      >
        <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
      </button>
      <nav
        id="site-navigation"
        aria-label="Main navigation"
        onClick={closeAfterChoice}
        className={`font-label text-[10px] leading-[normal] font-bold max-md:absolute max-md:inset-x-0 max-md:top-[60px] max-md:border-b max-md:border-ink max-md:bg-cream max-md:px-[18px] max-md:pt-2 max-md:pb-[18px] max-md:*:flex max-md:*:min-h-11 max-md:*:items-center max-md:*:gap-[6px] max-md:[&>:last-child]:mt-2 max-md:[&>:last-child]:justify-center md:flex md:items-center md:gap-[35px] ${menuOpen ? "max-md:flex max-md:flex-col max-md:gap-1" : "max-md:hidden"}`}
      >
        <Link href={link.href}>{link.label}</Link>
        <span className="text-muted">
          PROJECTS <small className="text-[8px]">COMING SOON</small>
        </span>
        {action}
      </nav>
    </header>
  );
}
