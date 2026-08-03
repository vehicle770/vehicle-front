"use client";

import { MessageSquare, PlusSquare, User } from "lucide-react";

interface MobileNavProps {
  activeTab: "chat" | "post" | "profile";
  onSelectTab: (tab: "chat" | "post" | "profile") => void;
}

export default function MobileNav({ activeTab, onSelectTab }: MobileNavProps) {
  return (
    <nav className="flex h-14 w-full items-center justify-around border-t border-zinc-800 bg-[#0A0A0A] px-4 shrink-0">
      {/* Chat Tab */}
      <button
        type="button"
        onClick={() => onSelectTab("chat")}
        className={`flex flex-col items-center text-[10px] transition ${
          activeTab === "chat" ? "text-[#F7B500]" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        <MessageSquare size={18} />
        <span className="mt-0.5 font-medium">Chat</span>
      </button>

      {/* Post Tab */}
      <button
        type="button"
        onClick={() => onSelectTab("post")}
        className={`flex flex-col items-center text-[10px] transition ${
          activeTab === "post" ? "text-[#F7B500]" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        <PlusSquare size={18} />
        <span className="mt-0.5 font-medium">Post</span>
      </button>

      {/* Profile Tab */}
      <button
        type="button"
        onClick={() => onSelectTab("profile")}
        className={`flex flex-col items-center text-[10px] transition ${
          activeTab === "profile" ? "text-[#F7B500]" : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        <User size={18} />
        <span className="mt-0.5 font-medium">Profile</span>
      </button>
    </nav>
  );
}