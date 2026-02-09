"use client";

import React from "react";
import dynamic from "next/dynamic";

const AIStylistPage = dynamic(() => import("@/pages/ai-stylist/AIStylistPage"), { ssr: false });

export default function AIStylistRoute() {
  return <AIStylistPage />;
}
