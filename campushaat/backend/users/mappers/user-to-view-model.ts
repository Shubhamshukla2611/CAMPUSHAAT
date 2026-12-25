import type { User, UserId } from "../models/user";
import type { CampusId } from "../../campuses/models/campus";
import type { CampusViewModel } from "../../campuses/mappers/campus-to-view-model";

/**
 * User view models — display-shaped projections of a `User`.
 *
 * Two shapes, matching the two ways the finalized Stitch screens
 * present a person:
 *
 *   - `UserSummaryViewModel` — the compact identity shown beside a
 *     listing, in the dashboard header, and in a conversation
 *     (chat avatar + name).
 *   - `UserProfileViewModel` — the Profile screen header and the
 *     Product Details seller card: avatar, name, the
 *     "3rd Year • Computer Science" line, campus with its crest,
 *     the joined-on line, the four-cell stats block and the
 *     "Active 12 min ago" line.
 *
 * Both carry display-ready strings and the exact props the `Avatar`
 * primitive expects, so UI components never format, never derive
 * initials, and never hardcode a name. `email` is intentionally not
 * projected — no screen displays it.
 *
 * These mappers are pure: the campus display name is passed in as
 * an already-mapped `CampusViewModel` rather than fetched, so no
 * mapper reaches for a repository. Relative times are derived from
 * `Date.now()` at the single call site below, matching the existing
 * listing mapper's approach.
 */
export interface UserSummaryViewModel {
  id: UserId;
  /** Full display name. */
  name: string;
  /** First name only, e.g. "Rahul" — the dashboard's "Welcome back". */
  firstName: string;
  /** `Avatar` src; null renders initials instead. */
  avatarSrc: string | null;
  /** `Avatar` alt text. */
  avatarAlt: string;
  /** Two-letter fallback, e.g. "RS". */
  initials: string;
  /** Drives the campus-verified badge. */
  isVerified: boolean;
  /** Campus display name, e.g. "IIT Delhi". */
  campusName: string;
  /** Link to this person's profile. */
  href: string;
}

export interface UserProfileViewModel extends UserSummaryViewModel {
  /** Wide photograph behind the Profile screen's header. */
  coverImageUrl: string;
  /** Compact campus name for the profile header. */
  campusShortName: string;
  /** Link to the user's campus. */
  campusHref: string;
  /** Small round campus mark rendered beside the campus name. */
  campusCrestUrl: string;
  /** e.g. "3rd Year • Computer Science". */
  yearAndCourseLabel: string;
  /** e.g. "Joined CampusHaat in Jan 2024". */
  joinedLabel: string;
  /** e.g. "Active 12 min ago". */
  lastActiveLabel: string;
  /** Rating to one decimal, e.g. "4.8". */
  ratingLabel: string;
  /** Response rate as a whole percentage, e.g. "98%". */
  responseRateLabel: string;
  /** Raw count for the `TabBar` "Listings" tab, which takes a number. */
  activeListingCount: number;
  /** Raw count for the `TabBar` "Sold" tab, which takes a number. */
  soldListingCount: number;
  /** Grouped counts for the profile stats block, which takes strings. */
  activeListingCountLabel: string;
  soldListingCountLabel: string;
  reviewCountLabel: string;
}

/**
 * Initials for the `Avatar` fallback: first letter of the first and
 * last name parts, uppercased. Single-word names yield one letter.
 */
function toInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0]!.charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1]!.charAt(0) : "";
  return `${first}${last}`.toUpperCase();
}

function toFirstName(name: string): string {
  return name.trim().split(/\s+/).filter(Boolean)[0] ?? name;
}

const ratingFormatter = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const percentFormatter = new Intl.NumberFormat("en-IN", {
  style: "percent",
  maximumFractionDigits: 0,
});

const countFormatter = new Intl.NumberFormat("en-IN");

// Fixed locale + UTC so server and client render identical text.
const joinedFormatter = new Intl.DateTimeFormat("en-IN", {
  month: "short",
  timeZone: "UTC",
  year: "numeric",
});

/** "12 min ago" / "3 hours ago" / "2 days ago" activity label. */
function formatLastActive(isoDate: string): string {
  const minutes = Math.max(
    0,
    Math.round((Date.now() - new Date(isoDate).getTime()) / 60_000),
  );
  if (minutes < 1) return "Active just now";
  if (minutes < 60) return `Active ${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `Active ${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  return `Active ${days} ${days === 1 ? "day" : "days"} ago`;
}

export function toUserSummaryViewModel(
  user: User,
  campus: CampusViewModel,
): UserSummaryViewModel {
  return {
    id: user.id,
    name: user.name,
    firstName: toFirstName(user.name),
    avatarSrc: user.avatarUrl,
    avatarAlt: user.name,
    initials: toInitials(user.name),
    isVerified: user.isCampusVerified,
    campusName: campus.name,
    /* `/profile` — the app has a single profile route, not a
       `/profile/[id]` one, so the per-user form this used to emit
       (`/profile/seller-001`) 404'd from every seller card and from the
       listing detail's "View Profile" button. */
    href: "/profile",
  };
}

export function toUserProfileViewModel(
  user: User,
  campus: CampusViewModel,
): UserProfileViewModel {
  return {
    ...toUserSummaryViewModel(user, campus),
    coverImageUrl: user.coverImageUrl,
    campusShortName: campus.shortName,
    campusHref: campus.href,
    campusCrestUrl: campus.crestImageUrl,
    yearAndCourseLabel: `${user.yearLabel} • ${user.courseLabel}`,
    joinedLabel: `Joined CampusHaat in ${joinedFormatter.format(new Date(user.joinedAt))}`,
    lastActiveLabel: formatLastActive(user.lastActiveAt),
    ratingLabel: ratingFormatter.format(user.rating),
    responseRateLabel: percentFormatter.format(user.responseRate),
    activeListingCount: user.activeListingCount,
    soldListingCount: user.soldListingCount,
    activeListingCountLabel: countFormatter.format(user.activeListingCount),
    soldListingCountLabel: countFormatter.format(user.soldListingCount),
    reviewCountLabel: countFormatter.format(user.reviewCount),
  };
}

export function toUserSummaryViewModels(
  users: readonly User[],
  campusesById: ReadonlyMap<CampusId, CampusViewModel>,
): readonly UserSummaryViewModel[] {
  return users.flatMap((user) => {
    const campus = campusesById.get(user.campusId);
    return campus ? [toUserSummaryViewModel(user, campus)] : [];
  });
}

export function toUserProfileViewModels(
  users: readonly User[],
  campusesById: ReadonlyMap<CampusId, CampusViewModel>,
): readonly UserProfileViewModel[] {
  return users.flatMap((user) => {
    const campus = campusesById.get(user.campusId);
    return campus ? [toUserProfileViewModel(user, campus)] : [];
  });
}
