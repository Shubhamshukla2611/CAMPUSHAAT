import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { LandingIcon } from "./landing-icons";

/**
 * LandingFooter — the page's closing bar, and the target of the
 * header's "Contact" link.
 *
 * Carries the same navigation the header does and nothing invented
 * beyond it: How it Works, Safety, Contact and the sign-in entry
 * point. The logo mark and wordmark are the header's, at the header's
 * size, so the page opens and closes on the same mark — see
 * `landing-header.tsx` for why that mark is the mortarboard glyph
 * rather than the Stitch export's paper-plane arrow.
 */
const footerLinks = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Safety", href: "#safety" },
  { label: "Contact", href: "#contact" },
] as const;

export function LandingFooter() {
  return (
    <footer
      id="contact"
      className="scroll-mt-8 bg-[linear-gradient(to_bottom,var(--lp-olive)_0%,var(--lp-olive-deep)_70px)]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-14 lg:px-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <LandingIcon
                name="campus"
                className="h-8 w-8 text-[var(--lp-on-dark-soft)]"
              />
              <span className="text-lg font-semibold tracking-wider text-[var(--lp-on-dark)]">
                CAMPUSHAAT
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--lp-on-dark-soft)]">
              The marketplace exclusively for students. Buy, sell and
              exchange items within your campus.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10"
          >
            {footerLinks.map((link) => (
              <a
                key={link.label}
                className="text-sm font-medium text-[var(--lp-on-dark-soft)] transition-colors hover:text-white"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
            <InteractiveHoverButton
              href="/sign-in"
              text="Login / Sign up"
              variant="inverse-primary"
              className="w-fit px-6 py-2.5 text-sm shadow-none"
            />
          </nav>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6">
          <p className="text-sm text-[var(--lp-on-dark-soft)]/75">
            © 2026 CampusHaat. Built for verified student communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
