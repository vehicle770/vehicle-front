"use client";

import { Phone, Video, MoreVertical } from "lucide-react";
import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import { ChatUser, Message } from "./dummy";
import ChatInput from "./ChatInput";

interface ChatWindowProps {
  chat: ChatUser;
  messages: Message[];
  onSend: (text:string) => void;
}

export default function ChatWindow({
    chat,
    messages,
    onSend,
}: ChatWindowProps) {
  const chatMessages = messages.filter((message) => message.chatId === chat.id);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chatMessages]);

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#0B0B0B] via-[#0D0D0D] to-[#111111]">
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-20 flex h-20 shrink-0 items-center justify-between border-b border-zinc-800 bg-[#0F0F0F] px-6 sm:px-8">
        {/* Dealer Info */}
        <div className="flex items-center gap-4 min-w-0">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 text-lg font-bold text-white">
              {chat.avatar}
            </div>
            {chat.online && (
              <div className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#0F0F0F] bg-[#F7B500]" />
            )}
          </div>

          {/* Dealer Details */}
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-white truncate">{chat.name}</h2>
            <div className="mt-0.5 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#F7B500]" />
              <span className="text-xs font-medium text-[#F7B500]">
                Dealer • Online
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
       
      </header>

      {/* ================= CHAT AREA ================= */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-8 py-6">
<div className="flex w-full flex-col">          {/* Date Divider */}
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-zinc-800/80" />
            <span className="rounded-full border border-zinc-800 bg-[#171717] px-4 py-1 text-xs font-medium text-zinc-400">
              Today
            </span>
            <div className="h-px flex-1 bg-zinc-800/80" />
          </div>

          {/* Messages or Empty State */}
          {chatMessages.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#171717] text-3xl">
                🚗
              </div>
              <h2 className="text-xl font-bold text-white">
                Start your conversation
              </h2>
              <p className="mt-2 max-w-sm text-sm text-zinc-500">
                Send your first message to begin chatting with this dealer.
              </p>
            </div>
          ) : (
            <div className="space-y-4 w-full">
              {chatMessages.map((message, index) => (
  <MessageBubble
    key={message.id}
    message={message}
    isFirst={
      index === 0 ||
      chatMessages[index - 1].sender !== message.sender
    }
    isLast={
      index === chatMessages.length - 1 ||
      chatMessages[index + 1].sender !== message.sender
    }
  />
))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="shrink-0 border-t border-zinc-800/80 bg-[#0F0F0F] px-4 sm:px-8 py-4">
<div className="w-full">
  <ChatInput onSend={onSend} />
        </div>
      </footer>
    </section>
  );
}