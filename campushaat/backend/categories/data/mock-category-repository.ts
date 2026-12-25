import type { CategoryRepository } from "./category-repository";
import type { Category, CategoryId } from "../models/category";
import { mockCategories } from "./mock-categories";

/**
 * MockCategoryRepository — reads categories from the static
 * development dataset. The only file in the categories slice that
 * imports `mock-categories.ts`; every other layer receives
 * `Category` objects through this contract.
 */
export class MockCategoryRepository implements CategoryRepository {
  constructor(
    private readonly categories: readonly Category[] = mockCategories,
  ) {}

  async getCategories(): Promise<readonly Category[]> {
    return [...this.categories].sort((a, b) => a.order - b.order);
  }

  async getCategoryById(id: CategoryId): Promise<Category | null> {
    return this.categories.find((c) => c.id === id) ?? null;
  }
}

export const mockCategoryRepository = new MockCategoryRepository();
