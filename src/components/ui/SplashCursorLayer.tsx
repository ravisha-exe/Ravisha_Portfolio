"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SplashCursor = dynamic(() => import("@/components/ui/SplashCursor"), {
  ssr: false,
});

function hasWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function SplashCursorLayer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const canRun = finePointer.matches && !reducedMotion.matches && hasWebGL2();
      setEnabled(canRun);
    };

    const frame = window.requestAnimationFrame(update);
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      window.cancelAnimationFrame(frame);
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return null;

  return (
    <SplashCursor
      colors={["#CB997E", "#A5A58D", "#DDBEA9"]}
      rainbow={false}
      size={1}
      force={1}
      swirl={3}
      trail={1}
      clickSplash
      colorSpeed={1}
      intensity={1}
      momentum={1}
      shading={1}
      glow={0}
      quality="high"
      intro
      contained={false}
      theme="light"
      zIndex={35}
    />
  );
}
