"use client";

import React from "react";
import dynamic from "next/dynamic";

const EditAvatarPage = dynamic(() => import("@/pages/profile/EditAvatarPage"), { ssr: false });

export default function EditAvatarRoute() {
  return <EditAvatarPage />;
}
