"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import BookStage from "@/components/BookStage";
import Hero3D from "@/components/Hero3D";
import ScrollStory from "@/components/ScrollStory";
import { createBookRig, type BookRig, type PointerTilt } from "@/lib/bookRig";

const ParchmentBackground = dynamic(
  () => import("@/components/ParchmentBackground"),
  { ssr: false, loading: () => null },
);

/**
 * Top half of the page: one persistent fixed 3D canvas (z-30) shared by the
 * centered Hero and the 2-stage pinned scroll story, with typography on z-10.
 * The sunlit parchment shader sits behind the entire page (fixed, -z-10) so
 * there is no seam between the top half and the sections below.
 */
export default function TopHalf() {
  const rigRef = useRef<BookRig>(createBookRig());
  const pointerRef = useRef<PointerTilt>({ x: 0, y: 0 });
  const scopeRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "160px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <ParchmentBackground />
        {/* Static CSS grain overlay — one tiny texture, GPU-composited. */}
        <div className="paper-grain pointer-events-none absolute inset-0" />
      </div>
      <BookStage rigRef={rigRef} pointerRef={pointerRef} active={active} />
      <div ref={scopeRef} className="relative">
        <Hero3D rigRef={rigRef} />
        <ScrollStory rigRef={rigRef} />
      </div>
    </>
  );
}
