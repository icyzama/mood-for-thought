import type { Reference } from "./reference-schema";

/**
 * "Photo by Name on Unsplash · License", with links back to the photographer,
 * the photo and the license, as Unsplash's guidelines ask.
 */
export function ReferenceCredit({
  reference,
  className = "",
}: {
  reference: Reference;
  className?: string;
}) {
  const link = "underline underline-offset-2 hover:text-ink";
  return (
    <p className={`text-[11px] leading-[1.35] text-stone ${className}`}>
      Photo by{" "}
      <a href={reference.creatorUrl} target="_blank" rel="noopener noreferrer" className={link}>
        {reference.creatorName}
      </a>{" "}
      on{" "}
      <a href={reference.pageUrl} target="_blank" rel="noopener noreferrer" className={link}>
        Unsplash
      </a>{" "}
      ·{" "}
      <a href={reference.licenseUrl} target="_blank" rel="noopener noreferrer" className={link}>
        {reference.license}
      </a>
    </p>
  );
}
