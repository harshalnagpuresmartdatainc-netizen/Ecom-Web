"use client";

import React from "react";
import dynamic from "next/dynamic";

const Faqs = dynamic(() => import("@/pages/info/Faqs"), { ssr: false });

export default function FaqsRoute() {
  return <Faqs />;
}
