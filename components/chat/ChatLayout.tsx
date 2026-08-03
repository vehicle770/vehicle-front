"use client";

import { useState } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import { chatUsers, messages as initialMessages } from "./dummy";

export default function ChatLayout() {
  const [selectedChat, setSelectedChat] = useState(chatUsers[0]);
  const [messages, setMessages] = useState(initialMessages);

  const handleSendMessage = (text: string) => {
    const newMsg = {
      id: Date.now(),
      chatId: selectedChat.id,
      sender: "user" as const,
      type: "text" as const,
      message: text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
<div className="flex h-full w-full bg-[#080808] text-white font-sans antialiased overflow-hidden">      {/* Top Navbar Header */}
      

      {/* Main Body Columns */}
      <div className="flex flex-1 overflow-hidden">
        {/* Column 1: Sidebar Navigation */}

        {/* Column 2: Chat List (Slightly expanded for larger text) */}
        <div className="w-[450px] shrink-0 h-full border-r border-zinc-800/80">
          <ChatList
            chats={chatUsers}
            selectedChat={selectedChat}
            onSelect={setSelectedChat}
          />
        </div>

        {/* Column 3: Chat Window with Max Width Constraint */}
<div className="flex flex-1 min-w-0 bg-[#080808]">
    <ChatWindow
    chat={selectedChat}
    messages={messages}
    onSend={handleSendMessage}
  />
</div>
        </div>
      </div>
  );
}