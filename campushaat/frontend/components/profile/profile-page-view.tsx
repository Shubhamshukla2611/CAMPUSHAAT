import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import type { OwnerListingCardViewModel } from "@/backend/listings/mappers/listing-to-view-model";
import type { UserProfileViewModel } from "@/backend/users/mappers/user-to-view-model";

/**
 * ProfilePageView — the finalized Stitch "CampusHaat Profile -
 * Optimized Full Desktop" screen.
 *
 * Reproduced verbatim from that export: an `#E8E2D9` page holding a
 * `max-w-[1440px]` `#F4EFE6` sheet; a 300px cover photograph under a
 * 10% black scrim with the back label and the overflow button
 * floated over it; then a `max-w-6xl` content column pulled up
 * `-mt-16` so the 160px avatar — ringed 4px in the sheet colour —
 * breaks the cover edge. Name, year/course line, campus crest row
 * and joined line sit left; the four-cell stats block, on
 * `bg-white/50` with a 24px radius and hairline dividers, sits
 * right. Below: a rule, the four-tab strip, the listings grid and
 * the right-aligned "View all listings" link.
 *
 * The listing cards on this screen are image-only — the export shows
 * no title, price or meta on them, only the photo well and the
 * heart — so this component renders exactly that and nothing more.
 *
 * The tab strip is static, as in the export: those buttons carry no
 * behaviour there, and only the "My Listings" panel is designed, so
 * no panel switching is invented here.
 *
 * The app's `Avatar`, `TabBar` and `Card` primitives are not used:
 * this screen's avatar is a 160px cover-breaking portrait with a
 * cream ring, its tabs are `gap-10` olive-dark underlines on
 * `border-gray-200/60`, and its cards are `p-3` wells around a 4:3
 * photo — none of which those primitives express.
 */
export type ProfilePageViewProps = {
  profile: UserProfileViewModel;
  listings: readonly OwnerListingCardViewModel[];
};

const tabs = ["My Listings", "Sold Items", "Saved Items", "Reviews"] as const;

export function ProfilePageView({ profile, listings }: ProfilePageViewProps) {
  const stats: readonly { value: string; label: string }[] = [
    { value: profile.activeListingCountLabel, label: "Listings" },
    { value: profile.soldListingCountLabel, label: "Sold" },
    { value: profile.reviewCountLabel, label: "Reviews" },
    { value: profile.ratingLabel, label: "Rating" },
  ];

  return (
    <div className="w-full bg-[#E8E2D9] text-[#2C2C2C] antialiased">
      <main className="flex min-h-screen w-full flex-col items-center bg-[#F4EFE6]">
        <div className="relative w-full max-w-[1440px] flex-grow bg-[#F4EFE6] shadow-sm">
          <div className="absolute left-8 top-6 z-20 flex items-center gap-2 text-lg font-medium text-white drop-shadow-md">
            <Link
              href="/dashboard"
              aria-label="Back to dashboard"
              className="text-white transition-colors hover:text-gray-200"
            >
              <span aria-hidden="true" className="material-symbols-outlined block text-xl leading-none">
                arrow_back
              </span>
            </Link>
          </div>

          <div className="absolute right-8 top-6 z-20">
            <button
              type="button"
              aria-label="More options"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-lg leading-none">
                more_horiz
              </span>
            </button>
          </div>

          <section className="relative h-[300px] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
              src={profile.coverImageUrl}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/10" />
          </section>

          <section className="relative mx-auto w-full max-w-6xl rounded-3xl bg-[#F4EFE6] px-5 pb-16 sm:px-12 md:px-24">
            <div className="relative z-10 -mt-16 mb-12 flex flex-col items-start gap-10 lg:flex-row lg:items-center">
              <div className="shrink-0">
                {profile.avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={profile.avatarAlt}
                    className="h-40 w-40 rounded-full border-4 border-[#F4EFE6] bg-white object-cover shadow-md"
                    src={profile.avatarSrc}
                  />
                ) : (
                  <span className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-[#F4EFE6] bg-white text-4xl font-semibold text-[#3B5927] shadow-md">
                    {profile.initials}
                  </span>
                )}
              </div>

              <div className="flex w-full flex-1 flex-col justify-between gap-8 pt-16 lg:flex-row lg:pt-20">
                <div>
                  <h1 className="mb-2 font-display text-3xl text-gray-900">
                    {profile.name}
                  </h1>
                  <p className="mb-3 text-sm text-[#6B6B6B]">
                    {profile.yearAndCourseLabel}
                  </p>
                  <div className="mb-2 flex items-center gap-4 text-sm text-[#6B6B6B]">
                    <span className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 rounded-full"
                        src={profile.campusCrestUrl}
                      />
                      {profile.campusName}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{profile.joinedLabel}</p>
                </div>

                {/* Wraps only on the narrowest screens — four cells plus
                    dividers do not fit a phone. From `sm` up it is the
                    export's single row again. */}
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-3xl border border-gray-200/50 bg-white/50 px-5 py-4 sm:flex-nowrap sm:gap-x-8 sm:px-8 lg:gap-x-12">
                  {stats.map((stat, index) => (
                    <div key={stat.label} className="flex items-center gap-x-5 sm:gap-x-8 lg:gap-x-12">
                      {index > 0 ? (
                        <div aria-hidden="true" className="h-10 w-px bg-gray-200" />
                      ) : null}
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-xs font-medium uppercase tracking-wider text-[#6B6B6B]">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <hr className="mb-8 border-t border-gray-200/60" />

            <div className="mb-8 flex gap-6 overflow-x-auto border-b border-gray-200/60 sm:gap-10">
              {tabs.map((tab, index) => (
                <button
                  key={tab}
                  type="button"
                  className={
                    index === 0
                      ? "whitespace-nowrap border-b-2 border-[#2A3F1C] pb-3 text-sm font-medium text-[#2A3F1C]"
                      : "whitespace-nowrap pb-3 text-sm font-medium text-[#6B6B6B] transition-colors hover:text-gray-900"
                  }
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="group relative rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    aria-label={`Save ${listing.title}`}
                    className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100/80 text-gray-400 shadow-sm backdrop-blur-sm transition-colors hover:text-red-500"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-sm leading-none">
                      favorite
                    </span>
                  </button>
                  <Link
                    href={listing.href}
                    aria-label={listing.title}
                    className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-gray-50"
                  >
                    {listing.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt={listing.imageAlt}
                        className="h-full w-full object-cover"
                        src={listing.imageUrl}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-[40px] text-gray-300"
                      >
                        image
                      </span>
                    )}
                  </Link>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <Link
                className="flex items-center gap-2 text-sm font-semibold text-[#2A3F1C] transition-colors hover:text-[#3B5927]"
                href="/dashboard"
              >
                View all listings
                <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                  arrow_forward
                </span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
