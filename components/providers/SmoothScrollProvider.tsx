"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  // With reduced motion preferred, skip Lenis entirely and fall back to
  // native scrolling instead of easing it down.
  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
      }}
    >
      {children}
    </ReactLenis>
  );
}
