"use client";

import { useEffect, useRef, useState } from "react";
import { platformStats, steps } from "./landing-content";
import { IconDisc } from "./landing-icons";
import { Reveal } from "./reveal";
import { useReducedMotion } from "./use-reduced-motion";
import { MagicBentoCard, MagicBentoSpotlight } from "@/components/ui/magic-bento";

/**
 * HowItWorksSection — the three-step flow, and the target of the
 * header's "How it Works" link and the hero's "Learn More" button.
 *
 * Editorial rather than card-based: a numbered column per step,
 * separated on desktop by the same hairline rules the rest of the
 * page uses, so it reads as a continuation of the hero's restraint
 * instead of a row of boxes.
 *
 * The scale-of-the-marketplace figures (formerly a separate
 * `StatsBand` section) live in this same section now, under an
 * internal hairline rather than in their own `py-20` band. Two
 * consecutive sections each carrying their own top-and-bottom padding
 * and their own copy of the gradient band stacked into roughly 300px
 * of dead cream between "Meet on Campus" and the first number, and
 * the steps used dividers while the figures did not — so the two
 * halves read as unrelated content that happened to share a palette
 * rather than one designed unit. One section, one band, one divider
 * language and a single internal seam fixes both at once.
 */
const DURATION = 1400;

// Ease-out cubic: fast at first, settling into the final value, so the
// last digits do not appear to stall.
function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function HowItWorksSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const stats = statsRef.current;
    // Reduced motion never starts the tween; the final values are
    // substituted at render instead, so nothing is set from in here.
    if (!stats || reducedMotion) return;

    let frame = 0;
    let start = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION, 1);
      setProgress(easeOut(t));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            frame = window.requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(stats);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const shownProgress = reducedMotion ? 1 : progress;

  return (
    <section
      id="how-it-works"
      aria-label="How it works, and CampusHaat by the numbers"
      className="scroll-mt-8 bg-[linear-gradient(to_bottom,var(--lp-base)_0%,var(--lp-band)_70px,var(--lp-band)_calc(100%-70px),var(--lp-base)_100%)] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-12">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
            How it works
          </p>
          <h2 className="max-w-2xl font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
            Three steps, start to finish.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--lp-body)]">
            No shipping labels, no couriers, no waiting on a delivery
            window. Just two students and a short walk.
          </p>
        </Reveal>

        <MagicBentoSpotlight
          gridRef={gridRef}
          disableAnimations={reducedMotion}
          glowColor="62, 78, 32"
          spotlightRadius={260}
        />
        <div ref={gridRef} className="magic-bento-section mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.index} delay={index * 90}>
              <MagicBentoCard
                backgroundColor="#ffffff"
                borderColor="var(--lp-line)"
                borderRadius={20}
                glowColor="62, 78, 32"
                particleCount={4}
                disableAnimations={reducedMotion}
                clickEffect={false}
                className="h-full w-full overflow-hidden shadow-[var(--lp-shadow-card)] min-h-[200px]"
                background={
                  step.image && (
                    <div className="absolute inset-0 z-0 pointer-events-none">
                      <img
                        src={step.image}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-white from-[45%] via-white/80 via-[65%] to-transparent to-[90%]" />
                    </div>
                  )
                }
              >
                <div className="relative z-10 p-6 flex flex-col h-full items-start justify-start text-left">
                  <div className="flex w-full items-center justify-between mb-auto">
                    <span className="font-bold text-[13px] text-[#8C9A86]">
                      {step.index}
                    </span>
                    <IconDisc name={step.icon} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5E8DD] text-[var(--lp-olive)]" />
                  </div>
                  <div className="mt-8 max-w-[65%]">
                    <h3 className="text-[16px] font-extrabold tracking-tight text-[var(--lp-ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-snug font-medium text-[var(--lp-body)]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </MagicBentoCard>
            </Reveal>
          ))}
        </div>

        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-[var(--lp-line)] pt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-0 lg:pt-20"
        >
          {platformStats.map((stat, index) => {
            const shown = Math.round(stat.value * shownProgress);
            return (
              <Reveal key={stat.label} delay={index * 90}>
                <div
                  className={
                    index === 0
                      ? undefined
                      : "lg:border-l lg:border-[var(--lp-line)] lg:pl-10"
                  }
                >
                  <div className="flex items-baseline font-extrabold text-4xl text-[var(--lp-ink)] lg:text-5xl">
                    {stat.prefix ? <span>{stat.prefix}</span> : null}
                    {/* Tabular figures stop the number jittering sideways
                        as digits change during the count. */}
                    <span className="[font-variant-numeric:tabular-nums]">
                      {shown.toLocaleString("en-IN")}
                    </span>
                    {stat.suffix ? (
                      <span className="text-[var(--lp-olive)]">
                        {stat.suffix}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[var(--lp-ink)]">
                    {stat.label}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--lp-body)]">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
