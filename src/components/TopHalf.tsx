"use client";

import { useEffect, useRef, useState } from "react";
import BookStage from "@/components/BookStage";
import Hero3D from "@/components/Hero3D";
import ScrollStory from "@/components/ScrollStory";
import { createBookRig, type BookRig, type PointerTilt } from "@/lib/bookRig";

/**
 * Top half of the page: one persistent fixed 3D canvas (z-30) shared by the
 * centered Hero and the 2-stage pinned scroll story, with typography on z-10.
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
      <BookStage rigRef={rigRef} pointerRef={pointerRef} active={active} />
      <div ref={scopeRef} className="relative">
        <Hero3D rigRef={rigRef} />
        <ScrollStory rigRef={rigRef} />
      </div>
    </>
  );
}
