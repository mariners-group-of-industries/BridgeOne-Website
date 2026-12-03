"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Renders the current year on the client; falls back to the build year on the server. */
export function CurrentYear() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => 2026);
  return <span className="tabular">{year}</span>;
}
