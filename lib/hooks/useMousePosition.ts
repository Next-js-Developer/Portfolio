"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks normalized mouse position (-1..1 on each axis) into a ref so
 * consumers (e.g. useFrame in R3F) can read it every frame without
 * triggering React re-renders on every mousemove.
 */
export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      position.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      position.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return position;
}
