// FILE LOCATION IN THE SITE: src/components/quote/QuoteMobileBar.jsx
import { useQuote } from "@/lib/QuoteContext";

export default function QuoteMobileBar() {
  const { count, totalUnits, setOpen } = useQuote();

  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13.5px] font-medium text-ink">
          {count} item{count === 1 ? "" : "s"} · {totalUnits} unit{totalUnits === 1 ? "" : "s"}
        </p>
        <button type="button" onClick={() => setOpen(true)} className="btn-primary px-4 py-2.5 text-[14px]">
          Review quote
        </button>
      </div>
    </div>
  );
}
