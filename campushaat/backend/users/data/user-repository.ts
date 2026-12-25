import type { User, UserId } from "../models/user";

/**
 * UserRepository — interface for fetching users.
 *
 * Implementations must be safe to call from server components and
 * from client components alike. The repository contract is the
 * only seam where the data source changes; UI never imports an
 * implementation directly.
 *
 * The contract is deliberately source-agnostic: it speaks only in
 * domain `User` objects and returns Promises, so a network-backed
 * implementation swaps in without touching consumers. Nothing here
 * references Supabase types, sessions, or query builders.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-user-repository.ts` in this same directory,
 *      implementing this exact interface.
 *   2. Swap the export consumers use for the Supabase
 *      implementation, OR compose via a thin module that picks at
 *      runtime.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface UserRepository {
  /** Returns all known users. */
  getUsers(): Promise<readonly User[]>;
  /** Returns a single user by id, or null if not found. */
  getUserById(id: UserId): Promise<User | null>;
  /**
   * Returns the signed-in student, or null when nobody is signed
   * in. Every authenticated screen (Dashboard, Profile, Create
   * Listing, Messaging) resolves the viewer through this method
   * rather than importing a fixed record, so a Supabase
   * implementation can read the session here and nothing above
   * this layer changes.
   */
  getCurrentUser(): Promise<User | null>;
}
