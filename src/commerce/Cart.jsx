import { useState, createContext, useContext, useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { Checkout } from "./Checkout";
import { money } from "./store";
import "./cart.css";
const Context = createContext(null);
const storage = "scantop-cart";
function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(storage))?.items;
    if (Array.isArray(items))
      return items.filter(
        (i) =>
          typeof i.id === "string" &&
          Number.isInteger(i.n) &&
          i.n > 0 &&
          i.n <= 999,
      );
  } catch {}
  return [];
}
export function Buy({ product, amount }) {
  const add = useContext(Context);
  if (!product.sell) return null;
  return (
    <div className="shop-buy">
      <span>
        <strong>{money(product.usd, "USD")}</strong> ·{" "}
        {money(product.zig, "ZiG")}
      </span>
      {product.available ? (
        <button
          type="button"
          className="btn-primary"
          onClick={() => add(product, amount)}
        >
          Add to cart
        </button>
      ) : (
        <p>Out of stock · Enquire below</p>
      )}
    </div>
  );
}
export function CartProvider({ children }) {
  const [items, set] = useState(readCart);
  const [returned, clearReturn] = useState(() => {
    const ref = new URLSearchParams(location.search).get("order");
    return /^[a-f0-9-]{36}$/.test(ref || "")
      ? { reference: ref, state: "returned" }
      : null;
  });
  const [open, show] = useState(Boolean(returned));
  const attempt = useRef({});
  function change(next) {
    set(next);
    try {
      localStorage.setItem(
        storage,
        JSON.stringify({ items: next.map((i) => ({ ...i, n: i.n || 1 })) }),
      );
    } catch {}
  }
  function close() {
    if (returned) {
      const url = new URL(location.href);
      url.searchParams.delete("order");
      history.replaceState(history.state, "", url);
      clearReturn(null);
    }
    if (items.some((i) => !i.n))
      change(items.map((i) => ({ ...i, n: i.n || 1 })));
    show(false);
  }
  function add(p, n) {
    change(
      items.some((i) => i.id === p.id)
        ? items.map((i) =>
            i.id === p.id ? { ...i, n: Math.min(999, i.n + n) } : i,
          )
        : [...items, { id: p.id, n }],
    );
    show(true);
  }
  return (
    <Context.Provider value={add}>
      {children}
      {items.length > 0 && (
        <button className="shop-trigger" onClick={() => show(true)}>
          <ShoppingBag size={18} /> Cart ·{" "}
          {items.reduce((s, i) => s + Number(i.n), 0)}
        </button>
      )}
      {open && <Checkout {...{ items, change, close, attempt, returned }} />}
    </Context.Provider>
  );
}
