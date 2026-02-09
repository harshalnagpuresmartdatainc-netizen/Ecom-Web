"use client";

import React from "react";
import dynamic from "next/dynamic";

const AIStylingQuizPage = dynamic(() => import("@/pages/ai-stylist/AIStylingQuizPage"), { ssr: false });

export default function AIStylingQuizRoute() {
  return <AIStylingQuizPage />;
}
