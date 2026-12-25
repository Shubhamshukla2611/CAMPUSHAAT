import type { CampusRepository } from "./campus-repository";
import type { Campus, CampusId } from "../models/campus";
import { mockCampuses } from "./mock-campuses";

/**
 * MockCampusRepository — reads campuses from the static
 * development dataset. The only file in the campuses slice that
 * imports `mock-campuses.ts`; every other layer receives
 * `Campus` objects through this contract.
 */
export class MockCampusRepository implements CampusRepository {
  constructor(
    private readonly campuses: readonly Campus[] = mockCampuses,
  ) {}

  async getCampuses(): Promise<readonly Campus[]> {
    return [...this.campuses].sort((a, b) => a.order - b.order);
  }

  async getCampusById(id: CampusId): Promise<Campus | null> {
    return this.campuses.find((c) => c.id === id) ?? null;
  }
}

export const mockCampusRepository = new MockCampusRepository();
