"use client";

import { useRef, type MutableRefObject } from "react";

/** Mutable, render-free transform state shared between GSAP and the R3F render loop. */
export interface BookRig {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

export interface PointerTilt {
  x: number;
  y: number;
}

export const createBookRig = (): BookRig => ({
  x: 0,
  y: 0,
  z: 0,
  rotX: 0,
  rotY: 0.18,
  rotZ: 0,
  scale: 1,
});

export const useBookRig = (): MutableRefObject<BookRig> =>
  useRef<BookRig>(createBookRig());
