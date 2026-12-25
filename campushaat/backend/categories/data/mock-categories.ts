import type { Category } from "../models/category";

/**
 * Mock Category records. Static / development-only.
 *
 * This file is the ONLY place the category data set is declared.
 * All other layers (repository, mapper, view-model, UI) receive
 * category objects through the typed repository contract.
 *
 * Order matches the left-to-right order of the category rail on the
 * finalized "CampusHaat User Dashboard" screen.
 */
export const mockCategories: readonly Category[] = [
  { id: "books", slug: "books", order: 0 },
  { id: "electronics", slug: "electronics", order: 1 },
  { id: "furniture", slug: "furniture", order: 2 },
  { id: "cycles", slug: "cycles", order: 3 },
  { id: "clothing", slug: "clothing", order: 4 },
  { id: "sports", slug: "sports", order: 5 },
  { id: "stationery", slug: "stationery", order: 6 },
  { id: "others", slug: "others", order: 7 },
];
