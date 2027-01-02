import Image from "next/image";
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
    <footer className="mx-auto w-full max-w-5xl border-t border-black/15 px-6 py-12 pb-24 sm:pb-12">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <a
          href="https://kanchaniasacademy.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3"
        >
          <Image
            src={CONTACT.logo}
            alt="Kanchan IAS Academy logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-full object-contain"
          />
          <span className="flex flex-col">
            <span className="font-serif text-xl leading-tight tracking-[-0.01em] text-[#141413]">
              Kanchan IAS Academy
            </span>
            <span className="mt-0.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#57534E]">
              Perseverance in Action
            </span>
          </span>
        </a>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#2E2E2C]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors apple-transition hover:text-royal"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors apple-transition hover:text-royal"
          >
            <InstagramGlyph className="h-3.5 w-3.5" />
            @kanchaniasacademy
          </a>
        </nav>
      </div>

      <div className="mt-8 flex flex-col justify-between gap-2 border-t border-black/10 pt-6 text-xs text-[#57534E] sm:flex-row">
        <p>&copy; 2026 Kanchan IAS Academy. All rights reserved.</p>
        <p>Offline Classroom Coaching &middot; Gandhidham, Gujarat</p>
      </div>
    </footer>
  );
}
