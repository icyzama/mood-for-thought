import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import styles from "./landing.module.css";

const steps = [
  {
    number: "01",
    title: "DUMP THE IDEA",
    description: "Tell us what you’re making. A sentence or a brain dump both work.",
    color: styles.green,
  },
  {
    number: "02",
    title: "FIND YOUR DIRECTION",
    description: "Explore three distinct creative directions shaped around your brief.",
    color: styles.yellow,
  },
  {
    number: "03",
    title: "MAKE IT YOURS",
    description: "Refine your favorite and collect references for your moodboard.",
    color: styles.pink,
  },
];

function StartButton({ children, yellow = false }: { children: ReactNode; yellow?: boolean }) {
  return (
    <Link
      className={yellow ? `${styles.button} ${styles.buttonYellow}` : styles.button}
      href="/create"
    >
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}

export function LandingPage() {
  return (
    <div className={styles.page}>
      <SiteHeader action={<StartButton yellow>START CREATING</StartButton>} />
      <main className={styles.content}>
        <section className={styles.hero} aria-labelledby="landing-title">
          <div className={styles.heroCopy}>
            <span className={`${styles.sticker} ${styles.green}`}>YOUR CREATIVE SIDEKICK</span>
            <h1 id="landing-title">
              GOOD IDEAS
              <br />
              START WITH A
              <br />
              <span>LITTLE MESS.</span>
            </h1>
            <p>
              Turn a rough idea into a creative direction. Explore the mood, colors, and visual
              world behind your next brand.
            </p>
            <StartButton>LET’S FIND YOUR DIRECTION</StartButton>
            <small>NO ACCOUNT NEEDED TO EXPLORE</small>
          </div>
          <div className={styles.previewWrap}>
            <span className={`${styles.sticker} ${styles.pink} ${styles.promptSticker}`}>
              NO PERFECT PROMPT NEEDED
            </span>
            <aside className={styles.preview} aria-label="Creative direction preview">
              <span className={`${styles.sticker} ${styles.pink} ${styles.previewTag}`}>
                A LITTLE PREVIEW
              </span>
              <h2>
                THE CREATIVE
                <br />
                <strong>SPARK</strong>
              </h2>
              <p>From a brain dump to a brand world worth exploring.</p>
              <div className={styles.swatches} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
              <small>01 &nbsp;/&nbsp; IDEA TO DIRECTION</small>
            </aside>
          </div>
        </section>
        <section className={styles.how} id="how-it-works" aria-labelledby="how-title">
          <span className={`${styles.sticker} ${styles.yellow}`}>HOW IT WORKS</span>
          <h2 id="how-title">FROM MESSY TO MEANINGFUL.</h2>
          <p>A little structure for your next big idea.</p>
          <div className={styles.steps}>
            {steps.map((step) => (
              <article className={styles.step} key={step.number}>
                <span className={`${styles.sticker} ${step.color}`}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.closing}>
          <div>
            <h2>READY WHEN YOU ARE.</h2>
            <p>Your next idea doesn’t have to start perfect.</p>
          </div>
          <StartButton yellow>START A NEW BRIEF</StartButton>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
