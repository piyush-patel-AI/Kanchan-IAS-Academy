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

/**
 * Camera framing for the single fixed full-viewport canvas.
 * The camera looks horizontally (never at the origin), so at z = 13.1 the
 * visible world height is ~8.0 units with world y = 5.84 at the top edge.
 * Screen mapping: hero rest (y = 0.4) → ~68% from top (lower-middle, clear of
 * the CTA), Stage 1 (y = -0.7) → ~82%, Stage 2 (y = -0.3) → ~77%, and the
 * exit (y = 6) glides above the top edge.
 */
const CAMERA_Y = 1.84;
const CAMERA_Z = 13.1;
/** Upright book height in world units (~30% of the viewport height). */
const BOOK_WORLD_HEIGHT = 3.0;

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
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(MODEL_PATH, true);
  const viewport = useThree((state) => state.viewport);

  // Clone the graph once and clone its four materials so scroll-driven opacity
  // never mutates the cached GLTF source. Textures stay shared.
  const { clone, baseScale, center, materials } = useMemo(() => {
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
    const size = box.getSize(new THREE.Vector3());
    const boundsCenter = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;

    return {
      clone: instance,
      baseScale: BOOK_WORLD_HEIGHT / maxDim,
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

  // Keep the upright cover inside very narrow viewports.
  const viewportFactor = useMemo(
    () => Math.min(1, viewport.width / 2.8),
    [viewport.width],
  );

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
      rig.y + Math.sin(t * 0.9) * 0.035 * idle,
      rig.z,
    );
    targetRot.set(
      rig.rotX - tiltY * 0.06 * idle,
      rig.rotY + Math.sin(t * 0.45) * 0.03 * idle + tiltX * 0.12 * idle,
      rig.rotZ + Math.cos(t * 0.55) * 0.01 * idle,
    );

    const damp = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    group.position.lerp(targetPos, damp);
    group.rotation.x += (targetRot.x - group.rotation.x) * damp;
    group.rotation.y += (targetRot.y - group.rotation.y) * damp;
    group.rotation.z += (targetRot.z - group.rotation.z) * damp;

    const targetScale = rig.scale * baseScale * viewportFactor;
    const nextScale = group.scale.x + (targetScale - group.scale.x) * damp;
    group.scale.setScalar(nextScale);

    const visible = rig.opacity > 0.004;
    group.visible = visible;
    if (visible) {
      const cloned = materialsRef.current;
      for (let i = 0; i < cloned.length; i++) {
        cloned[i].opacity = rig.opacity;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <group rotation={[...BOOK_UPRIGHT_ROTATION]}>
        <primitive object={clone} position={[-center.x, -center.y, -center.z]} />
      </group>
    </group>
  );
}

/**
 * Pins the camera to a horizontal view. R3F points a freshly created camera
 * at the world origin by default, which would tilt the framing and push the
 * hero book up into the headline/subheadline.
 */
function CameraAim() {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(0, CAMERA_Y, CAMERA_Z);
    camera.lookAt(0, CAMERA_Y, 0);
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
        dpr={[1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, CAMERA_Y, CAMERA_Z], fov: 34 }}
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
