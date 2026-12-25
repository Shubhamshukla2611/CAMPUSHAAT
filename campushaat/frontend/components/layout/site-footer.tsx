import { clsx } from "clsx";
import Link from "next/link";

/**
 * SiteFooter — the closing bar for signed-in screens.
 *
 * Laid out as a brand column plus two link columns over a rule, rather
 * than the single squeezed row this started as: at three items on one
 * line the wordmark, a full sentence of copyright and four links had to
 * share a row, which left everything cramped and the links wrapping
 * unevenly against the dashboard rail.
 *
 * Set on the brand olive (`--primary`), so every screen closes on the
 * same dark band the public landing page does rather than trailing off
 * into another cream surface. It uses `--olive-deep`, the same muted
 * tone the landing page closes on, rather than `--primary` — at this
 * height a full-width band of the saturated brand olive competed with
 * the content above it. Text clears AA comfortably (13.6:1 and 8.5:1).
 *
 * Still distinct from `LandingFooter`: that one carries the sign-in
 * CTA. This is the in-app version — same closing weight, no CTA,
 * because the reader is already in.
 *
 * Links point at the landing page's own sections, which is where that
 * content lives. Anything with no screen in this build renders as inert
 * text rather than a link that goes nowhere.
 *
 * The campus-skyline illustration behind the bottom edge is the same
 * `/campus-skyline.png` asset and treatment `FinalCtaSection` closes
 * the landing page on (same sizing bounds, same inverted-silhouette
 * filter, same 60% opacity), so the app's own closing band reads as
 * the same brand moment rather than a plainer version of it. The
 * handwritten script captions either side of it on the landing page
 * are not reproduced here — those are page-specific flourish text,
 * not part of the image itself.
 */
function CampusSkyline() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[280px] w-full overflow-hidden">
      <div className="absolute bottom-0 left-0 flex w-full translate-y-8 justify-center opacity-60">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, sized via CSS rather than next/image's intrinsic layout */}
        <img
          src="/campus-skyline.png"
          alt=""
          className="h-auto w-full min-w-[800px] max-w-[1100px] object-contain object-bottom invert filter brightness-0"
        />
      </div>
    </div>
  );
}

type FooterLink = {
  label: string;
  href: string | null;
};

const columns: readonly { title: string; links: readonly FooterLink[] }[] = [
  {
    title: "Marketplace",
    links: [
      { label: "Browse listings", href: "/dashboard" },
      { label: "Post an item", href: "/listings/new" },
      { label: "Messages", href: "/messages" },
      { label: "Your profile", href: "/profile" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Safety guidelines", href: "/#safety" },
      { label: "Contact support", href: "/#contact" },
      { label: "Terms of service", href: null },
    ],
  },
];

export type SiteFooterProps = {
  className?: string;
};

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={clsx(
        "relative w-full overflow-hidden bg-[var(--olive-deep)]",
        className,
      )}
    >
      <CampusSkyline />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-48 pt-12 lg:px-12 lg:pb-56">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-16">
          <div className="max-w-xs">
            <div className="font-display text-[24px] leading-[32px] text-[var(--on-olive-deep)]">
              CampusHaat
            </div>
            <p className="mt-3 text-[14px] leading-6 text-[var(--on-olive-deep-soft)]">
              The marketplace exclusively for students. Buy, sell and
              exchange within your campus.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--on-olive-deep)]">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href ? (
                        <Link
                          href={link.href}
                          className="text-[14px] leading-5 text-[var(--on-olive-deep-soft)] transition-colors hover:text-[var(--on-olive-deep)]"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <span className="text-[14px] leading-5 text-[var(--on-olive-deep-soft)]/55">
                          {link.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--on-olive-deep)]/15 pt-6">
          <p className="text-[13px] leading-5 text-[var(--on-olive-deep-soft)]">
            © 2026 CampusHaat. Built for verified student communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
