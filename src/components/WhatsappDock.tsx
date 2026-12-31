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
          specular: 0.3,
          strength: 0.16,
        }}
        style={{ background: "rgba(255, 255, 255, 0.82)", borderRadius: 999 }}
        className="liquid-glass-fallback"
      >
        <a
          href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
            "Hello, I would like to enquire about batches at Kanchan IAS Academy.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Kanchan IAS Academy on WhatsApp"
          className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.06] px-4 py-3 text-xs font-bold text-ink shadow-[0_12px_40px_-12px_rgba(17,24,39,0.16)] transition-transform apple-transition hover:-translate-y-0.5 sm:px-5 sm:text-sm"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-royal text-white">
            <MessageCircle className="h-4 w-4" aria-hidden />
          </span>
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </Glass>
    </div>
  );
}
