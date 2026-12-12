// FILE LOCATION IN THE SITE: src/components/quote/QuoteDrawer.jsx
import * as Dialog from "@radix-ui/react-dialog";
import { useRef } from "react";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, X, Trash2, ArrowRight } from "lucide-react";
import { useQuote } from "@/lib/QuoteContext";

export default function QuoteDrawer() {
  const { items, notes, setNotes, remove, setQuantity, clear, open, setOpen, count, totalUnits } = useQuote();
  const navigate = useNavigate();
  const returnFocus = useRef(null);

  const requestQuote = () => {
    setOpen(false);
    navigate({ to: "/enquiry", search: { intent: "quotation" } });
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink/35" />
      <Dialog.Content
        onOpenAutoFocus={() => { returnFocus.current = document.activeElement; toast.dismiss("quote-added"); }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          const target = returnFocus.current?.isConnected ? returnFocus.current : document.querySelector('.header-quote-list');
          target?.focus();
        }}
        aria-describedby={undefined}
        aria-labelledby="quote-title"
        className="fixed inset-y-0 right-0 z-[81] flex w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div>
            <Dialog.Title id="quote-title" className="h-card">
              Quote list
            </Dialog.Title>
            <p className="mt-1 text-[13.5px] text-ink-soft">
              {count === 0 ? "Nothing added yet" : `${count} item${count === 1 ? "" : "s"} · ${totalUnits} unit${totalUnits === 1 ? "" : "s"}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink-soft hover:text-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {count === 0 ? (
            <div className="rounded-xl border border-dashed border-line p-6 text-center">
              <p className="text-[15px] font-medium text-ink">Your quote list is empty.</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                Browse the product categories and add the equipment you would like quoted.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate({ to: "/products" });
                }}
                className="btn-secondary mt-5 w-full"
              >
                Browse products
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.key} className="rounded-xl border border-line p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[14.5px] font-semibold text-ink">{item.name}</p>
                        <p className="mt-0.5 text-[12.5px] text-ink-soft">{item.categoryName}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-soft hover:text-ink"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[12.5px] text-ink-soft">Quantity</span>
                      <div className="ml-auto flex items-center rounded-lg border border-line">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-11 w-11 items-center justify-center text-ink-soft hover:text-ink"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="999"
                          value={item.quantity}
                          onChange={(e) => setQuantity(item.key, Number(e.target.value) || 1)}
                          aria-label={`Quantity of ${item.name}`}
                          className="h-11 w-12 border-x border-line bg-transparent text-center text-[16px] font-medium text-ink focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-11 w-11 items-center justify-center text-ink-soft hover:text-ink"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <label htmlFor="quote-notes" className="mt-5 block text-[13px] font-medium text-ink">
                Brands, specifications or notes
              </label>
              <textarea
                id="quote-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any preferred brand, model or specification we should quote against."
                className="field mt-2 resize-none"
              />
              <button
                type="button"
                onClick={clear}
                className="mt-3 text-[13px] font-medium text-ink-soft underline underline-offset-2 hover:text-ink"
              >
                Clear list
              </button>
            </>
          )}
        </div>

        <div className="border-t border-line px-5 py-4 sm:px-6">
          <p className="text-[12.5px] leading-relaxed text-ink-soft">
            A quote request, not an order. We confirm specification, availability and price in writing.
          </p>
          <button type="button" onClick={requestQuote} disabled={count === 0} className="btn-primary mt-3 w-full">
            Request quotation <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
    </Dialog.Root>
  );
}
