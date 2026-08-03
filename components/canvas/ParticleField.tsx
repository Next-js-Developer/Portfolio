"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMousePosition } from "@/lib/hooks/useMousePosition";

const PARTICLE_COUNT = 900;

/**
 * A soft field of points wrapped around the whole page. Drifts on its own
 * and leans gently toward the cursor — kept subtle enough to read as
 * ambience rather than distraction.
 */
export function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const baseRotation = useRef(0);
  const mouse = useMousePosition();

  // Lazy useState initializer (not useMemo) is the sanctioned place for a
  // one-time, non-deterministic computation like this in React.
  const [positions] = useState(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = 5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.55;
      arr[i * 3 + 2] = radius * Math.cos(phi) - 6;
    }
    return arr;
  });

  useFrame((_, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    baseRotation.current += delta * 0.018;
    points.rotation.y = THREE.MathUtils.lerp(
      points.rotation.y,
      baseRotation.current + mouse.current.x * 0.2,
      0.03
    );
    points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, mouse.current.y * 0.08, 0.03);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#3fd8ac"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
