// FILE LOCATION IN THE SITE: src/components/site/SiteLayout.jsx
import Preloader from "@/components/site/Preloader";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import QuoteDrawer from "@/components/quote/QuoteDrawer";
import QuoteMobileBar from "@/components/quote/QuoteMobileBar";
import { QuoteProvider, useQuote } from "@/lib/QuoteContext";

export default function SiteLayout({ children }) {
  return (
    <QuoteProvider>
      <Chrome>{children}</Chrome>
    </QuoteProvider>
  );
}

function Chrome({ children }) {
  const { count } = useQuote();

  return (
    <div className={`flex min-h-screen flex-col bg-surface text-ink ${count > 0 ? "pb-[76px] lg:pb-0" : ""}`}>
      <Preloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <QuoteDrawer />
      <QuoteMobileBar />
    </div>
  );
}
