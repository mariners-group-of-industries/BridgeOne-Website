"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive-enhancement scroll reveal. Elements marked `data-reveal=""` are
 * visible by default (SSR / no-JS / crawlers). On the client, only elements that
 * start below the fold are armed and then revealed once as they enter the viewport.
 * Native scrolling is never intercepted.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-rv", "shown");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );

    const arm = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-rv])').forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top > vh * 0.92) {
          el.setAttribute("data-rv", "armed");
          io.observe(el);
        } else {
          el.setAttribute("data-rv", "static");
        }
      });
    };

    const id = window.requestAnimationFrame(arm);
    return () => {
      window.cancelAnimationFrame(id);
      io.disconnect();
      document.querySelectorAll('[data-rv="armed"]').forEach((el) => el.setAttribute("data-rv", "static"));
    };
  }, [pathname]);

  return null;
}
