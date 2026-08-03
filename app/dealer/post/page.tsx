"use client";

import { useState } from "react";
import { Car, Bike, ArrowLeft } from "lucide-react";

import PostCar from "./PostCar";
import PostBike from "./PostBike";

export default function PostPage() {
  const [vehicleType, setVehicleType] = useState<"select" | "car" | "bike">(
    "select"
  );

  if (vehicleType === "car") {
    return (
      <>
        <div className="border-b border-zinc-800 bg-[#0D0D0D] px-6 py-4">
          <button
            onClick={() => setVehicleType("select")}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-[#F7B500]"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        <PostCar />
      </>
    );
  }

  if (vehicleType === "bike") {
    return (
      <>
        <div className="border-b border-zinc-800 bg-[#0D0D0D] px-6 py-4">
          <button
            onClick={() => setVehicleType("select")}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-[#F7B500]"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        <PostBike />
      </>
    );
  }

  return (
    <div className="flex h-full items-center justify-center bg-[#080808] p-8">
      <div className="w-full max-w-4xl rounded-3xl border border-zinc-800 bg-[#111111] p-10">

        <h1 className="text-center text-3xl font-bold text-white">
          What would you like to post?
        </h1>

        <p className="mt-2 text-center text-zinc-500">
          Select the type of vehicle.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">

          <button
            onClick={() => setVehicleType("car")}
            className="rounded-3xl border border-zinc-800 bg-[#171717] p-10 transition hover:border-[#F7B500]"
          >
            <Car
              size={60}
              className="mx-auto text-[#F7B500]"
            />

            <h2 className="mt-6 text-2xl font-semibold text-white">
              Four Wheeler
            </h2>

            <p className="mt-2 text-zinc-500">
              Cars, SUVs, Jeeps, Vans
            </p>
          </button>

          <button
            onClick={() => setVehicleType("bike")}
            className="rounded-3xl border border-zinc-800 bg-[#171717] p-10 transition hover:border-[#F7B500]"
          >
            <Bike
              size={60}
              className="mx-auto text-[#F7B500]"
            />

            <h2 className="mt-6 text-2xl font-semibold text-white">
              Two Wheeler
            </h2>

            <p className="mt-2 text-zinc-500">
              Bikes & Scooters
            </p>
          </button>

        </div>
      </div>
    </div>
  );
}