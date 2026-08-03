"use client";

import { CheckCheck, FileText } from "lucide-react";
import { Message } from "./dummy";

interface Props {
  message: Message;
  isFirst: boolean;
  isLast: boolean;
}

export default function MessageBubble({
  message,
  isFirst,
  isLast,
}: Props) {
    const isUser = message.sender === "user";

  if (message.type === "image") {
    return (
      <div className={`flex w-full items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
        {!isUser && (
          <div className="h-9 w-9 rounded-full bg-[#181818] border border-zinc-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-1">
            P
          </div>
        )}

        <div
          className={`rounded-3xl overflow-hidden w-fit max-w-[420px] ${
            isUser ? "bg-[#F7B500] text-black" : "bg-[#181818] text-white border border-zinc-800"
          }`}
        >
          {message.image && (
            <img
              src={message.image}
              alt="Attachment"
              className="w-full h-48 object-cover"
            />
          )}

          <div className="px-6 py-4">
            <p className="font-semibold text-sm break-words">
              {message.message}
            </p>

            <div className="flex justify-end items-center gap-1.5 mt-2">
              <span className={`text-[11px] font-medium ${isUser ? "text-black/70" : "text-zinc-500"}`}>
                {message.time}
              </span>
              {isUser && <CheckCheck size={15} className="text-black/70" />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (message.type === "file") {
    return (
      <div className={`flex w-full items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
        {!isUser && (
          <div className="h-9 w-9 rounded-full bg-[#181818] border border-zinc-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-1">
            P
          </div>
        )}

        <div className="flex items-center gap-4 rounded-3xl bg-[#181818] px-6 py-4 border border-zinc-800 max-w-[340px] sm:max-w-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222222] text-[#F7B500] shrink-0">
            <FileText size={20} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-white truncate">
              {message.fileName || "BMW_M4_Details.pdf"}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">
              {message.fileSize || "2.4 MB"}
            </p>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-zinc-500 shrink-0 self-end">
            <span>{message.time}</span>
            {isUser && <CheckCheck size={15} className="text-[#F7B500]" />}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex w-full items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
  isLast ? (
    <div className="h-9 w-9 rounded-full bg-[#181818] border border-zinc-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-1">
      P
    </div>
  ) : (
    <div className="w-9 shrink-0" />
  )
)}

      {/* Bubble Container */}
      <div
className={`flex w-fit max-w-[420px] flex-col px-6 py-3.5 rounded-3xl text-sm leading-relaxed ${
              isUser
            ? "bg-[#F7B500] text-black font-medium"
            : "bg-[#181818] text-white border border-zinc-800"
        }`}
      >
        <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
          {message.message}
        </p>

        {/* Timestamp & Status Icon */}
        <div
          className={`flex items-center justify-end gap-1 mt-1 ${
            isUser ? "text-black/75" : "text-zinc-500"
          }`}
        >
          <span className="text-[11px] font-semibold tracking-tight">{message.time}</span>
          {isUser && <CheckCheck size={15} className="text-black/75 translate-y-[0.5px]" />}
        </div>
      </div>
    </div>
  );
}