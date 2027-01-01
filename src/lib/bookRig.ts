"use client";

import { useRef, type MutableRefObject } from "react";

/**
 * Upright pose for /models/BOOK.glb. The GLB stores the book lying flat with
 * its front cover facing +Y and the cover's top pointing toward -Z; +90° about
 * X stands the cover upright facing the viewer with "KANCHAN IAS ACADEMY" and
 * "PERSEVERANCE IN ACTION" readable.
 */
export const BOOK_UPRIGHT_ROTATION = [Math.PI / 2, 0, 0] as const;

/**
 * Mutable, render-free transform state shared between GSAP and the R3F render
 * loop. `x` and `y` are fractions of the live R3F viewport width/height so the
 * scroll choreography is resolution-independent and scales across monitors.
 * `z` stays in world units.
 */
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

/**
 * Off-stage Hero pose: scale 0 and pushed below the bottom fold
 * (y = -viewport.height * 0.7) so the Hero headline stands completely clean.
 */
export const HERO_HIDDEN_RIG: BookRig = {
  x: 0,
  y: -0.7,
  z: 0,
  rotX: -0.03,
  rotY: 0,
  rotZ: 0,
  scale: 0,
  opacity: 0,
};

export const createBookRig = (): BookRig => ({ ...HERO_HIDDEN_RIG });

export const useBookRig = (): MutableRefObject<BookRig> =>
  useRef<BookRig>(createBookRig());
