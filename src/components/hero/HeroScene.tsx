"use client";

import { SceneCanvas } from "@/components/three/SceneCanvas";
import { GradientWaveShader } from "@/components/three/GradientWaveShader";
import { HeroFallback } from "./HeroFallback";

export function HeroScene() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0, 5.6]}
      fov={44}
      className="h-full w-full"
      fallback={<HeroFallback />}
      ariaLabel="Full-section interactive 3D isometric prism gradient animation"
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFFFF" />
      <GradientWaveShader />
    </SceneCanvas>
  );
}
