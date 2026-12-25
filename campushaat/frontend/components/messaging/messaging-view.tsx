import Link from "next/link";
import { clsx } from "clsx";
import { SiteFooter } from "@/components/layout/site-footer";
import type {
  ConversationListItemViewModel,
  ConversationThreadViewModel,
} from "@/backend/conversations/mappers/conversation-to-view-model";

/**
 * MessagingView — the finalized Stitch "CampusHaat - Messaging
 * (Desktop Optimized)" screen.
 *
 * Reproduced verbatim from that export: a full-height two-pane
 * layout on the `#FDFBF7` cream ground — a fixed 350px chat list
 * behind a `#F3EFE4` hairline, and a message pane that fills the
 * rest. The list's open row sits on `#F3EFE4` while the others
 * highlight to `#F8F6F0` on hover; the open row alone carries the
 * olive unread badge. Bubbles are `max-w-[70%]` with one square
 * corner on the sender's side — cream for incoming, `#435334` for
 * outgoing — and the timestamp sits outside and below each one.
 *
 * The app's `MessageBubble` primitive is not used: it renders a
 * white bordered incoming bubble with a paired avatar and a
 * `rounded-bl-none` corner, where this screen has an avatar-less
 * cream bubble squared at `rounded-tl-sm`.
 *
 * Which side a bubble sits on is decided by the mapper from the
 * message author versus the viewer, so this component compares no
 * ids and formats no times.
 */
export type MessagingViewProps = {
  conversations: readonly ConversationListItemViewModel[];
  /** The open thread, or null when the viewer has no conversations. */
  thread: ConversationThreadViewModel | null;
  /** Id of the row rendered as open. */
  activeConversationId: string | null;
  /**
   * Whether the viewer explicitly opened this thread (`/messages/[id]`)
   * rather than it being the one `/messages` defaults open to match the
   * export's drawn state.
   *
   * Only the single-pane mobile layout reads this: `activeConversationId`
   * cannot answer it, because `/messages` always resolves a thread, so
   * keying the panes off that id would strand phone users on the thread
   * with no route back to the list.
   */
  threadSelected?: boolean;
};

export function MessagingView({
  conversations,
  thread,
  activeConversationId,
  threadSelected = false,
}: MessagingViewProps) {
  return (
    /* Column rather than a clipped `h-screen` box, so the footer this
       app puts on every screen can sit below the conversation. The chat
       itself still claims a full viewport, so nothing about the two-pane
       layout changes — the footer is simply reached by scrolling past
       it, instead of being clipped away by `overflow-hidden`. */
    <div className="flex min-h-screen w-full flex-col bg-[#FDFBF7]">
      <div className="flex h-screen w-full shrink-0 overflow-hidden bg-[#FDFBF7]">
        {/* Below `lg` the two panes do not fit side by side (350px of a
            390px screen), so exactly one is shown: the list until a
            conversation is chosen, then the thread. `/messages` and
            `/messages/[id]` are already separate routes, so navigating
            between them is what swaps the pane — no client state and no
            change to the desktop two-pane layout at `lg`+. */}
        <aside
          className={clsx(
            "w-full flex-shrink-0 flex-col border-r border-[#F3EFE4] bg-[#FDFBF7] lg:flex lg:w-[350px]",
            threadSelected ? "hidden" : "flex",
          )}
        >
          <div className="p-6 pb-4">
            {/* The screen carries none of the app's chrome otherwise, so
                the brand mark sits at the head of the list — both to
                place the screen and, with the labelled link under it, to
                give the only route back out at any width. */}
            <Link
              href="/dashboard"
              aria-label="CampusHaat home"
              className="-ml-1 mb-5 flex w-fit items-center gap-2 rounded-xl px-1 py-1 text-[#435334] transition-colors hover:bg-[#F3EFE4]"
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-3xl leading-none"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                potted_plant
              </span>
              <span>
                <span className="block text-xl font-bold leading-none tracking-tight">
                  CAMPUSHAAT
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider opacity-80">
                  Your Campus Marketplace
                </span>
              </span>
            </Link>

            <Link
              href="/dashboard"
              className="mb-4 -ml-1 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 text-sm font-medium text-gray-600 transition-colors hover:bg-[#F3EFE4] hover:text-gray-900"
            >
              <span aria-hidden="true" className="material-symbols-outlined block text-lg leading-none">
                arrow_back
              </span>
              Dashboard
            </Link>
            <h2 className="mb-4 font-display text-2xl text-gray-800">Chats</h2>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    clipRule="evenodd"
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  />
                </svg>
              </div>
              <input
                type="text"
                aria-label="Search chats"
                placeholder="Search chats..."
                className="block w-full rounded-xl border-none bg-[#F8F6F0] py-2 pl-10 pr-3 text-sm font-medium leading-5 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#435334]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-4">
            {conversations.map((conversation) => {
              const isActive = conversation.id === activeConversationId;
              return (
                <Link
                  key={conversation.id}
                  href={conversation.href}
                  className={clsx(
                    "mb-2 flex cursor-pointer items-center rounded-xl p-3",
                    isActive
                      ? "bg-[#F3EFE4]"
                      : "transition-colors hover:bg-[#F8F6F0]",
                  )}
                >
                  {conversation.participant.avatarSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={conversation.participant.avatarAlt}
                      className="mr-4 h-12 w-12 rounded-full object-cover"
                      src={conversation.participant.avatarSrc}
                    />
                  ) : (
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EBE4D5] text-base font-semibold text-[#435334]">
                      {conversation.participant.initials}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-baseline justify-between">
                      <h3 className="truncate text-sm font-semibold text-gray-900">
                        {conversation.participant.name}
                      </h3>
                      <span
                        className={clsx(
                          "text-xs",
                          isActive ? "text-gray-500" : "text-gray-400",
                        )}
                      >
                        {conversation.timestampLabel}
                      </span>
                    </div>
                    <p
                      className={clsx(
                        "truncate text-sm",
                        isActive ? "text-gray-600" : "text-gray-500",
                      )}
                    >
                      {conversation.preview}
                    </p>
                  </div>

                  {conversation.hasUnread ? (
                    <div className="ml-2 flex-shrink-0">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#435334] text-xs font-semibold text-white">
                        {conversation.unreadLabel}
                      </span>
                    </div>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </aside>

        <main
          className={clsx(
            "relative flex-1 flex-col bg-[#FDFBF7] lg:flex",
            threadSelected ? "flex" : "hidden",
          )}
        >
          {thread ? (
            <>
              <header className="z-10 flex items-center justify-between border-b border-[#F3EFE4] bg-[#FDFBF7] p-6">
                <div className="flex items-center">
                  {/* The only route back to the list on mobile, where the
                      list pane is hidden. Not rendered at `lg`+, where
                      both panes are visible at once. */}
                  <Link
                    href="/messages"
                    aria-label="Back to chats"
                    className="mr-3 -ml-1 text-gray-600 transition-colors hover:text-gray-900 lg:hidden"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined block text-2xl leading-none">
                      arrow_back
                    </span>
                  </Link>
                  {thread.participant.avatarSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={thread.participant.avatarAlt}
                      className="mr-4 h-12 w-12 rounded-full object-cover"
                      src={thread.participant.avatarSrc}
                    />
                  ) : (
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EBE4D5] text-base font-semibold text-[#435334]">
                      {thread.participant.initials}
                    </span>
                  )}
                  <div>
                    <h2 className="font-display text-xl font-semibold text-gray-900">
                      {thread.participant.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {thread.participant.lastActiveLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-gray-600">
                  <button
                    type="button"
                    aria-label="Conversation options"
                    className="hover:text-gray-900 focus:outline-none"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </div>
              </header>

              <div className="flex flex-1 flex-col space-y-8 overflow-y-auto p-8">
                {thread.messages.map((message) => (
                  <div
                    key={message.id}
                    className={clsx(
                      "flex w-full flex-col",
                      message.isOutgoing ? "items-end" : "items-start",
                    )}
                  >
                    <div
                      className={clsx(
                        "relative max-w-[70%] rounded-2xl p-4 shadow-sm",
                        message.isOutgoing
                          ? "rounded-tr-sm bg-[#435334] text-white"
                          : "rounded-tl-sm bg-[#F3EFE4] text-gray-800",
                      )}
                    >
                      <p>{message.body}</p>
                    </div>
                    <span
                      className={clsx(
                        "mt-2 text-xs text-gray-400",
                        message.isOutgoing ? "mr-2" : "ml-2",
                      )}
                    >
                      {message.timestampLabel}
                    </span>
                  </div>
                ))}
              </div>

              <div className="z-10 border-t border-[#F3EFE4] bg-[#FDFBF7] p-6">
                <div className="mx-auto flex max-w-4xl items-center space-x-4">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      aria-label="Message"
                      placeholder={thread.composerPlaceholder}
                      className="w-full rounded-full border-none bg-[#F8F6F0] py-4 pl-6 pr-12 text-gray-800 shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#435334]"
                    />
                    <button
                      type="button"
                      aria-label="Attach a file"
                      className="absolute right-4 top-1/2 -translate-y-1/2 transform text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      <svg
                        aria-hidden="true"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label="Send message"
                    className="rounded-full bg-[#435334] p-4 text-white shadow-md transition-colors hover:bg-[#2A331B] focus:outline-none focus:ring-2 focus:ring-[#435334] focus:ring-offset-2"
                  >
                    <svg
                      aria-hidden="true"
                      className="-ml-1 -mt-1 h-6 w-6 rotate-45 transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
