/**
 * Category — listing category domain model.
 *
 * Exactly the 8 categories the finalized Stitch screens present:
 * the "CampusHaat User Dashboard" category rail is the complete
 * enumeration (Books & Notes, Electronics, Furniture, Cycles,
 * Clothing, Sports, Stationery, Others), and the subsets appearing
 * on "Product Details" (Electronics / Books / Furniture) and
 * "Create New Listing" (Electronics / Furniture / Clothing) are
 * drawn from it. This list is fixed.
 *
 * `id` is the stable database-shaped identifier used everywhere
 * outside the UI. `slug` is the URL-friendly projection (used by
 * filters and routing). The UI receives the display label, the
 * Material Symbols glyph and the dashboard emoji through the
 * view-model mapper so visible presentation can evolve without
 * touching the domain layer.
 */
export type CategoryId =
  | "books"
  | "electronics"
  | "furniture"
  | "cycles"
  | "clothing"
  | "sports"
  | "stationery"
  | "others";

export interface Category {
  /** Stable identifier. */
  id: CategoryId;
  /** URL/filter slug, kebab-case. */
  slug: string;
  /** Sort order within a category list (0-indexed). */
  order: number;
}
