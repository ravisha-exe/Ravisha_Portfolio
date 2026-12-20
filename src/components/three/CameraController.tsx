"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CameraController({ reducedMotion }: { reducedMotion: boolean }) {
  const { get } = useThree();

  useFrame(({ pointer }) => {
    const camera = get().camera;
    const targetX = reducedMotion ? 0.35 : 0.35 + pointer.x * 0.28;
    const targetY = reducedMotion ? 0.38 : 0.38 + pointer.y * 0.14;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.lookAt(0, 0.12, 0);
  });

  return null;
}
