"use client";

import { Canvas } from "@react-three/fiber";
import { HeroShape } from "./HeroShape";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * Local canvas scoped to the hero section (scrolls away with it, unlike
 * GlobalBackground). Loaded via next/dynamic with ssr:false.
 */
export default function HeroCanvas() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        aria-hidden
        className="h-full w-full rounded-full opacity-60 blur-3xl"
        style={{ background: "var(--accent-gradient)" }}
      />
    );
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 3, 4]} intensity={40} color="#6ee7c0" />
      <pointLight position={[-4, -2, -2]} intensity={20} color="#115e59" />
      <HeroShape />
    </Canvas>
  );
}
