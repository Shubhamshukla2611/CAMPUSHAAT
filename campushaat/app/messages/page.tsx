import type { Metadata } from "next";
import { MessagingView } from "@/components/messaging/messaging-view";
import { loadMessagingView } from "@/backend/conversations/data/load-messaging-view";

export const metadata: Metadata = {
  title: "Chats | CampusHaat",
  description: "Your CampusHaat conversations with buyers and sellers.",
};

/**
 * Messages ("/messages") — the chat list with the most recent
 * thread open, which is the state the Stitch export is drawn in.
 *
 * Stitch: "CampusHaat - Messaging (Desktop Optimized)",
 * projects/7622826422898736329/screens/f51ee06fea52489195b0e9b1e6e47744
 * (resolved by title from a live `list_screens` call).
 *
 * A Server Component data loader only: the whole fan-out lives in
 * `loadMessagingView`, in the conversations data layer, so this
 * route and `/messages/[id]` share one implementation and this
 * component only renders the view models it is handed.
 */
export default async function Messages() {
  const data = await loadMessagingView();
  return <MessagingView {...data} />;
}
