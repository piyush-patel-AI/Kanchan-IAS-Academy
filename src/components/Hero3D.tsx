"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { BookRig } from "@/lib/bookRig";
import { useEnquiry } from "@/components/EnquiryContext";
import FallbackBookVisual from "@/components/FallbackBookVisual";

const HEADLINE = "Learn Today. Lead Tomorrow.";
const SUBHEADLINE =
  "Offline classroom coaching in Gandhidham built on 20+ years of concept clarity and disciplined mentorship.";

/** Splits copy into words (each an overflow-hidden mask) of individual char spans. */
function CharWords({
  text,
  charClass,
}: {
  text: string;
  charClass: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`}>
          <span className="inline-block overflow-hidden whitespace-nowrap pb-[0.1em] -mb-[0.1em] align-bottom">
            {Array.from(word).map((char, charIndex) => (
              <span
                key={`${char}-${charIndex}`}
                className={`${charClass} inline-block will-change-transform`}
              >
                {char}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export default function Hero3D({
  rigRef,
}: {
  rigRef: React.MutableRefObject<BookRig>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { scrollToEnquiry } = useEnquiry();

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      // Hold the resting book pose while the visitor is still in the Hero.
      const inHero = () => window.scrollY < window.innerHeight * 0.6;
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
        if (inHero()) {
          Object.assign(rigRef.current, {
            x: 0,
            y: -0.8,
            rotX: -0.03,
            rotY: 0,
            rotZ: 0,
            scale: 0.9,
            opacity: 1,
          });
        }
      });
      mm.add("(min-width: 768px)", () => {
        if (inHero()) {
          Object.assign(rigRef.current, {
            x: 0,
            y: 0.4,
            rotX: -0.03,
            rotY: 0,
            rotZ: 0,
            scale: 1,
            opacity: 1,
          });
        }
      });

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-char", {
          y: 40,
          opacity: 0,
          duration: 0.85,
          stagger: 0.018,
        })
          .from(
            ".hero-sub-char",
            { y: 40, opacity: 0, duration: 0.6, stagger: 0.004 },
            "-=0.5",
          )
          .from(
            ctaRef.current,
            { y: 16, opacity: 0, duration: 0.55 },
            "-=0.3",
          );
      }, sectionRef);

      return () => {
        mm.revert();
        ctx.revert();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero-section relative z-20 flex min-h-[100svh] flex-col items-center bg-canvas pt-36 md:pt-44"
    >
      <div className="mx-auto w-full max-w-5xl px-6 text-center">
        <h1
          aria-label={HEADLINE}
          className="text-6xl md:text-8xl font-normal tracking-[-0.02em] leading-[1.02] text-[#141413]"
        >
          <span aria-hidden="true" className="hero-line block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <CharWords text={HEADLINE} charClass="hero-char" />
          </span>
        </h1>

        <p
          aria-label={SUBHEADLINE}
          className="mx-auto mt-4 max-w-xl text-lg md:text-xl leading-relaxed text-[#2E2E2C] md:mt-5"
        >
          <span aria-hidden="true">
            <CharWords text={SUBHEADLINE} charClass="hero-sub-char" />
          </span>
        </p>

        <div className="mt-5 md:mt-6">
          <button
            ref={ctaRef}
            type="button"
            onClick={() => scrollToEnquiry()}
            className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white transition-colors apple-transition hover:bg-[#12439a]"
          >
            Book Free Counselling
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="reduced-motion-book mt-14 justify-center">
          <FallbackBookVisual />
        </div>
      </div>
    </section>
  );
}
