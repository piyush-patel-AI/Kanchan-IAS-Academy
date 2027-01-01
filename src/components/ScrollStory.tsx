"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { createBookRig } from "@/lib/bookRig";
import { useMediaQuery } from "@/lib/useMediaQuery";

const BookScene = dynamic(() => import("./BookScene"), {
  ssr: false,
  loading: () => <BookSkeleton />,
});

function BookSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="h-48 w-36 rounded-xl bg-panel" />
    </div>
  );
}

const STAGES = [
  {
    title: "Teach with 20+ years of proven classroom experience",
    body: "20+ years of disciplined offline classrooms have shaped how we teach: clarity first, consistency always, and every student known by name.",
    points: [
      "20+ years of teaching experience",
      "100% student pass result",
      "13 exam categories",
      "Digital board classroom teaching",
    ],
  },
  {
    title: "Build strong school and humanities foundations",
    body: "Concept-first academic guidance for school boards and senior secondary humanities, delivered in a focused, distraction-free classroom.",
    points: [
      "Classes 6 to 10 · CBSE and ICSE",
      "Classes 11 and 12 Humanities",
      "Digital board concept clarity",
      "Regular tests and personal feedback",
    ],
  },
  {
    title: "Prepare for 13 competitive and entrance exams",
    body: "Structured syllabus coverage, answer-writing practice, and mentorship across 13 exam categories — from civil services to teaching and entrance tests.",
    points: [
      "UPSC · GPSC · State PCS",
      "IBPS / SBI Banking",
      "SSC CGL / CHSL",
      "CTET / TET · CUET and CLAT",
    ],
  },
] as const;

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackedSectionRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef(createBookRig());
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stacked = useMediaQuery("(max-width: 767px), (prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (stacked === null) return;

    const mm = gsap.matchMedia();
    mm.add(
      stacked
        ? "(max-width: 767px), (prefers-reduced-motion: reduce)"
        : "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (reduced) {
            Object.assign(rigRef.current, {
              x: 0,
              y: 0,
              rotX: -0.03,
              rotY: 0.16,
              scale: 1,
            });
            return;
          }

          if (stacked) {
            Object.assign(rigRef.current, {
              x: 0,
              y: 0,
              rotX: -0.03,
              rotY: 0.12,
              rotZ: 0,
              scale: 0.95,
            });
            gsap.to(rigRef.current, {
              rotY: 0.45,
              rotX: 0.04,
              y: -0.08,
              scale: 0.9,
              ease: "none",
              scrollTrigger: {
                trigger: stackedSectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            });
            return;
          }

          // Desktop: pinned 300vh stage, book glides Left / Right / Left+tilt with scrub: 1.
          const panels = panelsRef.current.filter(Boolean) as HTMLDivElement[];
          Object.assign(rigRef.current, {
            x: -1.5,
            y: 0.05,
            z: 0,
            rotX: -0.03,
            rotY: -0.28,
            rotZ: 0,
            scale: 1,
          });
          gsap.set(panels, { autoAlpha: 0, y: 24, x: 24 });
          gsap.set(panels[0], { autoAlpha: 1, y: 0, x: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.to(
            rigRef.current,
            {
              x: 1.5,
              y: -0.05,
              rotY: 0.48,
              rotZ: -0.05,
              duration: 1,
              ease: "power2.inOut",
            },
            0.55,
          )
            .to(panels[0], { autoAlpha: 0, y: -24, x: -16, duration: 0.35 }, 0.45)
            .fromTo(
              panels[1],
              { autoAlpha: 0, y: 24, x: -24 },
              { autoAlpha: 1, y: 0, x: 0, duration: 0.4 },
              0.85,
            )
            .to(
              rigRef.current,
              {
                x: -1.5,
                y: 0.05,
                rotY: -0.12,
                rotX: 0.06,
                rotZ: 0.04,
                scale: 1.04,
                duration: 1,
                ease: "power2.inOut",
              },
              1.55,
            )
            .to(panels[1], { autoAlpha: 0, y: -24, x: 16, duration: 0.35 }, 1.45)
            .fromTo(
              panels[2],
              { autoAlpha: 0, y: 24, x: 24 },
              { autoAlpha: 1, y: 0, x: 0, duration: 0.4 },
              1.85,
            );
        }, sectionRef);

        return () => ctx.revert();
      },
    );

    if (document.fonts?.ready) void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, [stacked]);

  return (
    <section id="about" ref={sectionRef} aria-label="Our teaching story">
      {/* Mobile & reduced-motion: stacked layout, book above the panels */}
      <div
        ref={stackedSectionRef}
        className="story-stacked block px-6 py-24 md:hidden lg:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
            Build clarity in every subject and exam
          </h2>
        </div>

        <div className="mx-auto mt-10 h-[340px] max-w-lg">
          {stacked === true ? (
            <BookScene rigRef={rigRef} mode="story" compact className="h-full w-full" />
          ) : (
            <BookSkeleton />
          )}
        </div>

        <div className="mx-auto mt-8 grid max-w-3xl gap-6">
          {STAGES.map((stage) => (
            <article
              key={stage.title}
              className="rounded-[24px] bg-panel p-6 sm:p-8"
            >
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#141413]">
                {stage.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#2E2E2C]">
                {stage.body}
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {stage.points.map((point) => (
                  <li key={point} className="text-sm font-medium text-[#2E2E2C]">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop: pinned 300vh scrollytelling stage */}
      <div className="story-desktop relative hidden h-[300vh] md:block">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          {stacked === false ? (
            <BookScene
              rigRef={rigRef}
              mode="story"
              className="pointer-events-none absolute inset-0 h-full w-full"
            />
          ) : (
            <BookSkeleton />
          )}

          {STAGES.map((stage, index) => (
            <div
              key={stage.title}
              ref={(el) => {
                panelsRef.current[index] = el;
              }}
              className={`absolute inset-y-0 flex items-center px-8 lg:px-16 ${
                index === 1 ? "left-0 w-[44%]" : "right-0 w-[46%]"
              }`}
            >
              <div className="max-w-lg rounded-[28px] bg-panel p-8 lg:p-10">
                <h2 className="text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
                  {stage.title}
                </h2>
                <p className="mt-5 text-base md:text-lg leading-relaxed text-[#2E2E2C]">
                  {stage.body}
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {stage.points.map((point) => (
                    <li key={point} className="text-sm font-medium text-[#2E2E2C]">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
