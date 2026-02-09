"use client";

import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (!user || (role && user.role !== role)) {
      router.replace("/login");
    }
  }, [user, role, router]);

  if (!user || (role && user.role !== role)) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
