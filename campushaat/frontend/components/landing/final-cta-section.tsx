import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Reveal } from "./reveal";

import { HandwrittenText } from "./handwritten-text";

/**
 * FinalCtaSection — the last conversion moment before the footer.
 *
 * A single centred editorial statement, set at the hero's own scale
 * so the page closes on the same voice it opened with. The two-sentence
 * pairing is carried as separate lines because the pause between them
 * is the point.
 */
function CampusSkyline() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-[280px] w-full pointer-events-none overflow-hidden z-0">
        {/* Left text */}
        <HandwrittenText 
          text={<>Students<br/>Build Better<br/>Campuses ♡</>}
          className="left-2 lg:left-12 bottom-[140px] text-[#eae4d4] opacity-80 hidden lg:block"
          rotation="-rotate-12"
        />
        
        {/* Right text */}
        <HandwrittenText 
          text={<>A Greener<br/>More Connected<br/>Campus ♡</>}
          className="right-2 lg:right-12 bottom-[160px] text-[#eae4d4] opacity-80 hidden lg:block"
          rotation="-rotate-6"
        />

        {/* Real PNG Illustration */}
        <div className="absolute bottom-0 left-0 w-full flex justify-center opacity-60 translate-y-8">
            <img 
                src="/campus-skyline.png" 
                alt="" 
                className="w-full h-auto min-w-[800px] max-w-[1100px] object-bottom object-contain invert brightness-0 filter" 
            />
        </div>
    </div>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-[var(--lp-olive-deep)]/20 bg-[var(--lp-olive)] py-24 pb-48 lg:py-32 lg:pb-64">
      <CampusSkyline />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 lg:px-12 z-10">
        <Reveal>
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="font-black [-webkit-text-stroke:1px_currentColor] text-3xl leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your campus has things you need.
              <br />
              You probably have things someone else needs.
            </h2>

            <p className="mt-7 text-lg text-[var(--lp-on-dark-soft)] lg:text-xl">
              Join your campus marketplace.
            </p>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <InteractiveHoverButton
                href="/sign-in"
                text="Get Started"
                variant="inverse-primary"
              />
              <InteractiveHoverButton
                href="#how-it-works"
                text="Learn More"
                variant="inverse-secondary"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
