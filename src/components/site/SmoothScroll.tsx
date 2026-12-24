"use client";

import { useEffect, useRef } from "react";
import { MOTION } from "@/lib/motion-tokens";
import { loadGsap } from "@/lib/motion";

const HEADER_OFFSET = -88;

/**
 * Global scroll system.
 * - Lenis inertial scrolling on every device (wheel and touch), synced to
 *   GSAP's ticker so every ScrollTrigger scene reads the same interpolated position.
 * - prefers-reduced-motion keeps native scrolling.
 * - Same-page anchors glide to their target (offset for the sticky header) and
 *   update history; keyboard scrolling, find-in-page and focus stay native.
 * - Scales the progress indicator directly. Never publish per-frame values as custom
 *   properties on <html>: they inherit, so every write restyles the whole document.
 */
export function SmoothScroll() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const publish = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(publish);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    publish();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    if (!reduce) {
      Promise.all([import("lenis"), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: MOTION.lenisLerp,
          smoothWheel: true,
          wheelMultiplier: 1,
          // Touch: Lenis drives the momentum too, so phones get the same eased scroll
          syncTouch: true,
          syncTouchLerp: MOTION.lenisTouchLerp,
          touchMultiplier: 1,
          anchors: { offset: HEADER_OFFSET },
        });
        window.__lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Pause inertial scrolling while a modal dialog is open.
        const mo = new MutationObserver(() => {
          if (document.querySelector("dialog[open]")) lenis.stop();
          else lenis.start();
        });
        mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });

        destroy = () => {
          mo.disconnect();
          gsap.ticker.remove(tick);
          lenis.destroy();
          if (window.__lenis === lenis) window.__lenis = undefined;
        };
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      destroy?.();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]" aria-hidden="true">
      <div ref={barRef} className="scroll-progress h-full bg-[linear-gradient(90deg,#2563eb,#3b82f6_45%,#06b6d4)] shadow-[0_0_12px_rgba(59,130,246,0.7)]" />
    </div>
  );
}
