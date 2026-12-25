import type { ConditionRepository } from "./condition-repository";
import type { Condition, ConditionId } from "../models/condition";
import { mockConditions } from "./mock-conditions";

/**
 * MockConditionRepository — reads conditions from the static
 * development dataset. The only file in the conditions slice
 * that imports `mock-conditions.ts`; every other layer receives
 * `Condition` objects through this contract.
 */
export class MockConditionRepository implements ConditionRepository {
  constructor(
    private readonly conditions: readonly Condition[] = mockConditions,
  ) {}

  async getConditions(): Promise<readonly Condition[]> {
    return [...this.conditions].sort((a, b) => a.order - b.order);
  }

  async getConditionById(id: ConditionId): Promise<Condition | null> {
    return this.conditions.find((c) => c.id === id) ?? null;
  }
}

export const mockConditionRepository = new MockConditionRepository();
