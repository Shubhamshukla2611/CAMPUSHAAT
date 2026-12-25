import type { Conversation, ConversationId } from "../models/conversation";
import type { UserId } from "../../users/models/user";

/**
 * ConversationQuery — the filter set the messaging screen needs.
 *
 * Every field is optional; omitting one means "no constraint".
 * The shape is deliberately declarative (plain ids and a search
 * string) rather than expressing anything about how a backend
 * executes it. A Supabase implementation translates these into
 * `.eq()` / `.ilike()` calls against a conversations table; the
 * mock implementation translates them into array predicates.
 */
export interface ConversationQuery {
  /** Only threads this user takes part in. */
  participantId?: UserId;
  /**
   * Case-insensitive match against the other participant's name and
   * the thread's most recent message — what the chat list's
   * "Search chats…" field filters on.
   */
  search?: string;
}

/**
 * ConversationRepository — interface for fetching chat threads.
 *
 * Implementations must be safe to call from server components and
 * from client components alike. The contract speaks only in domain
 * objects and Promises, so the data source can change without
 * touching mappers, view models, or UI.
 *
 * Supabase replacement plan:
 *   1. Create `supabase-conversation-repository.ts` in this
 *      directory, implementing this exact interface — translating
 *      `ConversationQuery` into `.eq()` / `.ilike()` and selecting
 *      messages via a foreign-key join.
 *   2. Swap the export consumers resolve, OR compose via a thin
 *      module that picks at runtime.
 *   3. UI / mappers / view-models stay unchanged.
 */
export interface ConversationRepository {
  /** Returns threads matching `query`, most recently active first. */
  getConversations(
    query?: ConversationQuery,
  ): Promise<readonly Conversation[]>;
  /** Returns a single thread by id, or null if not found. */
  getConversationById(id: ConversationId): Promise<Conversation | null>;
  /** Total unread messages across every thread for `participantId`. */
  getUnreadCount(participantId: UserId): Promise<number>;
}
