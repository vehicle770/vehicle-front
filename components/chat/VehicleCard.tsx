"use client";

import { CheckCheck } from "lucide-react";

interface VehicleCardProps {
  image?: string;
  title: string;
  price?: string;
  details?: string;
  time: string;
  isUser?: boolean;
}

export default function VehicleCard({
  image = "/bmw-m4.jpg",
  title = "BMW M4 Competition",
  price = "$84,300",
  details = "2024 • 3.0L Twin-Turbo • 503 HP",
  time,
  isUser = false,
}: VehicleCardProps) {
  return (
    <div
      className={`rounded-3xl overflow-hidden max-w-sm border transition ${
        isUser
          ? "bg-[#F7B500] text-black border-[#F7B500]"
          : "bg-[#181818] text-white border-zinc-800"
      }`}
    >
      {/* Vehicle Image Container */}
      <div className="relative w-full h-48 bg-zinc-900 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {price && (
          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#F7B500]">
            {price}
          </div>
        )}
      </div>

      {/* Vehicle Details Section */}
      <div className="p-4">
        <h4 className={`font-bold text-base leading-snug ${isUser ? "text-black" : "text-white"}`}>
          {title}
        </h4>
        <p className={`text-xs mt-1 font-medium ${isUser ? "text-black/80" : "text-zinc-400"}`}>
          {details}
        </p>

        {/* Timestamp & Status Indicator */}
        <div className="flex justify-end items-center gap-1.5 mt-3">
          <span className={`text-[11px] font-semibold ${isUser ? "text-black/70" : "text-zinc-500"}`}>
            {time}
          </span>
          {isUser && <CheckCheck size={16} className="text-black/80" />}
        </div>
      </div>
    </div>
  );
}