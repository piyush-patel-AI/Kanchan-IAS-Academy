"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CAMERA_Z = 13.1;
const CAMERA_FOV = 34;
const PLANE_Z = -6;
const TEXTURE_SIZE = 512;

const PAPER: [number, number, number] = [244, 237, 228]; // #F4EDE4
const SUNLIT: [number, number, number] = [246, 226, 204]; // #F6E2CC
const SANDSTONE: [number, number, number] = [234, 216, 194]; // #EAD8C2

function hash2(ix: number, iy: number, seed: number): number {
  let h =
    Math.imul(ix, 374761393) +
    Math.imul(iy, 668265263) +
    Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967295;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

// Periodic value noise keeps every octave tileable across the texture edge.
function periodicNoise(
  x: number,
  y: number,
  period: number,
  seed: number,
): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smooth(x - xi);
  const yf = smooth(y - yi);
  const x0 = ((xi % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y0 = ((yi % period) + period) % period;
  const y1 = (y0 + 1) % period;

  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  const top = a + (b - a) * xf;
  const bottom = c + (d - c) * xf;
  return top + (bottom - top) * yf;
}

function fbm(u: number, v: number, seed: number): number {
  let value = 0;
  let amplitude = 0.55;
  let frequency = 2;
  let total = 0;

  for (let octave = 0; octave < 4; octave++) {
    value +=
      amplitude *
      periodicNoise(u * frequency, v * frequency, frequency, seed + octave * 17);
    total += amplitude;
    frequency *= 2;
    amplitude *= 0.5;
  }

  return value / total;
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function mixChannel(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

/**
 * Bake the mottled sunlit parchment once on mount. A single seamless
 * 512x512 canvas replaces all per-frame procedural noise in the fragment
 * shader, so scrolling only drifts a texture matrix on the GPU.
 */
function createParchmentTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = TEXTURE_SIZE;
  canvas.height = TEXTURE_SIZE;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const image = context.createImageData(TEXTURE_SIZE, TEXTURE_SIZE);
  const data = image.data;
  let index = 0;

  for (let y = 0; y < TEXTURE_SIZE; y++) {
    const v = y / TEXTURE_SIZE;
    for (let x = 0; x < TEXTURE_SIZE; x++) {
      const u = x / TEXTURE_SIZE;

      const sunField = fbm(u, v, 11);
      const sunlit = smoothstep(0.3, 0.8, sunField);
      const sunMix = sunlit * 0.9;

      // Secondary low-frequency field adds subtle warm sandstone mottling.
      const mottleField = fbm(u, v, 53);
      const sandMix = smoothstep(0.4, 0.84, mottleField) * 0.28;

      for (let channel = 0; channel < 3; channel++) {
        const sunColor = mixChannel(PAPER[channel], SUNLIT[channel], sunMix);
        data[index++] = Math.round(
          mixChannel(sunColor, SANDSTONE[channel], sandMix),
        );
      }
      data[index++] = 255;
    }
  }

  context.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.MirroredRepeatWrapping;
  texture.wrapT = THREE.MirroredRepeatWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function ParchmentPlane({
  active,
  reduced,
  texture,
}: {
  active: boolean;
  reduced: boolean;
  texture: THREE.CanvasTexture;
}) {
  const { size, invalidate } = useThree();
  const textureRef = useRef(texture);
  const driftRef = useRef({ x: 0, y: 0 });

  const aspect = size.width / Math.max(size.height, 1);

  // Cover the live viewport at z = -6 with a little bleed on every edge.
  const [planeWidth, planeHeight] = useMemo(() => {
    const distance = CAMERA_Z - PLANE_Z;
    const visibleHeight =
      2 * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)) * distance;
    return [visibleHeight * aspect * 1.04, visibleHeight * 1.04];
  }, [aspect]);

  useLayoutEffect(() => {
    // Keep the baked mottling roughly isotropic across monitor aspects.
    textureRef.current.repeat.set(aspect, 1);
    if (reduced) invalidate();
  }, [aspect, invalidate, reduced]);

  useFrame(({ clock }, delta) => {
    if (reduced) return;
    // UV-only drift: no shader noise, no texture re-upload. Base drift glides
    // steadily while a slow sine sway makes the sunlit patches breathe.
    const map = textureRef.current;
    const drift = driftRef.current;
    drift.x += delta * 0.024;
    drift.y += delta * 0.016;
    const sway = Math.sin(clock.elapsedTime * 0.35) * 0.015;
    map.offset.x = drift.x + sway;
    map.offset.y = drift.y + sway * 0.6;
  });

  return (
    <mesh
      position={[0, 0, PLANE_Z]}
      scale={[planeWidth, planeHeight, 1]}
      frustumCulled={false}
      renderOrder={-1}
      visible={active}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={texture}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/**
 * Full-viewport sunlit parchment backdrop. Kept on its own light canvas layer
 * behind the content so it stays under the editorial typography while the
 * persistent book canvas can still sweep above the copy.
 */
export default function ParchmentBackground({
  active = true,
}: {
  active?: boolean;
}) {
  const [reduced, setReduced] = useState(false);
  const [texture] = useState<THREE.CanvasTexture | null>(() =>
    typeof document === "undefined" ? null : createParchmentTexture(),
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return (
    <Canvas
      flat
      dpr={[1, 1.5]}
      frameloop={active ? (reduced ? "demand" : "always") : "never"}
      camera={{ position: [0, 0, CAMERA_Z], fov: CAMERA_FOV, near: 0.1, far: 100 }}
      gl={{
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }}
    >
      {texture ? (
        <ParchmentPlane active={active} reduced={reduced} texture={texture} />
      ) : null}
    </Canvas>
  );
}
