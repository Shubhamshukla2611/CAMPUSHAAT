import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Reveal } from "./reveal";
import { PixelPanel } from "./pixel-panel";
import { sellableItems } from "./landing-content";
import { LandingIcon } from "./landing-icons";

/**
 * SellSection — the seller-side CTA.
 *
 * The one place on the page that inverts to the olive ground, marking
 * it as the turn from "what you can get" to "what you can give". The
 * inversion is flat colour — no gradient, no glass — and the CTA is
 * the hero's own button geometry in reverse, so it still reads as the
 * same button family.
 *
 * Three columns rather than the earlier two: text/CTA, the category
 * list (now with a trailing chevron per row, dropping the hairline
 * dividers), and a photo column — a gradient placeholder in the same
 * slot a real `<Image>` would take later, matching the equivalent
 * choice on `WhyCampusHaatSection` and `SafeExchangeSection`.
 */
export function SellSection() {
  return (
    <section className="bg-[var(--lp-base)] py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          <PixelPanel tone="olive" className="px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr_0.85fr] lg:gap-10">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-olive)]">
                  Start selling
                </p>
                <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-4xl leading-[1.05] tracking-tight text-[var(--lp-ink)] lg:text-5xl">
                  Sell what you no longer need.
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--lp-body)]">
                  The textbook you finished with is the one somebody a
                  year below is about to buy new. Listing it takes a
                  photo, a price and a couple of minutes.
                </p>

                <InteractiveHoverButton
                  href="/sign-in"
                  text="Get Started"
                  className="mt-9"
                />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lp-muted)]">
                  What students list
                </p>
                <ul className="mt-6">
                  {sellableItems.map((item, index) => (
                    <li
                      key={item}
                      className={
                        index === 0
                          ? "flex items-center gap-4 pb-4"
                          : "flex items-center gap-4 border-t border-[var(--lp-line)] py-4 last:pb-0"
                      }
                    >
                      <span className="text-[var(--lp-olive)]">
                        <LandingIcon name="tag" className="h-5 w-5" />
                      </span>
                      <span className="flex-1 text-lg text-[var(--lp-ink)]">{item}</span>
                      <svg
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--lp-muted)]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative hidden aspect-square w-full self-center overflow-hidden rounded-3xl lg:block">
                <img
                  src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=800&q=80"
                  alt="Books and plant"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </PixelPanel>
        </Reveal>
      </div>
    </section>
  );
}
