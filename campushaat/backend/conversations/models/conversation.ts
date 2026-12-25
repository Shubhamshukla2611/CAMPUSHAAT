import type { ListingId } from "../../listings/models/listing";
import type { UserId } from "../../users/models/user";

/**
 * Conversation — a one-to-one chat thread domain model.
 *
 * Modelled on exactly what the finalized Stitch "CampusHaat —
 * Messaging" screen presents and nothing more:
 *
 *   - `participantIds`  the two people in the thread. Users are
 *                       referenced by id, not embedded, the way a
 *                       join table stores them; the repository
 *                       resolves them into `User` domain models.
 *   - `listingId`       the item the thread is about, so a chat can
 *                       be opened from a listing. `null` for a
 *                       thread with no item attached.
 *   - `messages`        the full ordered thread rendered in the
 *                       message pane.
 *   - `unreadCount`     the olive badge on a chat-list row.
 *   - `updatedAt`       drives both the chat-list ordering and the
 *                       row's "10:30 AM" / "Yesterday" / "2d ago"
 *                       timestamp.
 *
 * `Message.authorId` is a `UserId` rather than an "incoming" /
 * "outgoing" flag, so which side a bubble renders on is decided by
 * the mapper against the current viewer — not baked into the data.
 */
export type ConversationId = string;

export type MessageId = string;

export interface Message {
  /** Stable identifier. */
  id: MessageId;
  /** Author of this message. */
  authorId: UserId;
  /** Plain-text body. */
  body: string;
  /** ISO-8601 timestamp. */
  sentAt: string;
}

export interface Conversation {
  /** Stable identifier. */
  id: ConversationId;
  /** The two people in this thread. */
  participantIds: readonly [UserId, UserId];
  /** The listing this thread is about, if any. */
  listingId: ListingId | null;
  /** Ordered oldest-first. */
  messages: readonly Message[];
  /** Messages the viewer has not read yet. */
  unreadCount: number;
  /** ISO-8601 timestamp of the most recent activity. */
  updatedAt: string;
}
