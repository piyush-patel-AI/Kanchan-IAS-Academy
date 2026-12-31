"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { Glass } from "@samasante/liquid-glass";
import { Check, GraduationCap, Landmark, Award } from "lucide-react";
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
      <div className="h-48 w-36 animate-pulse rounded-2xl border border-gold/40 bg-white/70 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)]" />
    </div>
  );
}

const STAGES = [
  {
    eyebrow: "01 / Our Legacy",
    title: "20+ Years of Proven Teaching Excellence",
    body: "Two decades of disciplined offline classrooms have shaped how we teach: clarity first, consistency always, and every student known by name.",
    points: [
      "20+ Years Experience",
      "100% Student Pass Result",
      "13 Exam Categories",
      "Digital Board Classroom Teaching",
    ],
    badges: ["20+ Years Experience", "100% Student Pass Result"],
    icon: Award,
  },
  {
    eyebrow: "02 / School & Humanities",
    title: "Strong School & Humanities Foundation",
    body: "Concept-first academic guidance for school boards and senior secondary humanities, delivered in a focused, distraction-free classroom.",
    points: [
      "Classes 6th–10th · CBSE & ICSE",
      "Classes 11th & 12th Humanities",
      "Digital Board Concept Clarity",
      "Regular Tests & Personal Feedback",
    ],
    badges: ["Classes 6th–10th", "11th & 12th Humanities"],
    icon: GraduationCap,
  },
  {
    eyebrow: "03 / Competitive Exams",
    title: "Competitive & Entrance Exam Mastery",
    body: "Structured syllabus coverage, answer-writing practice, and mentorship across 13 exam categories — from civil services to teaching and entrance tests.",
    points: [
      "UPSC · GPSC · State PCS",
      "IBPS / SBI Banking",
      "SSC CGL / CHSL",
      "CTET / TET · CUET & CLAT",
    ],
    badges: ["UPSC · GPSC · State PCS", "Banking · SSC · CTET"],
    icon: Landmark,
  },
] as const;

const GLASS_OPTICS = {
  frost: 12,
  dispersion: 0.1,
  brightness: 0.04,
  specular: 0.3,
  strength: 0.16,
};

function StageGlassPill({ children }: { children: React.ReactNode }) {
  return (
    <Glass
      optics={GLASS_OPTICS}
      style={{ background: "rgba(255, 255, 255, 0.8)", borderRadius: 999 }}
      className="liquid-glass-fallback inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold text-ink shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden />
      {children}
    </Glass>
  );
}

export default function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackedSectionRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef(createBookRig());
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const pillsRef = useRef<(HTMLDivElement | null)[]>([]);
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
              rotX: 0.05,
              rotY: 0.25,
              scale: 1,
            });
            return;
          }

          if (stacked) {
            Object.assign(rigRef.current, {
              x: 0,
              y: 0,
              rotX: 0.04,
              rotY: 0.15,
              rotZ: 0,
              scale: 0.95,
            });
            gsap.to(rigRef.current, {
              rotY: 1.45,
              rotX: 0.28,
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
            gsap.utils
              .toArray<HTMLElement>("[data-story-card]")
              .forEach((card) => {
                gsap.from(card, {
                  y: 24,
                  autoAlpha: 0,
                  duration: 0.7,
                  ease: "power3.out",
                  scrollTrigger: { trigger: card, start: "top 88%", once: true },
                });
              });
            return;
          }

          // Desktop: pinned 300vh stage, book glides Left / Right / Left+tilt with scrub: 1.
          const panels = panelsRef.current.filter(Boolean) as HTMLDivElement[];
          const pills = pillsRef.current.filter(Boolean) as HTMLDivElement[];
          Object.assign(rigRef.current, {
            x: -1.5,
            y: 0.05,
            z: 0,
            rotX: 0.02,
            rotY: -0.28,
            rotZ: 0,
            scale: 1,
          });
          gsap.set(panels, { autoAlpha: 0, y: 28, x: 24 });
          gsap.set(panels[0], { autoAlpha: 1, y: 0, x: 0 });
          gsap.set(pills, { autoAlpha: 0, y: 14 });
          gsap.set(pills[0], { autoAlpha: 1, y: 0 });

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
              rotY: 0.68,
              rotZ: -0.07,
              duration: 1,
              ease: "power2.inOut",
            },
            0.55,
          )
            .to(panels[0], { autoAlpha: 0, y: -24, x: -16, duration: 0.35 }, 0.45)
            .to(pills[0], { autoAlpha: 0, y: -12, duration: 0.3 }, 0.45)
            .fromTo(
              panels[1],
              { autoAlpha: 0, y: 28, x: -24 },
              { autoAlpha: 1, y: 0, x: 0, duration: 0.4 },
              0.85,
            )
            .fromTo(
              pills[1],
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 0.35 },
              0.85,
            )
            .to(
              rigRef.current,
              {
                x: -1.5,
                y: 0.05,
                rotY: 1.18,
                rotX: 0.34,
                rotZ: 0.05,
                scale: 1.06,
                duration: 1,
                ease: "power2.inOut",
              },
              1.55,
            )
            .to(panels[1], { autoAlpha: 0, y: -24, x: 16, duration: 0.35 }, 1.45)
            .to(pills[1], { autoAlpha: 0, y: -12, duration: 0.3 }, 1.45)
            .fromTo(
              panels[2],
              { autoAlpha: 0, y: 28, x: 24 },
              { autoAlpha: 1, y: 0, x: 0, duration: 0.4 },
              1.85,
            )
            .fromTo(
              pills[2],
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 0.35 },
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
      {/* Mobile & reduced-motion: stacked layout, book above the cards */}
      <div
        ref={stackedSectionRef}
        className="story-stacked block px-6 py-24 md:hidden lg:px-8 lg:py-32"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">
            Perseverance in Action
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink sm:text-5xl">
            A classroom built for clarity.
          </h2>
        </div>

        <div className="mx-auto mt-10 h-[300px] max-w-lg">
          {stacked === true ? (
            <BookScene rigRef={rigRef} mode="story" compact className="h-full w-full" />
          ) : (
            <BookSkeleton />
          )}
        </div>

        <div className="mx-auto mt-6 grid max-w-3xl gap-6">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <article
                key={stage.eyebrow}
                data-story-card
                className="relative rounded-2xl border border-black/[0.06] bg-white p-6 ambient-card-shadow sm:p-8"
              >
                <div className="mb-4 flex flex-wrap gap-2">
                  {stage.badges.map((badge) => (
                    <StageGlassPill key={badge}>{badge}</StageGlassPill>
                  ))}
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
                  {stage.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-bold tracking-[-0.03em] leading-[1.12] text-ink">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {stage.body}
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm font-medium text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <Icon
                  className="pointer-events-none absolute right-6 top-6 h-5 w-5 text-terracotta-deep/70"
                  aria-hidden
                />
              </article>
            );
          })}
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

          <div
            ref={(el) => {
              pillsRef.current[0] = el;
            }}
            className="absolute right-[5%] top-[9%] flex flex-wrap justify-end gap-2"
          >
            {STAGES[0].badges.map((badge) => (
              <StageGlassPill key={badge}>{badge}</StageGlassPill>
            ))}
          </div>
          <div
            ref={(el) => {
              pillsRef.current[1] = el;
            }}
            className="absolute left-[5%] top-[9%] flex flex-wrap gap-2"
          >
            {STAGES[1].badges.map((badge) => (
              <StageGlassPill key={badge}>{badge}</StageGlassPill>
            ))}
          </div>
          <div
            ref={(el) => {
              pillsRef.current[2] = el;
            }}
            className="absolute bottom-[9%] right-[5%] flex flex-wrap justify-end gap-2"
          >
            {STAGES[2].badges.map((badge) => (
              <StageGlassPill key={badge}>{badge}</StageGlassPill>
            ))}
          </div>

          {STAGES.map((stage, index) => (
            <div
              key={stage.eyebrow}
              ref={(el) => {
                panelsRef.current[index] = el;
              }}
              className={`absolute inset-y-0 flex items-center px-8 lg:px-16 ${
                index === 1 ? "left-0 w-[44%]" : "right-0 w-[46%]"
              }`}
            >
              <div className="max-w-lg rounded-2xl border border-black/[0.06] bg-white p-8 ambient-card-shadow lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-royal">
                  {stage.eyebrow}
                </p>
                <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink lg:text-4xl">
                  {stage.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {stage.body}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm font-semibold text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-royal"
                        aria-hidden
                      />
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
