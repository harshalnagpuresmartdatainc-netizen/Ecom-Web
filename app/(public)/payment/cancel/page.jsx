"use client";

import React from "react";
import dynamic from "next/dynamic";

const PayPalCancelPage = dynamic(() => import("@/pages/payment/PayPalCancelPage"), { ssr: false });

export default function PaymentCancelRoute() {
  return <PayPalCancelPage />;
}
