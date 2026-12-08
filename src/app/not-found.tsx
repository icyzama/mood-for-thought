import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";

export const metadata: Metadata = { title: "Page not found | Mood for Thought" };

/** Shown for any URL that doesn't exist. */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-ruled">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-6 md:px-[5.2%]">
        <EmptyState
          title="HMM, THIS PAGE"
          highlight="ISN’T HERE."
          action={{ href: "/create", label: "BACK TO YOUR BRIEF" }}
        >
          The link may be old or mistyped. Your brief is still safe in this browser.
        </EmptyState>
      </main>
      <SiteFooter />
    </div>
  );
}
