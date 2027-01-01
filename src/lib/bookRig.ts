"use client";

import { useRef, type MutableRefObject } from "react";

/**
 * Upright pose for /models/BOOK.glb. The GLB stores the book lying flat with
 * its front cover facing +Y and the cover's top pointing toward -Z; +90° about
 * X stands the cover upright facing the viewer with "KANCHAN IAS ACADEMY" and
 * "PERSEVERANCE IN ACTION" readable.
 */
export const BOOK_UPRIGHT_ROTATION = [Math.PI / 2, 0, 0] as const;

/** Mutable, render-free transform state shared between GSAP and the R3F render loop. */
export interface BookRig {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  opacity: number;
}

export interface PointerTilt {
  x: number;
  y: number;
}

/** Defaults are the resting Hero pose: x 0, y 0.4 (lower-middle of viewport). */
export const createBookRig = (): BookRig => ({
  x: 0,
  y: 0.4,
  z: 0,
  rotX: -0.03,
  rotY: 0,
  rotZ: 0,
  scale: 1,
  opacity: 1,
});

export const useBookRig = (): MutableRefObject<BookRig> =>
  useRef<BookRig>(createBookRig());
