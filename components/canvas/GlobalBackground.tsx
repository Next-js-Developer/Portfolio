"use client";

import { Canvas } from "@react-three/fiber";
import { ParticleField } from "./ParticleField";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Fixed, full-viewport, click-through canvas that sits behind all page
 * content. Loaded via next/dynamic with ssr:false from layout.tsx.
 */
export default function GlobalBackground() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(63,216,172,0.08), transparent 70%)",
        }}
      />
    );
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        camera={{ position: [0, 0, 8], fov: 55 }}
      >
        <ParticleField />
      </Canvas>
    </div>
  );
}
