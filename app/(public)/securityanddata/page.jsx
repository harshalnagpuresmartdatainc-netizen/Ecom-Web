"use client";

import React from "react";
import dynamic from "next/dynamic";

const SecurityAndData = dynamic(() => import("@/pages/info/SecurityAndData"), { ssr: false });

export default function SecurityAndDataRoute() {
  return <SecurityAndData />;
}
