"use client";

import React from "react";
import dynamic from "next/dynamic";

const PayPalSuccessPage = dynamic(() => import("@/pages/payment/PayPalSuccessPage"), { ssr: false });

export default function PaymentSuccessRoute() {
  return <PayPalSuccessPage />;
}
