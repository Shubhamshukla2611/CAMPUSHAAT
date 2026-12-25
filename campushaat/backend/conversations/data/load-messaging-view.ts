import { repositories } from "../../repositories";
import { toCampusViewModels } from "../../campuses/mappers/campus-to-view-model";
import {
  toConversationListItemViewModels,
  toConversationThreadViewModel,
  type ConversationListItemViewModel,
  type ConversationThreadViewModel,
  type ConversationViewContext,
} from "../mappers/conversation-to-view-model";

/**
 * Messaging data loader.
 *
 * Both messaging routes — `/messages` (which opens the most recent
 * thread) and `/messages/[id]` (which opens a named one) — need the
 * identical fan-out: the signed-in student, every campus, every user
 * the threads reference, the viewer's threads, and one open thread.
 * Rather than duplicating that in two page components, it is
 * assembled once here, in the data layer, and both routes receive
 * finished view models.
 *
 * This module reaches for repositories, never for `mock-*` data, and
 * returns nothing but view models — no domain object crosses back
 * out of it.
 */
export interface MessagingViewData {
  conversations: readonly ConversationListItemViewModel[];
  thread: ConversationThreadViewModel | null;
  activeConversationId: string | null;
}

export async function loadMessagingView(
  requestedConversationId?: string,
): Promise<MessagingViewData> {
  const [viewer, users, campuses] = await Promise.all([
    repositories.users.getCurrentUser(),
    repositories.users.getUsers(),
    repositories.campuses.getCampuses(),
  ]);

  if (!viewer) {
    throw new Error("No signed-in student resolved from the user data layer.");
  }

  const context: ConversationViewContext = {
    viewerId: viewer.id,
    usersById: new Map(users.map((user) => [user.id, user] as const)),
    campusesById: new Map(
      toCampusViewModels(campuses).map((campus) => [campus.id, campus] as const),
    ),
  };

  const conversations = await repositories.conversations.getConversations({
    participantId: viewer.id,
  });

  const openConversation = requestedConversationId
    ? (conversations.find(
        (conversation) => conversation.id === requestedConversationId,
      ) ?? null)
    : (conversations[0] ?? null);

  return {
    conversations: toConversationListItemViewModels(conversations, context),
    thread: openConversation
      ? toConversationThreadViewModel(openConversation, context)
      : null,
    activeConversationId: openConversation?.id ?? null,
  };
}
