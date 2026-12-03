// FILE LOCATION IN THE SITE: src/lib/QuoteContext.jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "scantop-quote-v1";

const QuoteContext = createContext(null);

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], notes: "" };
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      notes: typeof parsed.notes === "string" ? parsed.notes : "",
    };
  } catch {
    return { items: [], notes: "" };
  }
}

export function QuoteProvider({ children }) {
  const [items, setItems] = useState([]);
  const [notes, setNotes] = useState("");
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    setItems(stored.items);
    setNotes(stored.notes);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, notes }));
    } catch {
      /* storage unavailable — the list still works for this session */
    }
  }, [items, notes, ready]);

  const add = useCallback((type, category) => {
    const key = `${category.slug}:${type.id}`;
    setItems((current) =>
      current.some((i) => i.key === key)
        ? current
        : [
            ...current,
            {
              key,
              name: type.name,
              categoryName: category.name,
              categorySlug: category.slug,
              quantity: 1,
            },
          ]
    );
  }, []);

  const remove = useCallback((key) => {
    setItems((current) => current.filter((i) => i.key !== key));
  }, []);

  const setQuantity = useCallback((key, quantity) => {
    setItems((current) =>
      current.map((i) => (i.key === key ? { ...i, quantity: Math.min(999, Math.max(1, quantity)) } : i))
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setNotes("");
  }, []);

  const has = useCallback((key) => items.some((i) => i.key === key), [items]);

  const value = useMemo(
    () => ({
      items,
      notes,
      setNotes,
      add,
      remove,
      setQuantity,
      clear,
      has,
      open,
      setOpen,
      count: items.length,
      totalUnits: items.reduce((n, i) => n + i.quantity, 0),
    }),
    [items, notes, add, remove, setQuantity, clear, has, open]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote must be used inside QuoteProvider");
  return context;
}
