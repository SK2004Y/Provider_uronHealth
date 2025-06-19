"use client";
import { useEffect } from "react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";

const LoadUserWrapper = () => {
  const { isLoading, data } = useLoadUserQuery({});

  useEffect(() => {
    if (data) {
      console.log("✅ User loaded:", data);
    }
  }, [data]);

  return null; // Do not block rendering
};

export default LoadUserWrapper;
