"use client";

import { useEffect, useRef, useState } from "react";
import { BorderGlow } from "@/components/ui/border-glow";
import { categoryTiles } from "./landing-content";
import { IconDisc } from "./landing-icons";
import { useReducedMotion } from "./use-reduced-motion";
import "./categories-orbit.css";

/**
 * CategoriesOrbit — the categories section as a scroll-driven orbit.
 *
 * The five tiles start stacked at the centre and are pushed out along a
 * circle as the reader scrolls the section's runway, with the section
 * heading resolving behind them.
 *
 * Progress is measured from this section's own rect, not `window.scrollY`.
 * The pattern this is modelled on reads the absolute page offset, which
 * only lines up while the animated block is the first thing on the page;
 * this one sits well down the landing page, so it tracks how far its own
 * runway has moved through the viewport instead.
 *
 * Scroll and resize are both read inside a `requestAnimationFrame`, so a
 * fast scroll cannot queue more layout reads than there are frames.
 *
 * Below `lg`, and under `prefers-reduced-motion`, none of the above
 * applies — the stylesheet drops the runway and lays the tiles out as
 * the ordinary grid, because a 700px-wide circle cannot fit a phone and
 * a scroll-driven reveal is exactly what reduced motion asks not to do.
 */
// Kept deliberately narrow. The hub sits in the clear circle the tiles
// leave behind, whose radius is the orbit radius minus half a tile's
// diagonal — so every pixel of tile width is a pixel the heading loses.
const TILE_WIDTH = 170;

export function CategoriesOrbit() {
  const runwayRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [radius, setRadius] = useState(280);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const runway = runwayRef.current;
    // Reduced motion is served entirely by the stylesheet's static
    // layout, so no measuring is wired up at all here.
    if (!runway || reducedMotion) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = runway.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;

      // Below `lg` the runway collapses to content height and there is
      // no travel to speak of; hold the tiles at rest so the grid the
      // stylesheet falls back to is not transformed.
      if (travel <= 0 || window.innerWidth < 1024) {
        setProgress(0);
        return;
      }

      const scrolled = -rect.top;
      const next = Math.min(Math.max(scrolled / travel, 0), 1);
      setProgress(next);
      setRadius(
        Math.min(window.innerWidth * 0.26, window.innerHeight * 0.32, 320),
      );
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    // Deferred into a frame rather than called straight from the effect
    // body, which would be a synchronous setState during the commit.
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const spread = radius * progress;
  // The heading only reaches full strength once the tiles have actually
  // vacated the centre. Measured: at 70% progress four of the five still
  // overlap the hub box, and none do by 95% — so the ramp ends there
  // rather than at the midpoint, where the text would sit under a tile.
  const hubOpacity = Math.min(Math.max((progress - 0.6) / 0.35, 0), 1);

  return (
    <section
      ref={runwayRef}
      className="orbit-runway relative bg-[linear-gradient(to_bottom,var(--lp-base)_0%,var(--lp-band)_70px,var(--lp-band)_calc(100%-70px),var(--lp-base)_100%)] py-20 lg:py-0"
      aria-label="What students find"
    >
      <div className="orbit-stage flex items-center justify-center">
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 lg:h-full lg:px-12">

          <div
            className="orbit-hub z-10 text-center lg:text-center"
            style={{
              opacity: hubOpacity,
              transition: "opacity 400ms ease-out",
            }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
              What students find
            </p>
            <h2 className="mx-auto font-[family-name:var(--font-display)] text-4xl leading-[1.1] tracking-tight text-[var(--lp-ink)] md:text-5xl flex flex-col items-center text-center">
              <span className="block">The things that</span>
              <span className="block text-[var(--lp-olive)]">change hands</span>
              <span className="relative block mt-1">
                every term.
                <svg
                  className="absolute -bottom-3 left-1/2 w-[120px] -translate-x-1/2 text-[var(--lp-olive)] opacity-80"
                  viewBox="0 0 140 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M4 14C32 6 85 2 136 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M50 11C68 14.5 90 15 108 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="mx-auto mt-8 max-w-[260px] text-sm leading-relaxed text-[var(--lp-body)]">
              Someone finishes a course as someone else starts it.
            </p>
          </div>

          <div className="orbit-tiles grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {categoryTiles.map((tile, index) => {
              // Start at twelve o'clock and step evenly round the circle.
              const angle =
                -Math.PI / 2 + (index * 2 * Math.PI) / categoryTiles.length;
              const x = spread * Math.cos(angle);
              const y = spread * Math.sin(angle);

              return (
                <div
                  key={tile.name}
                  className="orbit-tile"
                  style={{
                    width: TILE_WIDTH,
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <BorderGlow
                    backgroundColor="#ffffff"
                    borderRadius={16}
                    glowRadius={26}
                    edgeSensitivity={22}
                    className="h-full w-full overflow-hidden"
                    innerClassName="h-full relative overflow-hidden"
                  >
                    {tile.image && (
                      <div className="absolute inset-0 z-0 pointer-events-none">
                        <img
                          src={tile.image}
                          alt=""
                          className="w-full h-full object-cover opacity-50 mix-blend-multiply"
                        />
                        {/* Gradient overlay to ensure text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/60 to-white/10" />
                      </div>
                    )}
                    <div className="relative z-10 p-4 h-full flex flex-col">
                      <IconDisc name={tile.icon} />
                      <h3 className="mt-3 text-[14px] font-bold text-[var(--lp-ink)]">
                        {tile.name}
                      </h3>
                      <p className="mt-1 text-[12px] font-medium leading-snug text-[var(--lp-body)]">
                        {tile.body}
                      </p>
                    </div>
                  </BorderGlow>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
