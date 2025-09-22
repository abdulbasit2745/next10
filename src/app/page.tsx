// app/features/page.tsx
"use client";
import React from "react";

const FeaturesPage = () => {
  const features = [
    { title: "Fast Performance", desc: "Next.js 15 ensures blazing fast speed." },
    { title: "Modern UI", desc: "Beautifully designed with Tailwind CSS." },
    { title: "Responsive Layout", desc: "Looks great on all screen sizes." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-6">
      <h1 className="text-4xl font-bold text-indigo-600 mb-6">Our Features</h1>
      <p className="text-gray-600 mb-10 text-center max-w-2xl">
        Explore the key features that make our platform stand out from the rest.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl shadow hover:shadow-xl transition"
          >
            <h2 className="text-xl font-bold text-indigo-700">{f.title}</h2>
            <p className="mt-3 text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesPage;
