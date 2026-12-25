import type { Listing, ListingId, ListingStatus } from "../models/listing";
import type { CategoryId } from "../../categories/models/category";
import type { ConditionId } from "../../conditions/models/condition";
import type { CampusId } from "../../campuses/models/campus";
import type { UserId } from "../../users/models/user";

/**
 * ListingQuery — the filter set the marketplace screens need.
 *
 * Every field is optional; omitting one means "no constraint".
 * Fields combine with AND. The shape is deliberately declarative
 * (plain ids and a search string) rather than expressing anything
 * about how a backend executes it — no SQL fragments, no query
 * builders, no Supabase filter objects. A Supabase implementation
 * translates these into `.eq()` / `.ilike()` calls; the mock
 * implementation translates them into array predicates.
 */
export interface ListingQuery {
  categoryId?: CategoryId;
  condition?: ConditionId;
  campusId?: CampusId;
  status?: ListingStatus;
  sellerId?: UserId;
  /** Case-insensitive match against title and description. */
  search?: string;
  /** Saved-by-viewer filter, used by the Saved screen. */
  isSaved?: boolean;
}

/**
 * ListingRepository — interface for fetching listings.
 *
 * Implementations must be safe to call from server components and
 * from client components alike, and must return listings whose
 * `owner` is the fully resolved `User` domain model.
 *
 * The contract speaks only in domain objects and Promises, so the
 * data source can change without touching mappers, view models, or
 * UI.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-listing-repository.ts` in this directory,
 *      implementing this exact interface — translating
 *      `ListingQuery` into `.eq()` / `.ilike()` and selecting the
 *      owner via a foreign-key join so `owner` arrives populated.
 *   2. Swap the export consumers resolve, OR compose via a thin
 *      module that picks at runtime.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface ListingRepository {
  /** Returns listings matching `query`, newest first. */
  getListings(query?: ListingQuery): Promise<readonly Listing[]>;
  /** Returns a single listing by id, or null if not found. */
  getListingById(id: ListingId): Promise<Listing | null>;
}
