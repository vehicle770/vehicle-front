"use client";

import { useRef } from "react";
import {
  Camera,
  MapPin,
  Phone,
  Store,
  Lock,
} from "lucide-react";

export default function EditProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="h-full overflow-y-auto bg-[#080808] p-8">

      <div className="mx-auto max-w-4xl">

        {/* ================= HEADER ================= */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold text-white">
            Edit Profile
          </h1>

          <p className="mt-2 text-zinc-400">
            Update your dealership information.
          </p>

        </div>

        {/* ================= CARD ================= */}

        <div className="rounded-3xl border border-zinc-800 bg-[#111111] p-10">

          {/* ================= PROFILE IMAGE ================= */}

          <div className="flex flex-col items-center">

            <div className="relative">

              <img
                src="/images/profile.jpg"
                alt="Dealer Profile"
                className="h-40 w-40 rounded-full border-2 border-zinc-700 object-cover"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="
                  absolute
                  bottom-2
                  right-2
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border-4
                  border-[#111111]
                  bg-[#F7B500]
                  transition
                  hover:scale-105
                "
              >
                <Camera
                  size={22}
                  className="text-black"
                />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
              />

            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="
                mt-5
                rounded-xl
                border
                border-zinc-700
                bg-[#171717]
                px-5
                py-2.5
                text-sm
                font-medium
                text-white
                transition
                hover:border-[#F7B500]
              "
            >
              Upload Photo
            </button>

            <p className="mt-2 text-sm text-zinc-500">
              JPG, PNG or WEBP
            </p>

          </div>

          {/* ================= FORM ================= */}

          <div className="mt-12 space-y-6"></div>
                      {/* ================= SHOP NAME ================= */}

            <div>

              <label className="mb-2 block text-sm font-medium text-white">
                Shop Name
              </label>

              <div className="relative">

                <Store
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="text"
                  defaultValue="Prestige Motors"
                  placeholder="Enter shop name"
                  className="
                    h-14
                    w-full
                    rounded-2xl
                    border
                    border-zinc-700
                    bg-[#171717]
                    pl-12
                    pr-4
                    text-white
                    outline-none
                    transition
                    placeholder:text-zinc-500
                    focus:border-[#F7B500]
                  "
                />

              </div>

            </div>

            {/* ================= LOCKED MAIL ================= */}

            <div>

              <label className="mb-2 block text-sm font-medium text-white">
                Locked Mail ID
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="email"
                  defaultValue="prestigemotors@gmail.com"
                  disabled
                  className="
                    h-14
                    w-full
                    cursor-not-allowed
                    rounded-2xl
                    border
                    border-zinc-700
                    bg-[#141414]
                    pl-12
                    pr-4
                    text-zinc-500
                    outline-none
                  "
                />

              </div>

              <p className="mt-2 text-xs text-zinc-500">
                Your registered email cannot be changed.
              </p>

            </div>
                        {/* ================= SHOP ADDRESS ================= */}

            <div>

              <label className="mb-2 block text-sm font-medium text-white">
                Shop Address
              </label>

              <div className="flex gap-3">

                <div className="relative flex-1">

                  <MapPin
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                  />

                  <input
                    type="text"
                    placeholder="Enter shop address"
                    defaultValue="Manjeri, Kerala"
                    className="
                      h-14
                      w-full
                      rounded-2xl
                      border
                      border-zinc-700
                      bg-[#171717]
                      pl-12
                      pr-4
                      text-white
                      outline-none
                      transition
                      placeholder:text-zinc-500
                      focus:border-[#F7B500]
                    "
                  />

                </div>

                <button
                  type="button"
                  className="
                    flex
                    h-14
                    items-center
                    gap-2
                    rounded-2xl
                    border
                    border-zinc-700
                    bg-[#171717]
                    px-6
                    text-white
                    transition
                    hover:border-[#F7B500]
                  "
                >

                  <MapPin
                    size={18}
                    className="text-[#F7B500]"
                  />

                  <span className="font-medium">
                    Map
                  </span>

                </button>

              </div>

            </div>

            {/* ================= PHONE NUMBER ================= */}

            <div>

              <label className="mb-2 block text-sm font-medium text-white">
                Phone Number
              </label>

              <div className="relative">

                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="tel"
                  defaultValue="+91 98765 43210"
                  placeholder="Enter phone number"
                  className="
                    h-14
                    w-full
                    rounded-2xl
                    border
                    border-zinc-700
                    bg-[#171717]
                    pl-12
                    pr-4
                    text-white
                    outline-none
                    transition
                    placeholder:text-zinc-500
                    focus:border-[#F7B500]
                  "
                />

              </div>

            </div>
                        {/* ================= ACTION BUTTONS ================= */}

            <div className="mt-10 border-t border-zinc-800 pt-8">

              <div className="flex justify-end gap-4">

                <button
                  type="button"
                  className="
                    rounded-2xl
                    border
                    border-zinc-700
                    bg-[#171717]
                    px-8
                    py-3.5
                    font-medium
                    text-white
                    transition
                    hover:border-zinc-500
                    hover:bg-[#1E1E1E]
                  "
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="
                    rounded-2xl
                    bg-[#F7B500]
                    px-8
                    py-3.5
                    font-semibold
                    text-black
                    transition
                    hover:bg-[#E5A700]
                  "
                >
                  Save Changes
                </button>

              </div>

            </div>
                      </div>

        </div>

      

    </section>
  );
}