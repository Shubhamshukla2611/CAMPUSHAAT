/**
 * Condition — listing condition domain model.
 *
 * Exactly the 5 condition options represented in the finalized
 * Stitch design (post-listing selector + listing-card overlay
 * pills). This list is fixed.
 */
export type ConditionId =
  | "new"
  | "like-new"
  | "gently-used"
  | "very-good"
  | "good";

export interface Condition {
  /** Stable identifier. */
  id: ConditionId;
  /** Sort order within the post-listing form / condition picker. */
  order: number;
}
