import type { Listing, ListingId, ListingStatus } from "../models/listing";
import type { CategoryId } from "../../categories/models/category";
import type { ConditionId } from "../../conditions/models/condition";
import type { CampusId } from "../../campuses/models/campus";
import type { CategoryViewModel } from "../../categories/mappers/category-to-view-model";
import type { ConditionViewModel } from "../../conditions/mappers/condition-to-view-model";
import type { CampusViewModel } from "../../campuses/mappers/campus-to-view-model";
import {
  toUserProfileViewModel,
  toUserSummaryViewModel,
  type UserProfileViewModel,
  type UserSummaryViewModel,
} from "../../users/mappers/user-to-view-model";

/**
 * Listing view models — presentation-ready projections of a
 * `Listing`.
 *
 * Every mapper here is pure: no React, no JSX, no UI imports, no
 * repository access, no `Date.now()`. Labels for category,
 * condition and campus are not re-derived — they are read from the
 * already-mapped view models of those features, passed in through
 * `ListingViewContext`, so display copy stays owned by the feature
 * that defines it.
 *
 * Components receive these shapes and render them directly; no
 * presentational component is handed a raw domain `Listing`.
 */
export interface ListingViewContext {
  categoriesById: ReadonlyMap<CategoryId, CategoryViewModel>;
  conditionsById: ReadonlyMap<ConditionId, ConditionViewModel>;
  campusesById: ReadonlyMap<CampusId, CampusViewModel>;
}

/**
 * Pill tone for a listing status. These are the tone *names* the
 * `Pill` primitive accepts, expressed as a local union so mappers
 * stay free of UI imports.
 */
export type ListingStatusTone = "primary" | "inverse" | "muted";

export interface ListingImageViewModel {
  id: string;
  url: string;
  alt: string;
}

/** Marketplace grid card. */
export interface ListingCardViewModel {
  id: ListingId;
  href: string;
  title: string;
  /** Short qualifier under the title, e.g. "Stewart 8th Ed.". */
  subtitle: string | null;
  /** e.g. "₹2,200". */
  formattedPrice: string;
  /** First image, or null when the listing has none. */
  imageUrl: string | null;
  imageAlt: string;
  /** UPPERCASE overlay pill, e.g. "LIKE NEW". */
  conditionPillLabel: string;
  categoryLabel: string;
  categoryHref: string;
  campusName: string;
  owner: UserSummaryViewModel;
  isSaved: boolean;
  /** Accessible label for the save/heart control. */
  saveActionLabel: string;
  isSold: boolean;
  /** e.g. "2h ago", derived from `createdAt`. */
  postedRelativeLabel: string;
}

/** Listing detail page. */
export interface ListingDetailViewModel extends ListingCardViewModel {
  description: string;
  /** `description` split on newlines, one entry per rendered <p>. */
  descriptionParagraphs: readonly string[];
  images: readonly ListingImageViewModel[];
  /** Title-case condition, e.g. "Like New". */
  conditionLabel: string;
  /** Detail shows the seller's stats, so the richer profile shape. */
  owner: UserProfileViewModel;
  /** e.g. "24 Aug 2026". */
  postedAtLabel: string;
  /** e.g. "Posted 2 hours ago". */
  postedRelativeSentence: string;
  statusLabel: string;
  isNegotiable: boolean;
  /** e.g. "45 views". */
  viewCountLabel: string;
  /** e.g. "1/4" — the gallery counter overlaid on the main image. */
  imageCountLabel: string;
  /** Breadcrumb leaf under the category, e.g. "Laptops". */
  subcategoryLabel: string | null;
}

/** "My listings" management card, owner's own view. */
export interface OwnerListingCardViewModel {
  id: ListingId;
  href: string;
  title: string;
  subtitle: string | null;
  formattedPrice: string;
  imageUrl: string | null;
  imageAlt: string;
  statusLabel: string;
  statusTone: ListingStatusTone;
  isActive: boolean;
  isSold: boolean;
  postedAtLabel: string;
}

/** Saved-items screen card. */
export interface SavedListingCardViewModel extends ListingCardViewModel {
  /** Accessible label for the un-save control. */
  removeActionLabel: string;
}

/** Post/edit-listing form initial values. */
export interface ListingFormViewModel {
  /** null when creating rather than editing. */
  id: ListingId | null;
  title: string;
  subtitle: string;
  description: string;
  /** Raw numeric string for a controlled input, e.g. "2200". */
  priceInput: string;
  categoryId: CategoryId;
  conditionId: ConditionId;
  images: readonly ListingImageViewModel[];
  isEditing: boolean;
  submitLabel: string;
}

/** Live preview rendered beside the post-listing form. */
export interface ListingPreviewViewModel {
  title: string;
  subtitle: string | null;
  formattedPrice: string;
  imageUrl: string | null;
  imageAlt: string;
  conditionPillLabel: string;
  categoryLabel: string;
  campusName: string;
}

/** The marketplace feed as a whole. */
export interface ListingsFeedViewModel {
  items: readonly ListingCardViewModel[];
  totalCount: number;
  /** e.g. "6 listings". */
  resultCountLabel: string;
  isEmpty: boolean;
  emptyTitle: string;
  emptyBody: string;
}

const priceFormatter = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 0,
  style: "currency",
});

const countFormatter = new Intl.NumberFormat("en-IN");

// Fixed locale + UTC so server and client render identical text.
const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

const statusLabels: Record<ListingStatus, string> = {
  active: "Active",
  sold: "Sold",
  archived: "Archived",
};

const statusTones: Record<ListingStatus, ListingStatusTone> = {
  active: "primary",
  sold: "inverse",
  archived: "muted",
};

function formatPostedAt(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}

/** "2h ago" / "3d ago" style recency label for the marketplace grid. */
function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.round(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

/** "2 hours ago" / "3 days ago" — the detail page's long form. */
function formatRelativeSentence(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.max(0, Math.round(diffMs / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

function toImageViewModels(
  listing: Listing,
): readonly ListingImageViewModel[] {
  return listing.images.map((image) => ({
    id: image.id,
    url: image.url,
    alt: listing.title,
  }));
}

/**
 * Resolves a listing's category / condition / campus view models,
 * failing loudly rather than rendering a card with blank labels.
 */
function resolveTaxonomy(listing: Listing, context: ListingViewContext) {
  const category = context.categoriesById.get(listing.categoryId);
  const condition = context.conditionsById.get(listing.conditionId);
  const campus = context.campusesById.get(listing.campusId);

  if (!category || !condition || !campus) {
    throw new Error(
      `Listing ${listing.id} references unknown taxonomy ` +
        `(category=${listing.categoryId}, condition=${listing.conditionId}, campus=${listing.campusId})`,
    );
  }

  return { category, condition, campus };
}

export function toListingCardViewModel(
  listing: Listing,
  context: ListingViewContext,
): ListingCardViewModel {
  const { category, condition, campus } = resolveTaxonomy(listing, context);

  return {
    id: listing.id,
    href: `/listings/${listing.id}`,
    title: listing.title,
    subtitle: listing.subtitle,
    formattedPrice: priceFormatter.format(listing.price),
    imageUrl: listing.images[0]?.url ?? null,
    imageAlt: listing.title,
    conditionPillLabel: condition.pillLabel,
    categoryLabel: category.label,
    categoryHref: category.href,
    campusName: campus.name,
    owner: toUserSummaryViewModel(listing.owner, campus),
    isSaved: listing.isSaved,
    saveActionLabel: listing.isSaved
      ? `Remove ${listing.title} from saved items`
      : `Save ${listing.title}`,
    isSold: listing.status === "sold",
    postedRelativeLabel: formatRelativeTime(listing.createdAt),
  };
}

export function toListingDetailViewModel(
  listing: Listing,
  context: ListingViewContext,
): ListingDetailViewModel {
  const card = toListingCardViewModel(listing, context);
  const { condition, campus } = resolveTaxonomy(listing, context);

  const images = toImageViewModels(listing);

  return {
    ...card,
    description: listing.description,
    descriptionParagraphs: listing.description
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    images,
    conditionLabel: condition.label,
    owner: toUserProfileViewModel(listing.owner, campus),
    postedAtLabel: formatPostedAt(listing.createdAt),
    postedRelativeSentence: `Posted ${formatRelativeSentence(listing.createdAt)}`,
    statusLabel: statusLabels[listing.status],
    isNegotiable: listing.isNegotiable,
    viewCountLabel: `${countFormatter.format(listing.viewCount)} views`,
    imageCountLabel: `1/${images.length}`,
    subcategoryLabel: listing.subcategoryLabel,
  };
}

export function toOwnerListingCardViewModel(
  listing: Listing,
): OwnerListingCardViewModel {
  return {
    id: listing.id,
    href: `/listings/${listing.id}`,
    title: listing.title,
    subtitle: listing.subtitle,
    formattedPrice: priceFormatter.format(listing.price),
    imageUrl: listing.images[0]?.url ?? null,
    imageAlt: listing.title,
    statusLabel: statusLabels[listing.status],
    statusTone: statusTones[listing.status],
    isActive: listing.status === "active",
    isSold: listing.status === "sold",
    postedAtLabel: formatPostedAt(listing.createdAt),
  };
}

export function toSavedListingCardViewModel(
  listing: Listing,
  context: ListingViewContext,
): SavedListingCardViewModel {
  return {
    ...toListingCardViewModel(listing, context),
    removeActionLabel: `Remove ${listing.title} from saved items`,
  };
}

export function toListingFormViewModel(
  listing: Listing | null,
  defaults: { categoryId: CategoryId; conditionId: ConditionId },
): ListingFormViewModel {
  if (!listing) {
    return {
      id: null,
      title: "",
      subtitle: "",
      description: "",
      priceInput: "",
      categoryId: defaults.categoryId,
      conditionId: defaults.conditionId,
      images: [],
      isEditing: false,
      submitLabel: "Publish Listing",
    };
  }

  return {
    id: listing.id,
    title: listing.title,
    subtitle: listing.subtitle ?? "",
    description: listing.description,
    priceInput: String(listing.price),
    categoryId: listing.categoryId,
    conditionId: listing.conditionId,
    images: toImageViewModels(listing),
    isEditing: true,
    submitLabel: "Save Changes",
  };
}

export function toListingPreviewViewModel(
  listing: Listing,
  context: ListingViewContext,
): ListingPreviewViewModel {
  const card = toListingCardViewModel(listing, context);
  return {
    title: card.title,
    subtitle: card.subtitle,
    formattedPrice: card.formattedPrice,
    imageUrl: card.imageUrl,
    imageAlt: card.imageAlt,
    conditionPillLabel: card.conditionPillLabel,
    categoryLabel: card.categoryLabel,
    campusName: card.campusName,
  };
}

export function toListingCardViewModels(
  listings: readonly Listing[],
  context: ListingViewContext,
): readonly ListingCardViewModel[] {
  return listings.map((listing) => toListingCardViewModel(listing, context));
}

export function toListingsFeedViewModel(
  listings: readonly Listing[],
  context: ListingViewContext,
): ListingsFeedViewModel {
  const items = toListingCardViewModels(listings, context);
  return {
    items,
    totalCount: items.length,
    resultCountLabel: `${items.length} ${items.length === 1 ? "listing" : "listings"}`,
    isEmpty: items.length === 0,
    emptyTitle: "No listings match your filters",
    emptyBody: "Try widening your filters or check back later.",
  };
}
