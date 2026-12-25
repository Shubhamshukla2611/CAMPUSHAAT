"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Reads an arbitrary media query as reactive state.
 *
 * Same shape as `useReducedMotion`, generalised: `useSyncExternalStore`
 * rather than an effect that calls `setState`, since the query is
 * external, mutable state that render needs to know about — seeding it
 * from an effect instead trips `react-hooks/set-state-in-effect` and
 * costs a second render pass on every mount.
 *
 * `subscribe` and `getSnapshot` are wrapped in `useCallback` keyed on
 * `query` so their identity only changes when the query itself does —
 * without that, `useSyncExternalStore` would tear down and recreate
 * the `matchMedia` listener on every render for no reason.
 *
 * The server snapshot is always `false`, matching how the equivalent
 * Tailwind breakpoint utility would resolve with no viewport: mobile
 * first, so a query like `(min-width: 1024px)` is unmatched until the
 * client confirms otherwise.
 */
function getServerSnapshot() {
  return false;
}

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
