import { CategoriesOrbit } from "./categories-orbit";
import { FaqSection } from "./faq-section";
import { TestimonialsSection } from "./testimonials-section";
import { FinalCtaSection } from "./final-cta-section";
import { HeroSection } from "./hero-section";
import { HowItWorksSection } from "./how-it-works-section";
import { LandingFooter } from "./landing-footer";
import { LandingHeader } from "./landing-header";
import { SafeExchangeSection } from "./safe-exchange-section";
import { SellSection } from "./sell-section";
import { TrustStrip } from "./trust-strip";
import { WhyCampusHaatSection } from "./why-campushaat-section";

/**
 * LandingPage — the public marketing site at `/`.
 *
 * The first viewport — header, hero and trust strip — is the
 * finalized Stitch "CampusHaat Dashboard" screen
 * (projects/7622826422898736329/screens/1224f04288804ab598e01994a5f10736)
 * reproduced to its 1280×1024 artboard measurements. Everything below
 * it continues that design in the same palette, type and spacing
 * language rather than restating it: cream ground, olive accent, the
 * `#F3F0E8` panel with its white hairline, DM Serif Display for
 * editorial headings and Manrope for everything else.
 *
 * The page is deliberately not wrapped in any shared app shell: each
 * section carries its own `max-w-[1400px]` rail, which is wider than
 * the app's 1280px `--content-max-width` container, and the hero is
 * full-bleed.
 *
 * It takes no props and reads no repository. Every section here is
 * informational marketing copy held in `landing-content.ts`, so the
 * marketplace's Repository → Domain → Mapper → ViewModel → UI flow
 * stays entirely decoupled from this page.
 */
export function LandingPage() {
  return (
    <div className="landing-root min-h-screen overflow-x-clip bg-[var(--lp-base)] text-[var(--lp-ink)] antialiased">
      <LandingHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <HowItWorksSection />
        <WhyCampusHaatSection />
        <CategoriesOrbit />
        <SafeExchangeSection />
        <TestimonialsSection />
        <SellSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
