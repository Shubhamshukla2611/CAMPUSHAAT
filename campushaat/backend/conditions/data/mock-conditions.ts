import type { Condition } from "../models/condition";

/**
 * Mock Condition records. Static / development-only.
 *
 * This file is the ONLY place the condition data set is declared.
 * Every other layer receives Condition objects through the typed
 * repository contract.
 */
export const mockConditions: readonly Condition[] = [
  { id: "new", order: 0 },
  { id: "like-new", order: 1 },
  { id: "gently-used", order: 2 },
  { id: "very-good", order: 3 },
  { id: "good", order: 4 },
];
