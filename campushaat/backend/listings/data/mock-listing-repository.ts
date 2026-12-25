import type { ListingQuery, ListingRepository } from "./listing-repository";
import type { Listing, ListingId } from "../models/listing";
import type { User } from "../../users/models/user";
import type { UserRepository } from "../../users/data/user-repository";
import { mockUserRepository } from "../../users/data/mock-user-repository";
import { mockListings, type MockListingRecord } from "./mock-listings";

/**
 * MockListingRepository — reads listings from the static
 * development dataset. The only file in the listings slice that
 * imports `mock-listings.ts`; every other layer receives `Listing`
 * objects through this contract.
 *
 * Rows carry an `ownerId` foreign key, so this repository performs
 * the owner join itself — resolving each row against the
 * `UserRepository` and returning listings whose `owner` is the full
 * `User` domain model. A Supabase implementation does the same work
 * with a select join; consumers cannot tell the difference.
 *
 * A row whose owner cannot be resolved is dropped rather than
 * surfaced with a placeholder seller, so `Listing.owner` is never
 * partially populated.
 */
export class MockListingRepository implements ListingRepository {
  constructor(
    private readonly records: readonly MockListingRecord[] = mockListings,
    private readonly users: UserRepository = mockUserRepository,
  ) {}

  async getListings(query: ListingQuery = {}): Promise<readonly Listing[]> {
    const owners = await this.ownersById();
    return this.records
      .filter((record) => matches(record, query))
      .flatMap((record) => {
        const listing = hydrate(record, owners);
        return listing ? [listing] : [];
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getListingById(id: ListingId): Promise<Listing | null> {
    const record = this.records.find((r) => r.id === id);
    if (!record) return null;
    return hydrate(record, await this.ownersById());
  }

  private async ownersById(): Promise<ReadonlyMap<string, User>> {
    const users = await this.users.getUsers();
    return new Map(users.map((user) => [user.id, user] as const));
  }
}

/** Joins a row to its owner, yielding the full domain `Listing`. */
function hydrate(
  record: MockListingRecord,
  owners: ReadonlyMap<string, User>,
): Listing | null {
  const { ownerId, ...rest } = record;
  const owner = owners.get(ownerId);
  return owner ? { ...rest, owner } : null;
}

/** Applies every constraint present on the query (AND semantics). */
function matches(record: MockListingRecord, query: ListingQuery): boolean {
  if (query.categoryId && record.categoryId !== query.categoryId) return false;
  if (query.condition && record.conditionId !== query.condition) return false;
  if (query.campusId && record.campusId !== query.campusId) return false;
  if (query.status && record.status !== query.status) return false;
  if (query.sellerId && record.ownerId !== query.sellerId) return false;
  if (query.isSaved !== undefined && record.isSaved !== query.isSaved) {
    return false;
  }
  if (query.search) {
    const needle = query.search.trim().toLowerCase();
    if (needle) {
      const haystack =
        `${record.title} ${record.description}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
  }
  return true;
}

export const mockListingRepository = new MockListingRepository();
