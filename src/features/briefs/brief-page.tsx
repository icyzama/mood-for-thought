"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { projectTypes, useBriefDraft, type ProjectType } from "./brief-draft";
import { NewBriefButton } from "./new-brief-button";
import styles from "./brief-page.module.css";

export function BriefPage() {
  const router = useRouter();
  const {
    draft: { brief, types },
    setDraft,
  } = useBriefDraft();
  const [notice, setNotice] = useState("");

  function toggleType(type: ProjectType) {
    setDraft((draft) => ({
      ...draft,
      types: draft.types.includes(type)
        ? draft.types.filter((item) => item !== type)
        : [...draft.types, type],
    }));
  }

  function previewDirections(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!brief.trim()) {
      setNotice("Describe your idea before previewing directions.");
      document.getElementById("brief")?.focus();
      return;
    }
    setNotice("");
    router.push("/create/directions");
  }

  return (
    <div className={styles.page}>
      <SiteHeader action={<NewBriefButton />} />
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
            <form onSubmit={previewDirections}>
              <label className="sr-only" htmlFor="brief">
                Describe your creative idea
              </label>
              <textarea
                id="brief"
                required
                value={brief}
                onChange={(event) => {
                  const value = event.target.value;
                  setDraft((draft) => ({ ...draft, brief: value }));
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
                  PREVIEW DIRECTIONS <span aria-hidden="true">↗</span>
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
