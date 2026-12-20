"use client";

import { Scene } from "@/components/three/Scene";
import type { CharacterAnimationName, SceneQuality } from "@/components/three/types";

type AvatarSceneProps = {
  reducedMotion: boolean;
  quality: SceneQuality;
  pose: CharacterAnimationName;
  glbPath?: string;
};

export function AvatarScene({ reducedMotion, quality, pose, glbPath }: AvatarSceneProps) {
  return (
    <Scene
      reducedMotion={reducedMotion}
      quality={quality}
      pose={pose}
      glbPath={glbPath}
    />
  );
}
