"use client";

import Image from "next/image";
import { CONTACT } from "@/lib/site";

/**
 * Lightweight static book card used when WebGL is unavailable or when the
 * visitor prefers reduced motion. Kept free of three.js imports so the GLB and
 * R3F stack stay out of the main bundle.
 */
export default function FallbackBookVisual({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center ${className}`}
      role="img"
      aria-label="Kanchan IAS Academy emblem book"
    >
      <div className="flex h-56 w-40 flex-col items-center justify-center rounded-[18px] bg-panel px-5 shadow-[0_24px_50px_-30px_rgba(20,20,19,0.35)] sm:h-64 sm:w-48">
        <Image
          src={CONTACT.logo}
          alt="Kanchan IAS Academy"
          width={96}
          height={96}
          className="object-contain"
          unoptimized
        />
        <p className="mt-4 text-center text-xs font-medium text-body">
          Kanchan IAS Academy
        </p>
      </div>
      <p className="mt-4 text-sm font-medium text-[#2E2E2C]">
        Perseverance in Action
      </p>
    </div>
  );
}
