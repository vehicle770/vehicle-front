"use client";

import { ImagePlus, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";

export default function PostBike() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<string[]>([]);

  const handleUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);

    const urls = files.map((file) =>
      URL.createObjectURL(file)
    );

    setImages((prev) => [...prev, ...urls].slice(0, 10));
  };

  const removeImage = (index: number) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  return (
    <section className="flex-1 overflow-y-auto bg-[#080808] p-8">

      <div className="mx-auto max-w-6xl">

       

        
        {/* ================= PHOTO UPLOAD ================= */}

        <div className="rounded-3xl border border-zinc-800 bg-[#111111] p-6">

          

          {/* Upload Area */}

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="
              group
              flex
              h-64
              w-full
              flex-col
              items-center
              justify-center
              rounded-2xl
              border-2
              border-dashed
              border-zinc-700
              bg-[#0D0D0D]
              transition
              hover:border-[#F7B500]
              hover:bg-[#151515]
            "
          >

            <UploadCloud
              size={48}
              className="text-zinc-500 transition group-hover:text-[#F7B500]"
            />

            <h3 className="mt-5 text-lg font-semibold text-white">
              Upload Photos
            </h3>



            <p className="mt-1 text-sm text-zinc-500">
              Upload up to 6 high-quality images.
            </p>

          </button>

          <input
            ref={inputRef}
            hidden
            multiple
            type="file"
            accept="image/*"
            onChange={handleUpload}
          />

          {/* ================= IMAGE PREVIEW ================= */}

          {images.length > 0 && (

            <>

              <div className="mt-8 mb-5 flex items-center justify-between">

                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                  Uploaded Photos
                </h3>

                <span className="text-xs text-zinc-500">
                  {images.length}/6
                </span>

              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">

                {images.map((image, index) => (

                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#171717]"
                  >

                    <img
                      src={image}
                      alt="Vehicle"
                      className="h-40 w-full object-cover"
                    />

                    {index === 0 && (

                      <div className="absolute left-3 top-3 rounded-full bg-[#F7B500] px-3 py-1 text-[11px] font-bold text-black">
                        Cover
                      </div>

                    )}

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="
                        absolute
                        right-3
                        top-3
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        bg-black/70
                        opacity-0
                        transition
                        group-hover:opacity-100
                      "
                    >
                      <X
                        size={16}
                        className="text-white"
                      />
                    </button>

                  </div>

                ))}

                {images.length < 10 && (

                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="
                      flex
                      h-40
                      items-center
                      justify-center
                      rounded-2xl
                      border-2
                      border-dashed
                      border-zinc-700
                      bg-[#111111]
                      transition
                      hover:border-[#F7B500]
                    "
                  >

                    <ImagePlus
                      size={36}
                      className="text-zinc-500"
                    />

                  </button>

                )}

              </div>

            </>

          )}

        </div>

        {/* ================= PART 2 GOES HERE ================= */}
        {/* ================= VEHICLE INFORMATION ================= */}

<div className="mt-8 rounded-3xl border border-zinc-800 bg-[#111111] p-6">

  {/* Section Header */}



  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

    {/* Vehicle Name */}

    <div>
      

      <input
        type="text"
        placeholder="Vehicle name"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Brand */}

    <div>
      

      <select
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white outline-none focus:border-[#F7B500]"
      >
        <option>Select Brand</option>
        <option>BMW</option>
        <option>Mercedes-Benz</option>
        <option>Audi</option>
        <option>Porsche</option>
        <option>Toyota</option>
        <option>Honda</option>
        <option>Hyundai</option>
        <option>Mahindra</option>
        <option>Tata</option>
      </select>
    </div>

    {/* Model */}

    <div>
     

      <input
        type="text"
        placeholder="Model"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Variant */}

    <div>
      

      <input
        type="text"
        placeholder="Varient"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Registration Year */}

    <div>
      
      <input
        type="Text"
        placeholder="Year of Registration"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Manufacturing Year */}

    <div>
      

      <input
        type="Text"
        placeholder="Manufacturing Year"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Fuel */}

    <div>
      

      <select
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white outline-none focus:border-[#F7B500]"
      >
        <option>Select Type</option>
        <option>Petrol</option>
        <option>Diesel</option>
        <option>Hybrid</option>
        <option>Electric</option>
        <option>CNG</option>
      </select>
    </div>

    {/* Transmission */}

    <div>
      

      <select
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white outline-none focus:border-[#F7B500]"
      >
        <option>Select Transmission</option>
        <option>Automatic</option>
        <option>Manual</option>
      </select>
    </div>

    {/* Kilometers */}

    <div>
      

      <input
        type="Text"
        placeholder="Kilometers Driven"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Ownership */}

    <div>
      

      <select
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white outline-none focus:border-[#F7B500]"
      >
        <option>OwnerShip</option>
        <option>First Owner</option>
        <option>Second Owner</option>
        <option>Third Owner</option>
        <option>More than 3</option>
      </select>
    </div>

    {/* Exterior Color */}

    <div>
      

      <input
        type="text"
        placeholder="Color"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

    {/* Price */}

    <div>
      

      <input
        type="number"
        placeholder=" Asking Price (₹)"
        className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0D0D0D] px-4 text-white placeholder:text-zinc-600 outline-none transition focus:border-[#F7B500]"
      />
    </div>

  </div>

</div>

{/* ================= PART 3 GOES HERE ================= */}
{/* ================= ACTIONS ================= */}

<div className="mt-8 rounded-3xl border border-zinc-800 bg-[#111111] p-6">

  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

    

    {/* Right Side */}

    <div className="flex flex-col gap-3 sm:flex-row">

     

      <button
        type="reset"
        className="
          rounded-xl
          border
          border-zinc-700
          bg-[#171717]
          px-6
          py-3
          text-sm
          font-medium
          text-white
          transition
          hover:bg-[#202020]
        "
      >
        Reset
      </button>

      <button
        type="submit"
        className="
          rounded-xl
          bg-[#F7B500]
          px-8
          py-3
          text-sm
          font-semibold
          text-black
          transition
          hover:bg-[#E5A800]
        "
      >
        Publish Vehicle
      </button>

    </div>

  </div>

</div>

      </div>

    </section>
  );
}