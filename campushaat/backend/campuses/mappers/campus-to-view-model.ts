import type { Campus, CampusId } from "../models/campus";

/**
 * CampusViewModel — display-shaped projection of a Campus.
 *
 * Holds everything a UI element needs without leaking the
 * domain shape: `id`, visible `name`, URL `href`, and a short
 * `shortName` for compact contexts (nav, breadcrumbs). The
 * listing-card campus badge uses `name`; the marketplace header
 * uses `shortName` + `href`.
 *
 * `displayName` is the all-caps form the dashboard sidebar campus
 * card renders. `heroImageUrl` / `crestImageUrl` are passed through
 * as-is, and the two dashboard-hero figures arrive pre-formatted as
 * strings so no component formats a number itself.
 *
 * Display strings live here, not in UI, so copy can evolve
 * without touching the domain layer or any consuming component.
 */
export interface CampusViewModel {
  id: CampusId;
  name: string;
  shortName: string;
  /** All-caps form, e.g. "IIT DELHI". */
  displayName: string;
  href: string;
  heroImageUrl: string;
  crestImageUrl: string;
  /** e.g. "12". */
  newListingsTodayLabel: string;
  /** e.g. "248". */
  activeListingsLabel: string;
}

const names: Record<CampusId, string> = {
  "campus-iit-delhi": "IIT Delhi",
};

const shortNames: Record<CampusId, string> = {
  "campus-iit-delhi": "IIT Delhi",
};

const slugs: Record<CampusId, string> = {
  "campus-iit-delhi": "iit-delhi",
};

const countFormatter = new Intl.NumberFormat("en-IN");

export function toCampusViewModel(campus: Campus): CampusViewModel {
  return {
    id: campus.id,
    name: names[campus.id],
    shortName: shortNames[campus.id],
    displayName: names[campus.id].toUpperCase(),
    href: `/campus/${slugs[campus.id]}`,
    heroImageUrl: campus.heroImageUrl,
    crestImageUrl: campus.crestImageUrl,
    newListingsTodayLabel: countFormatter.format(campus.newListingsToday),
    activeListingsLabel: countFormatter.format(campus.activeListings),
  };
}

export function toCampusViewModels(
  campuses: readonly Campus[],
): readonly CampusViewModel[] {
  return campuses.map(toCampusViewModel);
}
