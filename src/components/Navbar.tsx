"use client";

import { useState } from "react";
import Image from "next/image";
import { Glass } from "@samasante/liquid-glass";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

const GLASS_OPTICS = {
  frost: 14,
  dispersion: 0.12,
  brightness: 0.05,
  specular: 0.35,
  strength: 0.18,
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollToEnquiry } = useEnquiry();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Glass
          optics={GLASS_OPTICS}
          style={{
            background: "rgba(255, 255, 255, 0.78)",
            borderRadius: 999,
          }}
          className="liquid-glass-fallback pointer-events-auto flex items-center justify-between gap-4 rounded-full border border-black/[0.06] px-4 py-2.5 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)] sm:px-5"
        >
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 rounded-full"
            onClick={() => setOpen(false)}
            aria-label="Kanchan IAS Academy — back to top"
          >
            <Image
              src={CONTACT.logo}
              alt="Kanchan IAS Academy logo"
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded-full object-contain"
              priority
            />
            <span className="hidden min-w-0 flex-col leading-tight sm:flex">
              <strong className="truncate text-[13px] font-bold tracking-[-0.02em] text-ink">
                Kanchan IAS Academy
              </strong>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-royal">
                Gandhidham
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] font-semibold text-ink transition-colors apple-transition hover:text-royal"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                scrollToEnquiry();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-royal px-4 py-2.5 text-[13px] font-semibold text-white transition-all apple-transition hover:bg-[#12439a] hover:shadow-[0_8px_20px_-8px_rgba(23,85,191,0.6)]"
            >
              Enquire Now
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.06] bg-white/90 text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </Glass>

        {open && (
          <nav
            aria-label="Mobile"
            className="pointer-events-auto mt-2 rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_18px_45px_-16px_rgba(17,24,39,0.16)] lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors apple-transition hover:bg-canvas hover:text-royal"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
