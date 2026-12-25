import { PixelCard } from "@/components/ui/pixel-card";
import { Reveal } from "./reveal";
import { categoryTiles } from "./landing-content";
import { IconDisc } from "./landing-icons";

/**
 * CategoriesSection — the five things students actually trade.
 *
 * Tiles keep the page's card language — white ground, 16px radius, a
 * single hairline, a restrained lift on hover — and sit on `PixelCard`,
 * so hovering one dissolves a field of pixels in behind its content.
 *
 * Three adjustments make that component fit this grid rather than the
 * fixed 300×400 card it ships as:
 *   - `aspect-auto` plus `h-full` lets the tile size to the grid cell,
 *     so all five stay the same height as before.
 *   - the canvas is taken out of flow (`absolute inset-0`). Upstream it
 *     is a grid item alongside the content, which is why the component
 *     asks callers to absolutely position their children; inverting
 *     that keeps this card's icon/title/body in normal flow with real
 *     padding, and the content just needs to sit above it.
 *   - the pixel ramp is the brand olive rather than the default cool
 *     slate, which read as grey static against the warm cream ground.
 */
export function CategoriesSection() {
  return (
    <section className="bg-[linear-gradient(to_bottom,var(--lp-base)_0%,var(--lp-band)_70px,var(--lp-band)_calc(100%-70px),var(--lp-base)_100%)] py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-12">
        <Reveal>
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
            What students find
          </p>
          <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
            The things that change hands every term.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--lp-body)]">
            Someone finishes a course as someone else starts it.
            Someone moves out of a room another student moves into.
          </p>
        </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-5">
          {categoryTiles.map((tile, index) => (
            <Reveal key={tile.name} delay={index * 70} className="h-full">
            <PixelCard
              gap={6}
              speed={30}
              colors="#dce4c6,#a8bd82,#5c6d3b"
              noFocus
              className="h-full w-full !aspect-auto place-items-stretch rounded-2xl shadow-[var(--lp-shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--lp-line-strong)] [&_.pixel-canvas]:absolute [&_.pixel-canvas]:inset-0"
              style={{
                "--pixel-card-border": "var(--lp-line)",
                "--pixel-card-background": "var(--lp-card)",
                "--pixel-card-active-color": "#eef3e3",
              } as React.CSSProperties}
            >
              <div className="relative z-10 flex h-full flex-col p-6">
                <IconDisc name={tile.icon} />
                <h3 className="mt-5 text-base font-semibold text-[var(--lp-ink)]">
                  {tile.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--lp-body)]">
                  {tile.body}
                </p>
              </div>
            </PixelCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
