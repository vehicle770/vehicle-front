"use client";

import {
  MessageSquare,
  Send,
  User,
  Settings,
} from "lucide-react";

interface ChatSidebarProps {
  active?: "chat" | "post" | "profile";
}

const menu = [
  {
    id: "chat",
    label: "Chat",
    icon: MessageSquare,
  },
  {
    id: "post",
    label: "Post",
    icon: Send,
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
  },
];

export default function ChatSidebar({
  active = "chat",
}: ChatSidebarProps) {
  return (
    <aside className="w-[110px] h-full bg-[#090909] border-r border-zinc-800 flex flex-col">

      {/* Navigation */}

      <div className="flex-1 pt-10">

        <nav className="space-y-3">

          {menu.map((item) => {

            const Icon = item.icon;
            const isActive = active === item.id;

            return (

              <button
                key={item.id}
                className="relative w-full flex flex-col items-center py-3 transition-all duration-300 group"
              >

                {/* Active Indicator */}

                {isActive && (
                  <div className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-[#F7B500]" />
                )}

                {/* Icon */}

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300
                  ${
                    isActive
                      ? "bg-[#171717] shadow-[0_0_20px_rgba(247,181,0,0.15)]"
                      : "group-hover:bg-[#141414]"
                  }`}
                >
                  <Icon
                    size={22}
                    className={
                      isActive
                        ? "text-[#F7B500]"
                        : "text-zinc-500 group-hover:text-white"
                    }
                  />
                </div>

                <span
                  className={`mt-2 text-sm transition
                  ${
                    isActive
                      ? "text-[#F7B500] font-semibold"
                      : "text-zinc-500 group-hover:text-white"
                  }`}
                >
                  {item.label}
                </span>

              </button>

            );

          })}

        </nav>

      </div>

      {/* Bottom */}

      <div className="border-t border-zinc-800 py-5">

        <button className="w-full flex flex-col items-center group">

          <div className="w-12 h-12 rounded-xl flex items-center justify-center transition group-hover:bg-[#151515]">

            <Settings
              size={20}
              className="text-zinc-500 group-hover:text-white"
            />

          </div>

          <span className="mt-2 text-sm text-zinc-500 group-hover:text-white">
            Settings
          </span>

        </button>

      </div>

    </aside>
  );
}