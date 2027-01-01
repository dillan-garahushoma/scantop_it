// FILE LOCATION IN THE SITE: src/components/site/SiteHeader.jsx
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, X, ArrowRight, Phone, MessageCircle, ClipboardList, Search } from "lucide-react";
import Wordmark from "@/components/site/Wordmark";
import { Image } from "@/components/ui/image";
import { useQuote } from "@/lib/QuoteContext";
import { CONTACT, PRODUCT_CATEGORIES, SERVICES } from "@/lib/site-data";
import { serviceDetailsLink } from "@/lib/service-presentation";

const SIMPLE_NAV = [
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  const [menu, setMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, setOpen } = useQuote();
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });

  const isHome = pathname === "/";
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    const update = () => setOverHero(window.scrollY < 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  useEffect(() => { setMenu(null); setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        headerRef.current?.querySelector('[aria-expanded="true"][data-nav-trigger]')?.focus();
        setMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    const onOutside = (e) => { if (!headerRef.current?.contains(e.target)) setMenu(null); };
    document.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (desktop.matches) setMobileOpen(false); else setMenu(null); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  return (
    <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
    <div ref={headerRef}
      className="site-header sticky top-0 z-50"
      data-home={isHome || undefined}
      data-overlay={isHome && overHero && !menu || undefined}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(null); }}
    >
      <header className="shell header-inner v2-header-inner flex items-center justify-between gap-6">
        <Link to="/" aria-label="Scantop IT Solutions — home" onClick={() => setMenu(null)}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <MenuTrigger
            label="Products"
            id="products"
            active={menu === "products"}
            onClick={() => setMenu(menu === "products" ? null : "products")}
          />
          <MenuTrigger
            label="Services"
            id="services"
            active={menu === "services"}
            onClick={() => setMenu(menu === "services" ? null : "services")}
          />
          {SIMPLE_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={() => { if (menu !== "search") setMenu(null); }}
              className="nav-link px-3 py-3 text-[14px] font-semibold text-ink-soft transition-colors hover:text-ink"
              activeProps={{ className: "text-ink" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {isHome && (
            <button
              type="button"
              className="home-search-trigger"
              data-nav-trigger
              aria-label="Search equipment"
              aria-expanded={menu === "search"}
              aria-controls={menu === "search" ? "catalogue-search" : undefined}
              onClick={() => setMenu(menu === "search" ? null : "search")}
            >
              {menu === "search" ? <X size={20} /> : <Search size={20} />}
            </button>
          )}
          {(!isHome || menu === "search") && (
            <form
              className="header-catalogue-search" id="catalogue-search" role="search"
              onSubmit={event => {
                event.preventDefault();
                const q = new FormData(event.currentTarget).get("q").trim();
                setMenu(null);
                navigate({ to: "/products", search: { q: q || undefined } });
              }}
            >
              <label htmlFor="header-query" className="sr-only">Search equipment</label>
              <input id="header-query" name="q" type="search" autoFocus={isHome}
                placeholder="Find equipment" maxLength={160} />
              <button type="submit" aria-label="Search catalogue">
                <Search size={18} aria-hidden="true" />
              </button>
            </form>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="header-quote-list inline-flex items-center gap-2 text-[13px] font-semibold text-ink"
            aria-label={`Quote list${count > 0 ? `, ${count} item${count === 1 ? "" : "s"}` : ""}`}
          >
            <ClipboardList aria-hidden="true" size={18} strokeWidth={1.5} />
            <span className="hidden sm:inline">Quote list</span>
            {count > 0 && (
              <span className="quote-count">
                ({count})
              </span>
            )}
          </button>
          <Dialog.Trigger asChild>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="menu-toggle flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
          </Dialog.Trigger>
        </div>
      </header>

      {(menu === "products" || menu === "services") && (
        <div id={`${menu}-menu`} aria-label={`${menu === "products" ? "Products" : "Services"} navigation`} className="header-dropdown absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-[0_20px_40px_-24px_rgba(24,34,48,0.25)] lg:block">
          <div className="shell py-8">{menu === "products" ? <ProductsMenu onNavigate={() => setMenu(null)} /> : <ServicesMenu onNavigate={() => setMenu(null)} />}</div>
        </div>
      )}

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} onQuote={() => { setMobileOpen(false); setOpen(true); }} count={count} />}
    </div>
    </Dialog.Root>
  );
}

function MenuTrigger({ label, id, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={active}
      aria-controls={active ? `${id}-menu` : undefined}
      data-nav-trigger
      className={`nav-link flex items-center gap-1.5 px-3 py-3 text-[14px] font-semibold transition-colors ${
        active ? "text-ink" : "text-ink-soft hover:text-ink"
      }`}
    >
      {label}
      <ChevronDown className={`h-4 w-4 transition-transform ${active ? "rotate-180" : ""}`} strokeWidth={1.75} />
    </button>
  );
}

function ProductsMenu({ onNavigate }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-[13px] font-medium text-ink-soft">Equipment we can source</p>
        <Link to="/products" onClick={onNavigate} className="btn-quiet">
          View all products <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="mt-4 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to="/products/$categorySlug"
            params={{ categorySlug: c.slug }}
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-soft"
          >
            <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-md bg-mist">
              <Image src={c.image} alt="" className="h-full w-full object-cover" fittingType="fill" />
            </span>
            <span className="text-[14.5px] font-medium text-ink">{c.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ServicesMenu({ onNavigate }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-[13px] font-medium text-ink-soft">Technical services</p>
        <Link to="/services" onClick={onNavigate} className="btn-quiet">
          View all services <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="mt-4 grid gap-1 sm:grid-cols-2">
        {SERVICES.map((s) => (
          <Link
            key={s.id}
            {...serviceDetailsLink(s.id)}
            onClick={onNavigate}
            className="rounded-lg px-3 py-2.5 transition-colors hover:bg-soft"
          >
            <span className="block text-[14.5px] font-medium text-ink">{s.name}</span>
            <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{s.summary}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function MobileMenu({ onClose, onQuote, count }) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[60] bg-surface" />
      <Dialog.Content aria-describedby={undefined} className="mobile-navigation fixed inset-0 z-[61] flex flex-col bg-surface">
        <Dialog.Title className="sr-only">Scantop navigation</Dialog.Title>
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
          <Wordmark />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <nav aria-label="Mobile" className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
          <Link to="/products" onClick={onClose} className="h-section block">
            Products
          </Link>
          <ul className="mt-3 grid gap-1 border-b border-line pb-5">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link
                  to="/products/$categorySlug"
                  params={{ categorySlug: c.slug }}
                  onClick={onClose}
                  className="block rounded-lg py-2 text-[15px] text-ink-soft"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/services" onClick={onClose} className="h-section mt-6 block">
            Services
          </Link>
          <ul className="mt-3 grid gap-1 border-b border-line pb-5">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link {...serviceDetailsLink(s.id)} onClick={onClose} className="block rounded-lg py-2 text-[15px] text-ink-soft">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-1">
            <Link to="/support" onClick={onClose} className="py-2 text-[15px] font-medium text-ink">
              Support
            </Link>
            <Link to="/contact" onClick={onClose} className="py-2 text-[15px] font-medium text-ink">
              Contact
            </Link>
          </div>

          <div className="mt-6 grid gap-2.5">
            <button type="button" onClick={onQuote} className="btn-secondary w-full">Quote list ({count})</button>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary w-full">
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} /> WhatsApp Scantop
            </a>
            <a href={CONTACT.landlineHref} className="btn-secondary w-full">
              <Phone className="h-4 w-4" strokeWidth={1.75} /> {CONTACT.landline}
            </a>
          </div>
        </nav>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
