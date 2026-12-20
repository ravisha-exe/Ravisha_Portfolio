"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";
import * as THREE from "three";

import type { CharacterAnimationName } from "@/components/three/types";

gsap.registerPlugin(ScrollTrigger);

type UseCharacterAnimationOptions = {
  group: RefObject<THREE.Group | null>;
  reducedMotion: boolean;
  initialState?: CharacterAnimationName;
};

export function useCharacterAnimation({
  group,
  reducedMotion,
  initialState = "idle",
}: UseCharacterAnimationOptions) {
  useEffect(() => {
    if (!group.current || reducedMotion || initialState !== "idle") return;

    const target = group.current;
    const context = gsap.context(() => {
      gsap.to(target.position, {
        z: -0.18,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });

    return () => context.revert();
  }, [group, initialState, reducedMotion]);
}
