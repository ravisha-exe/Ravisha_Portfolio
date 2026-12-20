"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo, type ReactNode } from "react";
import * as THREE from "three";

import { AnimationController } from "@/components/three/AnimationController";
import type { CharacterAnimationName } from "@/components/three/types";

type CharacterLoaderProps = {
  src?: string;
  state?: CharacterAnimationName;
  fallback: ReactNode;
};

/**
 * Loads the personalized GLB avatar when available (`public/models/character/ravisha-avatar.glb`).
 * Only mounts `useGLTF` when `src` is explicitly verified to exist on the server, avoiding 404 console errors.
 */
export function CharacterLoader({ src, state = "idle", fallback }: CharacterLoaderProps) {
  return src ? <LoadedCharacter src={src} state={state} /> : fallback;
}

function LoadedCharacter({ src, state }: { src: string; state: CharacterAnimationName }) {
  const gltf = useGLTF(src);

  const { normalizedScene, scaleFactor, offsetY, mixer } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    cloned.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);

    const factor = size.y > 0 ? 2.68 / size.y : 1;
    // Align bottom of feet to travertine plinth surface (y = -1.40)
    const yOffset = -1.4 - box.min.y * factor;

    return {
      normalizedScene: cloned,
      scaleFactor: factor,
      offsetY: yOffset,
      mixer: new THREE.AnimationMixer(cloned),
    };
  }, [gltf.scene]);

  return (
    <group position={[0, offsetY, 0]} scale={scaleFactor}>
      <primitive object={normalizedScene} />
      <AnimationController mixer={mixer} clips={gltf.animations} state={state} />
    </group>
  );
}
