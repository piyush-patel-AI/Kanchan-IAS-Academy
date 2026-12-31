---
name: r3f-threejs-performance
description: Enforce performant React Three Fiber rendering of /models/BOOK.glb — Draco-compressed useGLTF loading, studio PBR Environment lighting for gold metallic glints, responsive camera framing, and strict WebGL cleanup. Apply to any 3D scene work.
---

# R3F & Three.js Performance

## Asset & Loading
- Load the book exclusively via `useGLTF("/models/BOOK.glb", true)` (Draco-enabled) or `useGLTF("/models/BOOK.glb", "/draco/")`.
- Preload with `useGLTF.preload("/models/BOOK.glb")` only after the asset exists; wrap the scene in `<Suspense fallback={...}>` so the page never blocks.
- Keep the 28MB GLB out of the critical path: dynamically import the 3D component with `next/dynamic({ ssr: false })`, and avoid loading it on low-end/mobile until near the viewport.
- Never recreate geometries/materials in render; clone with `useMemo` and dispose clones on unmount.

## Lighting & Materials
- Use `<Environment preset="studio" />` or a studio `<Lightformer>` rig (drei) so gold metallic materials catch specular highlights and glint as the book rotates.
- Add one key directional light + soft fill; keep `envMapIntensity` tuned (~1–1.5) and `toneMapping={ACESFilmicToneMapping}` for believable metal.
- Enable `castShadow`/`receiveShadow` only where needed; prefer a soft `<ContactShadows>` under the book over expensive real-time shadow maps.

## Camera & Framing
- Responsive framing via `useThree()` viewport: pull camera back / reduce scale on narrow viewports so the entire book stays in frame on mobile and desktop.
- Cap `dpr={[1, 2]}` and use `gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}`.
- Pause the render loop (`frameloop="demand"` or invalidation on interaction/scroll) when the book is off-screen.

## Cleanup
- Dispose manually created textures, geometries, materials, and render targets in `useEffect` cleanup.
- Let R3F own the WebGL context (single `<Canvas>`); call `gl.dispose()` / `gl.forceContextLoss()` only on explicit teardown, never per re-render.
- Respect `prefers-reduced-motion`: disable idle spin and reduce scroll-linked rotation.
- Keep `ScrollTrigger` and R3F in sync via refs (no React state per frame).
