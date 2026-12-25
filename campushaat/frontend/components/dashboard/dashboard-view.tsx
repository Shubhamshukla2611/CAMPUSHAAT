"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import type { CampusViewModel } from "@/backend/campuses/mappers/campus-to-view-model";
import type { CategoryViewModel } from "@/backend/categories/mappers/category-to-view-model";
import type { ListingCardViewModel } from "@/backend/listings/mappers/listing-to-view-model";
import type { UserSummaryViewModel } from "@/backend/users/mappers/user-to-view-model";
import { CategoryRail } from "./category-rail";
import { DashboardHero } from "./dashboard-hero";
import { DashboardListingCard } from "./dashboard-listing-card";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardTopbar } from "./dashboard-topbar";

/**
 * DashboardView — the finalized Stitch "CampusHaat User Dashboard"
 * screen, assembled from its five sections.
 *
 * Reproduced verbatim from that export's outer frame: a full-height
 * two-column layout that does not scroll as a page — the rail and
 * the canvas each scroll independently, with the canvas on `#faf8f3`
 * and the page ground on `#f7f4ed`.
 *
 * It is a client component solely because the "Fresh On Campus"
 * hearts toggle. That toggle is not persisted: `ListingRepository`
 * exposes no write path for saving, and the Stitch export's own
 * heart only changes its fill. Everything else this component
 * renders is a view model handed down from the page — it never
 * filters, sorts, formats, or reaches for mock data.
 */
export type DashboardViewProps = {
  viewer: UserSummaryViewModel;
  campus: CampusViewModel;
  categories: readonly CategoryViewModel[];
  freshListings: readonly ListingCardViewModel[];
  unreadChatsLabel: string | null;
};

/** Matches the `lg` breakpoint the rail's own classes switch on. */
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getIsDesktop() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

export function DashboardView({
  viewer,
  campus,
  categories,
  freshListings,
  unreadChatsLabel,
}: DashboardViewProps) {
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        freshListings.filter((listing) => listing.isSaved).map((l) => l.id),
      ),
  );

  /**
   * Nav rail visibility — closed at every width until the brand mark is
   * clicked. Server and client therefore agree on the first paint, so
   * the rail needs no correction after hydration and can animate from
   * the outset.
   *
   * `isDesktop` still matters below: at `lg`+ the rail sits in the
   * layout, while on smaller screens it overlays the feed, and only the
   * overlay should close itself on navigation or Escape.
   */
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    getIsDesktop,
    // Server has no viewport; assume the desktop layout.
    () => true,
  );
  const [navOpen, setNavOpen] = useState(false);

  // Escape is the expected way out of an overlay, so it is bound only
  // while the rail is actually overlaying content.
  useEffect(() => {
    if (!navOpen || isDesktop) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setNavOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [navOpen, isDesktop]);

  /** Closes the rail only where it overlays content. */
  function closeNavOnSmallScreens() {
    if (!isDesktop) setNavOpen(false);
  }

  function toggleSave(id: string) {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const listings = freshListings.map((listing) => ({
    ...listing,
    isSaved: savedIds.has(listing.id),
  }));

  return (
    /* Topbar first and full width, the rail beneath it — so the nav
       opens directly under the brand mark that toggles it, rather than
       beside it. That also puts the whole screen on one page scroll
       instead of the export's two independently scrolling panes, which
       is what lets the header hide and return on scroll and the footer
       sit at the end of the document. */
    <div className="flex min-h-screen w-full flex-col bg-[#f7f4ed] antialiased">
      <DashboardTopbar
        viewer={viewer}
        searchPlaceholder="Search for items, books, electronics, furniture..."
        navOpen={navOpen}
        onToggleNav={() => setNavOpen((current) => !current)}
      />

      {/* Scrim for the overlaying drawer. Below `lg` only — at `lg`+ the
          rail sits in the layout and dimming the page behind it would be
          wrong. */}
      {navOpen ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setNavOpen(false)}
          className="fixed inset-0 z-30 cursor-default bg-black/30 lg:hidden"
        />
      ) : null}

      <div className="flex flex-1">
        <DashboardSidebar
          campus={campus}
          unreadChatsLabel={unreadChatsLabel}
          open={navOpen}
          onNavigate={closeNavOnSmallScreens}
          onClose={() => setNavOpen(false)}
        />

        <main className="min-w-0 flex-1 bg-[#faf8f3]">
        <div className="px-4 pb-12 sm:px-6 lg:px-8">
          <DashboardHero viewer={viewer} campus={campus} />

          <CategoryRail categories={categories} />

          <section>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h3 className="mb-1 text-xl font-extrabold leading-[1.05] tracking-tight text-gray-900">
                  Fresh On Campus
                </h3>
                <p className="text-sm text-gray-500">
                  Newly listed items from students in {campus.name}
                </p>
              </div>
              <Link
                href="/dashboard"
                className="flex items-center gap-1 text-sm font-semibold text-gray-600 transition-colors hover:text-gray-900"
              >
                View all
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-base leading-none"
                >
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
              {listings.map((listing) => (
                <DashboardListingCard
                  key={listing.id}
                  listing={listing}
                  onToggleSave={toggleSave}
                />
              ))}
            </div>
          </section>
        </div>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
