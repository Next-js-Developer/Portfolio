"use client";

import { useRef } from "react";
import { useLenis } from "lenis/react";

/**
 * Page scroll progress (0 at top, 1 at the very bottom) as a ref, driven
 * by the existing Lenis instance — reused here instead of adding GSAP
 * ScrollTrigger as a second scroll-animation system for the same job.
 */
export function useScrollProgress() {
  const progress = useRef(0);
  useLenis((lenis) => {
    progress.current = lenis.progress;
  });
  return progress;
}
