"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";

type Props = {
  /** The page's main call to action, shown at the end of the navigation. */
  action?: ReactNode;
  /** The first navigation link. Defaults to "How it works" on the landing page. */
  link?: { href: string; label: string };
};

const howItWorks = { href: "/#how-it-works", label: "HOW IT WORKS" };

export function SiteHeader({ action, link = howItWorks }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Let Escape close the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  // Close the mobile menu after any link or button inside it is used.
  function closeAfterChoice(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a, button")) {
      setMenuOpen(false);
    }
  }

  return (
    <header className="relative z-10 flex h-[61px] items-center justify-between border-b border-ink bg-cream px-[18px] md:h-[66px] md:px-[2.4%]">
      <Link
        href="/"
        className="flex items-center gap-[10px] font-heading text-[15px] leading-[normal] font-extrabold md:text-[18px]"
      >
        <Image src="/images/logo.svg" alt="" width={26} height={26} className="size-[26px]" />
        MOOD FOR THOUGHT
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
