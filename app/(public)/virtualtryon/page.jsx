"use client";

import React from "react";
import dynamic from "next/dynamic";

const TryOnFooterPage = dynamic(() => import("@/pages/virtual-tryon/TryOnFooterPage"), { ssr: false });

export default function VirtualTryOnRoute() {
  return <TryOnFooterPage />;
}
