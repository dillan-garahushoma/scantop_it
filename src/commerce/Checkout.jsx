import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  ShoppingBag,
  CreditCard,
  Store,
  LockKeyhole,
  Trash2,
  Plus,
  Minus,
  X,
  MapPin,
  Package,
  ChevronDown,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { CONTACT } from "@/lib/site-data";
import { getProduct, money, request } from "./store";
import { cartLines, canOrder, orderPayload, paynowUrl } from "./checkout-model";
import "./cart.css";

// Adapted from the supplied 21st.dev checkout-block and credit-card-form.
// The card displays the reservation. All payment credentials stay with Paynow.
function PaymentCard({ online, total, name }) {
  return (
    <div className="co-perspective" aria-hidden="true">
      <div className={"co-card" + (online ? " flipped" : "")}>
        {["Pay on collection", "Paynow"].map((label, i) => (
          <div className="co-face" key={label}>
            <div className="co-flex">
              <b>Scantop</b>
              {i ? <LockKeyhole /> : <Store />}
            </div>
            <div>
              <small>{label}</small>
              <strong>{total}</strong>
            </div>
            <div className="co-flex">
              <span>{name}</span>
              <small>{i ? "30 min hold" : "24 hr hold"}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Summary({ lines, edit, total, currency, step, valid }) {
  return (
    <aside className="co-summary">
      <h3>
        <ShoppingBag size={19} />
        Order summary
      </h3>
      <div className="co-items">
        {lines.map(({ p, id, n, price }) => (
          <div key={id} className="co-item">
            <div className="co-picture">
              {p?.images?.[0] ? (
                <img src={p.images[0].src} alt="" />
              ) : (
                <Package />
              )}
            </div>
            <div>
              <b>{p?.name || "Unavailable item"}</b>
              <small>
                {p?.available
                  ? money(price, currency) + " each"
                  : "Remove to continue"}
              </small>
              {!step ? (
                <div className="co-qty">
                  <button
                    type="button"
                    disabled={n <= 1}
                    aria-label={"Decrease " + (p?.name || "quantity")}
                    onClick={() => edit(id, n - 1)}
                  >
                    <Minus />
                  </button>
                  <input
                    aria-label={"Quantity for " + (p?.name || id)}
                    type="number"
                    value={n}
                    min="1"
                    max="999"
                    onChange={(e) =>
                      edit(
                        id,
                        e.target.value === ""
                          ? ""
                          : Math.max(
                              1,
                              Math.min(999, Math.floor(Number(e.target.value))),
                            ),
                      )
                    }
                    onBlur={() => {
                      if (!n) edit(id, 1);
                    }}
                  />
                  <button
                    type="button"
                    disabled={n >= 999}
                    aria-label={"Increase " + (p?.name || "quantity")}
                    onClick={() => edit(id, n + 1)}
                  >
                    <Plus />
                  </button>
                  <button
                    type="button"
                    aria-label={"Remove " + (p?.name || "item")}
                    onClick={() => edit(id, 0)}
                  >
                    <Trash2 />
                  </button>
                </div>
              ) : (
                <small>Quantity · {n}</small>
              )}
            </div>
            {p?.available && n > 0 && <b>{money(price * n, currency)}</b>}
          </div>
        ))}
      </div>
      {valid && (
        <>
          <div className="co-flex co-fee">
            Showroom collection <span>Free</span>
          </div>
          <div className="co-flex co-total">
            Total <strong>{total}</strong>
          </div>
        </>
      )}
    </aside>
  );
}
function Confirmation({ receipt, close }) {
  const held = receipt.state === "pending";
  return (
    <div className="co-result">
      <CheckCircle2 size={38} />
      <Dialog.Title>
        {held
          ? "Reserved for collection"
          : receipt.state === "preview"
            ? "Preview complete"
            : "Payment confirmation pending"}
      </Dialog.Title>
      <p>
        {held
          ? "Please pay and collect at Belvedere Square, Harare, before " +
            new Date(receipt.expires).toLocaleString("en-GB", {
              timeZone: "Africa/Harare",
              dateStyle: "medium",
              timeStyle: "short",
            }) +
            " (Harare time). Bring this reference."
          : receipt.state === "preview"
            ? "No stock was reserved and no payment was taken."
            : "Keep this reference. Confirm payment with Scantop before trying again."}
      </p>
      {receipt.reference && (
        <>
          <strong>{receipt.reference}</strong>
          <a href="/contact">Contact Scantop</a>
        </>
      )}
      <button className="co-primary" onClick={close}>
        Done
      </button>
    </div>
  );
}
export function Checkout({ items, change, close, attempt, returned, preview }) {
  const [step, setStep] = useState(0),
    [currency, choose] = useState("USD"),
    [method, pay] = useState("offline");
  const [customer, update] = useState(
    preview
      ? {
          name: "Sample customer",
          email: "demo@example.invalid",
          phone: "000000000",
        }
      : { name: "", email: "", phone: "" },
  );
  const [online, methods] = useState(preview ? ["USD", "ZiG"] : []),
    [busy, lock] = useState(false),
    [error, warn] = useState("");
  const [receipt, confirm] = useState(returned);
  const content = useRef(),
    submitting = useRef(false);
  useEffect(() => {
    if (preview || receipt) return;
    let active = true;
    request("methods")
      .then((r) => {
        if (active && Array.isArray(r?.online)) methods(r.online);
      })
      .catch(() => {
        if (active) methods([]);
      });
    return () => {
      active = false;
    };
  }, [preview, receipt]);
  const lines = cartLines(
    items,
    preview ? () => preview : getProduct,
    currency,
  );
  const valid = canOrder(lines);
  const total = valid
    ? money(
        lines.reduce((s, l) => s + l.price * l.n, 0),
        currency,
      )
    : "";
  const isOnline = method === "online";
  function go(index) {
    warn("");
    setStep(index);
    requestAnimationFrame(() => {
      content.current?.scrollTo(0, 0);
      content.current
        ?.querySelector("h3[tabindex]")
        ?.focus({ preventScroll: true });
    });
  }
  function edit(id, n) {
    warn("");
    const next = items
      .map((item) => (item.id === id ? { id, n } : item))
      .filter((i) => i.n !== 0);
    change(next);
    if (!next.length) close();
  }
  async function submit(e) {
    e.preventDefault();
    if (submitting.current || !valid) return;
    if (
      !step &&
      (customer.name.trim().length < 2 ||
        !/^[+0-9 ().-]{7,25}$/.test(customer.phone.trim()) ||
        customer.phone.replace(/\D/g, "").length < 7)
    )
      return warn(
        "Enter your name and a phone number with at least seven digits.",
      );
    if (step < 2) return go(step + 1);
    if (preview) {
      confirm({ state: "preview" });
      return;
    }
    submitting.current = true;
    lock(true);
    warn("");
    try {
      const payload = orderPayload(customer, currency, method, lines, online);
      const token = JSON.stringify(payload);
      if (attempt.current.token !== token)
        attempt.current = { token, id: crypto.randomUUID() };
      const result = await request("checkout", payload, attempt.current.id);
      if (!result?.reference)
        throw Error("Order could not be confirmed. Try again.");
      if (result.url) {
        const url = paynowUrl(result.url);
        location.assign(url);
        change([]);
        confirm(result);
        return;
      }
      confirm(result);
      change([]);
      attempt.current = {};
    } catch (err) {
      warn(err.message);
    } finally {
      submitting.current = false;
      lock(false);
    }
  }
  const input = (k, label, type, attrs = {}) => (
    <label>
      {label}
      <input
        type={type}
        autoComplete={type === "text" ? "name" : type}
        value={customer[k]}
        onChange={(e) => update({ ...customer, [k]: e.target.value })}
        required
        {...attrs}
      />
    </label>
  );
  const steps = ["Details", "Payment", "Review"];
  return (
    <Dialog.Root
      open
      onOpenChange={(v) => {
        if (!v && !busy) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="shop-shade" />
        <Dialog.Content
          ref={content}
          className="co"
          aria-describedby={undefined}
        >
          <button
            type="button"
            className="co-close"
            onClick={close}
            disabled={busy}
            aria-label="Close checkout"
          >
            <X />
          </button>
          {receipt ? (
            <Confirmation receipt={receipt} close={close} />
          ) : (
            <>
              <Dialog.Title>Checkout</Dialog.Title>
              {preview && (
                <p className="co-demo">
                  Preview only · Sample prices and payment options. No orders
                  are placed.
                </p>
              )}
              <ol className="co-steps">
                {steps.map((label, i) => (
                  <li
                    key={label}
                    data-active={i <= step}
                    aria-current={step === i ? "step" : undefined}
                  >
                    <button disabled={i >= step || busy} onClick={() => go(i)}>
                      <span>{i < step ? <Check size={15} /> : i + 1}</span>
                      {label}
                    </button>
                  </li>
                ))}
              </ol>
              <div className="co-grid">
                <form onSubmit={submit}>
                  <fieldset disabled={busy}>
                    <div className="co-section" key={step}>
                      {step === 0 ? (
                        <>
                          <h3 tabIndex={-1}>Your details</h3>
                          {input("name", "Full name", "text", {
                            minLength: 2,
                            maxLength: 120,
                          })}
                          {input("email", "Email address", "email", {
                            maxLength: 200,
                          })}
                          {input("phone", "Phone", "tel", { maxLength: 25 })}
                          <div className="co-location">
                            <MapPin size={20} />
                            <div>
                              <b>Collect from Scantop</b>
                              <p>{CONTACT.addressLines.join(", ")}</p>
                            </div>
                          </div>
                        </>
                      ) : step === 1 ? (
                        <>
                          <div className="co-flex">
                            <h3 tabIndex={-1}>Payment</h3>
                            <div
                              role="group"
                              aria-label="Currency"
                              className="co-switch"
                            >
                              {["USD", "ZiG"].map((c) => (
                                <button
                                  key={c}
                                  type="button"
                                  aria-pressed={currency === c}
                                  onClick={() => {
                                    choose(c);
                                    if (!online.includes(c)) pay("offline");
                                  }}
                                >
                                  {c}
                                </button>
                              ))}
                            </div>
                          </div>
                          <PaymentCard
                            online={isOnline}
                            name={customer.name}
                            total={total}
                          />
                          <label className="co-method">
                            <Store />
                            <span>
                              Pay on collection
                              <small>Collect within 24 hours.</small>
                            </span>
                            <input
                              type="radio"
                              name="payment"
                              checked={!isOnline}
                              onChange={() => pay("offline")}
                            />
                          </label>
                          {online.includes(currency) && (
                            <label className="co-method">
                              <CreditCard />
                              <span>
                                Pay online with Paynow
                                <small>
                                  Complete payment on Paynow within 30 minutes.
                                </small>
                              </span>
                              <input
                                type="radio"
                                name="payment"
                                checked={isOnline}
                                onChange={() => pay("online")}
                              />
                            </label>
                          )}
                        </>
                      ) : (
                        <>
                          <h3 tabIndex={-1}>Review your order</h3>
                          <div className="co-review">
                            <div className="co-flex">
                              <b>Contact details</b>
                              <button type="button" onClick={() => go(0)}>
                                Edit
                              </button>
                            </div>
                            {customer.name}
                            <br />
                            {customer.email}
                            <br />
                            {customer.phone}
                          </div>
                          <div className="co-review">
                            <div className="co-flex">
                              <b>Payment</b>
                              <button type="button" onClick={() => go(1)}>
                                Edit
                              </button>
                            </div>
                            {isOnline
                              ? "Pay online with Paynow within 30 minutes."
                              : "Pay on collection within 24 hours."}
                          </div>
                          <div className="co-location">
                            <MapPin />
                            <div>
                              <b>Showroom collection</b>
                              <p>{CONTACT.addressLines.join(", ")}</p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    {!valid && (
                      <p role="alert">
                        {items.length > 40
                          ? "Limit each order to 40 different products."
                          : "Check the availability and quantity of each item."}
                      </p>
                    )}
                    {error && (
                      <p role="alert">
                        {error}{" "}
                        {/(stock|price) changed/i.test(error) && (
                          <button
                            type="button"
                            onClick={() => location.reload()}
                          >
                            Refresh catalogue
                          </button>
                        )}
                      </p>
                    )}
                    <div className="co-controls">
                      {step > 0 && (
                        <button
                          className="co-prev"
                          type="button"
                          onClick={() => go(step - 1)}
                          aria-label="Back"
                        >
                          <ArrowLeft size={19} />
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={!valid || busy}
                        className="co-primary"
                      >
                        {busy
                          ? "Confirming…"
                          : step === 0
                            ? "Continue to payment"
                            : step === 1
                              ? "Review order"
                              : preview
                                ? "Finish preview"
                                : isOnline
                                  ? "Continue to Paynow"
                                  : "Reserve for collection"}{" "}
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </fieldset>
                </form>
                <Summary {...{ lines, edit, total, currency, step, valid }} />
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function CheckoutPreview({ products }) {
  const [items, set] = useState(null);
  const attempt = useRef({});
  const product = products.find(
    (p) => p.status === "published" && p.images.length,
  );
  if (!product) return null;
  const example = {
    ...product,
    usd: 14500,
    zig: 450000,
    sell: true,
    available: true,
  };
  return (
    <>
      <button
        type="button"
        className="co-test"
        onClick={() => set([{ id: example.id, n: 1 }])}
      >
        <ShoppingBag size={18} />
        Preview checkout
      </button>
      {items && (
        <Checkout
          items={items}
          change={set}
          close={() => set(null)}
          attempt={attempt}
          preview={example}
        />
      )}
    </>
  );
}
