"use client";

import Card from "@/components/Card";

export default function Home() {
  return (
    <div className="w-full bg-[#1a1a22] min-h-screen">
      {/* Hero Section */}
      <section className="text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">Landing</h1>
        <p className="text-lg max-w-2xl mx-auto text-gray-300">
          Make a product, app, service, or something in between? Use one of
          these to explain what it is, what it does, and exactly how to get it.
        </p>
      </section>

      {/* Cards Section */}
      <div className="flex justify-center items-center gap-8 pb-20">
        <Card />
        {/* <Card />
        <Card /> */}
      </div>
    </div>
  );
}
