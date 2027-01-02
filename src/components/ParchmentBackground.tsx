"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CAMERA_Z = 13.1;
const CAMERA_FOV = 34;
const PLANE_Z = -6;

const PARCHMENT_VERTEX = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PARCHMENT_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform vec3 uPaper;
  uniform vec3 uSunlit;
  varying vec2 vUv;

  void main() {
    vec2 uv = vec2(vUv.x * uAspect, vUv.y);
    float flow = uTime * 0.05;

    // Ultra-light two-wave daylight drift between paper and sunlit amber.
    float waveA = 0.5 + 0.5 * sin(uv.x * 2.1 + uv.y * 1.35 + flow);
    float waveB = 0.5 + 0.5 * cos(uv.x * 1.15 - uv.y * 1.8 + flow * 0.8);
    float sunlit = smoothstep(0.25, 0.85, waveA * 0.55 + waveB * 0.45);

    gl_FragColor = vec4(mix(uPaper, uSunlit, sunlit * 0.9), 1.0);
  }
`;

function ParchmentPlane({ active, reduced }: { active: boolean; reduced: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size, invalidate } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uPaper: { value: new THREE.Vector3(244 / 255, 237 / 255, 228 / 255) },
      uSunlit: { value: new THREE.Vector3(246 / 255, 226 / 255, 204 / 255) },
    }),
    [],
  );

  const aspect = size.width / Math.max(size.height, 1);

  // Cover the live viewport at z = -6 with a little bleed on every edge.
  const [planeWidth, planeHeight] = useMemo(() => {
    const distance = CAMERA_Z - PLANE_Z;
    const visibleHeight =
      2 * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)) * distance;
    return [visibleHeight * aspect * 1.04, visibleHeight * 1.04];
  }, [aspect]);

  useLayoutEffect(() => {
    const material = materialRef.current;
    if (material) {
      material.uniforms.uAspect.value = aspect;
    }
    if (reduced) invalidate();
  }, [aspect, invalidate, reduced]);

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime;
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
      <shaderMaterial
        ref={materialRef}
        vertexShader={PARCHMENT_VERTEX}
        fragmentShader={PARCHMENT_FRAGMENT}
        uniforms={uniforms}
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
export default function ParchmentBackground({ active = true }: { active?: boolean }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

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
      <ParchmentPlane active={active} reduced={reduced} />
    </Canvas>
  );
}
