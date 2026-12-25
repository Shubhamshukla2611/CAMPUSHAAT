import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { HeroHeadline } from "./hero-headline";

/**
 * HeroSection — the first viewport, matching the finalized Stitch
 * "CampusHaat Dashboard" screen
 * (projects/7622826422898736329/screens/1224f04288804ab598e01994a5f10736).
 *
 * Internal geometry is measured from that screen's own 1280×1024
 * artboard and reproduced exactly: heading cap-line at y≈241,
 * description at y≈477, button row at y≈568, artwork 717×625 sitting
 * 8px inside the rail's right edge and 21px above the hero content.
 *
 * The outer section's own height is NOT pinned to the artboard's
 * 717px, though — it's `min-h-[calc(100dvh+24px)]` at `lg`. TrustStrip
 * pulls itself up over the hero by `lg:-mt-24` (96px), so on any
 * screen shorter/wider than the artboard, a fixed 717px hero let that
 * panel's top edge peek into the first viewport before any scroll.
 * Sizing the hero to the viewport itself keeps the whole trust panel
 * below the fold regardless of actual screen height.
 *
 * ── On the artwork ────────────────────────────────────────────────
 * The export's `hero-bg` is not a photograph: it is a 496×382 flat
 * mockup of the whole page — baked-in header, wordmark, nav, heading,
 * CTAs and trust strip included — which the export then covers with a
 * left-to-right cream wash and overlays live HTML text on top of.
 * That is where the faint ghost glyphs behind the hero came from: the
 * wash is only partly opaque between 40% and 60%, so the tail of the
 * baked "Marketplace" showed through at x≈520.
 *
 * So the still-life is extracted from that plate (source box
 * 215,44→496,286 — right of the baked heading, below the baked CTA,
 * above the baked trust strip, and out to the plate's right edge so the
 * still-life bleeds off the viewport exactly as the artboard does), resampled, sharpened, tone-matched to
 * the page cream and feathered at its left/top/bottom edges into
 * `public/hero-still-life.png`. The result carries no baked text, needs
 * no wash to hide anything, and lands on exactly the artboard
 * coordinates the background version occupied. 496×382 is Stitch's
 * true original — size-parameter requests to the asset host return
 * the same file — so that is the ceiling on real detail here.
 *
 * ── Responsive ────────────────────────────────────────────────────
 * At `lg` and up the artwork is absolutely positioned against the
 * `max-w-[1400px]` rail, holding the artboard's text↔artwork relationship
 * at any viewport width. Below `lg` it leaves the corner and becomes
 * a centred block beneath the copy, so the phone layout is a stacked
 * composition rather than a squeezed desktop one.
 */
/** The four figures the hero shows, formatted exactly as the mockup. */
const heroStats = [
  { display: "12,400", label: "Items listed" },
  { display: "40", label: "Campus communities" },
  { display: "₹181", label: "Average savings" },
  { display: "92%", label: "Would recommend" },
];

export function HeroSection() {
  return (
    <section className="relative flex w-full items-start overflow-hidden bg-[var(--lp-base)] pb-16 pt-24 lg:min-h-[calc(100dvh+24px)] lg:pb-20 lg:pt-[12vh]">
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-6 lg:min-h-[500px] lg:flex-row lg:px-12">
        <div className="relative z-10 w-full pr-0 text-left lg:w-1/2 lg:pr-12">

          <span className="mb-6 block text-[12px] font-black uppercase tracking-[0.2em] text-[var(--lp-olive)] [-webkit-text-stroke:0.5px_currentColor]">
            BUY • SELL • EXCHANGE • REUSE
          </span>

          <HeroHeadline />

          <p className="mb-10 mt-6 max-w-[420px] text-[19px] font-medium leading-[1.6] text-[var(--lp-body)]">
            Buy, sell and exchange everything you need on your own campus.
          </p>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <InteractiveHoverButton href="/sign-in" text="Get Started" />
            <InteractiveHoverButton
              href="#how-it-works"
              text="Learn More"
              variant="secondary"
            />
          </div>

          <dl className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8 lg:mt-16">
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className="flex items-center gap-6 sm:gap-8"
              >
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-10 w-px bg-black/10 sm:block"
                  />
                ) : null}
                <div className="text-left">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-black text-[28px] leading-none text-[var(--lp-ink)]">
                    {stat.display}
                  </dd>
                  <p className="mt-1.5 text-[13px] font-bold text-[var(--lp-body)]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* Artwork. Absolute against the rail at `lg`+ so the artboard
            composition holds at any width; a centred block below it.
            The asset only has its fade baked in on the left/top/bottom
            (`landing-assets.ts`) — the right edge was a hard image
            boundary. A matching mask-image fade is applied at every
            breakpoint (not just below `lg`) so the right edge dissolves
            the same way the left does instead of cutting off sharply. */}
        <div className="relative mt-12 aspect-[1514/1039] w-full max-w-[560px] lg:absolute lg:-top-[44px] lg:right-0 lg:z-0 lg:mt-0 lg:h-[498px] lg:w-[725px] lg:max-w-none">
          <video
            src="/campushaat_hero_video_soft_dispersion.webm"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-contain"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 48% 40% at 50% 50%, black 80%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 48% 40% at 50% 50%, black 80%, transparent 100%)"
            }}
          />
        </div>
      </div>
    </section>
  );
}
