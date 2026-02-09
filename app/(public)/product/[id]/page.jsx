"use client";

import React from "react";
import ProductDetails from "@/components/products/ProductDetails";
import { useParams } from "next/navigation";

export default function ProductDetailPage() {
  const { id } = useParams();
  return <ProductDetails productId={id} />;
}
