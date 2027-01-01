"use client";

import { Fragment, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Swap the Founder portrait here (or replace /public/images/founder.webp).
const FOUNDER_PORTRAIT = {
  src: "/images/founder.webp",
  alt: "Kanchan Sariyala, Founder and Lead Educator at Kanchan IAS Academy",
} as const;

const FOUNDER_QUOTE_WORDS =
  "“When concepts are clear and study habits are consistent, students stop memorising under pressure and start thinking with confidence.”".split(
    " ",
  );

const FOUNDER_PILLARS = [
  { index: "01", label: "Concept Clarity" },
  { index: "02", label: "Digital Board Teaching" },
  { index: "03", label: "Small Offline Batches" },
] as const;

export default function FounderCard() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    if (!section || !portrait) return;

    const portraitImage = portrait.querySelector<HTMLImageElement>("img");
    const words = gsap.utils.toArray<HTMLElement>(".founder-word", section);
    const entrances = gsap.utils.toArray<HTMLElement>(
      ".founder-reveal",
      section,
    );

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          portrait,
          { clipPath: "inset(12% 0% 12% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: portrait,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );

        if (portraitImage) {
          gsap.fromTo(
            portraitImage,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        // Pure opacity scrub: one word at a time, no position or layout change.
        gsap.set(words, { opacity: 0.2 });
        gsap.to(words, {
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "center 45%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        // Colophon and pillars settle in as the quote reaches full ink.
        gsap.set(entrances, { y: 14, opacity: 0 });
        gsap.to(entrances, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "center 45%",
            toggleActions: "play none none none",
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, section);

    // The Instrument Serif webfont swap changes text metrics; re-pin the
    // triggers once fonts are ready so the scrub window stays accurate.
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div id="about" className="scroll-mt-28">
      <section
        ref={sectionRef}
        id="founder"
        aria-labelledby="founder-heading"
        className="scroll-mt-28"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 py-28 md:grid-cols-12 md:gap-16 md:py-36">
          <div
            ref={portraitRef}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E6DDD0] md:col-span-5"
          >
            <Image
              src={FOUNDER_PORTRAIT.src}
              alt={FOUNDER_PORTRAIT.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="scale-110 object-cover object-top will-change-transform"
            />
          </div>

          <div className="md:col-span-7">
            <h2 id="founder-heading" className="sr-only">
              Founder Spotlight — Kanchan Sariyala
            </h2>

            <blockquote className="font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-[#141413] md:text-5xl">
              {FOUNDER_QUOTE_WORDS.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="founder-word text-[#141413]">{word}</span>
                  {index < FOUNDER_QUOTE_WORDS.length - 1 ? " " : null}
                </Fragment>
              ))}
            </blockquote>

            <p className="founder-reveal mt-6 font-sans text-base leading-relaxed text-[#2E2E2C] md:text-lg">
              Over the past 20+ years in Gandhidham, Kanchan Sariyala has
              mentored school and competitive exam aspirants through disciplined
              offline teaching, visual digital board explanations, and personal
              attention in focused batches.
            </p>

            <div className="founder-reveal mt-8 border-t border-black/15 pt-6">
              <p className="font-sans text-xl font-semibold text-[#141413]">
                Kanchan Sariyala
              </p>
              <p className="mt-1 font-sans text-sm text-[#57534E] md:text-base">
                Founder &amp; Lead Educator · B.Sc. · B.Ed. · M.A. Sociology ·
                C.TET
              </p>
            </div>

            <ul className="mt-8 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
              {FOUNDER_PILLARS.map((pillar) => (
                <li key={pillar.index} className="founder-reveal">
                  <span
                    aria-hidden="true"
                    className="block font-sans text-xs font-medium tracking-widest text-[#C86D3B] md:text-sm"
                  >
                    {pillar.index}
                  </span>
                  <span className="mt-2 block font-sans text-sm leading-snug text-[#141413]">
                    {pillar.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
