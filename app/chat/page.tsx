"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { ChatSidebar } from "@/components/chat/chatSidebar";
import { ChatRoom } from "@/components/chat/chatRoom";
import { ListingContextPanel } from "@/components/chat/ListingContextPanel";
import { ChatConversation, INITIAL_CONVERSATIONS } from "@/data/chatData";

export default function ChatPage() {
  const [conversations, setConversations] = useState<ChatConversation[]>(
    INITIAL_CONVERSATIONS
  );
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_CONVERSATIONS[0].id
  );

  useEffect(() => {
    const listingId = new URLSearchParams(window.location.search).get("listing");
    if (!listingId) return;

    const conversation = INITIAL_CONVERSATIONS.find(
      (item) => item.listingId === listingId
    );
    if (conversation) setSelectedId(conversation.id);
  }, []);

  const activeConversation =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const handleSelectConversation = (id: string) => {
    setSelectedId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  };

  const handleSendMessage = (text: string) => {
    const time = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setConversations((prev) =>
      prev.map((conv) => {
        if (conv.id !== activeConversation.id) return conv;
        return {
          ...conv,
          lastMessage: text,
          lastTime: time,
          messages: [
            ...conv.messages,
            {
              id: `msg-${Date.now()}`,
              sender: "buyer",
              text,
              time,
            },
          ],
        };
      })
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/40 text-gray-900">
      <Navbar />

      <main className="w-full flex-1">
        <div className="grid h-[calc(100vh-64px)] min-h-[560px] grid-cols-1 overflow-hidden border-x border-b border-slate-200 bg-white shadow-sm md:grid-cols-[300px_1fr] lg:grid-cols-[300px_1fr_290px]">
          <ChatSidebar
            conversations={conversations}
            selectedId={activeConversation.id}
            onSelect={handleSelectConversation}
          />

          <ChatRoom
            conversation={activeConversation}
            onSendMessage={handleSendMessage}
          />

          <ListingContextPanel conversation={activeConversation} />
        </div>
      </main>
    </div>
  );
}