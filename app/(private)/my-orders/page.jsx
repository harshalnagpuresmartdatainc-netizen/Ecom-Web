"use client";

import React from "react";
import dynamic from "next/dynamic";

const MyOrdersPage = dynamic(() => import("@/pages/orders/MyOrdersPage"), { ssr: false });

export default function MyOrdersRoute() {
  return <MyOrdersPage />;
}
