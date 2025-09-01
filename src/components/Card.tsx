"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Card() {
  const [hover, setHover] = useState(false);
  const router = useRouter();

  return (
    <div
      className={`relative w-96 h-60 md:w-[420px] md:h-[260px] rounded-2xl overflow-hidden shadow-2xl group transform transition-transform duration-300 ${
        hover ? "scale-105" : "scale-100"
      }`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Background Image */}
      <img
        src="/assets/keka1.jpeg" // ✅ public folder me rakho
        alt="demo"
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 ${
          hover ? "opacity-100" : "opacity-80"
        }`}
      />

      {/* Overlay with Button */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          hover ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          className="px-6 py-3 text-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-blue-600 hover:to-purple-600 transition-colors duration-200"
          onClick={() => router.push("/demo")}
        >
          Demo
        </button>
        {/* <button
            className="px-6 py-3 text-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-full shadow-lg hover:from-green-600 hover:to-emerald-600 transition-colors duration-200"
            onClick={() => router.push("/edit")}
          >
            Edit
          </button> */}
      </div>
    </div>
  );
}
