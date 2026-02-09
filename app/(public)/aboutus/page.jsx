"use client";

import React from "react";
import dynamic from "next/dynamic";

const AboutUsPage = dynamic(() => import("@/pages/info/AboutUsPage"), { ssr: false });

export default function AboutUsRoute() {
  return <AboutUsPage />;
}
