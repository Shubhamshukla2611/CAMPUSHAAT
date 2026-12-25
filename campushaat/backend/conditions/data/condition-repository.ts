import type { Condition, ConditionId } from "../models/condition";

/**
 * ConditionRepository — interface for fetching the condition list.
 *
 * Implementations must be safe to call from server components
 * and from client components alike. The repository contract is
 * the only seam where data source changes; UI never imports an
 * implementation directly.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-condition-repository.ts` in this same
 *      directory, implementing this exact interface.
 *   2. Swap the export below for the Supabase implementation.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface ConditionRepository {
  /** Returns the canonical condition list, ordered for display. */
  getConditions(): Promise<readonly Condition[]>;
  /** Returns a single condition by id, or null if not found. */
  getConditionById(id: ConditionId): Promise<Condition | null>;
}
