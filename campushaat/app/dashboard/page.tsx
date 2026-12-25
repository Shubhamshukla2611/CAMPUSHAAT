import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { repositories } from "@/backend/repositories";
import { toCampusViewModels } from "@/backend/campuses/mappers/campus-to-view-model";
import { toCategoryViewModels } from "@/backend/categories/mappers/category-to-view-model";
import { toConditionViewModels } from "@/backend/conditions/mappers/condition-to-view-model";
import { toListingCardViewModels } from "@/backend/listings/mappers/listing-to-view-model";
import { toUserSummaryViewModel } from "@/backend/users/mappers/user-to-view-model";

export const metadata: Metadata = {
  title: "CampusHaat Dashboard",
  description:
    "Your campus marketplace — buy, sell and exchange items with students on your campus.",
};

/** The "Fresh On Campus" grid holds five cards in the Stitch export. */
const FRESH_ON_CAMPUS_LIMIT = 5;

/**
 * Dashboard ("/dashboard") — the authenticated home screen.
 *
 * Stitch: "CampusHaat User Dashboard",
 * projects/7622826422898736329/screens/7e13512a74c0451ba4ca9471fe67c1ae.
 *
 * A Server Component data loader only: it resolves the signed-in
 * student through `UserRepository.getCurrentUser()`, their campus,
 * the category taxonomy, the newest active listings on that campus,
 * and the viewer's unread message count — then maps every one of
 * them to a view model before handing them to `DashboardView`. The
 * view and the components beneath it never see a repository, a
 * domain object, or a `mock-*` module.
 */
export default async function Dashboard() {
  const [viewerUser, campuses, categories, conditions] = await Promise.all([
    repositories.users.getCurrentUser(),
    repositories.campuses.getCampuses(),
    repositories.categories.getCategories(),
    repositories.conditions.getConditions(),
  ]);

  if (!viewerUser) {
    throw new Error("No signed-in student resolved from the user data layer.");
  }

  const campusViewModels = toCampusViewModels(campuses);
  const campus = campusViewModels.find((c) => c.id === viewerUser.campusId);
  if (!campus) {
    throw new Error(`Unknown campus ${viewerUser.campusId} for the signed-in student.`);
  }

  const categoryViewModels = toCategoryViewModels(categories);
  const conditionViewModels = toConditionViewModels(conditions);

  const [listings, unreadCount] = await Promise.all([
    repositories.listings.getListings({
      campusId: campus.id,
      status: "active",
    }),
    repositories.conversations.getUnreadCount(viewerUser.id),
  ]);

  const freshListings = toListingCardViewModels(
    listings.slice(0, FRESH_ON_CAMPUS_LIMIT),
    {
      categoriesById: new Map(categoryViewModels.map((c) => [c.id, c])),
      conditionsById: new Map(conditionViewModels.map((c) => [c.id, c])),
      campusesById: new Map(campusViewModels.map((c) => [c.id, c])),
    },
  );

  return (
    <DashboardView
      viewer={toUserSummaryViewModel(viewerUser, campus)}
      campus={campus}
      categories={categoryViewModels}
      freshListings={freshListings}
      unreadChatsLabel={unreadCount > 0 ? String(unreadCount) : null}
    />
  );
}
