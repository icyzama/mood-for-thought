"use client";

import { usePathname, useRouter } from "next/navigation";
import { emptyBrief, useBriefDraft } from "./brief-draft";
import styles from "./new-brief-button.module.css";

/** Header action that clears the draft and returns to an empty brief form. */
export function NewBriefButton() {
  const { setDraft } = useBriefDraft();
  const pathname = usePathname();
  const router = useRouter();

  function startNewBrief() {
    setDraft(emptyBrief);
    if (pathname === "/create") {
      document.getElementById("brief")?.focus();
    } else {
      router.push("/create");
    }
  }

  return (
    <button className={styles.button} type="button" onClick={startNewBrief}>
      + NEW
    </button>
  );
}
