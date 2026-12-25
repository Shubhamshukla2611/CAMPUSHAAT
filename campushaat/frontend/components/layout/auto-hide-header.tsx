"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * AutoHideHeader — a sticky header that retreats on the way down the
 * page and returns on the way back up.
 *
 * Written against whatever actually scrolls rather than assuming the
 * window: the dashboard's header lives inside an `overflow-y-auto`
 * column, so a window scroll listener would never fire for it. On mount
 * the nearest scrollable ancestor is resolved, falling back to the
 * window for the pages that scroll normally.
 *
 * Two guards keep it from twitching:
 *   - moves under `DELTA_THRESHOLD` are ignored, so sub-pixel and
 *     momentum jitter does not flip the header back and forth;
 *   - inside `TOP_ZONE` of the top it is always shown, so the header is
 *     never stuck hidden at the top of a short page.
 *
 * `data-scrolled` is exposed for callers that want to change appearance
 * once the page has moved — the landing header uses it to pick up a
 * background, since it is transparent over the hero and would otherwise
 * be unreadable when it returns over content.
 *
 * Honours `prefers-reduced-motion`: the header still hides and shows,
 * it just does not slide.
 */
const DELTA_THRESHOLD = 6;
const TOP_ZONE = 80;

function findScrollParent(node: HTMLElement | null): HTMLElement | Window {
  let current = node?.parentElement ?? null;
  while (current) {
    const { overflowY } = getComputedStyle(current);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      current.scrollHeight > current.clientHeight
    ) {
      return current;
    }
    current = current.parentElement;
  }
  return window;
}

export type AutoHideHeaderProps = {
  children: ReactNode;
  /** Rendered element. Defaults to `header`. */
  as?: "header" | "nav" | "div";
  className?: string;
};

export function AutoHideHeader({
  children,
  as: Tag = "header",
  className,
}: AutoHideHeaderProps) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const target = findScrollParent(ref.current);
    const readTop = () =>
      target === window
        ? window.scrollY
        : (target as HTMLElement).scrollTop;

    let previous = readTop();
    let frame = 0;

    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const top = readTop();
        const delta = top - previous;
        setScrolled(top > TOP_ZONE);
        if (Math.abs(delta) < DELTA_THRESHOLD) return;
        setHidden(top > TOP_ZONE && delta > 0);
        previous = top;
      });
    }

    target.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      target.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-scrolled={scrolled ? "true" : "false"}
      className={clsx(
        "sticky top-0 z-40 transition-transform duration-300 ease-out motion-reduce:transition-none",
        hidden ? "-translate-y-full" : "translate-y-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
