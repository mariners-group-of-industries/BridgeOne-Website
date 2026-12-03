/** Centralised motion tokens — mirrors the CSS custom properties in globals.css. */
export const MOTION = {
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  gsapEase: "power3.out",
  gsapEaseSoft: "power2.out",
  dur: {
    button: 0.18, // 150–200ms
    hover: 0.26, // 200–300ms
    card: 0.56, // 400–600ms
    text: 0.7, // 500–800ms
    dashboard: 0.72, // 500–900ms
    hero: 1.0, // 800–1200ms
  },
  stagger: 0.08, // 60–100ms
  /** Lenis interpolation: smooth but immediately responsive to input. */
  lenisLerp: 0.13,
  /** Touch momentum easing (Lenis syncTouch): lower = longer, softer glide */
  lenisTouchLerp: 0.085,
} as const;
