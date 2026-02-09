"use client";

import React from "react";
import dynamic from "next/dynamic";

const BasicInfoPage = dynamic(() => import("@/pages/profile/BasicInfoPage"), { ssr: false });

export default function BasicInfoRoute() {
  return <BasicInfoPage />;
}
