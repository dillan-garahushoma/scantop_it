// FILE LOCATION IN THE SITE: src/components/site/SiteHeader.jsx
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X, ArrowRight, Phone, MessageCircle } from "lucide-react";
import Wordmark from "@/components/site/Wordmark";
import { Image } from "@/components/ui/image";
import { useQuote } from "@/lib/QuoteContext";
import { CONTACT, PRODUCT_CATEGORIES, SERVICES } from "@/lib/site-data";

const SIMPLE_NAV = [
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  const [menu, setMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, setOpen } = useQuote();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div
      className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur"
      onMouseLeave={() => setMenu(null)}
    >
      <header className="shell flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Scantop IT Solutions — home" onClick={() => setMenu(null)}>
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <MenuTrigger
            label="Products"
            active={menu === "products"}
            onClick={() => setMenu(menu === "products" ? null : "products")}
            onHover={() => setMenu("products")}
          />
          <MenuTrigger
            label="Services"
            active={menu === "services"}
            onClick={() => setMenu(menu === "services" ? null : "services")}
            onHover={() => setMenu("services")}
          />
          {SIMPLE_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={() => setMenu(null)}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:bg-soft hover:text-ink"
              activeProps={{ className: "text-ink" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative hidden items-center gap-2 rounded-lg border border-line px-3.5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-ink/25 sm:inline-flex"
          >
            Quote list
            {count > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
          <Link to="/enquiry" search={{ intent: "quotation" }} className="btn-primary hidden px-4 py-2.5 sm:inline-flex">
            Request a quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-ink/30 lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {menu && (
        <div className="absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-[0_20px_40px_-24px_rgba(24,34,48,0.35)] lg:block">
          <div className="shell py-8">{menu === "products" ? <ProductsMenu onNavigate={() => setMenu(null)} /> : <ServicesMenu onNavigate={() => setMenu(null)} />}</div>
        </div>
      )}

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </div>
  );
}

function MenuTrigger({ label, active, onClick, onHover }) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onHover}
      aria-expanded={active}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${
        active ? "bg-soft text-ink" : "text-ink-soft hover:bg-soft hover:text-ink"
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
            to="/services"
            hash={s.id}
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

function MobileMenu({ onClose }) {
  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-surface" />
      <div className="relative flex h-full flex-col">
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
          <Wordmark />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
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
                <Link to="/services" hash={s.id} onClick={onClose} className="block rounded-lg py-2 text-[15px] text-ink-soft">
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
            <Link to="/enquiry" search={{ intent: "quotation" }} onClick={onClose} className="btn-primary w-full">
              Request a quote
            </Link>
            <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary w-full">
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} /> WhatsApp Scantop
            </a>
            <a href={CONTACT.landlineHref} className="btn-secondary w-full">
              <Phone className="h-4 w-4" strokeWidth={1.75} /> {CONTACT.landline}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
