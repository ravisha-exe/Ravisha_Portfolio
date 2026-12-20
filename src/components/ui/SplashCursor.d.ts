import type { CSSProperties } from "react";

export type SplashCursorProps = {
  colors?: string[];
  rainbow?: boolean;
  colorSpeed?: number;
  intensity?: number;
  size?: number;
  force?: number;
  swirl?: number;
  trail?: number;
  momentum?: number;
  shading?: number;
  glow?: number;
  quality?: "low" | "medium" | "high";
  clickSplash?: boolean;
  intro?: boolean;
  contained?: boolean;
  theme?: "light" | "dark";
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
};

export default function SplashCursor(props: SplashCursorProps): React.ReactElement;
