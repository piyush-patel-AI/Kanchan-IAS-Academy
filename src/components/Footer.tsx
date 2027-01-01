import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/lib/site";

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

export default function Footer() {
  return (
    <footer className="bg-[#141413] pb-28 pt-20 text-[#FAF6F0] lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3">
              <Image
                src={CONTACT.logo}
                alt="Kanchan IAS Academy logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
              <span className="text-base font-semibold tracking-tight text-[#FAF6F0]">
                Kanchan IAS Academy
              </span>
            </a>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#FAF6F0]/80">
              Offline classroom coaching in Gandhidham, Gujarat — building
              conceptual clarity and exam readiness through disciplined teaching.
            </p>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#FAF6F0] transition-colors apple-transition hover:text-terracotta"
            >
              <InstagramGlyph className="h-4 w-4" />
              @kanchaniasacademy
            </a>
          </div>

          <div>
            <p className="text-base font-semibold text-[#FAF6F0]">Explore</p>
            <ul className="mt-5 space-y-3 text-base text-[#FAF6F0]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors apple-transition hover:text-[#FAF6F0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#enquire"
                  className="transition-colors apple-transition hover:text-[#FAF6F0]"
                >
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-base font-semibold text-[#FAF6F0]">Contact</p>
            <ul className="mt-5 space-y-4 text-base text-[#FAF6F0]/80">
              <li>
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-[#FAF6F0]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-[#FAF6F0]"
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
                  className="flex items-start gap-2.5 transition-colors apple-transition hover:text-[#FAF6F0]"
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
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white transition-colors apple-transition hover:bg-[#12439a]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 pt-6 text-sm text-[#FAF6F0]/60 sm:flex-row">
          <p>&copy; Kanchan IAS Academy. All rights reserved.</p>
          <p>Offline Classroom Coaching &middot; Gandhidham, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
