import type {
  Conversation,
  ConversationId,
  MessageId,
} from "../models/conversation";
import type { User, UserId } from "../../users/models/user";
import type { CampusViewModel } from "../../campuses/mappers/campus-to-view-model";
import type { CampusId } from "../../campuses/models/campus";
import {
  toUserProfileViewModel,
  toUserSummaryViewModel,
  type UserProfileViewModel,
  type UserSummaryViewModel,
} from "../../users/mappers/user-to-view-model";

/**
 * Conversation view models — presentation-ready projections of a
 * `Conversation`.
 *
 * Two shapes, matching the two panes of the finalized Stitch
 * "CampusHaat — Messaging" screen:
 *
 *   - `ConversationListItemViewModel` — one row of the left chat
 *     list: portrait, name, last-message preview, the "10:30 AM" /
 *     "Yesterday" / "2d ago" timestamp, and the olive unread badge.
 *   - `ConversationThreadViewModel` — the open thread: the
 *     correspondent's header (with their "Active 12 min ago" line)
 *     and the ordered message bubbles.
 *
 * Every mapper here is pure: no React, no JSX, no UI imports, no
 * repository access. Which side a bubble sits on is decided here
 * from `authorId` versus the viewer, so no component compares ids.
 * Components receive these shapes and render them directly; no
 * presentational component is handed a raw domain `Conversation`.
 */
export interface ConversationViewContext {
  /** The signed-in student the thread is rendered for. */
  viewerId: UserId;
  usersById: ReadonlyMap<UserId, User>;
  campusesById: ReadonlyMap<CampusId, CampusViewModel>;
}

export interface ConversationListItemViewModel {
  id: ConversationId;
  href: string;
  /** The other person in the thread. */
  participant: UserSummaryViewModel;
  /** Last message body, truncated by the UI. */
  preview: string;
  /** e.g. "10:30 AM", "Yesterday", "2d ago". */
  timestampLabel: string;
  unreadCount: number;
  hasUnread: boolean;
  /** e.g. "2" — omitted from the DOM when there is nothing unread. */
  unreadLabel: string;
}

export interface MessageViewModel {
  id: MessageId;
  body: string;
  /** e.g. "10:29 AM". */
  timestampLabel: string;
  /** True when the viewer wrote it — renders right-aligned/olive. */
  isOutgoing: boolean;
}

export interface ConversationThreadViewModel {
  id: ConversationId;
  /** The other person, with their "Active 12 min ago" line. */
  participant: UserProfileViewModel;
  messages: readonly MessageViewModel[];
  /** Placeholder for the composer input. */
  composerPlaceholder: string;
}

// Fixed locale + UTC-free local clock so a message keeps the exact
// wall-clock time it was written at.
const clockFormatter = new Intl.DateTimeFormat("en-IN", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** Whole days between two instants, by calendar date. */
function calendarDaysAgo(iso: string): number {
  const then = new Date(iso);
  const now = new Date();
  const thenDay = new Date(then.getFullYear(), then.getMonth(), then.getDate());
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((nowDay.getTime() - thenDay.getTime()) / 86_400_000);
}

/**
 * Chat-list timestamp: the clock time today, "Yesterday" for one
 * day back, and "Nd ago" beyond that — exactly the three forms the
 * Stitch chat list uses.
 */
function formatListTimestamp(iso: string): string {
  const days = calendarDaysAgo(iso);
  if (days <= 0) return clockFormatter.format(new Date(iso));
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}

function resolveParticipants(
  conversation: Conversation,
  context: ConversationViewContext,
): { other: User; campus: CampusViewModel } {
  const [first, second] = conversation.participantIds;
  const otherId = first === context.viewerId ? second : first;
  const other = context.usersById.get(otherId);

  if (!other) {
    throw new Error(
      `Conversation ${conversation.id} references unknown user ${otherId}`,
    );
  }

  const campus = context.campusesById.get(other.campusId);
  if (!campus) {
    throw new Error(
      `User ${other.id} references unknown campus ${other.campusId}`,
    );
  }

  return { other, campus };
}

export function toConversationListItemViewModel(
  conversation: Conversation,
  context: ConversationViewContext,
): ConversationListItemViewModel {
  const { other, campus } = resolveParticipants(conversation, context);
  const lastMessage = conversation.messages[conversation.messages.length - 1];

  return {
    id: conversation.id,
    href: `/messages/${conversation.id}`,
    participant: toUserSummaryViewModel(other, campus),
    preview: lastMessage?.body ?? "",
    timestampLabel: formatListTimestamp(conversation.updatedAt),
    unreadCount: conversation.unreadCount,
    hasUnread: conversation.unreadCount > 0,
    unreadLabel: String(conversation.unreadCount),
  };
}

export function toConversationListItemViewModels(
  conversations: readonly Conversation[],
  context: ConversationViewContext,
): readonly ConversationListItemViewModel[] {
  return conversations.map((conversation) =>
    toConversationListItemViewModel(conversation, context),
  );
}

export function toConversationThreadViewModel(
  conversation: Conversation,
  context: ConversationViewContext,
): ConversationThreadViewModel {
  const { other, campus } = resolveParticipants(conversation, context);

  return {
    id: conversation.id,
    participant: toUserProfileViewModel(other, campus),
    messages: conversation.messages.map((message) => ({
      id: message.id,
      body: message.body,
      timestampLabel: clockFormatter.format(new Date(message.sentAt)),
      isOutgoing: message.authorId === context.viewerId,
    })),
    composerPlaceholder: "Type a message...",
  };
}
