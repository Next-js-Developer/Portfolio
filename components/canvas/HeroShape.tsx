"use client";

import { useRef, type ComponentRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "@/lib/hooks/useMousePosition";
import { useScrollProgress } from "@/lib/hooks/useScrollProgress";

/**
 * Abstract floating geometric mesh for the hero — reads as "code /
 * creativity" without depicting anything literal. Rotates on its own,
 * tilts toward the cursor, and grows more distorted/faster the further the
 * page has been scrolled.
 */
export function HeroShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  // drei doesn't export its material impl type publicly; derive the ref
  // type from the component itself instead of hand-rolling it.
  const materialRef = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);
  const mouse = useMousePosition();
  const scroll = useScrollProgress();

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const s = scroll.current;
    mesh.rotation.y += delta * (0.18 + s * 0.7);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, mouse.current.y * 0.35, 0.045);
    mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, mouse.current.x * 0.18, 0.045);

    if (materialRef.current) {
      materialRef.current.distort = 0.32 + s * 0.5;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={meshRef} scale={2.3}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          ref={materialRef}
          color="#2e8b57"
          emissive="#115e59"
          emissiveIntensity={0.5}
          roughness={0.2}
          metalness={0.6}
          distort={0.32}
          speed={1.4}
          wireframe
        />
      </mesh>
    </Float>
  );
}
