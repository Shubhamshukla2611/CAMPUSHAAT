import type {
  ConversationQuery,
  ConversationRepository,
} from "./conversation-repository";
import type { Conversation, ConversationId } from "../models/conversation";
import type { User, UserId } from "../../users/models/user";
import type { UserRepository } from "../../users/data/user-repository";
import { mockUserRepository } from "../../users/data/mock-user-repository";
import { mockConversations } from "./mock-conversations";

/**
 * MockConversationRepository — reads chat threads from the static
 * development dataset. The only file in the conversations slice
 * that imports `mock-conversations.ts`; every other layer receives
 * `Conversation` objects through this contract.
 *
 * `search` matches against the other participant's name and the
 * thread's most recent message, which requires resolving users —
 * so this repository holds a `UserRepository` for the same reason
 * `MockListingRepository` does: the join belongs at the data layer,
 * not above it. A Supabase implementation performs the equivalent
 * join in SQL and consumers cannot tell the difference.
 */
export class MockConversationRepository implements ConversationRepository {
  constructor(
    private readonly records: readonly Conversation[] = mockConversations,
    private readonly users: UserRepository = mockUserRepository,
  ) {}

  async getConversations(
    query: ConversationQuery = {},
  ): Promise<readonly Conversation[]> {
    const usersById = await this.usersById();

    return this.records
      .filter((conversation) => {
        if (
          query.participantId &&
          !conversation.participantIds.includes(query.participantId)
        ) {
          return false;
        }

        const needle = query.search?.trim().toLowerCase();
        if (!needle) return true;

        const otherId = query.participantId
          ? otherParticipantId(conversation, query.participantId)
          : conversation.participantIds[1];
        const otherName = usersById.get(otherId)?.name ?? "";
        const lastBody =
          conversation.messages[conversation.messages.length - 1]?.body ?? "";

        return `${otherName} ${lastBody}`.toLowerCase().includes(needle);
      })
      .slice()
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async getConversationById(id: ConversationId): Promise<Conversation | null> {
    return this.records.find((conversation) => conversation.id === id) ?? null;
  }

  async getUnreadCount(participantId: UserId): Promise<number> {
    return this.records
      .filter((conversation) =>
        conversation.participantIds.includes(participantId),
      )
      .reduce((total, conversation) => total + conversation.unreadCount, 0);
  }

  private async usersById(): Promise<ReadonlyMap<UserId, User>> {
    const users = await this.users.getUsers();
    return new Map(users.map((user) => [user.id, user] as const));
  }
}

/** The participant who is not `viewerId`. */
export function otherParticipantId(
  conversation: Conversation,
  viewerId: UserId,
): UserId {
  const [first, second] = conversation.participantIds;
  return first === viewerId ? second : first;
}

export const mockConversationRepository = new MockConversationRepository();
