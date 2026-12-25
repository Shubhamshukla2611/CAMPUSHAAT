"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import "./reveal.css";

/**
 * Reveal — fades and lifts its children in as they scroll into view.
 *
 * Deliberately fails open. The markup renders visible, and only after
 * mount does the effect hide the elements that are still below the
 * fold; anything already on screen is marked shown immediately and
 * never animates. So with JavaScript broken or disabled the whole page
 * is still readable, and there is no first-paint flash of hidden
 * content — the elements that get hidden are ones the reader cannot see
 * at that moment anyway.
 *
 * Honours `prefers-reduced-motion` by staying in the idle state, which
 * carries neither the transform nor the transition.
 *
 * The observer disconnects on first intersection: this is an entrance,
 * so elements stay revealed once seen rather than re-animating every
 * time they scroll past.
 */
type RevealState = "idle" | "hidden" | "shown";

export type RevealProps = {
  children: ReactNode;
  /** Stagger, in ms, for items revealed as a group. */
  delay?: number;
  className?: string;
};

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Anything at or above the fold is already on screen; revealing it
    // would mean hiding it first, which the reader would see.
    if (element.getBoundingClientRect().top < window.innerHeight) {
      setState("shown");
      return;
    }

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("shown");
            observer.disconnect();
          }
        }
      },
      // Held back slightly from the very bottom edge so the movement
      // reads as the element arriving rather than already being there.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      className={clsx("reveal", className)}
      style={
        delay && state === "shown"
          ? ({ transitionDelay: `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
