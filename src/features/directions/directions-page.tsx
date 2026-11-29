import Link from "next/link";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { DirectionCard } from "./direction-card";
import { sampleDirections } from "./sample-directions";
import styles from "./directions.module.css";

export function DirectionsPage() {
  return (
    <div className={styles.page}>
      <SiteHeader action={<NewBriefButton />} />
      <main className={styles.content}>
        <section className={styles.intro} aria-labelledby="directions-title">
          <span className={`${styles.sticker} ${styles.status}`}>SAMPLE DIRECTIONS</span>
          <span className={`${styles.sticker} ${styles.project}`}>EXAMPLE: BAKERY BRAND</span>
          <h1 id="directions-title" className={styles.heading}>
            <span className="desktop-only">THREE WAYS TO</span>
            <span className="mobile-only">3 WAYS TO</span>{" "}
            <span className={styles.highlight}>MAKE IT FEEL.</span>
          </h1>
          <p className={styles.summary}>
            Explore three creative directions for a neighborhood bakery.
          </p>
        </section>
        <div className={styles.grid}>
          {sampleDirections.map((direction) => (
            <DirectionCard key={direction.id} direction={direction} />
          ))}
        </div>
        <Link className={styles.edit} href="/create">
          ← EDIT YOUR BRIEF
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
