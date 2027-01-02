"use client";

import { Glass } from "@samasante/liquid-glass";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/site";

export default function WhatsappDock() {
  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      <Glass
        optics={{
          frost: 12,
          dispersion: 0.1,
          brightness: 0.04,
          specular: 0.5,
          strength: 0.16,
        }}
        style={{ borderRadius: 999 }}
        className="liquid-glass-fallback rounded-full border border-white/75 bg-[#FAF6F0]/55 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_28px_rgba(20,20,19,0.07)]"
      >
        <a
          href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
            "Hello, I would like to enquire about batches at Kanchan IAS Academy.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with Kanchan IAS Academy on WhatsApp at ${CONTACT.phoneDisplay}`}
          className="inline-flex items-center gap-2.5 rounded-full px-3 py-2.5 text-sm font-semibold text-ink transition-transform apple-transition hover:-translate-y-0.5 sm:px-5"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-royal text-white">
            <MessageCircle className="h-4 w-4" aria-hidden />
          </span>
          <span className="hidden sm:inline">{CONTACT.phoneDisplay}</span>
        </a>
      </Glass>
    </div>
  );
}
