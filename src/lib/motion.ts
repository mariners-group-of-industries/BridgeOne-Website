"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * Motion system responsibilities
 * - CSS keyframes (globals.css): entrance reveals, chart drawing, pulses, hovers.
 * - IntersectionObserver hooks (here): start/pause animation subtrees, chapter activation.
 * - GSAP + ScrollTrigger (lazy-loaded via loadGsap): scroll-scrubbed transforms only
 *   (hero perspective flatten, problem-section convergence). GSAP never animates an
 *   element that CSS also animates.
 */

const MOBILE_QUERY = "(max-width: 1023px)";

function subscribeMedia(query: string) {
  return (onChange: () => void) => {
    const m = window.matchMedia(query);
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  };
}

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => serverValue
  );
}

export function useIsMobile() {
  return useMediaQuery(MOBILE_QUERY, false);
}

/** Tracks visibility of an element. `once` keeps it true after first intersect. */
export function useInView<T extends Element>(options: { once?: boolean; rootMargin?: string; threshold?: number } = {}) {
  const { once = false, rootMargin = "0px 0px -10% 0px", threshold = 0.15 } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return [ref, inView] as const;
}

/** Cycles an index on an interval while `active`; pauses when inactive or reduced motion. */
export function useAutoStep(length: number, intervalMs: number, active: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active || length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % length), intervalMs);
    return () => window.clearInterval(id);
  }, [active, length, intervalMs]);
  return [step, setStep] as const;
}

let gsapPromise: Promise<{ gsap: typeof import("gsap").gsap; ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger }> | null = null;

/** Lazy-load GSAP + ScrollTrigger once, client-side only. */
export function loadGsap() {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
      g.gsap.registerPlugin(st.ScrollTrigger);
      return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
    });
  }
  return gsapPromise;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

declare global {
  interface Window {
    /** The page's Lenis instance, when smooth scrolling is active (see SmoothScroll). */
    __lenis?: { scrollTo: (target: number, options?: { immediate?: boolean; duration?: number }) => void };
  }
}

/** Scrolls the page to `y`, through Lenis when it is active so the two never fight. */
export function smoothScrollTo(y: number) {
  const reduce = prefersReducedMotion();
  if (window.__lenis) window.__lenis.scrollTo(y, { immediate: reduce });
  else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}
