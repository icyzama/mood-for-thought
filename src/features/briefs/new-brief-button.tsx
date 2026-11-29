"use client";

import { usePathname, useRouter } from "next/navigation";
import { emptyBrief, useBriefDraft } from "./brief-draft";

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
    <button
      type="button"
      onClick={startNewBrief}
      className="h-9 min-w-[94px] cursor-pointer rounded-[4px] border-[1.5px] border-ink bg-yellow font-label text-[10px] leading-[normal] font-bold max-md:h-11 max-md:w-full"
    >
      + NEW
    </button>
  );
}
