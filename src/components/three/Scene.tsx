"use client";

import { ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import { CameraController } from "@/components/three/CameraController";
import { ProceduralCharacter } from "@/components/three/Character";
import { StudioEnvironment } from "@/components/three/Environment";
import { Lighting } from "@/components/three/Lighting";
import { CharacterLoader } from "@/components/three/loaders/CharacterLoader";
import type { CharacterAnimationName, SceneQuality } from "@/components/three/types";

type SceneProps = {
  reducedMotion: boolean;
  quality: SceneQuality;
  pose: CharacterAnimationName;
  glbPath?: string;
};

export function Scene({ reducedMotion, quality, pose, glbPath }: SceneProps) {
  const mobile = quality === "mobile";

  return (
    <Canvas
      dpr={mobile ? [1, 1.2] : [1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0.35, 0.38, 4.75], fov: 36 }}
      shadows={!mobile}
      fallback={null}
      onCreated={({ gl }) => {
        gl.setClearColor("#F0EFEB", 0);
      }}
    >
      <PerspectiveCamera makeDefault position={[0.35, 0.38, 4.75]} fov={36} />
      <Lighting />
      <CameraController reducedMotion={reducedMotion} />
      <StudioEnvironment reducedMotion={reducedMotion} quality={quality} />
      <CharacterLoader
        src={glbPath}
        state={pose}
        fallback={<ProceduralCharacter reducedMotion={reducedMotion} state={pose} />}
      />
      <ContactShadows
        position={[0, -1.398, 0]}
        opacity={mobile ? 0.24 : 0.34}
        scale={3.4}
        blur={2.5}
        far={2.6}
        color="#27221E"
      />
    </Canvas>
  );
}
