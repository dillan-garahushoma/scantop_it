// FILE LOCATION IN THE SITE: src/components/site/Preloader.jsx
import { useEffect, useState } from "react";

// The line drawing: a trace running from the top rack unit down to the bottom one.
const TRACE = "M34 46.5 H22 V92.5 H34";

/**
 * A short, self-dismissing opening curtain: a line-art server stack draws itself,
 * a red pulse runs along the trace, then the whole thing fades away.
 * It only ever shows on a full page load, never on navigation inside the site.
 */
export default function Preloader() {
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    const finish = () => setPhase((p) => (p === "loading" ? "leaving" : p));

    if (document.readyState === "complete") {
      const quick = setTimeout(finish, 550);
      return () => clearTimeout(quick);
    }

    const fallback = setTimeout(finish, 2600);
    window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("load", finish);
    };
  }, []);

  useEffect(() => {
    if (phase === "gone") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const t = setTimeout(() => setPhase("gone"), 460);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      data-leaving={phase === "leaving" ? "true" : undefined}
      className="pl-root fixed inset-0 z-[120] flex flex-col items-center justify-center gap-8 bg-surface"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-[132px] w-[132px] text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="presentation"
      >
        <rect x="34" y="38" width="72" height="17" rx="8.5" className="pl-stroke" style={{ animationDelay: "0ms" }} />
        <rect x="34" y="61" width="72" height="17" rx="8.5" className="pl-stroke" style={{ animationDelay: "110ms" }} />
        <rect x="34" y="84" width="72" height="17" rx="8.5" className="pl-stroke" style={{ animationDelay: "220ms" }} />

        <line x1="88" y1="46.5" x2="98" y2="46.5" className="pl-stroke" style={{ animationDelay: "280ms" }} />
        <line x1="88" y1="69.5" x2="98" y2="69.5" className="pl-stroke" style={{ animationDelay: "340ms" }} />
        <line x1="88" y1="92.5" x2="98" y2="92.5" className="pl-stroke" style={{ animationDelay: "400ms" }} />

        <path d={TRACE} className="pl-stroke" style={{ animationDelay: "300ms" }} />
        <circle cx="22" cy="69.5" r="2.4" className="pl-dot" style={{ animationDelay: "900ms" }} />

        <circle cx="46" cy="46.5" r="2.4" className="pl-dot" style={{ animationDelay: "700ms" }} />
        <circle cx="46" cy="69.5" r="2.9" className="pl-dot fill-accent" stroke="none" style={{ animationDelay: "780ms" }} />
        <circle cx="46" cy="92.5" r="2.4" className="pl-dot" style={{ animationDelay: "860ms" }} />

        <circle r="2.1" className="fill-accent" stroke="none">
          <animateMotion dur="2.6s" begin="1s" repeatCount="indefinite" path={TRACE} />
        </circle>
      </svg>

      <div className="flex flex-col items-center gap-3">
        <p className="pl-fade text-[10.5px] font-semibold uppercase tracking-[0.4em] text-ink-soft">Scantop</p>
        <span className="block h-[2px] w-[132px] overflow-hidden rounded-full bg-line">
          <span className="pl-bar block h-full w-full rounded-full bg-accent" />
        </span>
      </div>
    </div>
  );
}
