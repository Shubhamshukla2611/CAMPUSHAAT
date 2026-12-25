import type { Metadata } from "next";
import { ProfilePageView } from "@/components/profile/profile-page-view";
import { repositories } from "@/backend/repositories";
import { toCampusViewModels } from "@/backend/campuses/mappers/campus-to-view-model";
import { toOwnerListingCardViewModel } from "@/backend/listings/mappers/listing-to-view-model";
import { toUserProfileViewModel } from "@/backend/users/mappers/user-to-view-model";

export const metadata: Metadata = {
  title: "Profile | CampusHaat",
  description: "Your CampusHaat profile, listings and seller stats.",
};

/** The Stitch listings grid on this screen holds four cards. */
const PROFILE_LISTINGS_LIMIT = 4;

/**
 * Profile ("/profile") — the signed-in student's own profile.
 *
 * Stitch: "CampusHaat Profile - Optimized Full Desktop",
 * projects/7622826422898736329/screens/8d4daec4e0cc4c7fbf7ff609ec2c8cb1.
 *
 * A Server Component data loader only: it resolves the signed-in
 * student and their campus, fetches that student's own active
 * listings through `ListingRepository.getListings({ sellerId })`,
 * and maps both to view models before rendering. The cards on this
 * screen are image-only, so they use `OwnerListingCardViewModel` —
 * the owner-facing projection — rather than the marketplace shape.
 */
export default async function Profile() {
  const [viewerUser, campuses] = await Promise.all([
    repositories.users.getCurrentUser(),
    repositories.campuses.getCampuses(),
  ]);

  if (!viewerUser) {
    throw new Error("No signed-in student resolved from the user data layer.");
  }

  const campus = toCampusViewModels(campuses).find(
    (c) => c.id === viewerUser.campusId,
  );
  if (!campus) {
    throw new Error(`Unknown campus ${viewerUser.campusId} for the signed-in student.`);
  }

  const listings = await repositories.listings.getListings({
    sellerId: viewerUser.id,
    status: "active",
  });

  return (
    <ProfilePageView
      profile={toUserProfileViewModel(viewerUser, campus)}
      listings={listings
        .slice(0, PROFILE_LISTINGS_LIMIT)
        .map(toOwnerListingCardViewModel)}
    />
  );
}
