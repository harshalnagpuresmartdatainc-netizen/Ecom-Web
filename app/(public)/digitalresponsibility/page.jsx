"use client";

import React from "react";
import dynamic from "next/dynamic";

const DigitalResponsibility = dynamic(() => import("@/pages/info/DigitalResponsibility"), { ssr: false });

export default function DigitalResponsibilityRoute() {
  return <DigitalResponsibility />;
}
