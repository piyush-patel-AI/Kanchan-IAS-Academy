"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { createBookRig, type PointerTilt } from "@/lib/bookRig";
import { useEnquiry } from "@/components/EnquiryContext";

const BookScene = dynamic(() => import("./BookScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="h-44 w-32 animate-pulse rounded-2xl border border-gold/40 bg-white/70 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)] sm:h-60 sm:w-44" />
    </div>
  ),
});

export default function Hero3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef(createBookRig());
  const pointerRef = useRef<PointerTilt>({ x: 0, y: 0 });
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);
  const { scrollToEnquiry } = useEnquiry();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    quickX.current = gsap.quickTo(pointerRef.current, "x", {
      duration: 0.65,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(pointerRef.current, "y", {
      duration: 0.65,
      ease: "power3.out",
    });

    const ctx = gsap.context(() => {
      if (reduced) {
        Object.assign(rigRef.current, { x: 0.15, y: 0, rotY: 0.2, scale: 1 });
        return;
      }
      Object.assign(rigRef.current, {
        x: 0.35,
        y: -0.45,
        rotY: -0.55,
        rotX: 0.1,
        scale: 0.86,
      });
      gsap.to(rigRef.current, {
        x: 0.15,
        y: 0,
        rotY: 0.2,
        rotX: 0.04,
        scale: 1,
        duration: 1.5,
        ease: "power3.out",
      });
      gsap.fromTo(
        canvasWrapRef.current,
        { autoAlpha: 0, y: 36 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: "power3.out" },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    quickX.current?.(nx);
    quickY.current?.(ny);
  };

  const handlePointerLeave = () => {
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32"
    >
      {/* Subtle warm ambient glows behind the 3D canvas */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[560px] w-[560px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(245,150,96,0.20) 0%, rgba(250,248,245,0) 68%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-[12%] h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(23,85,191,0.14) 0%, rgba(250,248,245,0) 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
            <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden />
            Offline Classroom Coaching &bull; Gandhidham, Gujarat
          </div>

          <h1 className="mt-8 text-5xl font-extrabold tracking-[-0.03em] leading-[1.05] text-ink sm:text-6xl lg:text-[72px]">
            Learn Today.
            <br />
            <span className="text-royal">Lead Tomorrow.</span>
          </h1>

          <p className="mt-7 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            Perseverance in Action &mdash; Building conceptual clarity, academic
            confidence, and exam readiness through disciplined offline classroom
            teaching.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToEnquiry()}
              className="inline-flex items-center gap-2 rounded-full bg-royal px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(23,85,191,0.7)] transition-all apple-transition hover:-translate-y-0.5 hover:bg-[#12439a]"
            >
              Book Free Counselling
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.10] bg-white/75 px-6 py-3.5 text-sm font-semibold text-ink transition-all apple-transition hover:-translate-y-0.5 hover:border-royal/40 hover:text-royal"
            >
              <BookOpen className="h-4 w-4 text-royal" aria-hidden />
              Explore Courses
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-terracotta-deep" aria-hidden />
              20+ Years of Teaching
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
              Digital Board Classrooms
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden />
              Focused Offline Batches
            </span>
          </div>
        </div>

        <div
          ref={canvasWrapRef}
          className="relative h-[360px] w-full sm:h-[460px] lg:h-[560px]"
        >
          <BookScene
            rigRef={rigRef}
            pointerRef={pointerRef}
            mode="hero"
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
