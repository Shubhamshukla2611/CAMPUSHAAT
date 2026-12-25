import type { Campus } from "../models/campus";

/**
 * Mock Campus records. Static / development-only.
 *
 * This file is the ONLY place the campus data set is declared.
 * All other layers (repository, mapper, view-model, UI) receive
 * campus objects through the typed repository contract.
 *
 * The set is intentionally narrow: the verified-email flow derives
 * the campus from a student's college email rather than letting
 * the user pick from a long registry. Only campuses that have a
 * concrete reference in the project's existing data or finalized
 * Stitch design are included here.
 *
 * Imagery and counts are the exact assets and figures carried by
 * the finalized Stitch screens for this campus.
 */
export const mockCampuses: readonly Campus[] = [
  {
    id: "campus-iit-delhi",
    slug: "iit-delhi",
    order: 0,
    heroImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAoy-xFTt2uZiFwMw8YJyibu-oYeCFEKOYidxaN-km45RDjaU1cg0l4IF3d-NFhnyDKAJWugoBiaewU51jB8mNbso4CIrZ9o40s0Sm-39mHuwd8JSMiN0j7JKYwzG2nZU1gkR8a4i9IIZS0WR_qB1h2Sn8w8Or0Kl2NzEp9IpAK7XSBZjJTy7mzVQ7r3P1lBTFopOacLxdkViJChjIxKXcJSbU9svCZpV9MEEqXgKgZPTjSulAS12Y",
    crestImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgeaZmkhiY-LW3aXc1JcSVTxnRGsm2pjszTfyjo_A__YHRNK68a8J_cT6L12gcucyLcu0FF8skJ-pXeK0NW9hpUC8C5sbVwrHa7ex9-reQAveY0ejIpWs1vcS5Bdd4D1ZSZUIwWYVrQJMG5ABuHqpadex6j1BcZwDmrotdkrJZZ0p3GbA_tkOySsxP_9T8N00NdegOpWJcong2_exJNiT4LHCHofXipSDwmt_YRSxTKvpRBR_JVW4",
    newListingsToday: 12,
    activeListings: 248,
  },
];
