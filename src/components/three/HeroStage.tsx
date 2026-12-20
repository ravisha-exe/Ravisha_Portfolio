"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { AvatarErrorBoundary } from "@/components/three/components/AvatarErrorBoundary";
import { useWebGLSupport } from "@/components/three/hooks/useWebGLSupport";
import type { SceneQuality } from "@/components/three/types";

const AvatarScene = dynamic(
  () => import("@/components/three/AvatarScene").then((module) => module.AvatarScene),
  { ssr: false },
);

export function HeroStage({ hasGlbAsset = false }: { hasGlbAsset?: boolean }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneQuality, setSceneQuality] = useState<SceneQuality>("desktop");
  const webGLSupported = useWebGLSupport();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const viewport = window.matchMedia("(max-width: 767px)");
    const updateQuality = () => setSceneQuality(viewport.matches ? "mobile" : "desktop");

    updateQuality();
    viewport.addEventListener("change", updateQuality);
    return () => viewport.removeEventListener("change", updateQuality);
  }, []);

  const showCanvas = Boolean(webGLSupported) && !sceneFailed;
  const glbPath = hasGlbAsset ? "/models/character/ravisha-avatar.glb" : undefined;

  return (
    <div
      className="hero-stage"
      aria-label="Stylized 3D studio portrait of Ravisha Rathod"
      role="img"
    >
      <div className="hero-stage__arch" aria-hidden="true" />

      {showCanvas ? (
        <div className="hero-stage__canvas" aria-hidden="true">
          <AvatarErrorBoundary onError={() => setSceneFailed(true)}>
            <AvatarScene
              reducedMotion={reducedMotion}
              quality={sceneQuality}
              pose="idle"
              glbPath={glbPath}
            />
          </AvatarErrorBoundary>
        </div>
      ) : (
        <div className="hero-stage__fallback" aria-hidden="true">
          <svg
            className="hero-stage__fallback-silhouette"
            viewBox="0 0 180 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse cx="90" cy="64" rx="26" ry="30" fill="#231B17" />
            <ellipse cx="90" cy="58" rx="16.5" ry="21" fill="#D9A382" />
            <path d="M56 108c2-15 15-24 34-24s32 9 34 24l8 84H48l8-84z" fill="#CDBBA5" />
            <path d="M77 86h26l-3 92H80L77 86z" fill="#92ABC7" />
            <rect x="65" y="178" width="50" height="8" fill="#1E1A17" />
            <path d="M62 186h56l6 98H93l-3-68-3 68H56l6-98z" fill="#262422" />
            <rect x="55" y="283" width="28" height="9" rx="4" fill="#FFF1E6" />
            <rect x="97" y="283" width="28" height="9" rx="4" fill="#FFF1E6" />
          </svg>
        </div>
      )}
    </div>
  );
}
