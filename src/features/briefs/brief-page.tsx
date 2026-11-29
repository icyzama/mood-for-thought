"use client";

import { useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import styles from "./brief-page.module.css";

const projectTypes = ["Branding", "Packaging"] as const;
type ProjectType = (typeof projectTypes)[number];

const defaultTypes: ProjectType[] = ["Branding"];

export function BriefPage() {
  const [brief, setBrief] = useState("");
  const [types, setTypes] = useState<ProjectType[]>(defaultTypes);
  const [notice, setNotice] = useState("");

  function resetBrief() {
    setBrief("");
    setTypes(defaultTypes);
    setNotice("");
    document.getElementById("brief")?.focus();
  }

  function toggleType(type: ProjectType) {
    setTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type],
    );
  }

  function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Your brief is ready. AI direction generation is coming next.");
  }

  return (
    <div className={styles.page}>
      <SiteHeader
        action={
          <button className={styles.newButton} type="button" onClick={resetBrief}>
            + NEW
          </button>
        }
      />
      <main className={styles.content}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <span className={`${styles.sticker} ${styles.stickerGreen}`}>START HERE</span>
          <h1 id="hero-title">
            <span className="desktop-only">EVERY BIG IDEA</span>
            <span className="mobile-only">BIG IDEAS</span>
            <br />
            <span className={styles.highlight}>
              <span className="desktop-only">STARTS MESSY.</span>
              <span className="mobile-only">START MESSY.</span>
            </span>
          </h1>
          <span className={`${styles.sticker} ${styles.stickerPink} ${styles.heroSticker}`}>
            NO PERFECT PROMPT NEEDED
          </span>
          <p className={`${styles.heroCopy} desktop-only`}>
            Drop your rough idea. We’ll find its feeling, shape a direction, and gather the right
            references.
          </p>
          <p className={`${styles.heroCopy} mobile-only`}>
            Tell us what you’re making. A sentence or a brain dump both work.
          </p>
          <div className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </section>

        <div className={styles.workspace}>
          <section className={styles.composer} aria-labelledby="brief-title">
            <span className={`${styles.sticker} ${styles.composerSticker}`}>
              <span className="desktop-only">YOUR CREATIVE BRIEF</span>
              <span className="mobile-only">YOUR BRIEF</span>
            </span>
            <h2 id="brief-title">
              <span className="desktop-only">Tell us what you’re making</span>
              <span className="mobile-only">What’s the idea?</span>
            </h2>
            <p className={styles.hint}>
              <span className="desktop-only">A sentence or a brain dump both work.</span>
              <span className="mobile-only">No perfect prompt needed.</span>
            </p>
            <form onSubmit={submitBrief}>
              <label className="sr-only" htmlFor="brief">
                Describe your creative idea
              </label>
              <textarea
                id="brief"
                required
                value={brief}
                onChange={(event) => {
                  setBrief(event.target.value);
                  setNotice("");
                }}
                placeholder="I’m building a warm, modern brand for a neighborhood bakery. I want it to feel welcoming and handmade, but not too rustic."
              />
              <fieldset className={styles.projectTypes}>
                <legend>TYPE OF PROJECT</legend>
                <div>
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={
                        types.includes(type)
                          ? `${styles.typeButton} ${styles.selected}`
                          : styles.typeButton
                      }
                      aria-pressed={types.includes(type)}
                      onClick={() => toggleType(type)}
                    >
                      {type.toUpperCase()}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className={styles.formActions}>
                <button className={styles.submitButton} type="submit">
                  FIND MY DIRECTION <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
            {notice && (
              <p className={styles.notice} role="status">
                {notice}
              </p>
            )}
          </section>

          <aside className={styles.preview} aria-labelledby="preview-title">
            <span className={`${styles.sticker} ${styles.previewSticker}`}>A LITTLE PREVIEW</span>
            <h2 id="preview-title">
              THE CREATIVE
              <br />
              <strong>SPARK</strong>
            </h2>
            <p>Your brief becomes multiple ways forward. Pick one, remix it, make it yours.</p>
            <div className={styles.swatches} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className={styles.previewLabel}>01 &nbsp;/&nbsp; IDEA TO DIRECTION</span>
          </aside>
        </div>
        <p className={`${styles.footerNote} desktop-only`}>
          A CREATIVE SIDEKICK FOR WHEN THE BRIEF IS STILL A BLUR.
        </p>
        <span className={`${styles.sticker} ${styles.mobileBottom} mobile-only`}>
          IDEA TO DIRECTION &nbsp;/&nbsp; 01
        </span>
      </main>
      <SiteFooter />
    </div>
  );
}
