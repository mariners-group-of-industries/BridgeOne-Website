"use client";

import React, { Component, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { useAdaptiveQuality } from "./AdaptiveQuality";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  ariaLabel?: string;
}

const emptySubscribe = () => () => {};

export function SceneCanvas({
  children,
  fallback,
  cameraPosition = [0, 0.35, 7.6],
  fov = 40,
  className = "h-full w-full",
  ariaLabel = "Interactive 3D scene",
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [nearView, setNearView] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const quality = useAdaptiveQuality();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const activeObserver = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    const mountObserver = new IntersectionObserver(
      ([entry]) => setNearView(entry.isIntersecting),
      { rootMargin: "240px 0px" }
    );

    activeObserver.observe(el);
    mountObserver.observe(el);

    return () => {
      activeObserver.disconnect();
      mountObserver.disconnect();
    };
  }, []);

  if (!mounted || !quality.webglSupported || quality.reducedMotion || !nearView) {
    return (
      <div ref={containerRef} className={className} aria-label={ariaLabel}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className} aria-label={ariaLabel}>
      <CanvasErrorBoundary fallback={fallback}>
        <Canvas
          dpr={quality.dpr}
          frameloop={inView ? "always" : "demand"}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 60 }}
          gl={{
            antialias: quality.tier !== "low",
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
        >
          {children}
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
