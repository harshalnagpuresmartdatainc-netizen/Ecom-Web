"use client";

import React from "react";
import dynamic from "next/dynamic";

const CareersPage = dynamic(() => import("@/pages/info/CareersPage"), { ssr: false });

export default function CareersRoute() {
  return <CareersPage />;
}
