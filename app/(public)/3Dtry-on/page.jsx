"use client";

import React from "react";
import dynamic from "next/dynamic";

const VirtualTryOnPage = dynamic(() => import("@/pages/virtual-tryon/VirtualTryOnPage"), { ssr: false });

export default function VirtualTryOn3DRoute() {
  return <VirtualTryOnPage />;
}
