import type { Listing } from "../models/listing";
import type { UserId } from "../../users/models/user";

/**
 * Mock Listing rows. Static / development-only.
 *
 * This file is the ONLY place the listing data set is declared, and
 * it is read exclusively by `MockListingRepository`.
 *
 * Rows are stored the way a database row is stored: the owner is a
 * foreign key (`ownerId`), not an embedded object. The repository
 * resolves it into the full `User` domain model, exactly as a
 * Supabase join would. That keeps user records declared once, in
 * `users/data/mock-users.ts`.
 *
 * The catalogue is taken from the finalized Stitch screens of the
 * "Pixel Perfect Dashboard" project:
 *
 *   - `listing-001` … `listing-005` are the five "Fresh On Campus"
 *     cards on the Dashboard, with their exact titles, subtitles,
 *     prices, imagery and posted-ago labels.
 *   - `listing-001` is also the subject of the Product Details
 *     screen, so it carries that screen's four-image gallery,
 *     Negotiable flag, 45-view counter, "Electronics › Laptops"
 *     breadcrumb leaf and full description.
 *   - `listing-006` … `listing-009` are the four items in Rahul
 *     Sharma's Profile listings grid.
 *
 * `createdAt` is expressed as an offset from module load rather
 * than a frozen calendar date, so the "2h ago" / "3h ago" recency
 * labels the Dashboard and Product Details screens display stay
 * correct instead of drifting further out of date every day. This
 * is a development-data convenience only — the field's contract is
 * still a plain ISO-8601 string, exactly what a database column
 * would return, and every consumer reads it through the repository.
 */
export interface MockListingRecord extends Omit<Listing, "owner"> {
  /** Foreign key into `users/data/mock-users.ts`. */
  ownerId: UserId;
}

const LOADED_AT = Date.now();

/** ISO timestamp for "`hours` hours before the dataset was loaded". */
function hoursAgo(hours: number): string {
  return new Date(LOADED_AT - hours * 60 * 60 * 1000).toISOString();
}

const MACBOOK_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDwYQq3FEKLrzv9I3Jz2laqU4eHxTMzKh69jWn0_ioR_3qdzsgIMNdP0bjNxnFzUHD8L__GKKAJQIAGlLpp8ek2XSRKO757jqi-5EBzwoy2o3Ehz6tzc-MV-nOT98X4Pg67oD90rMOhjgljtInd1O0x9O6G83uwNvIwMq4qjbkeEIP6regscJR0qpexpOhXuIZPNfk_o6beCFKf4XKv1L15hgrpuSrZCdimYH7c5clASLcb2vQoPoI";

export const mockListings: readonly MockListingRecord[] = [
  {
    id: "listing-001",
    title: "MacBook Air M1 (2020)",
    subtitle: null,
    description:
      "MacBook Air M1 (2020) in excellent condition.\n8GB RAM, 256GB SSD. Battery cycle count: 78.\nPerfect for students, no issues at all.",
    price: 42000,
    conditionId: "like-new",
    categoryId: "electronics",
    campusId: "campus-iit-delhi",
    images: [
      { id: "listing-001-image-001", url: MACBOOK_IMAGE },
      { id: "listing-001-image-002", url: MACBOOK_IMAGE },
      { id: "listing-001-image-003", url: MACBOOK_IMAGE },
      { id: "listing-001-image-004", url: MACBOOK_IMAGE },
    ],
    ownerId: "seller-001",
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(2),
    status: "active",
    isSaved: true,
    isNegotiable: true,
    viewCount: 45,
    subcategoryLabel: "Laptops",
  },
  {
    id: "listing-002",
    title: "Calculus Textbook",
    subtitle: "Stewart 8th Ed.",
    description:
      "Stewart Calculus, 8th edition. Clean pages with light pencil notes in the first few chapters.",
    price: 1200,
    conditionId: "good",
    categoryId: "books",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-002-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVps-HRAC3HumvHZ_VpsnuMCvqMUWT5A9G4D3PGZDe5sInQXXkGp6Em3k76E-67fm7iUcyfofe6BdOqLTpvGughM9ot9qJd7USX1VhKPoovgP2ZWpzindUeWtX92Wt21tLUG5s_GpaimDe_9vkIIPTLYckxwMKOJR2GdKrXsL7VIYSX_hpTkBJyKmJG2GlVnEBBbJQQW9YlDaXLxaFAUhq-URbNdHq3kFaq0gQ_NQ0kyzpStnzldQ",
      },
    ],
    ownerId: "seller-002",
    createdAt: hoursAgo(3),
    updatedAt: hoursAgo(3),
    status: "active",
    isSaved: false,
    isNegotiable: false,
    viewCount: 18,
    subcategoryLabel: null,
  },
  {
    id: "listing-003",
    title: "Wooden Study Table",
    subtitle: "Wooden",
    description:
      "Compact study table that fits well in a hostel room, with one drawer and a sturdy writing surface.",
    price: 2800,
    conditionId: "good",
    categoryId: "furniture",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-003-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC243Jz33KtTsVYe1G9SpGstiw_-WtQcFWX1oBsJk23iNt-J-HnL55VlQShodGqV_jFbBGBK0Byxefn48h5E3BAP1_Gqits7rHJD0l3rSgcnJO-B9jTeBPb8P-0Vryqk3Kgd62FvB65k14bixpftBAb4MMHzWlGe85RoN0EmWBHQhJtl2LeZudA55Pcy1Cmdt5G3JcvDcakYNFmbCnfwfi00LgfzfK1Sjm9EtGJzeurtXcQk4kZ8go",
      },
    ],
    ownerId: "seller-003",
    createdAt: hoursAgo(4),
    updatedAt: hoursAgo(4),
    status: "active",
    isSaved: false,
    isNegotiable: true,
    viewCount: 26,
    subcategoryLabel: null,
  },
  {
    id: "listing-004",
    title: "OnePlus Nord 2",
    subtitle: "(8/128GB)",
    description:
      "OnePlus Nord 2 with 8GB RAM and 128GB storage. Box and charger included, screen protector already applied.",
    price: 13500,
    conditionId: "like-new",
    categoryId: "electronics",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-004-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjvZWs4540H8i3KmjQ64LZ8qW8_wyIHQIOT9c49tciRZjVdRNoLn_RR6eRXqPSNao-ANMZXtNkYb33tVUKDNSANCaQSWyEJZhxNQyLqMi3HtgwRzTsJF_CWI__6oTTa9U4-1YTLEZtGql86DUcoU8UG3ha-xG9y1trfRsLlzvu9wx-TStGLFKKVZtIn6zi8IfPe2ZRY0ExMy_vP8usDRo-iuaoan9lbtJNLgIrK7u6tLxnJdUrU0w",
      },
    ],
    ownerId: "seller-004",
    createdAt: hoursAgo(5),
    updatedAt: hoursAgo(5),
    status: "active",
    isSaved: false,
    isNegotiable: true,
    viewCount: 62,
    subcategoryLabel: "Phones",
  },
  {
    id: "listing-005",
    title: "Sony WH-CH520",
    subtitle: "Headphones",
    description:
      "Sony WH-CH520 wireless headphones with the charging cable included and a battery that lasts through a full study day.",
    price: 2499,
    conditionId: "like-new",
    categoryId: "electronics",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-005-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfgsMxFdVL3j5-Zqg7eAc0BLUg1ErBXrj3ouMc47UTyuw9xtbGAklp6Vg0BD0JUDPY2uxX68l42Ek3Lz0p0IUxXSCN0vCXrMH1A93jnM1qJ3esvUY2mw8yTKgKbrKEZ24_MExkts_mYsvfnxvihAHOdh8EgWX0fF-ap7ZdJtryTb1YTIAoiOkCk4AuDNlxfwvcuk9Uw3_w6EDXXI6d5M7Srl-x_W_VNvqRstPhqMPkmoaij-BRRVk",
      },
    ],
    ownerId: "seller-005",
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(6),
    status: "active",
    isSaved: false,
    isNegotiable: false,
    viewCount: 31,
    subcategoryLabel: null,
  },
  {
    id: "listing-006",
    title: "Dell XPS 13 Laptop",
    subtitle: null,
    description:
      "Dell XPS 13 in good working order, used for two semesters of coursework. Charger included.",
    price: 38000,
    conditionId: "good",
    categoryId: "electronics",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-006-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9QHSaqvF201CMJiJvAolVl1YL3go7htk1xXRHLjvlpudaoRGFK3abIXyuZatobDAiMcm-EVFwPSskfIjCg-7qvscK1qAu-MvOuD_ujlVbAmD0UO70scXOxVNDE7k4h1fpKerwM9z5eex7YT81VuoNp-Gjon8_Jx11FCW3i0Dua2TWs7BQKD-XvzUTBmYBJdnJAidL1At_6UAm6CxjFqEqMUj7Ob3kr6UQg1VB4QqSIt0dpR2b-i4",
      },
    ],
    ownerId: "seller-001",
    createdAt: hoursAgo(30),
    updatedAt: hoursAgo(30),
    status: "active",
    isSaved: false,
    isNegotiable: true,
    viewCount: 54,
    subcategoryLabel: "Laptops",
  },
  {
    id: "listing-007",
    title: "Over-ear Headphones",
    subtitle: null,
    description:
      "Over-ear headphones with soft earcups, ideal for long library sessions. Cable and pouch included.",
    price: 1899,
    conditionId: "like-new",
    categoryId: "electronics",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-007-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0KMEnvw13aMKXvBhutrysPbdn4ZFNdULFWkAnA-_OWHpQ0pYgN3Et6ZHlM7_xNk81bLOxyzYnYtv4_1A_VOp-TjLpJ4sBe_VDbuLlN3jHHDK00w2zRNYLW3x3_2dXymeBWWEudvrUVU9NUmg_wpL-UODsfgrY-d7FQTnQSyT_2SK6RC7RhVvF3NVzJ-bRUgFojAi2A8AI4iDuqwSLr1OA5x2ETLMKgzkWsl3VyU-0l6MMnPPSsQg",
      },
    ],
    ownerId: "seller-001",
    createdAt: hoursAgo(54),
    updatedAt: hoursAgo(54),
    status: "active",
    isSaved: false,
    isNegotiable: false,
    viewCount: 22,
    subcategoryLabel: null,
  },
  {
    id: "listing-008",
    title: "Campus Backpack",
    subtitle: null,
    description:
      "Roomy campus backpack with a padded laptop sleeve and two side pockets. Barely used.",
    price: 1450,
    conditionId: "like-new",
    categoryId: "others",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-008-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSDTy4tJ-fdSwXx14NNFTHVizCusEY6X32KMrXKkejvIJdDwoXKA3lfeXpWlPYjOywY5aOjj7PPrqZbXTyeHLX1qqfk_J_mZ8miRDg-ECRXMwsIqhg9-I4hKKTRsjniVytVJR8Ow2pEsbs-Qx9gNNtm44a0jG6SDht3xv9U4KdZ4k7F0jP7WCaFIQBlWYLxZh-eQc9aeMHMHpc_yziY5oyLmCEgu7xDZBLDLieagqJme1lZCDmHM8",
      },
    ],
    ownerId: "seller-001",
    createdAt: hoursAgo(78),
    updatedAt: hoursAgo(78),
    status: "active",
    isSaved: false,
    isNegotiable: false,
    viewCount: 17,
    subcategoryLabel: null,
  },
  {
    id: "listing-009",
    title: "Study Chair",
    subtitle: null,
    description:
      "Comfortable study chair with adjustable height and a supportive backrest. Collect from the hostel gate.",
    price: 2100,
    conditionId: "good",
    categoryId: "furniture",
    campusId: "campus-iit-delhi",
    images: [
      {
        id: "listing-009-image-001",
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPqpFP05pv4Zey7NoCnG-YolQmNQhPwDJPkCa15bzRSQNwAmUMfAf1Dfm7bUoe2o-a_GZCC-K0sekwkJjJqKAl9M9h9nVvcMO47NoSpzYRtlC5LWilLEd_bdVwAB69yHltK8Q5fU_dM6fad-uUOYaCvGmjICXsYlERdSm-CzQXToHz_dcWaKPvqGIYz2tLhUpp5wKVPtnZAtjLLrVgTOudMiG5OCSXeZc1t4H6rSa-upTSN-_HzNE",
      },
    ],
    ownerId: "seller-001",
    createdAt: hoursAgo(102),
    updatedAt: hoursAgo(102),
    status: "active",
    isSaved: false,
    isNegotiable: true,
    viewCount: 12,
    subcategoryLabel: null,
  },
];
