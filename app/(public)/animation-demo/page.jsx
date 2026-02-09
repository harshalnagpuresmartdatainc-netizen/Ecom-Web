"use client";

import React from "react";
import dynamic from "next/dynamic";

const AnimationDemoPage = dynamic(() => import("@/pages/demo/AnimationDemoPage"), { ssr: false });

export default function AnimationDemoRoute() {
  return <AnimationDemoPage />;
}
