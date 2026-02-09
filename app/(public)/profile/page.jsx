"use client";

import React from "react";
import dynamic from "next/dynamic";

const ProfilePage = dynamic(() => import("@/pages/profile/ProfilePage"), { ssr: false });

export default function ProfileRoute() {
  return <ProfilePage />;
}
