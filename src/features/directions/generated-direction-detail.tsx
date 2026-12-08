"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { NewBriefButton } from "@/features/briefs/new-brief-button";
import { currentDirections, useGuestState } from "@/features/guest/guest-store";
import { useHydrated } from "@/lib/use-hydrated";
import { DirectionDetail } from "./direction-detail";
import { RefineForm } from "./refine-form";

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
          <EmptyState
            title="HMM, THIS DIRECTION"
            highlight="ISN’T HERE."
            action={{ href: "/create/directions", label: "SEE YOUR DIRECTIONS" }}
          >
            Your directions are kept in this browser only. They may have been cleared, or made for a
            different brief.
          </EmptyState>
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
