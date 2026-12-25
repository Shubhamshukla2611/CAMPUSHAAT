"use client";

import { clsx } from "clsx";
import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import "./border-glow.css";

/**
 * BorderGlow — vendored from React Bits (reactbits.dev), ported to
 * TypeScript for this codebase.
 *
 * Tracks the pointer inside the card and writes two custom properties —
 * how close it is to an edge, and which way it sits from the centre —
 * which the stylesheet turns into a directional border glow.
 *
 * Departures from upstream, all deliberate:
 *
 *   1. The pointer handler is throttled through `requestAnimationFrame`.
 *      Upstream reads `getBoundingClientRect()` and writes two inline
 *      styles on every single `pointermove`, which interleaves layout
 *      reads with style writes as fast as the mouse fires. Coalescing to
 *      one write per frame gives identical motion at a fraction of the
 *      work — and this page renders many of these at once.
 *
 *   2. The intro sweep is skipped under `prefers-reduced-motion`, and
 *      the stylesheet drops the glow layers entirely there. The effect
 *      is pointer-driven decoration; with the motion removed there is
 *      nothing left for it to show.
 *
 *   3. Defaults are this page's cream-and-olive palette rather than the
 *      dark purple/pink/blue upstream ships. Note the component only
 *      works on a light surface at all because of upstream's own
 *      luminance branch: the outer glow is `mix-blend-mode: plus-lighter`,
 *      which is additive and invisible over cream until the `--light`
 *      class switches it to `normal`.
 *
 *   4. Every animation frame and timer is tracked and cancelled on
 *      unmount. Upstream's intro sweep leaves four `setTimeout` chains
 *      and their `requestAnimationFrame` loops running against a
 *      detached node if the card unmounts mid-sweep.
 */
function parseHSL(hslStr: string) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return {
    h: parseFloat(match[1]),
    s: parseFloat(match[2]),
    l: parseFloat(match[3]),
  };
}

function buildGlowVars(glowColor: string, intensity: number) {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const vars: Record<string, string> = {};
  for (let i = 0; i < opacities.length; i++) {
    vars[`--glow-color${keys[i]}`] =
      `hsl(${base} / ${Math.min(opacities[i] * intensity, 100)}%)`;
  }
  return vars;
}

const GRADIENT_POSITIONS = [
  "80% 55%",
  "69% 34%",
  "8% 6%",
  "41% 38%",
  "86% 85%",
  "82% 18%",
  "51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one",
  "--gradient-two",
  "--gradient-three",
  "--gradient-four",
  "--gradient-five",
  "--gradient-six",
  "--gradient-seven",
];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors: readonly string[]) {
  const vars: Record<string, string> = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] =
      `radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`;
  }
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

function isLightColor(color: string) {
  const value = color.trim().replace("#", "");
  if (!/^[\da-f]{3}([\da-f]{3})?$/i.test(value)) return false;
  const hex =
    value.length === 3
      ? value
          .split("")
          .map((char) => char + char)
          .join("")
      : value;
  const red = parseInt(hex.slice(0, 2), 16);
  const green = parseInt(hex.slice(2, 4), 16);
  const blue = parseInt(hex.slice(4, 6), 16);
  return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 180;
}

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInCubic = (x: number) => x * x * x;

export type BorderGlowProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: readonly string[];
  fillOpacity?: number;
};

export function BorderGlow({
  children,
  className = "",
  innerClassName = "",
  edgeSensitivity = 30,
  // A mid olive: dark enough to read against cream, light enough that
  // the outer glow is not just a hard line.
  glowColor = "81 38 42",
  backgroundColor = "#ffffff",
  borderRadius = 16,
  glowRadius = 32,
  glowIntensity = 1,
  coneSpread = 25,
  animated = false,
  colors = ["#5c6d3b", "#a8bd82", "#3e4e20"],
  fillOpacity = 0.5,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    pendingRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    // One style write per frame, however fast the pointer fires.
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const point = pendingRef.current;
      const el = cardRef.current;
      if (!point || !el) return;

      const { width, height } = el.getBoundingClientRect();
      const cx = width / 2;
      const cy = height / 2;
      const dx = point.x - cx;
      const dy = point.y - cy;

      let kx = Infinity;
      let ky = Infinity;
      if (dx !== 0) kx = cx / Math.abs(dx);
      if (dy !== 0) ky = cy / Math.abs(dy);
      const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);

      let angle = 0;
      if (dx !== 0 || dy !== 0) {
        angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        if (angle < 0) angle += 360;
      }

      el.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
      el.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
    });
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!animated || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frames = new Set<number>();
    const timers = new Set<ReturnType<typeof setTimeout>>();

    function animateValue({
      start = 0,
      end = 100,
      duration = 1000,
      delay = 0,
      ease = easeOutCubic,
      onUpdate,
      onEnd,
    }: {
      start?: number;
      end?: number;
      duration?: number;
      delay?: number;
      ease?: (x: number) => number;
      onUpdate: (value: number) => void;
      onEnd?: () => void;
    }) {
      const timer = setTimeout(() => {
        timers.delete(timer);
        const t0 = performance.now();
        const tick = () => {
          const t = Math.min((performance.now() - t0) / duration, 1);
          onUpdate(start + (end - start) * ease(t));
          if (t < 1) {
            const id = window.requestAnimationFrame(tick);
            frames.add(id);
          } else onEnd?.();
        };
        const id = window.requestAnimationFrame(tick);
        frames.add(id);
      }, delay);
      timers.add(timer);
    }

    const angleStart = 110;
    const angleEnd = 465;
    const setAngle = (v: number) =>
      card.style.setProperty(
        "--cursor-angle",
        `${(angleEnd - angleStart) * (v / 100) + angleStart}deg`,
      );

    card.classList.add("sweep-active");
    card.style.setProperty("--cursor-angle", `${angleStart}deg`);

    animateValue({
      duration: 500,
      onUpdate: (v) => card.style.setProperty("--edge-proximity", String(v)),
    });
    animateValue({ ease: easeInCubic, duration: 1500, end: 50, onUpdate: setAngle });
    animateValue({
      ease: easeOutCubic,
      delay: 1500,
      duration: 2250,
      start: 50,
      end: 100,
      onUpdate: setAngle,
    });
    animateValue({
      ease: easeInCubic,
      delay: 2500,
      duration: 1500,
      start: 100,
      end: 0,
      onUpdate: (v) => card.style.setProperty("--edge-proximity", String(v)),
      onEnd: () => card.classList.remove("sweep-active"),
    });

    return () => {
      for (const t of timers) clearTimeout(t);
      for (const f of frames) window.cancelAnimationFrame(f);
      card.classList.remove("sweep-active");
    };
  }, [animated]);

  useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const lightSurface = isLightColor(backgroundColor);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={clsx(
        "border-glow-card",
        lightSurface && "border-glow-card--light",
        className,
      )}
      style={
        {
          "--card-bg": backgroundColor,
          "--edge-sensitivity": edgeSensitivity,
          "--border-radius": `${borderRadius}px`,
          "--glow-padding": `${glowRadius}px`,
          "--cone-spread": coneSpread,
          "--fill-opacity": fillOpacity,
          ...buildGlowVars(glowColor, glowIntensity),
          ...buildGradientVars(colors),
        } as CSSProperties
      }
    >
      <span className="edge-light" aria-hidden="true" />
      <div className={clsx("border-glow-inner", innerClassName)}>{children}</div>
    </div>
  );
}

export default BorderGlow;
