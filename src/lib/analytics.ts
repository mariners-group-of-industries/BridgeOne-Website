/**
 * Privacy-light analytics hook. No tracking vendor is installed in this project;
 * events are pushed to `window.dataLayer` only if a tag manager has been added
 * by the site owner. No personal data is ever included in event payloads.
 */
type EventName =
  | "demo_cta_click"
  | "product_explore"
  | "product_module_view"
  | "industry_select"
  | "external_product_visit"
  | "contact_submit"
  | "demo_submit";

export function track(event: EventName, props: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...props });
}
