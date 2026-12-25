import type { CategoryId } from "../../categories/models/category";
import type { ConditionId } from "../../conditions/models/condition";
import type { CampusId } from "../../campuses/models/campus";
import type { User } from "../../users/models/user";

/**
 * Listing — marketplace item domain model.
 *
 * Taxonomy is NOT redeclared here. `categoryId`, `conditionId` and
 * `campusId` reference the canonical Category / Condition / Campus
 * domain models from the earlier steps, and `owner` is the full
 * `User` domain model — never a reduced `{ id, name }` reference.
 * That means a listing always carries its seller's avatar, campus,
 * verification state and stats without a second lookup.
 *
 * Fields are limited to what the finalized Stitch screens use:
 *
 *   - `title` / `subtitle` /
 *     `description` / `price` / `images`
 *                    marketplace card, detail page, post-listing
 *                    form and its live preview.
 *   - `conditionId`  the image-overlay condition pill.
 *   - `categoryId`   the category filter strip and card metadata.
 *   - `campusId`     the campus badge beside a listing.
 *   - `status`       Active / Sold / Archived on the owner's
 *                    "my listings" management cards.
 *   - `isSaved`      the heart/save affordance and the Saved screen.
 *   - `createdAt` /
 *     `updatedAt`    "posted" metadata and recency sorting.
 *   - `isNegotiable`,
 *     `viewCount`,
 *     `subcategoryLabel`
 *                    the detail page's Negotiable chip, view
 *                    counter and category breadcrumb leaf.
 */
export type ListingId = string;

export type ListingStatus = "active" | "sold" | "archived";

export interface ListingImage {
  id: string;
  url: string;
}

export interface Listing {
  /** Stable identifier. */
  id: ListingId;
  title: string;
  /**
   * Short qualifier rendered under the title on the dashboard
   * grid cards, e.g. "Stewart 8th Ed." or "(8/128GB)". `null` when
   * the card shows the title alone.
   */
  subtitle: string | null;
  description: string;
  /** Whole rupees (INR). Formatted for display by the mappers. */
  price: number;
  images: readonly ListingImage[];
  /** Canonical category — see `categories/models/category.ts`. */
  categoryId: CategoryId;
  /** Canonical condition — see `conditions/models/condition.ts`. */
  conditionId: ConditionId;
  /** Canonical campus — see `campuses/models/campus.ts`. */
  campusId: CampusId;
  /** The full seller, not a reduced reference. */
  owner: User;
  /** ISO-8601 timestamp. */
  createdAt: string;
  /** ISO-8601 timestamp. */
  updatedAt: string;
  status: ListingStatus;
  /** Saved/hearted by the current viewer. */
  isSaved: boolean;
  /** Drives the "Negotiable" chip beside the detail-page price. */
  isNegotiable: boolean;
  /** Detail-page "45 views" figure. */
  viewCount: number;
  /**
   * Leaf of the detail page's "Electronics › Laptops" category
   * breadcrumb. `null` when the listing sits directly in its
   * category with no leaf below it.
   */
  subcategoryLabel: string | null;
}
