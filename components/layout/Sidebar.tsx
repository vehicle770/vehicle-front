"use client";

import {
  MessageSquare,
  Send,
  User,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";


const menu = [
  {
    label: "Chat",
    href: "/dealer/chat",
    icon: MessageSquare,
  },
  {
    label: "Post",
    href: "/dealer/post",
    icon: Send,
  },
  {
    label: "Profile",
    href: "/dealer/profile",
    icon: User,
  },
];

export default function Sidebar() {
  const pathname = usePathname(); 
  return (
    <aside className="w-[110px] h-full bg-[#090909] border-r border-zinc-800 flex flex-col">

      {/* Navigation */}

      <div className="flex-1 pt-10">

        <nav className="space-y-3">

          {menu.map((item) => {

            const Icon = item.icon;
const isActive = pathname === item.href;
            return (

              <Link
  href={item.href}
  key={item.href}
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

              </Link>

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