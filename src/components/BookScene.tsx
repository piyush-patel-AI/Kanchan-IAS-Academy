"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import {
  createBookRig,
  type BookRig,
  type PointerTilt,
} from "@/lib/bookRig";
import Image from "next/image";
import { CONTACT } from "@/lib/site";

const MODEL_PATH = "/models/BOOK.glb";

interface BookSceneProps {
  rigRef?: React.MutableRefObject<BookRig>;
  pointerRef?: React.MutableRefObject<PointerTilt>;
  className?: string;
  mode?: "hero" | "story";
  compact?: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function ProceduralStudio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={["#1d2434"]} />
      <Lightformer
        form="rect"
        intensity={3}
        color="#fff6e8"
        position={[0, 3, 4]}
        scale={[8, 3, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#D4AF37"
        position={[-4, 1, 2]}
        scale={[3, 6, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="ring"
        intensity={1.4}
        color="#dbe8ff"
        position={[4, -1, 3]}
        scale={4}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

function BookModel({
  rigRef,
  pointerRef,
  compact,
}: {
  rigRef: React.MutableRefObject<BookRig>;
  pointerRef?: React.MutableRefObject<PointerTilt>;
  compact?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_PATH, true);
  const viewport = useThree((state) => state.viewport);

  // Clone the graph once; geometries & materials stay shared with the GLTF cache.
  const { clone, baseScale, center } = useMemo(() => {
    const instance = scene.clone(true);
    const box = new THREE.Box3().setFromObject(instance);
    const size = box.getSize(new THREE.Vector3());
    const boundsCenter = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return {
      clone: instance,
      baseScale: 2.75 / maxDim,
      center: boundsCenter,
    };
  }, [scene]);

  // Responsive framing: keep the full book in frame on narrow viewports.
  const viewportFactor = useMemo(() => {
    const widthFactor = Math.min(1, viewport.width / 4.4);
    return (compact ? 0.92 : 1) * widthFactor;
  }, [viewport.width, compact]);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetRot = useMemo(() => new THREE.Euler(), []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const rig = rigRef.current;
    const t = state.clock.elapsedTime;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const idle = reduced ? 0 : 1;
    const tiltX = pointerRef ? pointerRef.current.x : 0;
    const tiltY = pointerRef ? pointerRef.current.y : 0;

    targetPos.set(
      rig.x,
      rig.y + Math.sin(t * 0.9) * 0.055 * idle,
      rig.z,
    );
    targetRot.set(
      rig.rotX - tiltY * 0.1 * idle,
      rig.rotY + Math.sin(t * 0.45) * 0.05 * idle + tiltX * 0.2 * idle,
      rig.rotZ + Math.cos(t * 0.55) * 0.015 * idle,
    );

    const damp = 1 - Math.exp(-7.5 * Math.min(delta, 0.05));
    group.position.lerp(targetPos, damp);
    group.rotation.x += (targetRot.x - group.rotation.x) * damp;
    group.rotation.y += (targetRot.y - group.rotation.y) * damp;
    group.rotation.z += (targetRot.z - group.rotation.z) * damp;
    const targetScale = rig.scale * baseScale * viewportFactor;
    const nextScale = group.scale.x + (targetScale - group.scale.x) * damp;
    group.scale.setScalar(nextScale);
  });

  return (
    <group ref={groupRef}>
      <primitive object={clone} position={[-center.x, -center.y, -center.z]} />
    </group>
  );
}

function ModelFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="h-28 w-20 animate-pulse rounded-xl border border-gold/40 bg-white/70 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.10)]" />
    </div>
  );
}

export function FallbackBookVisual({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-gold/40 bg-white p-8 ${className}`}
      role="img"
      aria-label="Kanchan IAS Academy emblem book"
    >
      <div className="relative flex h-48 w-36 items-center justify-center rounded-xl border border-gold/60 bg-gradient-to-br from-[#0f2d66] to-[#1755bf] shadow-[0_20px_50px_-18px_rgba(23,85,191,0.45)]">
        <Image
          src={CONTACT.logo}
          alt="Kanchan IAS Academy"
          width={84}
          height={84}
          className="object-contain"
          unoptimized
        />
      </div>
      <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-royal">
        Perseverance in Action
      </p>
    </div>
  );
}

export default function BookScene({
  rigRef,
  pointerRef,
  className = "",
  mode = "hero",
  compact = false,
}: BookSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const localRig = useRef<BookRig>(createBookRig());
  const activeRig = rigRef ?? localRig;
  // BookScene is only loaded client-side via next/dynamic({ ssr: false }).
  const [webglOk] = useState(detectWebGL);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (webglOk === false) {
    return <FallbackBookVisual className={className} />;
  }
  if (webglOk === null) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-label="Loading 3D book"
      >
        <ModelFallback />
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={className}>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0.15, mode === "story" ? 5.6 : 5.1], fov: 34 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[4, 5, 5]}
          intensity={2.1}
          color="#fff4e3"
        />
        <directionalLight
          position={[-4, 1, -3]}
          intensity={0.9}
          color="#D4AF37"
        />
        <Suspense fallback={<ProceduralStudio />}>
          <Environment preset="city" environmentIntensity={1.1} />
        </Suspense>
        <Suspense fallback={null}>
          <BookModel
            rigRef={activeRig}
            pointerRef={pointerRef}
            compact={compact}
          />
        </Suspense>
        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.28}
          scale={7}
          blur={2.6}
          far={3}
          color="#7c6a55"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_PATH, true);
