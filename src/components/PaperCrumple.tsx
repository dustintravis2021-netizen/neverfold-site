import { lazy, Suspense, type ComponentType, type CSSProperties } from "react";

export type PaperCrumpleState = "flat" | "holding" | "crumpled" | "creased";
export interface PaperCrumpleProps {
  src: string;
  alt?: string;
  backSrc?: string;
  width?: number;
  height?: number;
  sceneHeight?: number;
  imageFit?: "cover" | "contain";
  releaseBehavior?: "stay" | "restore" | "creased";
  crumpleAmount?: number;
  crumpleDuration?: number;
  releaseDuration?: number;
  foldCount?: number;
  foldSharpness?: number;
  wrinkleDepth?: number;
  creaseStrength?: number;
  paperColor?: string;
  roughness?: number;
  paperTexture?: number;
  lightIntensity?: number;
  lightAngle?: number;
  shadow?: boolean;
  shadowOpacity?: number;
  draggable?: boolean;
  dragRotation?: number;
  dragRadius?: number;
  returnToOrigin?: boolean;
  rotation?: number;
  seed?: number;
  detail?: number;
  disabled?: boolean;
  resetKey?: number | string;
  onStateChange?: (state: PaperCrumpleState) => void;
  onError?: (error: Error) => void;
  className?: string;
  style?: CSSProperties;
}

const SuppliedPaper = lazy(
  () => import("./effects/vendor/PaperCrumple"),
) as ComponentType<PaperCrumpleProps>;
export default function PaperCrumple(props: PaperCrumpleProps) {
  return (
    <Suspense fallback={<p role="status">Preparing interactive paper…</p>}>
      <SuppliedPaper {...props} />
    </Suspense>
  );
}
