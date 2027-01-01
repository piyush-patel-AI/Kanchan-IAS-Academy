"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { HERO_HIDDEN_RIG, type BookRig } from "@/lib/bookRig";

const STAGE_ONE_BODY =
  "Focused offline batches for Classes 6 to 12, digital board classrooms, and a 100% pass record in Gandhidham.";
const STAGE_TWO_BODY =
  "Structured offline preparation for CBSE, ICSE, Humanities, UPSC, GPSC, Banking, SSC, CTET, CUET, and CLAT.";

/**
 * Awwwards-style masked line slide: SplitText wraps each line in its own
 * overflow-clipped mask, then each line rises from behind the invisible
 * baseline on a crisp (non-scrubbed) ScrollTrigger. The body copy follows
 * immediately so the stage is readable at a glance.
 */
function revealStageCopy(
  heading: HTMLElement,
  body: HTMLElement,
  trigger: HTMLElement,
) {
  SplitText.create(heading, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    linesClass: "story-line",
    onSplit(self) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        self.lines,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.95, stagger: 0.09, ease: "expo.out" },
      ).fromTo(
        body,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        0.15,
      );

      return tl;
    },
  });
}

export default function ScrollStory({
  rigRef,
}: {
  rigRef: React.MutableRefObject<BookRig>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const trigger1Ref = useRef<HTMLSpanElement>(null);
  const trigger2Ref = useRef<HTMLSpanElement>(null);
  const heading1Ref = useRef<HTMLHeadingElement>(null);
  const heading2Ref = useRef<HTMLHeadingElement>(null);
  const body1Ref = useRef<HTMLParagraphElement>(null);
  const body2Ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage1 = stage1Ref.current;
      const stage2 = stage2Ref.current;
      const trigger1 = trigger1Ref.current;
      const trigger2 = trigger2Ref.current;
      const heading1 = heading1Ref.current;
      const heading2 = heading2Ref.current;
      const body1 = body1Ref.current;
      const body2 = body2Ref.current;
      if (
        !section ||
        !stage1 ||
        !stage2 ||
        !trigger1 ||
        !trigger2 ||
        !heading1 ||
        !heading2 ||
        !body1 ||
        !body2
      ) {
        return;
      }

      const rig = rigRef.current;
      const mm = gsap.matchMedia();

      // ── Desktop: pinned viewport, two-stage sweep ─────────────────────────
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(rig, HERO_HIDDEN_RIG);
        gsap.set(stage1, { autoAlpha: 0 });
        gsap.set(stage2, { autoAlpha: 0, y: 24 });
        gsap.set([body1, body2], { y: 16, opacity: 0 });

        revealStageCopy(heading1, body1, trigger1);
        revealStageCopy(heading2, body2, trigger2);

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
            x: -0.17,
            y: 0,
            rotY: 0.28,
            scale: 1.35,
            ease: "power3.out",
            duration: 0.3,
          },
          0,
        )
          .to(rig, { opacity: 1, ease: "power1.out", duration: 0.08 }, 0)
          // Stage 1 — right-side editorial copy inside the max-w-5xl stage
          .to(stage1, { autoAlpha: 1, ease: "power1.out", duration: 0.04 }, 0.32)
          .to(stage1, { autoAlpha: 0, y: -24, ease: "power1.inOut", duration: 0.06 }, 0.6)
          // Stage 2 — brisk sweep across to the vertical center of the right
          // half over the typography, counter-yawing to the left-side copy.
          .to(
            rig,
            {
              x: 0.17,
              y: 0,
              rotY: -0.28,
              ease: "power3.inOut",
              duration: 0.18,
            },
            0.62,
          )
          .to(stage2, { autoAlpha: 1, y: 0, ease: "power1.out", duration: 0.05 }, 0.64)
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
        gsap.set([body1, body2], { y: 16, opacity: 0 });

        revealStageCopy(heading1, body1, trigger1);
        revealStageCopy(heading2, body2, trigger2);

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
            x: -0.17,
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
          .to(stage1, { autoAlpha: 0, y: -20, ease: "power1.inOut", duration: 0.06 }, 0.6)
          // Stage 2 — book sweeps across the upper stage, copy stays lower
          .to(
            rig,
            {
              x: 0.17,
              y: 0.26,
              rotY: -0.28,
              ease: "power3.inOut",
              duration: 0.18,
            },
            0.62,
          )
          .to(stage2, { autoAlpha: 1, y: 0, ease: "power1.out", duration: 0.05 }, 0.64)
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
      {/* #about lands near the end of Stage 1, once every line is revealed */}
      <span
        id="about"
        aria-hidden="true"
        className="story-anchor pointer-events-none absolute left-0 h-px w-px"
      />
      {/* Invisible scroll markers that fire each heading when its stage enters */}
      <span
        ref={trigger1Ref}
        aria-hidden="true"
        className="story-trigger story-trigger-1 pointer-events-none absolute left-0 h-px w-px"
      />
      <span
        ref={trigger2Ref}
        aria-hidden="true"
        className="story-trigger story-trigger-2 pointer-events-none absolute left-0 h-px w-px"
      />

      <div className="story-sticky sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-5xl items-center px-6">
          <div className="relative h-full w-full">
            {/* Stage 1 — editorial copy in the right column, book left */}
            <div
              ref={stage1Ref}
              className="story-stage absolute inset-x-0 bottom-0 top-[50%] flex items-start pt-2 md:inset-y-0 md:left-1/2 md:right-0 md:items-center md:pt-0"
            >
              <div className="w-full md:ml-auto md:max-w-md">
                <span
                  aria-hidden="true"
                  className="mb-3 block font-sans text-sm font-medium tracking-widest text-[#C86D3B] md:text-base"
                >
                  01
                </span>
                <h2
                  ref={heading1Ref}
                  className="story-heading font-serif text-4xl font-normal leading-[1.15] tracking-[-0.02em] text-[#141413] md:text-6xl"
                >
                  20+ years of turning effort into rank.
                </h2>
                <p
                  ref={body1Ref}
                  className="story-body-1 mt-5 max-w-md text-lg leading-relaxed text-[#2E2E2C] md:text-xl"
                >
                  {STAGE_ONE_BODY}
                </p>
              </div>
            </div>

            {/* Stage 2 — editorial copy in the left column, book right */}
            <div
              ref={stage2Ref}
              className="story-stage absolute inset-x-0 bottom-0 top-[50%] flex items-start pt-2 md:inset-y-0 md:left-0 md:right-1/2 md:items-center md:pt-0"
            >
              <div className="w-full md:mr-auto md:max-w-md">
                <span
                  aria-hidden="true"
                  className="mb-3 block font-sans text-sm font-medium tracking-widest text-[#C86D3B] md:text-base"
                >
                  02
                </span>
                <h2
                  ref={heading2Ref}
                  className="story-heading font-serif text-4xl font-normal leading-[1.15] tracking-[-0.02em] text-[#141413] md:text-6xl"
                >
                  One academy. Every milestone.
                </h2>
                <p
                  ref={body2Ref}
                  className="story-body-2 mt-5 max-w-md text-lg leading-relaxed text-[#2E2E2C] md:text-xl"
                >
                  {STAGE_TWO_BODY}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
