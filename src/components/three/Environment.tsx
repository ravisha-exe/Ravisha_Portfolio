"use client";

import type { SceneQuality } from "@/components/three/types";

export function StudioEnvironment({
  quality,
}: {
  reducedMotion: boolean;
  quality: SceneQuality;
}) {
  const mobile = quality === "mobile";

  return (
    <group position={[0, 0, 0]}>
      {/* Warm neutral studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.52, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#E6E1D9" roughness={0.95} metalness={0} />
      </mesh>

      {/* Travertine pedestal plinth */}
      <mesh position={[0, -1.46, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.98, 1.05, 0.12, 64]} />
        <meshStandardMaterial color="#F0EFEB" roughness={0.88} metalness={0.01} />
      </mesh>
      <mesh position={[0, -1.401, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.95, 0.975, 64]} />
        <meshStandardMaterial color="#CB997E" roughness={0.62} metalness={0.14} />
      </mesh>

      {/* Subtle architectural plinths framing the silhouette */}
      <mesh position={[-1.92, -0.45, -1.65]} rotation={[0, 0.24, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.66, 2.14, 0.34]} />
        <meshStandardMaterial color="#EDDCD2" roughness={0.94} metalness={0} />
      </mesh>

      {!mobile ? (
        <>
          <mesh position={[1.95, 0.05, -1.9]} rotation={[0, -0.22, 0]} receiveShadow castShadow>
            <boxGeometry args={[0.52, 3.14, 0.38]} />
            <meshStandardMaterial color="#E3D7CB" roughness={0.94} metalness={0} />
          </mesh>
          <mesh position={[1.56, -0.18, -1.55]} rotation={[0, -0.16, 0]} castShadow>
            <boxGeometry args={[0.055, 2.68, 0.055]} />
            <meshStandardMaterial color="#352E29" roughness={0.82} metalness={0.06} />
          </mesh>
        </>
      ) : null}

      {/* Curved warm cream backdrop wall */}
      <mesh position={[0, 0.45, -2.55]} receiveShadow>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#EDE7DE" roughness={0.97} metalness={0} />
      </mesh>

      {/* Minimal muted sage architectural arch */}
      <mesh position={[0, -0.12, -2.35]}>
        <ringGeometry args={[1.42, 1.448, 72, 1, 0, Math.PI]} />
        <meshStandardMaterial color="#A5A58D" roughness={0.8} metalness={0.03} />
      </mesh>
      <mesh position={[-1.434, -0.82, -2.35]}>
        <boxGeometry args={[0.028, 1.4, 0.01]} />
        <meshStandardMaterial color="#A5A58D" roughness={0.8} metalness={0.03} />
      </mesh>
      <mesh position={[1.434, -0.82, -2.35]}>
        <boxGeometry args={[0.028, 1.4, 0.01]} />
        <meshStandardMaterial color="#A5A58D" roughness={0.8} metalness={0.03} />
      </mesh>
    </group>
  );
}
