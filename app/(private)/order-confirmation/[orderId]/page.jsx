"use client";

import React from "react";
import dynamic from "next/dynamic";

const OrderConfirmationPage = dynamic(() => import("@/pages/orders/OrderConfirmationPage"), { ssr: false });

export default function OrderConfirmationRoute() {
  return <OrderConfirmationPage />;
}
