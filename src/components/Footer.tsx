import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { CONTACT, NAV_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#0B1D3A] pb-28 pt-20 text-white lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <Image
                src={CONTACT.logo}
                alt="Kanchan IAS Academy logo"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full object-contain"
              />
              <span>
                <strong className="block text-base font-bold tracking-[-0.02em]">
                  Kanchan IAS Academy
                </strong>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5c28e]">
                  Perseverance in Action
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
              Offline classroom coaching in Gandhidham, Gujarat — building
              conceptual clarity and exam readiness through disciplined teaching.
            </p>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold text-white transition-colors apple-transition hover:bg-white/10"
            >
              <InstagramGlyph className="h-3.5 w-3.5" />
              @kanchaniasacademy
            </a>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#f5c28e]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors apple-transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="transition-colors apple-transition hover:text-white"
                >
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#f5c28e]">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/80">
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  Gandhidham, Gujarat
                </a>
              </li>
            </ul>
            <a
              href={`https://wa.me/${CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#0B1D3A] transition-transform apple-transition hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4 text-royal" aria-hidden />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>&copy; Kanchan IAS Academy. All rights reserved.</p>
          <p>Offline Classroom Coaching &middot; Gandhidham, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
