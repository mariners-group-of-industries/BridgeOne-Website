"use client";

import { useEffect, useState } from "react";

export type QualityTier = "high" | "medium" | "low";

export interface QualityProfile {
  webglSupported: boolean;
  reducedMotion: boolean;
  tier: QualityTier;
  dpr: [number, number];
  isMobile: boolean;
}

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useAdaptiveQuality(): QualityProfile {
  const [profile, setProfile] = useState<QualityProfile>({
    webglSupported: true,
    reducedMotion: false,
    tier: "high",
    dpr: [1, 1.75],
    isMobile: false,
  });

  useEffect(() => {
    const webglSupported = detectWebGLSupport();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const compute = () => {
      const reducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

      let tier: QualityTier = "high";
      if (!webglSupported || reducedMotion) {
        tier = "low";
      } else if (isMobile || cores <= 4 || memory <= 4) {
        tier = "medium";
      }

      const dpr: [number, number] =
        tier === "high" ? [1, 2] : tier === "medium" ? [1, 1.35] : [1, 1];

      setProfile({ webglSupported, reducedMotion, tier, dpr, isMobile });
    };

    compute();
    motionQuery.addEventListener("change", compute);
    mobileQuery.addEventListener("change", compute);
    return () => {
      motionQuery.removeEventListener("change", compute);
      mobileQuery.removeEventListener("change", compute);
    };
  }, []);

  return profile;
}
