"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { currentDirections, useGuestState } from "@/features/guest/guest-store";
import { DirectionDetail } from "./direction-detail";
import { RefineForm } from "./refine-form";

/** False on the server and during hydration, true once the browser has taken over. */
function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

/**
 * The detail page for one of the visitor's generated directions. They live in
 * this browser only, so the page is filled in once it loads here.
 */
export function GeneratedDirectionDetail({ directionId }: { directionId: string }) {
  const hydrated = useHydrated();
  const directions = currentDirections(useGuestState());
  const position = directions?.findIndex(({ id }) => id === directionId) ?? -1;
  const direction = directions?.[position];

  if (direction && directions) {
    return (
      <DirectionDetail
        direction={direction}
        position={position + 1}
        total={directions.length}
        isSample={false}
        refine={<RefineForm directionId={direction.id} />}
      />
    );
  }

  return (
    <div className="min-h-screen bg-ruled">
      <SiteHeader
        action={<NewBriefButton />}
        link={{ href: "/create/directions", label: "ALL DIRECTIONS" }}
      />
      <main className="mx-auto max-w-[1440px] px-5 pt-7 pb-[60px] md:px-[5.2%] md:pt-[39px]">
        {hydrated ? (
          <>
            <h1 className="text-[clamp(32px,9vw,43px)] leading-[1.2] font-extrabold tracking-[-0.035em] md:text-[clamp(42px,4.45vw,64px)]">
              THIS DIRECTION ISN’T HERE.
            </h1>
            <p className="mt-3 max-w-[560px] text-[14px] leading-[1.4] md:text-[17px]">
              Your directions are kept in this browser only. They may have been cleared, or made for
              a different brief.
            </p>
            <Link
              href="/create/directions"
              className="mt-6 inline-flex min-h-11 items-center rounded-[3px] border-[1.5px] border-ink bg-ink px-5 font-label text-[12px] leading-[normal] font-bold text-white"
            >
              SEE YOUR DIRECTIONS{" "}
              <span aria-hidden="true" className="ml-[10px]">
                ↗
              </span>
            </Link>
          </>
        ) : (
          <p role="status" className="text-[14px] md:text-[17px]">
            Loading your direction…
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
