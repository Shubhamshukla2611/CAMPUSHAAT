import type { Condition, ConditionId } from "../models/condition";

/**
 * ConditionViewModel — display-shaped projection of a Condition.
 *
 * `label` is the visible title-case name shown inside the
 * post-listing picker and listing-card overlay pills.
 * `pillLabel` is the UPPERCASE short form used by the listing-card
 * image-overlay pill (e.g. "LIKE NEW", "GENTLY USED").
 */
export interface ConditionViewModel {
  id: ConditionId;
  label: string;
  pillLabel: string;
}

const labels: Record<ConditionId, string> = {
  new: "New",
  "like-new": "Like New",
  "gently-used": "Gently Used",
  "very-good": "Very Good",
  good: "Good",
};

const pillLabels: Record<ConditionId, string> = {
  new: "NEW",
  "like-new": "LIKE NEW",
  "gently-used": "GENTLY USED",
  "very-good": "VERY GOOD",
  good: "GOOD",
};

export function toConditionViewModel(
  condition: Condition,
): ConditionViewModel {
  return {
    id: condition.id,
    label: labels[condition.id],
    pillLabel: pillLabels[condition.id],
  };
}

export function toConditionViewModels(
  conditions: readonly Condition[],
): readonly ConditionViewModel[] {
  return conditions.map(toConditionViewModel);
}
