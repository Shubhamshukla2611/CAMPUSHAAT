/**
 * Campus — campus/college domain model.
 *
 * The campus set is derived from the verified-college-email model
 * described in the project spec: a student's campus is determined
 * by their verified email, not selected by the user. As a result
 * the canonical campus list is the small, curated set represented
 * in the project's existing data (see `mock-campuses.ts`) — not
 * an open-ended registry. New campuses should be added here only
 * when they appear in the finalized Stitch design or supporting
 * copy.
 *
 * `id` is the stable database-shaped identifier used everywhere
 * outside the UI. `slug` is the URL-friendly projection. The
 * visible campus name reaches the UI through the view-model
 * mapper so display copy can evolve without touching the domain
 * layer.
 *
 * The imagery and counts are campus-scoped values the finalized
 * "CampusHaat User Dashboard" screen renders directly:
 *
 *   - `heroImageUrl`      the campus photograph behind the
 *                         dashboard hero and the profile cover.
 *   - `crestImageUrl`     the small round campus mark shown beside
 *                         the campus name on the profile screen,
 *                         and washed into the sidebar campus card.
 *   - `newListingsToday`  the hero's "New Listings Today" figure.
 *   - `activeListings`    the hero's "Active Listings" figure.
 */
export type CampusId = "campus-iit-delhi";

export interface Campus {
  /** Stable identifier. */
  id: CampusId;
  /** URL/filter slug, kebab-case. */
  slug: string;
  /** Sort order within a campus list (0-indexed). */
  order: number;
  /** Wide campus photograph used as a hero/cover background. */
  heroImageUrl: string;
  /** Small round campus mark. */
  crestImageUrl: string;
  /** Listings posted on this campus today. */
  newListingsToday: number;
  /** Listings currently active on this campus. */
  activeListings: number;
}
