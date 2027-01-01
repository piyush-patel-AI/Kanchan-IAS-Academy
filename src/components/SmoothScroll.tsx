"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let activeLenis: Lenis | null = null;

/**
 * Programmatic smooth scroll for in-page targets (anchors, CTAs).
 * Lenis already honours CSS `scroll-padding-top` (104px) for element targets,
 * so no extra offset is needed. Returns false when Lenis is not active (e.g.
 * reduced motion), letting the caller fall back to native scrolling.
 */
export function scrollToTarget(
  target: string | Element,
  offset = 0,
): boolean {
  if (!activeLenis) return false;
  activeLenis.scrollTo(target, { offset, duration: 1.05 });
  return true;
}

/**
 * Global Lenis smooth-scroll provider synced directly to GSAP's ticker so
 * wheel/trackpad scrolling shares the same frame clock as ScrollTrigger.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Route hash links through Lenis; it automatically applies the CSS
    // `scroll-padding-top` (104px) for the fixed header clearance.
    const handleAnchorClick = (event: MouseEvent) => {
      const origin = event.target;
      if (!(origin instanceof Element)) return;
      const anchor = origin.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { duration: 1.05 });
      window.history.pushState(null, "", href);
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      activeLenis = null;
    };
  }, []);

  return null;
}
