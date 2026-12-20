"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

type AnimationControllerProps = {
  mixer?: THREE.AnimationMixer;
  clips?: THREE.AnimationClip[];
  state?: string;
};

export function AnimationController({ mixer, clips = [], state = "idle" }: AnimationControllerProps) {
  const activeAction = useMemo(() => {
    if (!mixer || clips.length === 0) return null;
    const clip = THREE.AnimationClip.findByName(clips, state) ?? clips[0];
    return mixer.clipAction(clip);
  }, [clips, mixer, state]);

  useEffect(() => {
    if (!activeAction) return;
    activeAction.reset().fadeIn(0.35).play();
    return () => {
      activeAction.fadeOut(0.35);
    };
  }, [activeAction]);

  useFrame((_, delta) => mixer?.update(delta));
  return null;
}
