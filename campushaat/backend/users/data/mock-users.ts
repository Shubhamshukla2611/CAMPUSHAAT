import type { User } from "../models/user";

/**
 * Mock User records. Static / development-only.
 *
 * This file is the ONLY place the user data set is declared. All
 * other layers (repository, mapper, view-model, UI) receive `User`
 * objects through the typed repository contract.
 *
 * The cast is taken directly from the finalized Stitch screens of
 * the "Pixel Perfect Dashboard" project: Rahul Sharma is the signed-in
 * student (Dashboard hero, Profile screen, Product Details seller
 * card), and Ananya Singh, Karan Verma, Aditya Raj and Mehak Arora
 * are the correspondents in the Messaging screen's chat list. Their
 * stable ids (`seller-001` … `seller-006`) are preserved so every
 * listing's owner reference continues to resolve.
 *
 * `rating`, `reviewCount`, `responseRate` and the listing counts are
 * denormalized aggregates — the kind of value a Supabase view or
 * count would return. `seller-001` carries the exact figures shown
 * in the Stitch Profile stats block (22 listings · 18 sold ·
 * 47 reviews · 4.8 rating); the remaining values are development
 * placeholders in the same shape.
 *
 * `avatarUrl` values are the Stitch-generated portraits from those
 * screens. One canonical portrait is stored per person, since a
 * single `User` record backs every screen that renders them.
 *
 * Note on the Messaging screen: its chat list labels the top
 * correspondent "Rahul Sharma", the same name the Dashboard and
 * Profile screens give the signed-in student — and the thread's own
 * messages ("Hi, is the MacBook still available?" answered with
 * "Yes, it is!") place the viewer on the selling side, i.e. as
 * Rahul. One `User` record cannot be both ends of a conversation,
 * so that top correspondent resolves to `seller-006`, who carries
 * that row's Stitch portrait; every other row keeps its Stitch name,
 * portrait, preview and timestamp exactly.
 */
export const mockUsers: readonly User[] = [
  {
    id: "seller-001",
    name: "Rahul Sharma",
    email: "rahul.sharma@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCDf321d8qQCld2pCn6Naj_LJJNIT-hb02kEQXdSuEtke20j7AoZsNASS2HJDz8IBDZwfHEcmdurgwmbC6by-P8uTw8o9B285X6bIofjswjobu3ugdx65LCCQIADHl86I80-JWb9HNVU10YXpPAJz0KyVCEDboZiZ7C-5z5PVf4PJVJsa531VUzd-vIw8oD4qUSwTI0JU6j6tlFr4Wpv1F0F3SIK3q6MwR_4n2V0KcpU_s99d-DZvw",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "3rd Year",
    courseLabel: "Computer Science",
    joinedAt: "2024-01-15T00:00:00.000Z",
    lastActiveAt: "2026-08-31T16:48:00.000Z",
    rating: 4.8,
    reviewCount: 47,
    responseRate: 0.98,
    activeListingCount: 22,
    soldListingCount: 18,
  },
  {
    id: "seller-002",
    name: "Ananya Singh",
    email: "ananya.singh@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAW-a8AENmewNThI-sEXclPkxsp7u996Y8-758hgS2OtARkzuJsMJtd0kNrbEhCibdPfdvIj0yMdPNRO60IiBB2PdXMozEuDEXX-2pyaVr4kDs7sWLGyc1OYfE953xu_o6RCnshTYymVpQU64yRo4ull1VkTgCRpTZ4cC-ngzntFbZ_OeoPl9HdSB_LCHzpruSgg1PLK2GPkMwwTH6cvjZ6jjr9R26CNLhT4puXG3RzS3Rx220Oq4E",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "2nd Year",
    courseLabel: "Electrical Engineering",
    joinedAt: "2024-03-02T00:00:00.000Z",
    lastActiveAt: "2026-08-30T18:10:00.000Z",
    rating: 4.6,
    reviewCount: 21,
    responseRate: 0.92,
    activeListingCount: 7,
    soldListingCount: 12,
  },
  {
    id: "seller-003",
    name: "Karan Verma",
    email: "karan.verma@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJpmXisn5pwRVMwMmc1CKgQrIWe97hkD_NrLalmrxYdMuKD6wm96dTT58dlre_fVmUKQFRwtWh_gJv1BIBt5k4RhsbC8FOKCqqKaUhGZ_mO-22LsPOCttx5H6BStJgmubjfFMpK9ku5IafsszChEBIqkZ6zSkx4JRJ6Buc4A4pEmxN5PTBEG3Ns-4aNVZcKAMHfBllqTGP_x8A5BAuoYPY8hiugHZGx2fCvE9CqnQO5_f9pHztVec",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "4th Year",
    courseLabel: "Mechanical Engineering",
    joinedAt: "2023-08-11T00:00:00.000Z",
    lastActiveAt: "2026-08-30T09:05:00.000Z",
    rating: 4.9,
    reviewCount: 33,
    responseRate: 0.95,
    activeListingCount: 4,
    soldListingCount: 21,
  },
  {
    id: "seller-004",
    name: "Aditya Raj",
    email: "aditya.raj@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVhqqQ1BkpA8tFC2KfBE1EXlXfOGdiONhuUKjuOPATCzUVnP8VYk1GnoiEWlgu95GIkfswScqzXjaU9MRrlNIvGzTHSC3v87VZlIvblnLA_Ukm0HjC65gaQOKDWN_i_9a6KVqiAzbhmZs3lAjLVSstCkSsMoaJ6mv_no1sS15hnE3kbo2cyRVZcgWedwkc3vSSFqobsNq8dUaMUiigTEMqefCWjVXkzVLUdcIRBu6kT7NpRpi-XQU",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "1st Year",
    courseLabel: "Civil Engineering",
    joinedAt: "2025-07-20T00:00:00.000Z",
    lastActiveAt: "2026-08-29T13:40:00.000Z",
    rating: 4.5,
    reviewCount: 8,
    responseRate: 0.88,
    activeListingCount: 3,
    soldListingCount: 9,
  },
  {
    id: "seller-005",
    name: "Mehak Arora",
    email: "mehak.arora@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7vXjkq0ipdWM3UVhXR6LMLkP_8IO8W3oVU83QHwu2Im1HgNwNd_MXbNbtmRa2QzfW3MFXGhDxwjxU8Ea8LP2U9bd9yrH6f5Aesu_v66noaPUezpsaR8i6ZIHMwZ7zZfrJqseFFbgTQubtNR4885Lb0E2RcD2nsi0yrxIUWeHuDh5uT6MjjgQX__kyMiFQIBsEvXznU_u1y0xwBjt-DkTwurLlhwiZaog3wdhAY5g0KfwU4hr1dgI",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "3rd Year",
    courseLabel: "Chemical Engineering",
    joinedAt: "2024-01-30T00:00:00.000Z",
    lastActiveAt: "2026-08-28T20:25:00.000Z",
    rating: 4.7,
    reviewCount: 19,
    responseRate: 0.9,
    activeListingCount: 2,
    soldListingCount: 15,
  },
  {
    id: "seller-006",
    name: "Ishita Rao",
    email: "ishita.rao@iitd.ac.in",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDssSNazD_tf0pMLyZvjZ8HmmKVBiPBIuyeoaSBlM21B6qDZTIFLFLSSztQ8-8SFPDjX7PMPAp3-7F4XJkzw8UCbcVuk5X-W05ne8ZVPE6GThw8rtDKHriX3eoVqa6KmvaF9pixD67g-WCZuN0izN3pKrplXHbsmOe2U6kJC6Jl0Mxp-xRLrviHjQpB2481rkBShOPrkE3bYh_ttFCIUnk7xAJyLp-hSp7GU-ZStIxQRSPW7QUWH0I",
    coverImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBAQ5xEGJAkZWtbVL5wfnMBImfzp3zyofa0mXLtUXqReCJeUsaAV20wy_sPlV-O8J08ZbVhYwcMLB8WAcgDXsuKZCS5lWjWplEahfKhdLc7OtI_NXLOrB-XXwzeJBYTec4tQAEy5FbA3ZtT89gIYRMzYFpjX-6nERT4KXng3tmuVDTwFd6muD8cw8IjRZnoWIKcqnGbf_OwiR4w6SpimzYLHQ0Gj_i245UO-wNzMQUZyB52A1yJvdo",
    campusId: "campus-iit-delhi",
    isCampusVerified: true,
    yearLabel: "2nd Year",
    courseLabel: "Design",
    joinedAt: "2025-02-14T00:00:00.000Z",
    lastActiveAt: "2026-08-27T07:55:00.000Z",
    rating: 4.4,
    reviewCount: 6,
    responseRate: 0.85,
    activeListingCount: 1,
    soldListingCount: 6,
  },
];
