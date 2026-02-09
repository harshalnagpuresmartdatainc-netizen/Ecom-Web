"use client";

import React from "react";
import dynamic from "next/dynamic";

const TermsAndPrivacy = dynamic(() => import("@/pages/info/TermsAndPrivacy"), { ssr: false });

export default function TermsAndPrivacyRoute() {
  return <TermsAndPrivacy />;
}
