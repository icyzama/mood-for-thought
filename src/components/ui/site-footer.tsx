/**
 * The site footer. "sticky top-[100vh]" keeps it at the bottom of the window
 * on short pages (the page shells are min-h-screen) and in normal flow on
 * long ones, without changing any page layout.
 */
export function SiteFooter() {
  return (
    <footer className="sticky top-[100vh] bg-charcoal px-5 py-7 text-center font-body text-[14px] leading-normal text-chalk">
      © 2026 icyzama. All rights reserved.
    </footer>
  );
}
