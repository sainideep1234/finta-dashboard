import React from "react";

export const Footer = () => {
  return (
    <div className="relative  flex w-screen flex-col items-center justify-center gap-4 bg-neutral-50">
      <div className="relative my-10 rounded-2xl bg-black px-60 py-40 text-center">
        <h1 className="text-4xl font-bold text-gray-100">Set up in 10 mins.</h1>
        <h1 className="text-4xl font-bold text-gray-100">
          Back to building by 4:35pm.
        </h1>
        <p>
          Built for founders who want to focus on their business, not their
          accounting.
        </p>
        <button className="cursor-pointer rounded-lg bg-[#2162C6] px-2 py-1 font-bold tracking-tight text-white shadow-lg shadow-black/20 text-shadow-md hover:bg-blue-600">
          Start free trial
        </button>
        <div className="absolute inset-x-0 bottom-0 -my-10 h-px w-full bg-neutral-300" />
      </div>
    </div>
  );
};
