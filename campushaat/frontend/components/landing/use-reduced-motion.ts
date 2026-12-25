"use client";

import { useSyncExternalStore } from "react";

/**
 * Reads `prefers-reduced-motion` as reactive state.
 *
 * `useSyncExternalStore` rather than an effect that calls `setState`:
 * the media query is external, mutable state that render needs to know
 * about, which is exactly what this hook is for. Seeding it by calling
 * `setState` inside an effect instead trips `react-hooks/set-state-in-effect`
 * and costs a second render pass on every mount.
 *
 * The server snapshot is `false` — no viewport, and assuming motion is
 * welcome matches what the markup renders.
 */
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
