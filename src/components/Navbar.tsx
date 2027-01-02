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
  specular: 0.55,
  strength: 0.18,
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollToEnquiry } = useEnquiry();

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#F4EDE4] via-[#F4EDE4]/95 to-transparent pb-6">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a
          href="#top"
          className="pointer-events-auto flex shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
          aria-label="Kanchan IAS Academy — back to top"
        >
          <Image
            src={CONTACT.logo}
            alt="Kanchan IAS Academy logo"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-full object-contain"
            priority
          />
          <span className="hidden whitespace-nowrap text-sm font-semibold tracking-tight text-ink sm:inline">
            Kanchan IAS Academy
          </span>
        </a>

        <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <Glass
            optics={GLASS_OPTICS}
            style={{ borderRadius: 999 }}
            className="liquid-glass-fallback pointer-events-auto flex items-center gap-7 rounded-full border border-white/75 bg-[#FAF6F0]/55 px-6 py-2.5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_28px_rgba(20,20,19,0.07)]"
          >
            <nav aria-label="Primary" className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-body transition-colors apple-transition hover:text-royal"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </Glass>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              scrollToEnquiry();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-royal px-4 py-2.5 text-sm font-semibold text-white transition-colors apple-transition hover:bg-[#12439a] sm:px-5"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-panel text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="pointer-events-auto mx-6 rounded-[24px] bg-panel p-3 shadow-[0_18px_45px_-22px_rgba(20,20,19,0.22)] lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-body transition-colors apple-transition hover:text-royal"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
