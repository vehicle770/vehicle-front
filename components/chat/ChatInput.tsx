"use client";

import { Paperclip, Smile, Send } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend?: (text: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [text, setText] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (onSend) onSend(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSend}
      className="flex items-center gap-3 rounded-full border border-zinc-800 bg-[#121212] px-4 py-2"
    >
      <button
        type="button"
        aria-label="Attach file"
        className="text-zinc-400 hover:text-white transition shrink-0"
      >
        <Paperclip size={18} />
      </button>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 bg-transparent text-xs text-white placeholder:text-zinc-500 outline-none border-none focus:ring-0"
      />

      <button
        type="button"
        aria-label="Choose emoji"
        className="text-zinc-400 hover:text-white transition shrink-0"
      >
        <Smile size={18} />
      </button>

      <button
        type="submit"
        aria-label="Send message"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7B500] text-black transition hover:bg-[#e0a400] shrink-0"
      >
        <Send size={14} className="translate-x-[-0.5px]" />
      </button>
    </form>
  );
}