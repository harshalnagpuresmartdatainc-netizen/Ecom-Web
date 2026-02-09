"use client";

import React from "react";
import ProtectedRoute from "@/components/common/ProtectedRoute";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function PrivateLayout({ children }) {
  return (
    <ProtectedRoute>
      <Header />
      <main className="pt-[65px] mx-auto flex flex-col items-center min-h-[calc(100vh-160px)]">
        {children}
      </main>
      <Footer />
    </ProtectedRoute>
  );
}
