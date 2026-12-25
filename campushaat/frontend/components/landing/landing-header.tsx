import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { AutoHideHeader } from "@/components/layout/auto-hide-header";
import { LandingIcon } from "./landing-icons";

/**
 * LandingHeader — the marketing header of the finalized Stitch
 * "CampusHaat Dashboard" (public landing) screen.
 *
 * Reproduced from that export, with one deliberate departure: the
 * Stitch source's mark was a bare navigation-arrow glyph, which reads
 * as a paper-plane "send" icon — the kind a chat app uses — rather
 * than anything about a campus marketplace. Swapped for the mortarboard
 * glyph already in `landing-icons.tsx`, the same one `landing-content`
 * assigns to the "Campus-only marketplace" value point, so the mark at
 * the very top of the page is legible as CampusHaat's rather than
 * borrowed from a messaging product. Kept at 32px in brand olive
 * beside a wide-tracked black "CAMPUSHAAT" wordmark, three text links
 * that collapse below `md`, a filled "Login / Sign up" pill, and a
 * hamburger that appears in its place on small screens.
 *
 * This screen does not use the app's `BrandMark` / `Button`
 * primitives: it carries its own logo mark, its own wordmark casing
 * and tracking, and its own button geometry, none of which those
 * primitives express.
 *
 * The bar's contents sit on the same `max-w-[1400px]` rail the hero and
 * the trust strip use. On the 1280-wide artboard that is identical to
 * the export's full-bleed `lg:px-12` — the logo lands at x=48 either
 * way — but it keeps the logo aligned to the hero heading on wider
 * screens, where a full-bleed header would drift left of the rail.
 *
 * The bar itself is transparent at every scroll position; the brand,
 * the links and the CTA each sit on their own translucent pill. That
 * is what keeps the header legible when it slides back over content —
 * a flat, unboxed version of this was tried and reverted, since a
 * solid bar once scrolled read as a slab dropping over the page.
 */
export function LandingHeader() {
  return (
    <AutoHideHeader className="z-50 w-full py-6">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 lg:px-12">
        <div className="flex items-center gap-2.5">
          <LandingIcon name="campus" className="h-8 w-8 text-[var(--lp-olive)]" />
          <span className="text-lg font-semibold tracking-wider text-black">
            CAMPUSHAAT
          </span>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)]/80 px-2 py-1.5 text-sm font-bold text-[var(--lp-body)] shadow-[var(--lp-shadow-card)] backdrop-blur md:flex"
        >
          <a className="rounded-full px-4 py-1.5 transition-colors hover:bg-[var(--lp-band)] hover:text-[var(--lp-olive)]" href="#how-it-works">
            How it Works
          </a>
          <a className="rounded-full px-4 py-1.5 transition-colors hover:bg-[var(--lp-band)] hover:text-[var(--lp-olive)]" href="#safety">
            Safety
          </a>
          <a className="rounded-full px-4 py-1.5 transition-colors hover:bg-[var(--lp-band)] hover:text-[var(--lp-olive)]" href="#contact">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          {/* `InteractiveHoverButton`'s own base class carries an
              unconditional `inline-flex`, which is the same
              specificity as a `hidden` passed through its `className`
              and can beat it depending on Tailwind's generated rule
              order — wrapping the visibility toggle here instead of
              putting `hidden md:inline-flex` on the button itself
              avoids two same-specificity `display` utilities racing
              on one element. */}
          <div className="hidden md:block">
            <InteractiveHoverButton
              href="/sign-in"
              text="Login / Sign up"
              className="px-6 py-2.5 text-sm"
            />
          </div>
          <button
            type="button"
            aria-label="Open menu"
            className="text-[var(--lp-body)] focus:outline-none md:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>
      </div>
    </AutoHideHeader>
  );
}
