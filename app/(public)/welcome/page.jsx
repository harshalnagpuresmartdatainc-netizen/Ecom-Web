"use client";

import React from "react";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <div
      className="w-full min-h-screen flex items-center justify-center"
      style={{ backgroundImage: `url(/images/ui/welcome-screen-bg.webp)`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="text-center text-white p-8">
        <h1 className="font-bold text-[48px] sm:text-[64px] leading-tight mb-6 [text-shadow:0px_4px_4px_#00000040]">
          Welcome to nAia
        </h1>
        <p className="text-[18px] sm:text-[22px] mb-10 max-w-lg mx-auto opacity-90">
          Your AI-powered fashion companion. Let&apos;s set up your profile.
        </p>
        <Link
          href="/basicinfo"
          className="px-10 py-4 rounded-full text-white font-bold text-lg bg-gradient-to-r from-[#2B2B2B] to-[#DDAE8C] shadow-lg hover:opacity-90 transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}
