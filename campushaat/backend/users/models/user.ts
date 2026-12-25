import type { CampusId } from "../../campuses/models/campus";

/**
 * User — student/member domain model.
 *
 * Fields are limited to what the project's existing data and the
 * finalized Stitch screens actually require:
 *
 *   - `id` / `name`      seller identity on listing cards, on the
 *                        Product Details seller card, and in every
 *                        conversation.
 *   - `email`            the verified college email. This is the
 *                        mechanism that determines a student's
 *                        campus (see `campuses/models/campus.ts`);
 *                        it is identity, not auth logic, and it is
 *                        deliberately NOT projected into any view
 *                        model — no Stitch screen displays it.
 *   - `avatarUrl`        drives the `Avatar` primitive's `src`.
 *                        `null` falls back to initials.
 *   - `campusId`         the campus shown beside a seller and on
 *                        the profile header.
 *   - `isCampusVerified` the "College Verified" trust promise.
 *   - `yearLabel` /
 *     `courseLabel`      the "3rd Year • Computer Science" line
 *                        under the name on the Profile screen and
 *                        the Product Details seller card.
 *   - `joinedAt`         "Joined CampusHaat in Jan 2024".
 *   - `lastActiveAt`     "Active 12 min ago", on the seller card
 *                        and the messaging conversation header.
 *   - `rating`,
 *     `reviewCount`,
 *     `activeListingCount`,
 *     `soldListingCount` the four-cell profile stats block
 *                        (Listings / Sold / Reviews / Rating).
 *   - `responseRate`     seller responsiveness aggregate.
 */
export type UserId = string;

export interface User {
  /** Stable identifier. */
  id: UserId;
  /** Full display name, e.g. "Rahul Sharma". */
  name: string;
  /** Verified college email; determines `campusId`. Never displayed. */
  email: string;
  /** Profile image URL, or null to fall back to initials. */
  avatarUrl: string | null;
  /** Wide photograph behind the Profile screen's header. */
  coverImageUrl: string;
  /** Campus this user belongs to, derived from `email`. */
  campusId: CampusId;
  /** True once the college email has been verified. */
  isCampusVerified: boolean;
  /** Year of study, e.g. "3rd Year". */
  yearLabel: string;
  /** Course/major, e.g. "Computer Science". */
  courseLabel: string;
  /** ISO-8601 timestamp the account was created. */
  joinedAt: string;
  /** ISO-8601 timestamp of the user's last activity. */
  lastActiveAt: string;
  /** Seller rating, 0–5, one decimal place. */
  rating: number;
  /** Number of reviews received. */
  reviewCount: number;
  /** Share of messages responded to, 0–1. */
  responseRate: number;
  /** Listings currently active. */
  activeListingCount: number;
  /** Listings marked sold. */
  soldListingCount: number;
}
