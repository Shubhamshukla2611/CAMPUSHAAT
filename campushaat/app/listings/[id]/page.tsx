import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingDetailView } from "@/components/listings/listing-detail-view";
import { repositories } from "@/backend/repositories";
import { toCampusViewModels } from "@/backend/campuses/mappers/campus-to-view-model";
import { toCategoryViewModels } from "@/backend/categories/mappers/category-to-view-model";
import { toConditionViewModels } from "@/backend/conditions/mappers/condition-to-view-model";
import { toListingDetailViewModel } from "@/backend/listings/mappers/listing-to-view-model";

type Params = { id: string };

/** The Stitch top nav carries three category links. */
const NAV_CATEGORY_COUNT = 3;

/**
 * The nav's first link is the active one, and in the Stitch export
 * that is the category the listing itself belongs to (Electronics,
 * for the MacBook the screen was drawn around). Ordering the strip
 * that way reproduces the export exactly and stays correct for any
 * other listing.
 */
function toNavCategories<T extends { id: string; isPrimary: boolean }>(
  categories: readonly T[],
  activeId: string,
): readonly T[] {
  const active = categories.find((category) => category.id === activeId);
  const rest = categories.filter(
    (category) => category.isPrimary && category.id !== activeId,
  );
  return [...(active ? [active] : []), ...rest].slice(0, NAV_CATEGORY_COUNT);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const listing = await repositories.listings.getListingById(id);
  return {
    title: listing
      ? `CampusHaat - ${listing.title}`
      : "Listing not found | CampusHaat",
  };
}

/**
 * Listing detail ("/listings/[id]") — the product page.
 *
 * Stitch: "CampusHaat - Product Details (Full Desktop)",
 * projects/7622826422898736329/screens/28183248dcb54218b74d551bd228709a.
 *
 * A Server Component data loader only: it fetches one listing by id
 * through `ListingRepository.getListingById`, resolves the taxonomy
 * and campus view models the detail mapper needs, and hands
 * `ListingDetailView` a single `ListingDetailViewModel`. Because the
 * repository joins the owner, the seller card is populated from the
 * same fetch with no second lookup. An unknown id renders the
 * framework's not-found response rather than an invented error page.
 */
export default async function ListingDetail({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;

  const [listing, categories, conditions, campuses, viewer] = await Promise.all([
    repositories.listings.getListingById(id),
    repositories.categories.getCategories(),
    repositories.conditions.getConditions(),
    repositories.campuses.getCampuses(),
    repositories.users.getCurrentUser(),
  ]);

  if (!listing) notFound();

  const categoryViewModels = toCategoryViewModels(categories);
  const conditionViewModels = toConditionViewModels(conditions);
  const campusViewModels = toCampusViewModels(campuses);

  const detail = toListingDetailViewModel(listing, {
    categoriesById: new Map(categoryViewModels.map((c) => [c.id, c])),
    conditionsById: new Map(conditionViewModels.map((c) => [c.id, c])),
    campusesById: new Map(campusViewModels.map((c) => [c.id, c])),
  });

  return (
    <ListingDetailView
      listing={detail}
      navCategories={toNavCategories(categoryViewModels, listing.categoryId)}
      viewerAvatarUrl={viewer?.avatarUrl ?? null}
      viewerName={viewer?.name ?? "Account"}
    />
  );
}
