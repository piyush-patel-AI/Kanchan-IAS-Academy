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
  uniform float uGrain;
  uniform vec3 uPaper;
  uniform vec3 uSunlit;
  varying vec2 vUv;

  float hash12(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
      mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.55;
    mat2 rotate = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      value += amplitude * valueNoise(p);
      p = rotate * p * 2.02 + 11.7;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vec2(vUv.x * uAspect, vUv.y);
    float flow = uTime * 0.06;

    // Low-frequency amber light drifting slowly across the paper.
    float field = fbm(uv * vec2(2.1, 1.75) + vec2(flow, flow * 0.68));
    float sunlit = smoothstep(0.3, 0.8, field);

    vec3 color = mix(uPaper, uSunlit, sunlit * 0.9);

    // Fine tactile stationery grain, anchored to the paper surface.
    float fine = (hash12(gl_FragCoord.xy) - 0.5) * 2.0;
    float fiber = (valueNoise(gl_FragCoord.xy * 0.55) - 0.5) * 2.0;
    color += (fine * 0.72 + fiber * 0.28) * uGrain;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function ParchmentPlane({ active, reduced }: { active: boolean; reduced: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size, invalidate } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uGrain: { value: 0.025 },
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
