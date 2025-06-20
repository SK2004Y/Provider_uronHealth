// app/hospital/layout.tsx
"use client";

import React from "react";
import AppoloHeader from "./component/AppoloHeader"; // adjust the path
import Footer from "../service/home/Footer";

interface HospitalLayoutProps {
  children: React.ReactNode;
}

const HospitalLayout = ({ children }: HospitalLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppoloHeader />
      <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>

      <Footer/>
    </div>
  );
};

export default HospitalLayout;
