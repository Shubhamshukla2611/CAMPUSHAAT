import type { Conversation } from "../models/conversation";

/**
 * Mock Conversation records. Static / development-only.
 *
 * This file is the ONLY place the conversation data set is
 * declared, and it is read exclusively by
 * `MockConversationRepository`.
 *
 * Every row is taken from the finalized Stitch "CampusHaat —
 * Messaging (Desktop Optimized)" screen: the five chat-list rows in
 * their exact order, with their exact last-message previews,
 * timestamps and unread badge, plus the full five-message thread
 * rendered in the open conversation.
 *
 * The viewer is `seller-001` (Rahul Sharma) throughout — the same
 * signed-in student the Dashboard and Profile screens establish. In
 * the open thread the viewer is answering questions about the
 * MacBook they are selling (`listing-001`), which is exactly how
 * the Stitch message bubbles read.
 *
 * Timestamps are anchored to module load in the same way as
 * `listings/data/mock-listings.ts`, so the "Yesterday" / "2d ago" /
 * "3d ago" chat-list labels stay correct instead of drifting. The
 * open thread keeps its exact 10:29–10:32 clock times.
 */
const LOADED_AT = new Date();

/** ISO timestamp for a fixed wall-clock time `daysAgo` days back. */
function at(daysAgo: number, hours: number, minutes: number): string {
  const date = new Date(LOADED_AT);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export const mockConversations: readonly Conversation[] = [
  {
    id: "conversation-001",
    participantIds: ["seller-001", "seller-006"],
    listingId: "listing-001",
    unreadCount: 2,
    updatedAt: at(0, 10, 32),
    messages: [
      {
        id: "message-001",
        authorId: "seller-006",
        body: "Hi, is the MacBook still available?",
        sentAt: at(0, 10, 29),
      },
      {
        id: "message-002",
        authorId: "seller-001",
        body: "Yes, it is!",
        sentAt: at(0, 10, 30),
      },
      {
        id: "message-003",
        authorId: "seller-006",
        body: "Can we meet today evening?",
        sentAt: at(0, 10, 31),
      },
      {
        id: "message-004",
        authorId: "seller-001",
        body: "Sure, I'm free after 6 PM.",
        sentAt: at(0, 10, 31),
      },
      {
        id: "message-005",
        authorId: "seller-006",
        body: "Great, let's meet at library.",
        sentAt: at(0, 10, 32),
      },
    ],
  },
  {
    id: "conversation-002",
    participantIds: ["seller-001", "seller-002"],
    listingId: "listing-002",
    unreadCount: 0,
    updatedAt: at(1, 17, 5),
    messages: [
      {
        id: "message-006",
        authorId: "seller-001",
        body: "Sold it this morning, sorry!",
        sentAt: at(1, 16, 58),
      },
      {
        id: "message-007",
        authorId: "seller-002",
        body: "Okay, thanks!",
        sentAt: at(1, 17, 5),
      },
    ],
  },
  {
    id: "conversation-003",
    participantIds: ["seller-001", "seller-003"],
    listingId: "listing-006",
    unreadCount: 0,
    updatedAt: at(1, 12, 40),
    messages: [
      {
        id: "message-008",
        authorId: "seller-001",
        body: "Does 4 PM at the hostel gate work?",
        sentAt: at(1, 12, 32),
      },
      {
        id: "message-009",
        authorId: "seller-003",
        body: "Let me check",
        sentAt: at(1, 12, 40),
      },
    ],
  },
  {
    id: "conversation-004",
    participantIds: ["seller-001", "seller-004"],
    listingId: "listing-007",
    unreadCount: 0,
    updatedAt: at(2, 9, 15),
    messages: [
      {
        id: "message-010",
        authorId: "seller-001",
        body: "Sending a picture of the earcups now.",
        sentAt: at(2, 9, 12),
      },
      {
        id: "message-011",
        authorId: "seller-004",
        body: "Photo shared",
        sentAt: at(2, 9, 15),
      },
    ],
  },
  {
    id: "conversation-005",
    participantIds: ["seller-001", "seller-005"],
    listingId: "listing-009",
    unreadCount: 0,
    updatedAt: at(3, 19, 20),
    messages: [
      {
        id: "message-012",
        authorId: "seller-001",
        body: "I can hold the chair until Friday.",
        sentAt: at(3, 19, 14),
      },
      {
        id: "message-013",
        authorId: "seller-005",
        body: "Sure!",
        sentAt: at(3, 19, 20),
      },
    ],
  },
];
