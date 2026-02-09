"use client";

import React from "react";
import dynamic from "next/dynamic";

const AvatarBuilderPage = dynamic(() => import("@/pages/profile/AvatarBuilderPage"), { ssr: false });

export default function AvatarBuilderRoute() {
  return <AvatarBuilderPage />;
}
