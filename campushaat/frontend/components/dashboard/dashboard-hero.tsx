import Link from "next/link";
import type { CampusViewModel } from "@/backend/campuses/mappers/campus-to-view-model";
import type { UserSummaryViewModel } from "@/backend/users/mappers/user-to-view-model";

/**
 * DashboardHero — the welcome banner of the finalized Stitch
 * "CampusHaat User Dashboard" screen.
 *
 * Reproduced verbatim from that export: a `min-h-[340px]` card with
 * a 32px radius on `#e9e4d5`, the campus photograph laid in at 60%
 * opacity anchored right, and a left-to-right wash of the same
 * `#e9e4d5` over it so the copy column stays legible. On top sit the
 * olive uppercase greeting, the two-line DM Serif Display headline,
 * the campus sentence, the two-figure stat pair split by a hairline,
 * and the pill "Explore Items" CTA.
 *
 * Both the greeting name and the two figures arrive as finished
 * strings on the view models — this component formats nothing.
 */
export type DashboardHeroProps = {
  viewer: UserSummaryViewModel;
  campus: CampusViewModel;
};

export function DashboardHero({ viewer, campus }: DashboardHeroProps) {
  return (
    <section className="relative mb-10 flex min-h-[340px] items-center overflow-hidden rounded-[2rem] border border-black/5 bg-[#e9e4d5] shadow-sm">
      <div className="absolute inset-0 z-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 h-full w-full bg-gradient-to-r from-[#e9e4d5] via-[#e9e4d5]/90 to-transparent"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-right opacity-60"
          src="/hero-video.mp4"
        />
      </div>

      <div className="relative z-10 max-w-lg p-12">
        <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#4a5d23]">
          Welcome back, {viewer.firstName} <span className="text-base">👋</span>
        </p>
        <h2 className="mb-4 font-display text-5xl leading-[1.05] tracking-tight text-gray-900">
          Your Campus.
          <br />
          Your Marketplace.
        </h2>
        <p className="mb-8 max-w-sm text-sm leading-relaxed text-gray-600">
          Buy, sell and exchange items with students in {campus.name}.
        </p>

        <div className="mb-8 flex items-center gap-8">
          <div>
            <p className="text-3xl font-extrabold text-gray-900">
              {campus.newListingsTodayLabel}
            </p>
            <p className="text-xs font-medium text-gray-600">New Listings Today</p>
          </div>
          <div aria-hidden="true" className="h-10 w-px bg-gray-300" />
          <div>
            <p className="text-3xl font-extrabold text-gray-900">
              {campus.activeListingsLabel}
            </p>
            <p className="text-xs font-medium text-gray-600">Active Listings</p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-full bg-[#3c4a1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4a5d23]"
        >
          Explore Items
          <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
            arrow_forward
          </span>
        </Link>
      </div>
    </section>
  );
}
