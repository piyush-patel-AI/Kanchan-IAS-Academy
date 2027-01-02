"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import FallbackBookVisual from "@/components/FallbackBookVisual";
import {
  BOOK_UPRIGHT_ROTATION,
  type BookRig,
  type PointerTilt,
} from "@/lib/bookRig";

const MODEL_PATH = "/models/BOOK.glb";
const SHADOW_OPACITY = 0.22;

const SHADOW_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHADOW_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  uniform float uOpacity;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    float falloff = smoothstep(1.0, 0.0, d);
    falloff = falloff * falloff * (3.0 - 2.0 * falloff);
    gl_FragColor = vec4(0.17, 0.13, 0.095, falloff * uOpacity);
  }
`;

/**
 * Camera framing for the single fixed full-viewport canvas.
 * The camera sits on the world y = 0 axis and looks horizontally at the
 * origin, so world y = 0 is the exact vertical center of the viewport and
 * `useThree().viewport` exposes the visible world bounds symmetrically
 * (height ≈ 8.0 units at z = 13.1, fov 34).
 */
const CAMERA_Z = 13.1;
/** Upright book height in world units (~37.5% of viewport height at scale 1). */
const BOOK_WORLD_HEIGHT = 3.0;
/** Scroll poses scale the book up ~35% so the cover feels bold and commanding. */
const MAX_SCROLL_SCALE = 1.35;

interface BookSceneProps {
  rigRef: React.MutableRefObject<BookRig>;
  pointerRef?: React.MutableRefObject<PointerTilt>;
  className?: string;
  active?: boolean;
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
}: {
  rigRef: React.MutableRefObject<BookRig>;
  pointerRef?: React.MutableRefObject<PointerTilt>;
}) {
  const bookRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const shadowMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const { scene } = useGLTF(MODEL_PATH, true);
  const viewport = useThree((state) => state.viewport);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Clone the graph once and clone its four materials so scroll-driven opacity
  // never mutates the cached GLTF source. Textures stay shared.
  const { clone, baseScale, baseWidth, uprightHeight, center, materials } = useMemo(() => {
    const instance = scene.clone(true);
    const clonedMaterials: THREE.Material[] = [];

    instance.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const source = Array.isArray(object.material)
        ? object.material
        : [object.material];
      const next = source.map((material) => {
        const copy = material.clone();
        copy.transparent = true;
        clonedMaterials.push(copy);
        return copy;
      });
      object.material = Array.isArray(object.material) ? next : next[0];
    });

    const box = new THREE.Box3().setFromObject(instance);
    const boundsSize = box.getSize(new THREE.Vector3());
    const boundsCenter = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(boundsSize.x, boundsSize.y, boundsSize.z) || 1;
    const nextBaseScale = BOOK_WORLD_HEIGHT / maxDim;

    return {
      clone: instance,
      baseScale: nextBaseScale,
      // Upright cover width in world units at scale 1 (x is unchanged by the
      // upright X-rotation).
      baseWidth: boundsSize.x * nextBaseScale,
      // Original Z becomes upright height after the +90° X rotation.
      uprightHeight: boundsSize.z,
      center: boundsCenter,
      materials: clonedMaterials,
    };
  }, [scene]);

  const materialsRef = useRef<THREE.Material[]>([]);

  useEffect(() => {
    materialsRef.current = materials;
    return () => {
      materials.forEach((material) => material.dispose());
      materialsRef.current = [];
    };
  }, [materials]);

  // Keep the widest scroll pose inside its half of the editorial stage on
  // every aspect ratio. With the book docked at ±0.17 viewport width, a
  // desktop cap of 0.30 keeps its inner edge clear of the centered copy even
  // on portrait tablets; landscape monitors are bounded by the model itself.
  const viewportFactor = useMemo(() => {
    const widest = baseWidth * MAX_SCROLL_SCALE;
    if (widest <= 0) return 1;
    const desktopLayout =
      typeof window === "undefined" ||
      window.matchMedia("(min-width: 768px)").matches;
    const allowedFraction = desktopLayout ? 0.3 : 0.68;
    return Math.min(1, (viewport.width * allowedFraction) / widest);
  }, [baseWidth, viewport.width]);

  useFrame((state, delta) => {
    const group = bookRef.current;
    if (!group) return;
    const rig = rigRef.current;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const idle = reducedMotion ? 0 : 1;
    const tiltX = pointerRef ? pointerRef.current.x : 0;
    const tiltY = pointerRef ? pointerRef.current.y : 0;

    // Timeline targets are viewport-relative (see BookRig) so the book docks
    // to the same screen composition on every monitor.
    const targetX = rig.x * viewport.width;
    const targetY = rig.y * viewport.height + Math.sin(t * 0.9) * 0.03 * idle;
    const targetZ = rig.z;
    const targetRotX = rig.rotX - tiltY * 0.06 * idle;
    const targetRotY =
      rig.rotY + Math.sin(t * 0.45) * 0.025 * idle + tiltX * 0.12 * idle;
    const targetRotZ = rig.rotZ + Math.cos(t * 0.55) * 0.008 * idle;

    // Frame-rate-independent exponential damping (THREE.MathUtils.damp):
    // crisp launch from the timeline, weighted non-robotic settle.
    const POS_LAMBDA = 11;
    const ROT_LAMBDA = 11;
    const SCALE_LAMBDA = 10;
    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, POS_LAMBDA, dt);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, POS_LAMBDA, dt);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, POS_LAMBDA, dt);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, ROT_LAMBDA, dt);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, ROT_LAMBDA, dt);
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetRotZ, ROT_LAMBDA, dt);

    const targetScale = rig.scale * baseScale * viewportFactor;
    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, SCALE_LAMBDA, dt);
    group.scale.setScalar(nextScale);

    // Cull the heavy mesh completely once the book has exited upward past
    // Stage 2 (or while it is still off-stage at rest) so Three.js skips
    // drawing its triangles while the visitor reads Courses, Founder, FAQ,
    // and CTA.
    const visible = rig.opacity > 0.004 && rig.scale > 0.001;
    const shadow = shadowRef.current;
    if (!visible) {
      if (bookRef.current) bookRef.current.visible = false;
      if (shadow) shadow.visible = false;
      return;
    }
    if (bookRef.current) bookRef.current.visible = true;

    const cloned = materialsRef.current;
    for (let i = 0; i < cloned.length; i++) {
      cloned[i].opacity = rig.opacity;
    }

    // Keep a soft diffused contact shadow pressed beneath the book as it
    // sweeps and scales, grounding it on the paper without per-frame shadow
    // passes.
    if (shadow) {
      shadow.visible = visible;
      shadow.position.set(
        group.position.x,
        group.position.y - uprightHeight * nextScale * 0.5 - 0.05,
        group.position.z,
      );
      const actualWidth = baseWidth * (nextScale / baseScale);
      shadow.scale.set(actualWidth * 1.18, actualWidth * 0.72, 1);
      const shadowMat = shadowMaterialRef.current;
      if (shadowMat) {
        shadowMat.uniforms.uOpacity.value = SHADOW_OPACITY * rig.opacity;
      }
    }
  });

  return (
    <>
      <group ref={bookRef} position={[0, 0, 0]} scale={[0, 0, 0]} visible={false}>
        <group rotation={[...BOOK_UPRIGHT_ROTATION]}>
          <primitive object={clone} position={[-center.x, -center.y, -center.z]} />
        </group>
      </group>
      <mesh
        ref={shadowRef}
        position={[0, -2.1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
      >
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={shadowMaterialRef}
          vertexShader={SHADOW_VERTEX}
          fragmentShader={SHADOW_FRAGMENT}
          transparent
          depthWrite={false}
          uniforms={{ uOpacity: { value: 0 } }}
        />
      </mesh>
    </>
  );
}

/**
 * Pins the camera to a horizontal view along the world y = 0 axis, keeping
 * world y = 0 at the exact vertical center of the viewport.
 */
function CameraAim() {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(0, 0, CAMERA_Z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

export default function BookScene({
  rigRef,
  pointerRef,
  className = "",
  active = true,
}: BookSceneProps) {
  // BookScene is only loaded client-side via next/dynamic({ ssr: false }).
  const [webglOk] = useState(detectWebGL);

  if (!webglOk) {
    return <FallbackBookVisual className={className} />;
  }

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, CAMERA_Z], fov: 34 }}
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
        <CameraAim />
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff4e3" />
        <directionalLight position={[-4, 1, -3]} intensity={0.95} color="#D4AF37" />
        <Suspense fallback={<ProceduralStudio />}>
          <Environment preset="city" environmentIntensity={1.1} />
        </Suspense>
        <Suspense fallback={null}>
          <BookModel rigRef={rigRef} pointerRef={pointerRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_PATH, true);
