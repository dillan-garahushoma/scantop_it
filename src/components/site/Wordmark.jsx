// FILE LOCATION IN THE SITE: src/components/site/Wordmark.jsx
import { Image } from "@/components/ui/image";

// The logo ships with the website itself (public/assets/brand), not from external hosting.
export const LOGO_URL = "/assets/brand/scantop-logo.png";

/**
 * The supplied Scantop logo, rendered at its natural 3.9:1 ratio.
 * `tone="light"` sets it on a light plate so it stays legible on dark surfaces
 * without recolouring the mark.
 */
export default function Wordmark({ tone = "ink", size = "md" }) {
  const height = size === "sm" ? "h-6" : "h-8 sm:h-9";

  const mark = (
    <Image
      src={LOGO_URL}
      alt="Scantop IT Solutions"
      className={`${height} w-auto object-contain`}
      fittingType="fit"
      loading="eager"
    />
  );

  if (tone === "light") {
    return (
      <span className="inline-flex items-center rounded-lg bg-surface px-3 py-2">{mark}</span>
    );
  }

  return <span className="inline-flex items-center">{mark}</span>;
}
