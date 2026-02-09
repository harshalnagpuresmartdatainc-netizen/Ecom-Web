"use client";

import React from "react";
import dynamic from "next/dynamic";

const OrderDetailsPage = dynamic(() => import("@/pages/orders/OrderDetailsPage"), { ssr: false });

export default function OrderDetailRoute() {
  return <OrderDetailsPage />;
}
