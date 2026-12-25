import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessagingView } from "@/components/messaging/messaging-view";
import { loadMessagingView } from "@/backend/conversations/data/load-messaging-view";

export const metadata: Metadata = {
  title: "Chats | CampusHaat",
  description: "Your CampusHaat conversations with buyers and sellers.",
};

/**
 * One conversation ("/messages/[id]") — the same Messaging screen
 * with a named thread open.
 *
 * The chat-list rows link here (`ConversationListItemViewModel.href`),
 * so this route exists to make the Stitch list navigable; it renders
 * exactly the same design, with no additional UI.
 */
export default async function Conversation({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await loadMessagingView(id);

  if (!data.thread) notFound();

  return <MessagingView {...data} threadSelected />;
}
