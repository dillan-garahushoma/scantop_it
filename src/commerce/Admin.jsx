import { CheckoutPreview } from "./Checkout";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import {
  KeyRound,
  Package,
  Boxes,
  ShoppingBag,
  MessagesSquare,
  Users,
  History,
  LogOut,
  ArrowLeft,
  Plus,
  RefreshCw,
  Search,
  ImageOff,
  Pencil,
  ChevronRight,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";
import { post, money } from "./store";
import { Editor, Count, Inbox, Orders, Team } from "./Workspace";
import "./admin.css";
import { staffKey as storage, consumeCallback } from "./account";
import SignIn from "./SignIn";
import Loader from "@/components/kokonutui/loader";

const screens = {
  Products: Package,
  Stock: Boxes,
  Orders: ShoppingBag,
  Quotes: MessagesSquare,
  Team: Users,
  Activity: History,
};
const labels = {
  Products: "Manage your equipment, pricing and listings.",
  Stock: "Check physical counts, reservations and available units.",
  Orders: "Confirm receipts and hand over paid orders.",
  Quotes: "Follow up on customer requests and quotations.",
  Team: "Give each person access through their own verified email.",
  Activity: "Recent changes to products, stock and permissions.",
};
const logo = (
  <img
    className="sc-logo"
    src="/assets/brand/scantop-logo.png"
    alt="Scantop IT Solutions"
  />
);
export default function Admin() {
  const [callback, resetCallback] = useState(() =>
    consumeCallback(window.location, window.history, window.sessionStorage),
  );
  const [changing, change] = useState(false);
  const [session, auth] = useState(callback.session),
    [data, set] = useState(null),
    [error, fail] = useState(""),
    [view, go] = useState(""),
    [selected, open] = useState(null),
    [busy, lock] = useState(false);
  const generation = useRef(0);
  function logout() {
    generation.current++;
    sessionStorage.removeItem(storage);
    post("/auth/v1/logout?scope=local", {}, session).catch(() => {});
    change(false);
    auth(null);
    set(null);
    open(null);
    fail("");
    go("");
  }
  function rpc(op, d = {}) {
    return post("/rest/v1/rpc/scantop_admin", { op, d }, session);
  }
  async function refresh() {
    const id = ++generation.current;
    try {
      const result = await rpc("read");
      if (id === generation.current) {
        set(result);
        fail("");
        open((previous) =>
          previous?.id && !result.products.some((p) => p.id === previous.id)
            ? null
            : previous,
        );
      }
    } catch (e) {
      if (id === generation.current) {
        fail(e.message);
        set(null);
      }
    }
  }
  useEffect(() => {
    if (!session) return;
    refresh();
    const interval = setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => {
      generation.current++;
      clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, [session]);
  async function run(op, d) {
    if (busy) return;
    lock(true);
    try {
      const body = typeof d === "function" ? await d() : d;
      await rpc(op, body);
      open(null);
      await refresh();
      toast.success(
        {
          save: "Product saved",
          count: "Stock updated",
          grant: "Access updated",
          revoke: "Access revoked",
          delete: "Product deleted",
          archive: "Product archived",
          restore: "Restored as draft",
        }[op] || "Changes saved",
      );
      return true;
    } catch (e) {
      toast.error(e.message);
      return false;
    } finally {
      lock(false);
    }
  }
  if (!session || changing)
    return (
      <SignIn
        session={session}
        callback={callback}
        onBack={() => change(false)}
        onChanged={() => {
          resetCallback({});
          sessionStorage.removeItem(storage);
          if (session) logout();
        }}
        onSignIn={(token) => {
          resetCallback({});
          sessionStorage.setItem(storage, token);
          change(false);
          auth(token);
        }}
      />
    );
  if (!data && !error)
    return (
      <div className="sc-login">
        <Loader title="Opening workspace…" subtitle="" />
      </div>
    );
  if (!data)
    return (
      <div className="sc">
        <div className="sc-login">
          <div>
            {logo}
            <h2>{error || "Opening workspace…"}</h2>
            {error && (
              <>
                <button onClick={refresh}>Retry</button>
                <button onClick={logout}>Sign out</button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  const boss = data.roles.includes("owner");
  const can = (role) => boss || data.roles.includes(role);
  const pages = Object.keys(screens).filter(
    (k) =>
      ({
        Products: can("editor"),
        Stock: can("stock"),
        Orders: can("sales") || can("cashier"),
        Quotes: can("sales"),
        Team: boss,
        Activity: can("stock"),
      })[k],
  );
  const page = pages.includes(view) ? view : pages[0];
  const navigate = (k) => {
    if (selected && !confirm("Leave this form without saving?")) return;
    open(null);
    go(k);
    window.scrollTo(0, 0);
  };
  const select = (p) => {
    open(p);
    window.scrollTo(0, 0);
  };
  const args = { data, run, boss, can, page, select, selected, busy, session };
  return (
    <div className="sc sc-layout">
      <aside>
        {logo}
        <nav aria-label="Workspace">
          {pages.map((k) => {
            const Icon = screens[k];
            return (
              <button
                key={k}
                onClick={() => navigate(k)}
                aria-current={page === k ? "page" : undefined}
              >
                <Icon />
                {k}
                {k === "Quotes" &&
                  data.requests.some((x) => x.stage === "New") && (
                    <b>
                      {data.requests.filter((x) => x.stage === "New").length}
                    </b>
                  )}
              </button>
            );
          })}
        </nav>
        <div className="sc-user">
          <strong>{boss ? "Owner" : data.roles.join(", ")}</strong>
          <small>Scantop IT Solutions</small>
          <button onClick={logout}>
            <LogOut />
            Sign out
          </button>
        </div>
      </aside>
      <main>
        <div className="sc-bar">
          <span>
            Scantop <span>/</span> <strong>{page}</strong>
          </span>
          <div className="sc-actions">
            <button
              type="button"
              className="sc-pass"
              aria-label="Change password"
              title="Change password"
              onClick={() => {
                if (!selected || confirm("Leave this form without saving?")) {
                  open(null);
                  change(true);
                }
              }}
            >
              <KeyRound />
              <span>Change password</span>
            </button>
            <button aria-label="Refresh" onClick={refresh}>
              <RefreshCw />
            </button>
            <a target="_blank" rel="noreferrer" href="/products">
              View store <ExternalLink />
            </a>
            <button
              className="sc-mobile"
              aria-label="Sign out"
              onClick={logout}
            >
              <LogOut />
            </button>
          </div>
        </div>
        {selected ? (
          <button className="sc-back" onClick={() => navigate(page)}>
            <ArrowLeft />
            Back to {page.toLowerCase()}
          </button>
        ) : (
          <div className="sc-heading">
            <div>
              <h1>{page}</h1>
              <p>{labels[page]}</p>
            </div>
            {page === "Products" && (
              <div className="sc-actions">
                {boss && <CheckoutPreview products={data.products} />}
                <button className="sc-primary" onClick={() => select({})}>
                  <Plus />
                  Add product
                </button>
              </div>
            )}
          </div>
        )}
        <fieldset disabled={busy}>
          {["Products", "Stock"].includes(page) && (
            <Catalogue key={page} {...args} />
          )}
          {page === "Quotes" && <Inbox {...args} />}
          {page === "Team" && <Team {...args} />}
          {page === "Orders" && <Orders {...args} />}
          {page === "Activity" && (
            <div className="sc-panel">
              {data.audit.length === 0 ? (
                <p>No activity yet.</p>
              ) : (
                data.audit.map((a) => (
                  <div className="sc-line" key={a.id}>
                    <div>
                      <strong>
                        {a.action} · {a.detail?.sku || a.subject}
                      </strong>
                      <p>
                        {a.action === "count"
                          ? (a.detail.from ?? "Uncounted") +
                            " → " +
                            a.detail.to +
                            " · " +
                            a.detail.reason
                          : a.detail?.status || a.detail?.roles?.join(", ")}
                      </p>
                      <small>{a.actor || "System"}</small>
                    </div>
                    <small>{new Date(a.created_at).toLocaleString()}</small>
                  </div>
                ))
              )}
            </div>
          )}
        </fieldset>
      </main>
    </div>
  );
}
function Catalogue(props) {
  const { page, data, select, selected, boss } = props;
  const [q, search] = useState(""),
    [cat, filter] = useState(""),
    [tab, choose] = useState("All"),
    [extra, narrow] = useState(""),
    [offset, move] = useState(0);
  const stock = page === "Stock";
  const tabs = stock
    ? ["All", "Low stock", "Sold out", "Uncounted"]
    : ["All", "Published", "Draft", "Archived"];
  const match = data.products.filter(
    (p) =>
      (!cat || p.category === cat) &&
      [p.name, p.manufacturer, p.model, p.sku]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()) &&
      (!extra ||
        {
          "Quote only": !p.sell,
          "Buy online": p.sell,
          "Missing photo": !p.images.length,
          "Needs verification": !p.verified,
        }[extra]),
  );
  const rows = (t) =>
    match.filter(
      (p) =>
        t === "All" ||
        (stock
          ? {
              "Low stock": p.qty - p.held > 0 && p.qty - p.held <= p.threshold,
              "Sold out": p.qty !== null && p.qty === p.held,
              Uncounted: p.qty === null,
            }[t]
          : p.status === t.toLowerCase()),
    );
  const list = rows(tab),
    start = offset >= list.length ? 0 : offset;
  if (selected)
    return stock ? (
      <Count {...props} />
    ) : (
      <Editor key={selected.id || selected.duplicate || "new"} {...props} />
    );
  return (
    <>
      <div className="sc-tabs">
        {tabs.map((t) => (
          <button
            key={t}
            aria-pressed={tab === t}
            onClick={() => {
              choose(t);
              move(0);
            }}
          >
            {t} <b>{rows(t).length}</b>
          </button>
        ))}
      </div>
      <div className="sc-filters" onChange={() => move(0)}>
        <div>
          <Search />
          <input
            aria-label="Search products"
            type="search"
            placeholder="Search products, brands or SKUs"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </div>
        <select
          aria-label="Category"
          value={cat}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        {!stock && (
          <select
            aria-label="Listing filters"
            value={extra}
            onChange={(e) => narrow(e.target.value)}
          >
            <option value="">All listings</option>
            {[
              "Quote only",
              "Buy online",
              "Missing photo",
              "Needs verification",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        )}
      </div>
      <div className="sc-list">
        <div className="sc-row sc-labels">
          <span>Product</span>
          <span>{stock ? "On hand / reserved" : "Selling method"}</span>
          <span>{stock ? "Available" : "Status"}</span>
        </div>
        {list.slice(start, start + 10).map((p) => (
          <button className="sc-row" key={p.id} onClick={() => select(p)}>
            <span className="sc-item">
              <span className="sc-photo">
                {p.images[0] ? (
                  <img src={p.images[0].src} alt="" />
                ) : (
                  <ImageOff />
                )}
              </span>
              <span>
                <strong>{p.name}</strong>
                <small>
                  {p.manufacturer} · {p.sku}
                </small>
              </span>
            </span>
            <span>
              {stock ? (
                <>
                  {p.qty ?? "Uncounted"}
                  <small>{p.held} reserved</small>
                </>
              ) : p.sell ? (
                <>
                  {money(p.usd, "USD")}
                  <small>{money(p.zig, "ZiG")}</small>
                </>
              ) : (
                <>
                  Quote only<small>{p.subcategory}</small>
                </>
              )}
            </span>
            <span>
              {stock ? (
                <span className="sc-tag">
                  {p.qty === null
                    ? "Uncounted"
                    : p.qty === p.held
                      ? "Sold out"
                      : p.qty -
                        p.held +
                        (p.qty - p.held <= p.threshold
                          ? " · Low"
                          : " available")}
                </span>
              ) : (
                <>
                  <span className={"sc-tag sc-" + p.status}>{p.status}</span>
                  {!p.images.length && (
                    <small className="sc-warn">Missing photo</small>
                  )}
                </>
              )}
            </span>
            {stock ? (
              <Plus />
            ) : boss || p.status === "draft" ? (
              <Pencil />
            ) : (
              <ChevronRight />
            )}
          </button>
        ))}
        {!list.length && (
          <p className="sc-empty">No matching products. Try another filter.</p>
        )}
      </div>
      <div className="sc-line">
        <small>
          {list.length ? start + 1 : 0}–{Math.min(start + 10, list.length)} of{" "}
          {list.length} products
        </small>
        <div className="sc-actions">
          <button disabled={!start} onClick={() => move(start - 10)}>
            Previous
          </button>
          <button
            disabled={start + 10 >= list.length}
            onClick={() => move(start + 10)}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
