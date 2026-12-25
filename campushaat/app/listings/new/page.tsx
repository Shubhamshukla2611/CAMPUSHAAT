import type { Metadata } from "next";
import { CreateListingView } from "@/components/listings/create-listing-view";
import { repositories } from "@/backend/repositories";
import { toCategoryViewModels } from "@/backend/categories/mappers/category-to-view-model";
import { toConditionViewModels } from "@/backend/conditions/mappers/condition-to-view-model";
import { toListingFormViewModel } from "@/backend/listings/mappers/listing-to-view-model";

export const metadata: Metadata = {
  title: "Create New Listing | CampusHaat",
  description: "Fill in the details to list your item for sale.",
};

/**
 * Create listing ("/listings/new") — the post-an-item form.
 *
 * Stitch: "CampusHaat - Create New Listing (Full Desktop)",
 * projects/7622826422898736329/screens/3e3350a50b324f778287943d3534c7b3
 * (resolved by title from a live `list_screens` call).
 *
 * A Server Component data loader only: it reads the canonical
 * category and condition taxonomies through their repositories and
 * builds the blank form through `toListingFormViewModel(null, …)`,
 * so the option lists and the submit label are owned by the data and
 * mapper layers rather than typed into the component.
 *
 * No write path is wired up: `ListingRepository` is read-only, and
 * the Stitch export submits nowhere.
 */
export default async function CreateListing() {
  const [categories, conditions] = await Promise.all([
    repositories.categories.getCategories(),
    repositories.conditions.getConditions(),
  ]);

  const categoryViewModels = toCategoryViewModels(categories);
  const conditionViewModels = toConditionViewModels(conditions);

  const firstCategory = categoryViewModels[0];
  const firstCondition = conditionViewModels[0];
  if (!firstCategory || !firstCondition) {
    throw new Error("Category and condition taxonomies must not be empty.");
  }

  const form = toListingFormViewModel(null, {
    categoryId: firstCategory.id,
    conditionId: firstCondition.id,
  });

  return (
    <CreateListingView
      form={form}
      categories={categoryViewModels}
      conditions={conditionViewModels}
    />
  );
}
