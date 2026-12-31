// FILE LOCATION IN THE SITE: src/components/site/SiteFooter.jsx
import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import Wordmark from "@/components/site/Wordmark";
import SocialLinks from "@/components/site/SocialLinks";
import { CONTACT, PRODUCT_CATEGORIES, SERVICES } from "@/lib/site-data";
import { serviceDetailsLink } from "@/lib/service-presentation";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-navy text-white">
      <div className="shell py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-white/65">
              IT equipment supply and technical services from Belvedere Square, Harare — for
              businesses, organisations and homes.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-3.5 py-2 text-[13.5px] font-medium text-white transition-colors hover:border-white/50">
                WhatsApp
              </a>
              <a href={CONTACT.landlineHref} className="rounded-lg border border-white/20 px-3.5 py-2 text-[13.5px] font-medium text-white transition-colors hover:border-white/50">
                {CONTACT.landline}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[12.5px] font-medium text-white/55">Follow</span>
              <SocialLinks
                showHandle
                className="flex flex-wrap items-center gap-x-4 gap-y-2"
                linkClassName="inline-flex min-h-[36px] items-center gap-2 text-[13.5px] font-medium text-white/75 transition-colors hover:text-white"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[13px] font-medium text-white/60">Products</p>
            <ul className="mt-4 space-y-2 text-[14px]">
              {PRODUCT_CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/products/$categorySlug"
                    params={{ categorySlug: c.slug }}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[13px] font-medium text-white/60">Services</p>
            <ul className="mt-4 space-y-2 text-[14px]">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link {...serviceDetailsLink(s.id)} className="text-white/70 transition-colors hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[13px] font-medium text-white/60">Company</p>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <Link to="/support" className="text-white/70 transition-colors hover:text-white">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/enquiry" search={{ intent: "quotation" }} className="text-white/70 transition-colors hover:text-white">
                  Request a quote
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/70 transition-colors hover:text-white">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <FooterDetail icon={MapPin} label="Showroom">
            {CONTACT.addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a
              href={CONTACT.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-white/80 hover:text-white"
            >
              Open in Maps <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </FooterDetail>
          <FooterDetail icon={Phone} label="Talk to us">
            <a href={CONTACT.landlineHref} className="block hover:text-white">
              {CONTACT.landline}
            </a>
            <a href={CONTACT.mobileHref} className="block hover:text-white">
              {CONTACT.mobile}
            </a>
          </FooterDetail>
          <FooterDetail icon={Mail} label="Sales enquiries">
            <a href={`mailto:${CONTACT.salesEmail}`} className="break-all hover:text-white">
              {CONTACT.salesEmail}
            </a>
          </FooterDetail>
          <FooterDetail icon={Clock} label="Opening hours">
            {CONTACT.hours.map((h) => (
              <span key={h.days} className="block">
                {h.days}
                <span className="block text-white/50">{h.time}</span>
              </span>
            ))}
          </FooterDetail>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-2 py-5 text-[12.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Scantop IT Solutions — Harare, Zimbabwe</p>
          <Link to="/admin" className="hover:text-white hover:underline">Sign In</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterDetail({ icon: Icon, label, children }) {
  return (
    <div className="text-[13.5px] leading-relaxed text-white/70">
      <p className="mb-2.5 flex items-center gap-2 text-[12.5px] font-medium text-white/60">
        <Icon className="h-3.5 w-3.5 text-white/45" strokeWidth={1.75} aria-hidden="true" />
        {label}
      </p>
      {children}
    </div>
  );
}
