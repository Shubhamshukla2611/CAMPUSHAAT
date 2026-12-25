import type { Category, CategoryId } from "../models/category";

/**
 * CategoryViewModel — display-shaped projection of a Category.
 *
 * Holds everything a UI element needs without leaking the domain
 * shape: `id`, visible `label`, URL `href`, the Material Symbols
 * `icon` name (filled/outlined is controlled by the consuming
 * component) and the `emoji` glyph the "User Dashboard" category
 * rail renders inside its rounded tiles. `shortLabel` is the
 * compact form the Product Details top nav uses ("Books" rather
 * than "Books & Notes").
 *
 * `isPrimary` flags the categories that carry their own top-level
 * navigation entry, leaving Others as a trailing, visually
 * de-emphasized chip on the marketplace filter strip.
 */
export interface CategoryViewModel {
  id: CategoryId;
  label: string;
  shortLabel: string;
  href: string;
  icon: string;
  /** Emoji rendered by the dashboard category rail. */
  emoji: string;
  /** True for every category except Others. */
  isPrimary: boolean;
}

const labels: Record<CategoryId, string> = {
  books: "Books & Notes",
  electronics: "Electronics",
  furniture: "Furniture",
  cycles: "Cycles",
  clothing: "Clothing",
  sports: "Sports",
  stationery: "Stationery",
  others: "Others",
};

const shortLabels: Record<CategoryId, string> = {
  books: "Books",
  electronics: "Electronics",
  furniture: "Furniture",
  cycles: "Cycles",
  clothing: "Clothing",
  sports: "Sports",
  stationery: "Stationery",
  others: "Others",
};

const icons: Record<CategoryId, string> = {
  books: "menu_book",
  electronics: "devices",
  furniture: "chair",
  cycles: "pedal_bike",
  clothing: "checkroom",
  sports: "sports_soccer",
  stationery: "edit",
  others: "category",
};

const emojis: Record<CategoryId, string> = {
  books: "📚",
  electronics: "💻",
  furniture: "🪑",
  cycles: "🚲",
  clothing: "👕",
  sports: "⚽",
  stationery: "✏️",
  others: "📦",
};

export function toCategoryViewModel(category: Category): CategoryViewModel {
  return {
    id: category.id,
    label: labels[category.id],
    shortLabel: shortLabels[category.id],
    /* Categories point at the dashboard, which is where browsing now
       lives. They previously pointed at `/marketplace/<slug>` — a route
       that never existed even while `/marketplace` did, so every
       category link was a 404. Per-category filtering is not
       implemented, so no slug is carried in the URL rather than
       carrying one the destination would silently ignore. */
    href: "/dashboard",
    icon: icons[category.id],
    emoji: emojis[category.id],
    isPrimary: category.id !== "others",
  };
}

export function toCategoryViewModels(
  categories: readonly Category[],
): readonly CategoryViewModel[] {
  return categories.map(toCategoryViewModel);
}
