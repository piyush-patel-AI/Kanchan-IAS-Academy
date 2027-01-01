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
import Image from "next/image";
import {
  BOOK_UPRIGHT_ROTATION,
  createBookRig,
  type BookRig,
  type PointerTilt,
} from "@/lib/bookRig";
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
    <Environment resolution={256} frames={1} environmentIntensity={1.4}>
      <color attach="background" args={["#ffffff"]} />
      <Lightformer
        form="rect"
        intensity={4.5}
        color="#fff6e8"
        position={[0, 3, 4]}
        scale={[8, 3, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={3.2}
        color="#D4AF37"
        position={[-4, 1, 2]}
        scale={[3, 6, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="ring"
        intensity={2}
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
  // 2x the original 2.75 framing so the upright hardcover dominates the hero.
  const { clone, baseScale, center } = useMemo(() => {
    const instance = scene.clone(true);
    const box = new THREE.Box3().setFromObject(instance);
    const size = box.getSize(new THREE.Vector3());
    const boundsCenter = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return {
      clone: instance,
      baseScale: (2.75 * 2) / maxDim,
      center: boundsCenter,
    };
  }, [scene]);

  // Responsive framing: keep the upright cover fully in frame on narrow viewports.
  const viewportFactor = useMemo(() => {
    const widthFactor = Math.min(1, viewport.width / 4.8);
    return (compact ? 0.94 : 1) * widthFactor;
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
      rig.rotX - tiltY * 0.08 * idle,
      rig.rotY + Math.sin(t * 0.45) * 0.035 * idle + tiltX * 0.14 * idle,
      rig.rotZ + Math.cos(t * 0.55) * 0.012 * idle,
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
      <group rotation={[...BOOK_UPRIGHT_ROTATION]}>
        <primitive object={clone} position={[-center.x, -center.y, -center.z]} />
      </group>
    </group>
  );
}

function ModelFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <div className="h-40 w-28 rounded-xl bg-panel" />
    </div>
  );
}

export function FallbackBookVisual({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[24px] bg-panel p-8 ${className}`}
      role="img"
      aria-label="Kanchan IAS Academy emblem book"
    >
      <Image
        src={CONTACT.logo}
        alt="Kanchan IAS Academy"
        width={96}
        height={96}
        className="object-contain"
        unoptimized
      />
      <p className="mt-5 text-sm font-medium text-body">Perseverance in Action</p>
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
        camera={{ position: [0, 0.1, mode === "story" ? 11.4 : 10.6], fov: 34 }}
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
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[4, 5, 5]}
          intensity={2.2}
          color="#fff4e3"
        />
        <directionalLight
          position={[-4, 1, -3]}
          intensity={0.95}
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
          position={[0, -3.05, 0]}
          opacity={0.24}
          scale={9}
          blur={2.8}
          far={3}
          color="#7c6a55"
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_PATH, true);
