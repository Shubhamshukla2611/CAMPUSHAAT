import type { Campus, CampusId } from "../models/campus";

/**
 * CampusRepository — interface for fetching the campus list.
 *
 * Implementations must be safe to call from server components
 * and from client components alike. The repository contract is
 * the only seam where data source changes; UI never imports an
 * implementation directly.
 *
 * In the verified-email flow the campus set is small and static
 * in practice, but the contract still returns `Promise` so the
 * future Supabase implementation can swap in without touching
 * consumers.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-campus-repository.ts` in this same
 *      directory, implementing this exact interface.
 *   2. Swap the export below for the Supabase implementation, OR
 *      compose via a thin module that picks at runtime.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface CampusRepository {
  /** Returns the canonical campus list, ordered for display. */
  getCampuses(): Promise<readonly Campus[]>;
  /** Returns a single campus by id, or null if not found. */
  getCampusById(id: CampusId): Promise<Campus | null>;
}
