"use client";

import { Fragment, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { HERO_HIDDEN_RIG, type BookRig } from "@/lib/bookRig";

const STAGE_ONE_BODY =
  "Focused offline batches for Classes 6 to 12, digital board classrooms, and a 100% pass record in Gandhidham.";
const STAGE_TWO_BODY =
  "Structured offline preparation for CBSE, ICSE, Humanities, UPSC, GPSC, Banking, SSC, CTET, CUET, and CLAT.";

function WordSpans({
  text,
  wordClass,
}: {
  text: string;
  wordClass: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className={`${wordClass} inline-block`}>{word}</span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

export default function ScrollStory({
  rigRef,
}: {
  rigRef: React.MutableRefObject<BookRig>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const heading1MaskRef = useRef<HTMLDivElement>(null);
  const heading2MaskRef = useRef<HTMLDivElement>(null);
  const heading1Ref = useRef<HTMLHeadingElement>(null);
  const heading2Ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage1 = stage1Ref.current;
      const stage2 = stage2Ref.current;
      const mask1 = heading1MaskRef.current;
      const mask2 = heading2MaskRef.current;
      const heading1 = heading1Ref.current;
      const heading2 = heading2Ref.current;
      if (!section || !stage1 || !stage2 || !mask1 || !mask2 || !heading1 || !heading2) {
        return;
      }

      const rig = rigRef.current;
      const words1 = gsap.utils.toArray<HTMLElement>(".story-word-1", stage1);
      const words2 = gsap.utils.toArray<HTMLElement>(".story-word-2", stage2);

      const mm = gsap.matchMedia();

      // ── Desktop: pinned viewport, two-stage sweep ─────────────────────────
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(rig, HERO_HIDDEN_RIG);
        gsap.set(stage1, { autoAlpha: 0 });
        gsap.set(stage2, { autoAlpha: 0, y: 24 });
        gsap.set(mask1, { clipPath: "inset(0% 0% 100% 0%)" });
        gsap.set(heading1, { scale: 1.18, x: 56, transformOrigin: "right center" });
        gsap.set(words1, { opacity: 0.15 });
        gsap.set(mask2, { clipPath: "inset(0% 0% 100% 0%)" });
        gsap.set(heading2, { scale: 1.18, x: -56, transformOrigin: "left center" });
        gsap.set(words2, { opacity: 0.15 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        // Hero is off-stage at rest. As soon as scrolling starts, the book
        // launches from below the fold and docks at the vertical center of the
        // left half, yawing toward the right-side headline.
        tl.to(
          rig,
          {
            x: -0.24,
            y: 0,
            rotY: 0.28,
            scale: 1.35,
            ease: "power3.out",
            duration: 0.3,
          },
          0,
        )
          .to(rig, { opacity: 1, ease: "power1.out", duration: 0.08 }, 0)
          // Stage 1 — right-side editorial copy, masked heading + word reveal
          .to(stage1, { autoAlpha: 1, ease: "power1.out", duration: 0.04 }, 0.32)
          .to(mask1, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.09 }, 0.32)
          .to(heading1, { scale: 1, x: 0, ease: "power2.inOut", duration: 0.12 }, 0.32)
          .to(words1, { opacity: 1, ease: "none", duration: 0.1, stagger: 0.005 }, 0.36)
          .to(stage1, { autoAlpha: 0, y: -24, ease: "power1.inOut", duration: 0.06 }, 0.6)
          // Stage 2 — brisk sweep across to the vertical center of the right
          // half over the typography, counter-yawing to the left-side copy.
          .to(
            rig,
            {
              x: 0.24,
              y: 0,
              rotY: -0.28,
              ease: "power3.inOut",
              duration: 0.18,
            },
            0.62,
          )
          .to(stage2, { autoAlpha: 1, y: 0, ease: "power1.out", duration: 0.05 }, 0.64)
          .to(mask2, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.09 }, 0.64)
          .to(heading2, { scale: 1, x: 0, ease: "power2.inOut", duration: 0.12 }, 0.64)
          .to(words2, { opacity: 1, ease: "none", duration: 0.09, stagger: 0.005 }, 0.69)
          .to(stage2, { autoAlpha: 0, y: -24, ease: "power1.inOut", duration: 0.05 }, 0.92)
          // Clean exit — glide up and scale out before Courses begins.
          .to(
            rig,
            { y: 0.9, scale: 0.85, opacity: 0, ease: "power2.in", duration: 0.1 },
            0.9,
          );
      });

      // ── Mobile: hidden at rest, then upper 40svh book + lower 50svh copy ──
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(rig, HERO_HIDDEN_RIG);
        gsap.set(stage1, { autoAlpha: 0 });
        gsap.set(stage2, { autoAlpha: 0, y: 20 });
        gsap.set(mask1, { clipPath: "inset(0% 0% 100% 0%)" });
        gsap.set(heading1, { scale: 1.18, x: 0, transformOrigin: "left center" });
        gsap.set(words1, { opacity: 0.15 });
        gsap.set(mask2, { clipPath: "inset(0% 0% 100% 0%)" });
        gsap.set(heading2, { scale: 1.18, x: 0, transformOrigin: "left center" });
        gsap.set(words2, { opacity: 0.15 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          rig,
          {
            x: -0.24,
            y: 0.26,
            rotY: 0.28,
            scale: 0.88,
            ease: "power3.out",
            duration: 0.3,
          },
          0,
        )
          .to(rig, { opacity: 1, ease: "power1.out", duration: 0.08 }, 0)
          // Stage 1 — lower 50svh editorial copy
          .to(stage1, { autoAlpha: 1, ease: "power1.out", duration: 0.04 }, 0.32)
          .to(mask1, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.09 }, 0.32)
          .to(heading1, { scale: 1, x: 0, ease: "power2.inOut", duration: 0.12 }, 0.32)
          .to(words1, { opacity: 1, ease: "none", duration: 0.1, stagger: 0.005 }, 0.36)
          .to(stage1, { autoAlpha: 0, y: -20, ease: "power1.inOut", duration: 0.06 }, 0.6)
          // Stage 2 — book sweeps across the upper stage, copy stays lower
          .to(
            rig,
            {
              x: 0.24,
              y: 0.26,
              rotY: -0.28,
              ease: "power3.inOut",
              duration: 0.18,
            },
            0.62,
          )
          .to(stage2, { autoAlpha: 1, y: 0, ease: "power1.out", duration: 0.05 }, 0.64)
          .to(mask2, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.09 }, 0.64)
          .to(heading2, { scale: 1, x: 0, ease: "power2.inOut", duration: 0.12 }, 0.64)
          .to(words2, { opacity: 1, ease: "none", duration: 0.09, stagger: 0.005 }, 0.69)
          .to(stage2, { autoAlpha: 0, y: -20, ease: "power1.inOut", duration: 0.05 }, 0.92)
          .to(
            rig,
            { y: 0.9, scale: 0.75, opacity: 0, ease: "power2.in", duration: 0.1 },
            0.9,
          );
      });

      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our teaching story"
      className="story-section relative z-10 -mt-[100svh] h-[360vh]"
    >
      {/* #about lands near the end of Stage 1, once every word is revealed */}
      <span
        id="about"
        aria-hidden="true"
        className="story-anchor pointer-events-none absolute left-0 h-px w-px"
      />
      <div className="story-sticky sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* Stage 1 — editorial copy docked to the right margin */}
        <div
          ref={stage1Ref}
          className="story-stage absolute inset-x-0 bottom-0 top-[50%] flex items-start px-6 pt-2 md:inset-y-0 md:left-auto md:right-0 md:top-0 md:bottom-0 md:w-[48%] md:items-center md:px-0 md:pr-[6vw] md:pt-0 lg:pr-[7vw]"
        >
          <div className="w-full md:ml-auto md:max-w-md">
            <div ref={heading1MaskRef} className="story-heading-mask overflow-hidden">
              <h2
                ref={heading1Ref}
                className="story-heading text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]"
              >
                20+ years of turning effort into rank.
              </h2>
            </div>
            <p className="mt-5 max-w-md text-lg md:text-xl leading-relaxed text-[#2E2E2C]">
              <WordSpans text={STAGE_ONE_BODY} wordClass="story-word-1" />
            </p>
          </div>
        </div>

        {/* Stage 2 — editorial copy docked to the left margin */}
        <div
          ref={stage2Ref}
          className="story-stage absolute inset-x-0 bottom-0 top-[50%] flex items-start px-6 pt-2 md:inset-y-0 md:left-0 md:right-auto md:top-0 md:bottom-0 md:w-[48%] md:items-center md:px-0 md:pl-[6vw] md:pt-0 lg:pl-[7vw]"
        >
          <div className="w-full md:mr-auto md:max-w-md">
            <div ref={heading2MaskRef} className="story-heading-mask overflow-hidden">
              <h2
                ref={heading2Ref}
                className="story-heading text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]"
              >
                One academy. Every milestone.
              </h2>
            </div>
            <p className="mt-5 max-w-md text-lg md:text-xl leading-relaxed text-[#2E2E2C]">
              <WordSpans text={STAGE_TWO_BODY} wordClass="story-word-2" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
