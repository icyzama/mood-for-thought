"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import styles from "./site-header.module.css";

type Props = {
  /** The page's main call to action, shown at the end of the navigation. */
  action?: ReactNode;
};

export function SiteHeader({ action }: Props) {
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
    <header className={styles.header}>
      <Link className={styles.brand} href="/">
        <Image src="/images/logo.svg" alt="" width={26} height={26} />
        MOOD FOR THOUGHT
      </Link>
      <button
        className={styles.menuToggle}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
      </button>
      <nav
        id="site-navigation"
        className={menuOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav}
        aria-label="Main navigation"
        onClick={closeAfterChoice}
      >
        <Link href="/#how-it-works">HOW IT WORKS</Link>
        <span className={styles.comingSoon}>
          PROJECTS <small>COMING SOON</small>
        </span>
        {action}
      </nav>
    </header>
  );
}
