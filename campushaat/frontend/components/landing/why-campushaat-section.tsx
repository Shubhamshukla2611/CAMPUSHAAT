"use client";

import { useRef } from "react";
import { MagicBentoCard, MagicBentoGrid, MagicBentoSpotlight } from "@/components/ui/magic-bento";
import { valuePoints } from "./landing-content";
import { IconDisc, LandingIcon } from "./landing-icons";
import { Reveal } from "./reveal";
import { PixelPanel } from "./pixel-panel";
import { HandwrittenText } from "./handwritten-text";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * WhyCampusHaatSection — the student-first value proposition.
 *
 * Built on the same `#F3F0E8` panel with a 24px radius and a
 * translucent white hairline that the hero's trust strip uses, so the
 * page's second major surface is one the reader has already seen.
 *
 * The six points sit in `MagicBentoGrid`'s bento layout rather than
 * the previous uniform two-up `BorderGlow` list: a border glow that
 * tracks the cursor across the whole grid, drifting particles and a
 * slight tilt/pull on each card, and two of the six given a
 * double-width column instead of all six reading as identical boxes.
 * Full panel width rather than sharing it with a side-by-side
 * editorial column — the previous split left the card column under
 * 300px wide at `lg`, too narrow for the bento shape's wider tiles to
 * read as anything but cramped.
 *
 * Each card carries a full-bleed gradient in its own background slot,
 * standing in for a photograph until one is supplied — a scrim keeps
 * the icon and copy on the left legible over it regardless of what
 * ends up back there, real photo or placeholder gradient alike.
 *
 * `disableAnimations` is this component's own concern to wire up:
 * `MagicBentoCard`/`MagicBentoSpotlight` don't gate themselves on
 * `prefers-reduced-motion`, so it's passed through here from
 * `useReducedMotion` (mobile is left alone — unlike upstream's own
 * viewport-width check, touch users can still tap through the border
 * glow and click ripple; there's just no hover to drive tilt/particles
 * either way).
 */
// One gradient per card, positionally — a placeholder for a
// photograph, standing in the same background slot a real `<Image>`
// would fill later. Kept in the olive/cream family already used
// throughout the page so no card reads as off-palette in the
// meantime.
const cardImages: readonly string[] = [
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600&h=400",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600&h=400",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600&h=400",
  "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600&h=400",
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=600&h=400",
  "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=600&h=400",
];

export function WhyCampusHaatSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-[var(--lp-base)] py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          <PixelPanel className="px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
                Why CampusHaat
              </p>
              <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
                Built for one campus at a time.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-[var(--lp-body)]">
                General marketplaces put you in front of the whole
                city. CampusHaat keeps everything inside the gates —
                the people, the items and the handover.
              </p>
            </div>

            <MagicBentoSpotlight
              gridRef={gridRef}
              disableAnimations={reducedMotion}
              glowColor="62, 78, 32"
              spotlightRadius={260}
            />
            <MagicBentoGrid ref={gridRef} className="mt-12 lg:mt-16">
              {valuePoints.map((point, index) => (
                  <MagicBentoCard
                  key={point.title}
                  backgroundColor="#ffffff"
                  borderColor="var(--lp-line)"
                  borderRadius={16}
                  glowColor="62, 78, 32"
                  particleCount={6}
                  disableAnimations={reducedMotion}
                  clickEffect={false}
                  className="shadow-[var(--lp-shadow-card)] overflow-hidden relative min-h-[260px]"
                  background={
                    <>
                      <img
                        src={cardImages[index % cardImages.length]}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply"
                      />
                      <LandingIcon
                        name={point.icon}
                        className="absolute -bottom-5 -right-5 h-24 w-24 text-white/40 lg:h-32 lg:w-32 z-0"
                      />
                      <div
                        className="absolute inset-0 z-0"
                        style={{
                          background:
                            "linear-gradient(100deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 35%, rgba(255,255,255,0) 70%)",
                        }}
                      />
                    </>
                  }
                >
                  <div className="relative z-10 flex flex-col h-full pointer-events-none">
                    <IconDisc name={point.icon} />
                    
                    <div className="mt-4 max-w-[65%] lg:max-w-[55%]">
                      <h3 className="text-lg lg:text-xl font-extrabold text-[var(--lp-ink)] leading-tight tracking-tight">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-[14px] lg:text-[15px] leading-relaxed text-[var(--lp-body)]">
                        {point.body}
                      </p>
                    </div>

                    {/* Decorative Handwritten Text replicating the mockup */}
                    {index === 2 && (
                      <HandwrittenText 
                        text={<>Same<br/>Students<br/>Bigger<br/>Possibilities :)</>}
                        className="absolute right-0 top-0 text-[var(--lp-olive)] !opacity-80 scale-75 lg:scale-100"
                        rotation="rotate-6"
                      />
                    )}
                    {index === 3 && (
                      <HandwrittenText 
                        text={<>Meet<br/>Exchange<br/>Move Forward</>}
                        className="absolute left-4 bottom-4 text-[var(--lp-olive)] !opacity-80 scale-75 lg:scale-100"
                        rotation="-rotate-6"
                      />
                    )}
                    {index === 5 && (
                      <HandwrittenText 
                        text={<>Good<br/>Things<br/>Go<br/>Further</>}
                        className="absolute right-4 bottom-12 text-[var(--lp-olive)] !opacity-80 scale-75 lg:scale-100"
                        rotation="-rotate-6"
                      />
                    )}
                  </div>
                </MagicBentoCard>
              ))}
            </MagicBentoGrid>
          </PixelPanel>
        </Reveal>
      </div>
    </section>
  );
}
