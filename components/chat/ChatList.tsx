"use client";

import { Search, SquarePen, Inbox, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { ChatUser } from "./dummy";

interface ChatListProps {
  chats: ChatUser[];
  selectedChat: ChatUser;
  onSelect: (chat: ChatUser) => void;
}

export default function ChatList({
  chats,
  selectedChat,
  onSelect,
}: ChatListProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "favourite">("all");

  const unreadTotal = useMemo(() => {
    return chats.reduce((acc, chat) => acc + (chat.unread > 0 ? 1 : 0), 0);
  }, [chats]);

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      const searchMatch =
        chat.name.toLowerCase().includes(search.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(search.toLowerCase());

      if (filter === "unread") {
        return searchMatch && chat.unread > 0;
      }

      if (filter === "favourite") {
        return searchMatch && chat.id <= 2;
      }

      return searchMatch;
    });
  }, [chats, search, filter]);

  return (
    <aside className="flex h-full w-full flex-col border-r border-zinc-900 bg-[#0A0A0A] font-sans">
      {/* ================= HEADER ================= */}
      <div className="px-4 pt-5 pb-2">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-white">
            Chats
          </h1>

          <button
            aria-label="New chat"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#141414] text-zinc-300 transition hover:bg-[#1f1f1f]"
          >
            <SquarePen size={18} />
          </button>
        </div>

        {/* ================= SEARCH ================= */}
        <div className="relative mt-5">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dealers, cars, or messages..."
            className="h-11 w-full rounded-xl border border-zinc-800/80 bg-[#121212] pl-10 pr-3 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-zinc-700"
          />
        </div>

        {/* ================= FILTERS ================= */}
        <div className="mt-5 mb-4 flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <button
              onClick={() => setFilter("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === "all"
                  ? "bg-[#F7B500] text-black font-semibold"
                  : "bg-[#141414] border border-zinc-800 text-zinc-300 hover:bg-[#1a1a1a]"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setFilter("unread")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === "unread"
                  ? "bg-[#F7B500] text-black font-semibold"
                  : "bg-[#141414] border border-zinc-800 text-zinc-300 hover:bg-[#1a1a1a]"
              }`}
            >
              Unread {unreadTotal > 0 && <span className="ml-1 opacity-80">{unreadTotal}</span>}
            </button>

            <button
              onClick={() => setFilter("favourite")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === "favourite"
                  ? "bg-[#F7B500] text-black font-semibold"
                  : "bg-[#141414] border border-zinc-800 text-zinc-300 hover:bg-[#1a1a1a]"
              }`}
            >
              Favourites
            </button>
          </div>

          <button 
            aria-label="Filter options"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-[#141414] text-zinc-400 hover:text-white"
          >
            <SlidersHorizontal size={14} />
          </button>
        </div>
      </div>

      {/* ================= CHAT LIST ================= */}
      <div className="flex-1 overflow-y-auto p-3 pt-2 pb-3 flex flex-col gap-3">
        {filteredChats.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#141414]">
              <Inbox size={22} className="text-zinc-500" />
            </div>
            <h2 className="mt-3 text-sm font-semibold text-white">
              No chats found
            </h2>
            <p className="mt-1 text-[11px] text-zinc-500">Try another search.</p>
          </div>
        )}

        {filteredChats.map((chat) => {
          const isActive = selectedChat?.id === chat.id;

          return (
            <button
              key={chat.id}
              onClick={() => onSelect(chat)}
              className={`
                group
                flex
                w-full
                items-center
                gap-3
                rounded-[20px]
                p-3.5
                text-left
                transition-all
                duration-200
                shrink-0
                ${
                  isActive
                    ? "bg-[#161616] border border-zinc-800"
                    : "bg-[#111111]/90 border border-transparent hover:bg-[#151515]"
                }
              `}
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800/80 bg-zinc-900 text-sm font-bold text-white">
                  {chat.avatar}
                </div>

                {chat.online && (
                  <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#111111] bg-[#F7B500]" />
                )}
              </div>

              {/* Chat Name & Message */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-white">
                  {chat.name}
                </h3>
                <p className="mt-1 truncate text-xs text-zinc-400">
                  {chat.lastMessage}
                </p>
              </div>

              {/* Time & Unread Badge Column */}
              <div className="flex shrink-0 flex-col items-end justify-between self-stretch py-0.5">
                <span className="text-[11px] font-normal text-zinc-500">
                  {chat.lastTime}
                </span>

                {chat.unread > 0 ? (
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F7B500] text-[10px] font-bold text-black">
                    {chat.unread}
                  </div>
                ) : (
                  <div className="h-5" />
                )}
              </div>
            </button>
          );
        })}

        {filteredChats.length > 0 && (
          <div className="py-2 text-center text-[11px] text-zinc-600">
            {filteredChats.length} {filteredChats.length === 1 ? "chat" : "chats"}
          </div>
        )}
      </div>
    </aside>
  );
}