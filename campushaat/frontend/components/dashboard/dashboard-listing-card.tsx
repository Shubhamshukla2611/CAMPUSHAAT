import Link from "next/link";
import { clsx } from "clsx";
import type { ListingCardViewModel } from "@/backend/listings/mappers/listing-to-view-model";

/**
 * DashboardListingCard — one "Fresh On Campus" card from the
 * finalized Stitch "CampusHaat User Dashboard" screen.
 *
 * Reproduced verbatim from that export: a white card with a 16px
 * radius and a hairline border, a square `#f2efe6` image well whose
 * photo is `object-contain` and multiplied into the ground, a
 * translucent heart pinned top-right that fills once saved, then a
 * `p-4` body of title, optional subtitle, bold price and a
 * pin/campus + posted-ago meta row at 10px.
 *
 * This is a different card from `MarketplaceListingCard`, which
 * renders the marketplace feed's fixed-height cover photo with a
 * campus seal and condition pill. Both take the same
 * `ListingCardViewModel`, so neither restates listing shape.
 *
 * The heart sits outside the card's `Link`: a `<button>` cannot
 * legally nest inside an `<a>`, and the click would otherwise
 * double-fire navigation and save.
 */
export type DashboardListingCardProps = {
  listing: ListingCardViewModel;
  /** Called with the listing id when the heart is pressed. */
  onToggleSave?: (id: string) => void;
};

export function DashboardListingCard({
  listing,
  onToggleSave,
}: DashboardListingCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <Link href={listing.href} aria-label={listing.title}>
        <div className="relative flex aspect-square items-center justify-center bg-[#f2efe6] p-4">
          {listing.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={listing.imageAlt}
              className="max-h-full object-contain mix-blend-multiply"
              src={listing.imageUrl}
            />
          ) : (
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[40px] text-gray-400"
            >
              image
            </span>
          )}
        </div>

        <div className="p-4">
          <h4 className="truncate text-sm font-semibold text-gray-900">
            {listing.title}
          </h4>
          {listing.subtitle ? (
            <p className="truncate text-xs text-gray-500">{listing.subtitle}</p>
          ) : null}
          <p className="mt-1 font-bold text-gray-900">{listing.formattedPrice}</p>
          <div className="mt-3 flex items-center justify-between text-[10px] font-medium text-gray-500">
            <span className="flex items-center gap-1">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[12px] leading-none"
              >
                location_on
              </span>
              {listing.campusName}
            </span>
            <span>{listing.postedRelativeLabel}</span>
          </div>
        </div>
      </Link>

      {onToggleSave ? (
        <button
          type="button"
          aria-label={listing.saveActionLabel}
          onClick={() => onToggleSave(listing.id)}
          className={clsx(
            "absolute right-3 top-3 rounded-full bg-white/80 p-1.5 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-red-500",
            listing.isSaved ? "text-red-500" : "text-gray-400",
          )}
        >
          <span
            aria-hidden="true"
            className="material-symbols-outlined block text-[18px] leading-none"
            style={
              listing.isSaved ? { fontVariationSettings: "'FILL' 1" } : undefined
            }
          >
            favorite
          </span>
        </button>
      ) : null}
    </div>
  );
}
