import type { Category, CategoryId } from "../models/category";

/**
 * CategoryRepository — interface for fetching the category list.
 *
 * Implementations must be safe to call from server components
 * and from client components alike. The repository contract is
 * the only seam where data source changes; UI never imports an
 * implementation directly.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-category-repository.ts` in this same
 *      directory, implementing this exact interface.
 *   2. Swap the export below for the Supabase implementation, OR
 *      compose via a thin module that picks at runtime.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface CategoryRepository {
  /** Returns the canonical category list, ordered for display. */
  getCategories(): Promise<readonly Category[]>;
  /** Returns a single category by id, or null if not found. */
  getCategoryById(id: CategoryId): Promise<Category | null>;
}
