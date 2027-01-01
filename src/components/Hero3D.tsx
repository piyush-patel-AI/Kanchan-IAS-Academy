"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { createBookRig, type PointerTilt } from "@/lib/bookRig";
import { useEnquiry } from "@/components/EnquiryContext";

const BookScene = dynamic(() => import("./BookScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="h-44 w-32 rounded-xl bg-panel sm:h-60 sm:w-44" />
    </div>
  ),
});

export default function Hero3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const rigRef = useRef(createBookRig());
  const pointerRef = useRef<PointerTilt>({ x: 0, y: 0 });
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);
  const { scrollToEnquiry } = useEnquiry();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    quickX.current = gsap.quickTo(pointerRef.current, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(pointerRef.current, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const ctx = gsap.context(() => {
      if (reduced) {
        Object.assign(rigRef.current, {
          x: 0,
          y: 0,
          rotX: -0.03,
          rotY: 0.16,
          rotZ: 0,
          scale: 1,
        });
        return;
      }
      Object.assign(rigRef.current, {
        x: 0.2,
        y: -0.2,
        rotY: -0.28,
        rotX: -0.06,
        rotZ: -0.04,
        scale: 0.96,
      });
      gsap.to(rigRef.current, {
        x: 0,
        y: 0,
        rotY: 0.16,
        rotX: -0.03,
        rotZ: -0.02,
        scale: 1,
        duration: 1.1,
        ease: "power3.out",
      });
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
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-4xl px-6 text-center pt-12">
        <h1 className="text-6xl md:text-8xl font-normal tracking-[-0.02em] leading-[1.02] text-[#141413]">
          Learn Today. Lead Tomorrow.
        </h1>
        <p className="mx-auto mt-7 max-w-[58ch] text-base md:text-lg leading-relaxed text-[#2E2E2C]">
          Focused offline classroom coaching in Gandhidham with 20+ years of
          teaching experience across Classes 6 to 12 and competitive exams.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <button
            type="button"
            onClick={() => scrollToEnquiry()}
            className="inline-flex items-center gap-2 rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white transition-colors apple-transition hover:bg-[#12439a]"
          >
            Book Free Counselling
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          <a
            href="#courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors apple-transition hover:text-[#12439a]"
          >
            Explore Courses
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 h-[420px] max-w-5xl sm:h-[560px] lg:mt-12 lg:h-[660px]">
        <BookScene
          rigRef={rigRef}
          pointerRef={pointerRef}
          mode="hero"
          className="h-full w-full"
        />
      </div>
    </section>
  );
}
