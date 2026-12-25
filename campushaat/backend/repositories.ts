import { mockCampusRepository } from "./campuses/data/mock-campus-repository";
import { mockCategoryRepository } from "./categories/data/mock-category-repository";
import { mockConditionRepository } from "./conditions/data/mock-condition-repository";
import { mockConversationRepository } from "./conversations/data/mock-conversation-repository";
import { mockListingRepository } from "./listings/data/mock-listing-repository";
import { mockUserRepository } from "./users/data/mock-user-repository";

/**
 * Composition root for the current data source.
 *
 * Routes and server-side loaders depend on these repository contracts
 * through one module. Replacing the mock implementations with database
 * implementations later therefore does not require changing UI routes.
 */
export const repositories = {
  campuses: mockCampusRepository,
  categories: mockCategoryRepository,
  conditions: mockConditionRepository,
  conversations: mockConversationRepository,
  listings: mockListingRepository,
  users: mockUserRepository,
} as const;