"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import type { BookRig, PointerTilt } from "@/lib/bookRig";

const BookScene = dynamic(() => import("./BookScene"), {
  ssr: false,
  loading: () => null,
});

interface BookStageProps {
  rigRef: React.MutableRefObject<BookRig>;
  pointerRef: React.MutableRefObject<PointerTilt>;
  active?: boolean;
}

/**
 * Single persistent full-viewport R3F canvas shared by the Hero and the
 * 2-stage scroll story. Sits on z-30 above the z-10 typography layer while
 * `pointer-events-none` lets every link and CTA underneath stay clickable.
 */
export default function BookStage({ rigRef, pointerRef, active = true }: BookStageProps) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiltX = gsap.quickTo(pointerRef.current, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const tiltY = gsap.quickTo(pointerRef.current, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      tiltX(nx);
      tiltY(ny);
    };
    const handleLeave = () => {
      tiltX(0);
      tiltY(0);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [pointerRef]);

  return (
    <div
      className="book-stage pointer-events-none fixed inset-0 z-30"
      role="img"
      aria-label="Kanchan IAS Academy emblem hardcover book, Perseverance in Action"
    >
      <BookScene
        rigRef={rigRef}
        pointerRef={pointerRef}
        active={active}
        className="h-full w-full"
      />
    </div>
  );
}
