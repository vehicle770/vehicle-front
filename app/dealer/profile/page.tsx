"use client";

import {
  Camera,
  Lock,
  Pencil,
  Share2,
  Send,
  Settings,
} from "lucide-react";
import Link from "next/link";

export default function DealerProfile() {
  return (
    <section className="h-full overflow-y-auto bg-[#080808] p-8">
      <div className="mx-auto max-w-6xl">

        {/* ================= HEADER ================= */}

        <div className="mb-8 flex items-center justify-between">

          <div>
            <h1 className="text-4xl font-bold text-white">
              Profile
            </h1>

            <p className="mt-2 text-zinc-400">
              Manage your dealership profile.
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-[#111111] transition hover:border-[#F7B500]">

              <Send
                size={18}
                className="text-zinc-300"
              />

            </button>

            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-[#111111] transition hover:border-[#F7B500]">

              <Settings
                size={18}
                className="text-zinc-300"
              />

            </button>

          </div>

        </div>

        {/* ================= PROFILE CARD ================= */}

        <div className="rounded-3xl border border-zinc-800 bg-[#111111] p-8">

          <div className="flex items-center justify-between">

            {/* LEFT SIDE */}

            <div className="flex items-center gap-6">

              {/* Profile Image */}

              <div className="relative">

                <div className="h-28 w-28 rounded-full border-2 border-zinc-700 bg-[#181818]" />

                <button className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#111111] bg-[#F7B500]">

                  <Camera
                    size={18}
                    className="text-black"
                  />

                </button>

              </div>

              {/* Shop Details */}

              <div>

                <h2 className="text-2xl font-bold text-white">
                  Prestige Motors
                </h2>

                <div className="mt-2 flex items-center gap-2">

                  <Lock
                    size={15}
                    className="text-zinc-500"
                  />

                  <span className="text-sm text-zinc-400">
                    Locked Mail ID
                  </span>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="flex items-center">

              {/* Total Posts */}

              <div className="px-10 text-center">

                <h3 className="text-3xl font-bold text-white">
                  24
                </h3>

                <p className="mt-2 text-sm text-zinc-500">
                  Total Posts
                </p>

              </div>

              {/* Divider */}

              <div className="h-16 w-px bg-zinc-800" />

              {/* Followers */}

              <div className="px-10 text-center">

                <h3 className="text-3xl font-bold text-white">
                  128
                </h3>

                <p className="mt-2 text-sm text-zinc-500">
                  Followers
                </p>

              </div>

            </div>

          </div>

                    {/* ================= ACTION BUTTONS ================= */}

          <div className="mt-8 border-t border-zinc-800 pt-8">

            <div className="grid grid-cols-2 gap-5">

              {/* Edit Profile */}

           <Link
  href="/dealer/profile/edit"
  className="flex items-center justify-center gap-3 rounded-2xl border border-zinc-700 bg-[#171717] py-4 text-white transition hover:border-[#F7B500]"
>
  <Pencil size={18} className="text-[#F7B500]" />
  <span>Edit Profile</span>
</Link>

              {/* Share Profile */}

              <button
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  border
                  border-zinc-700
                  bg-[#171717]
                  py-4
                  text-white
                  transition
                  hover:border-[#F7B500]
                  hover:bg-[#1d1d1d]
                "
              >
                <Share2
                  size={18}
                  className="text-[#F7B500]"
                />

                <span className="font-medium">
                  Share Profile
                </span>

              </button>

            </div>

          </div>

                    {/* ================= HIGHLIGHTS ================= */}

          <div className="mt-10 border-t border-zinc-800 pt-8">

            <h3 className="mb-6 text-lg font-semibold text-white">
              Highlights
            </h3>

            <div className="flex items-center gap-6 overflow-x-auto pb-2">

              {/* Highlight 1 */}

              <div className="flex flex-col items-center gap-3">

                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-zinc-700 bg-[#171717] transition hover:border-[#F7B500]">

                  <Camera
                    size={24}
                    className="text-zinc-500"
                  />

                </div>

                <span className="text-xs text-zinc-500">
                  Add
                </span>

              </div>

              {/* Highlight 2 */}

              <div className="flex flex-col items-center gap-3">

                <div className="h-20 w-20 rounded-full border-2 border-zinc-700 bg-[#171717]" />

                <span className="text-xs text-zinc-500">
                  Featured
                </span>

              </div>

              {/* Highlight 3 */}

              <div className="flex flex-col items-center gap-3">

                <div className="h-20 w-20 rounded-full border-2 border-zinc-700 bg-[#171717]" />

                <span className="text-xs text-zinc-500">
                  SUVs
                </span>

              </div>

              {/* Highlight 4 */}

              <div className="flex flex-col items-center gap-3">

                <div className="h-20 w-20 rounded-full border-2 border-zinc-700 bg-[#171717]" />

                <span className="text-xs text-zinc-500">
                  Luxury
                </span>

              </div>

              {/* Highlight 5 */}

              <div className="flex flex-col items-center gap-3">

                <div className="h-20 w-20 rounded-full border-2 border-zinc-700 bg-[#171717]" />

                <span className="text-xs text-zinc-500">
                  EV
                </span>

              </div>

            </div>

          </div>

          {/* ================= VEHICLES ================= */}

          <div className="mt-10 border-t border-zinc-800 pt-8">

            <div className="mb-6 flex items-center justify-between">

              <h3 className="text-xl font-semibold text-white">
                Your Vehicles
              </h3>

              <button className="rounded-xl border border-zinc-700 bg-[#171717] px-4 py-2 text-sm text-white transition hover:border-[#F7B500]">
                View All
              </button>

            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            </div>

                          {/* Vehicle Card 1 */}


              {/* Empty Card */}

             

            </div>
                        {/* End Vehicle Grid */}

          </div>

        </div>

      

    </section>
  );
}