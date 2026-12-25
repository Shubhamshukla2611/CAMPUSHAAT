import Link from "next/link";
import type { CategoryViewModel } from "@/backend/categories/mappers/category-to-view-model";
import { AutoHideHeader } from "@/components/layout/auto-hide-header";
import { SiteFooter } from "@/components/layout/site-footer";
import type { ListingDetailViewModel } from "@/backend/listings/mappers/listing-to-view-model";

/**
 * ListingDetailView — the finalized Stitch "CampusHaat - Product
 * Details (Full Desktop)" screen.
 *
 * This is the one screen whose Stitch export is built on the
 * project's own design-system tokens rather than a bespoke palette,
 * so it renders almost entirely against the `--primary` /
 * `--surface` / `--outline-variant` variables already declared in
 * `globals.css`. Its spacing scale (base 4, xs 8, sm 16, md 24,
 * lg 48) and type scale (headline 40/32/24 in DM Serif Display,
 * body 18/16/14 and label 14/12 in Manrope) are inlined as exact
 * values so the screen stays faithful without adding a parallel set
 * of global utilities.
 *
 * Reproduced verbatim from that export: a sticky top nav with the
 * wordmark, three category links and four trailing controls; a
 * two-column body whose left gallery sticks at `top-24` while the
 * right detail column scrolls; and a footer that pins to the bottom
 * of the viewport via `mt-auto`.
 *
 * Note that the export sets the product title in Manrope semibold,
 * not the serif face used for the wordmark and footer — an
 * intentional break from its own heading font, reproduced here.
 *
 * The gallery is static, as in the export: the first thumbnail is
 * ringed as active and the counter reads "1/4"; no thumbnail
 * switching is designed, so none is invented.
 */
export type ListingDetailViewProps = {
  listing: ListingDetailViewModel;
  /** The three categories the export lists in its top nav. */
  navCategories: readonly CategoryViewModel[];
  /** Viewer avatar for the top nav. */
  viewerAvatarUrl: string | null;
  viewerName: string;
};

export function ListingDetailView({
  listing,
  navCategories,
  viewerAvatarUrl,
  viewerName,
}: ListingDetailViewProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface selection:bg-primary-container selection:text-on-primary-container">
      {/* The band spans the viewport while its contents stay on the
          1280 rail. Capping the element itself left a floating white
          rectangle with page ground either side of it, which read as a
          detached card rather than a navigation bar. */}
      <AutoHideHeader
        as="nav"
        className="w-full border-b border-outline-variant/40 bg-surface text-primary"
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-6">
          <Link
            className="font-display text-[24px] leading-[32px] text-primary"
            href="/dashboard"
          >
            CampusHaat
          </Link>
        </div>

        <div className="mx-auto hidden items-center gap-6 md:flex">
          {navCategories.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className={
                index === 0
                  ? "border-b-2 border-primary pb-1 text-[14px] font-medium leading-4 tracking-[0.05em] text-primary duration-150 active:scale-95"
                  : "text-[14px] font-medium leading-4 tracking-[0.05em] text-secondary transition-colors duration-200 hover:text-primary"
              }
            >
              {category.shortLabel}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            type="button"
            className="p-2 text-secondary transition-colors hover:text-primary"
          >
            <span aria-hidden="true" className="material-symbols-outlined block">
              search
            </span>
          </button>
          <Link
            aria-label="Chat"
            href="/messages"
            className="p-2 text-secondary transition-colors hover:text-primary"
          >
            <span aria-hidden="true" className="material-symbols-outlined block">
              chat
            </span>
          </Link>
          <button
            aria-label="Notifications"
            type="button"
            className="p-2 text-secondary transition-colors hover:text-primary"
          >
            <span aria-hidden="true" className="material-symbols-outlined block">
              notifications
            </span>
          </button>
          {viewerAvatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={viewerName}
              className="ml-2 h-8 w-8 cursor-pointer rounded-full border border-outline-variant object-cover"
              src={viewerAvatarUrl}
            />
          ) : null}
          </div>
        </div>
      </AutoHideHeader>

      <main className="mx-auto flex w-full max-w-[1280px] flex-grow flex-col items-start gap-12 p-6 md:flex-row lg:p-12">
        <section className="sticky top-24 flex w-full flex-col gap-4 md:w-1/2">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-surface-container shadow-[0px_4px_12px_rgba(74,93,35,0.08)] md:aspect-[4/3]">
            {listing.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={listing.imageAlt}
                className="h-full w-full object-cover"
                src={listing.imageUrl}
              />
            ) : null}

            <div className="absolute bottom-4 right-4 rounded-full bg-tertiary/80 px-4 py-2 text-[12px] font-medium leading-4 text-on-tertiary backdrop-blur-sm">
              {listing.imageCountLabel}
            </div>

            <div className="absolute left-4 top-4 flex gap-2">
              <Link
                aria-label="Go back"
                href="/dashboard"
                className="rounded-full bg-surface/90 p-2 text-on-surface shadow-sm transition-colors hover:bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined block text-[20px] leading-none"
                >
                  arrow_back
                </span>
              </Link>
            </div>

            <div className="absolute right-4 top-4 flex gap-2">
              <button
                aria-label="Share"
                type="button"
                className="rounded-full bg-surface/90 p-2 text-on-surface shadow-sm transition-colors hover:bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined block text-[20px] leading-none"
                >
                  share
                </span>
              </button>
              <button
                aria-label={listing.saveActionLabel}
                type="button"
                className="rounded-full bg-surface/90 p-2 text-on-surface shadow-sm transition-colors hover:bg-error-container hover:text-error"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined block text-[20px] leading-none"
                >
                  favorite
                </span>
              </button>
              <button
                aria-label="More options"
                type="button"
                className="rounded-full bg-surface/90 p-2 text-on-surface shadow-sm transition-colors hover:bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined block text-[20px] leading-none"
                >
                  more_horiz
                </span>
              </button>
            </div>
          </div>

          <div className="flex snap-x gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {listing.images.map((image, index) => (
              <button
                key={image.id}
                type="button"
                aria-label={`Thumbnail ${index + 1}`}
                className={
                  index === 0
                    ? "aspect-video w-24 flex-shrink-0 snap-start overflow-hidden rounded border-2 border-primary"
                    : "aspect-video w-24 flex-shrink-0 snap-start overflow-hidden rounded border border-outline-variant opacity-70 transition-opacity hover:opacity-100"
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={image.alt}
                  className="h-full w-full object-cover"
                  src={image.url}
                />
              </button>
            ))}
          </div>
        </section>

        <section className="flex w-full flex-col gap-12 pb-24 md:w-1/2 md:pb-0">
          <div className="flex flex-col gap-2">
            {/* The gallery carries a back control too, but it is a small
                circle floated on the photograph and reads as an image
                control. This is the labelled one, in the reading column
                where the eye actually starts. */}
            <Link
              href="/dashboard"
              className="-ml-1 mb-2 inline-flex w-fit items-center gap-1.5 rounded-lg px-1 py-1 text-[14px] font-medium text-secondary transition-colors hover:bg-surface-container hover:text-primary"
            >
              <span aria-hidden="true" className="material-symbols-outlined block text-[18px] leading-none">
                arrow_back
              </span>
              Back to dashboard
            </Link>
            <h1 className="text-[32px] font-semibold leading-[40px] tracking-[-0.01em] text-on-surface md:text-[40px] md:leading-[48px] md:tracking-[-0.02em]">
              {listing.title}
            </h1>

            <div className="mt-2 flex items-center gap-4">
              <span className="text-[24px] font-semibold leading-[32px] text-primary">
                {listing.formattedPrice}
              </span>
              {listing.isNegotiable ? (
                <span className="rounded-full border border-outline-variant/30 bg-tertiary-fixed px-2 py-1 text-[12px] font-medium leading-4 text-on-tertiary-fixed-variant">
                  Negotiable
                </span>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] leading-5 text-on-surface-variant">
              <div className="flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px] leading-none"
                >
                  location_on
                </span>
                <span>{listing.campusName}</span>
              </div>
              <span className="text-outline-variant">•</span>
              <span>{listing.postedRelativeSentence}</span>
              <span className="text-outline-variant">•</span>
              <div className="flex items-center gap-1">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[16px] leading-none"
                >
                  visibility
                </span>
                <span>{listing.viewCountLabel}</span>
              </div>
            </div>
          </div>

          <hr className="border-outline-variant/30" />

          <div className="flex flex-col gap-4">
            <h2 className="text-[14px] font-medium leading-4 tracking-[0.05em] text-on-surface">
              Description
            </h2>
            <div className="space-y-2 text-[16px] leading-6 text-on-surface-variant">
              {listing.descriptionParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <button
              type="button"
              className="mt-2 w-fit text-left text-[12px] font-medium leading-4 text-primary hover:underline"
            >
              Read more
            </button>
          </div>

          <hr className="border-outline-variant/30" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <h3 className="text-[14px] font-medium leading-4 tracking-[0.05em] text-on-surface">
                Condition
              </h3>
              <span className="text-[16px] leading-6 text-on-surface-variant">
                {listing.conditionLabel}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-[14px] font-medium leading-4 tracking-[0.05em] text-on-surface">
                Category
              </h3>
              <div className="flex items-center gap-1 text-[16px] leading-6 text-on-surface-variant">
                <Link className="transition-colors hover:text-primary" href={listing.categoryHref}>
                  {listing.categoryLabel}
                </Link>
                {listing.subcategoryLabel ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[16px] leading-none"
                    >
                      chevron_right
                    </span>
                    <Link
                      className="font-medium text-primary hover:underline"
                      href={listing.categoryHref}
                    >
                      {listing.subcategoryLabel}
                    </Link>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          <hr className="border-outline-variant/30" />

          <div className="flex flex-col gap-4">
            <h2 className="text-[14px] font-medium leading-4 tracking-[0.05em] text-on-surface">
              Seller
            </h2>
            <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-outline-variant/20 bg-surface p-6 shadow-[0px_4px_12px_rgba(74,93,35,0.08)] sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                {listing.owner.avatarSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={listing.owner.avatarAlt}
                    className="h-12 w-12 rounded-full object-cover shadow-sm"
                    src={listing.owner.avatarSrc}
                  />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-low text-base font-semibold text-primary shadow-sm">
                    {listing.owner.initials}
                  </span>
                )}
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium leading-4 tracking-[0.05em] text-on-surface">
                    {listing.owner.name}
                  </span>
                  <span className="text-[14px] leading-5 text-on-surface-variant">
                    {listing.owner.yearAndCourseLabel}
                  </span>
                  <span className="mt-1 text-[12px] font-medium leading-4 text-secondary">
                    {listing.owner.lastActiveLabel}
                  </span>
                </div>
              </div>
              <Link
                href={listing.owner.href}
                className="w-full rounded-lg border border-primary bg-surface px-4 py-2 text-center text-[12px] font-semibold leading-4 text-primary transition-colors hover:bg-primary-container hover:text-on-primary-container sm:w-auto"
              >
                View Profile
              </Link>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 z-40 w-full border-t border-outline-variant/30 bg-surface p-6 md:static md:mt-6 md:border-t-0 md:bg-transparent md:p-0">
            <Link
              href="/messages"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 text-[14px] font-semibold leading-4 tracking-[0.05em] text-on-primary shadow-[0px_4px_12px_rgba(74,93,35,0.2)] transition-colors hover:bg-on-primary-fixed-variant"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                chat
              </span>
              Chat with Seller
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter className="mt-auto" />
    </div>
  );
}
