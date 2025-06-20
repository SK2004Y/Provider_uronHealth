

"use client";

import React, { FC, useState, Suspense } from "react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import Header from "../components/SeviceHeader";
import Loader from "../../component/Loader/Loader";
import ServiceDashboard from "./pages/ServiceDashboard";
import Footer from "../components/Hero/Footer";

const DashboardLayout: FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoading } = useLoadUserQuery({});
  const [open, setOpen] = useState(false);
  const [activeItem] = useState(0);
  const [route, setRoute] = useState("Login");

  return isLoading ? (
    <Loader />
  ) : (
    <>
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />

<ServiceDashboard/>




      <main>{children}</main>

      <Suspense fallback={<div>Loading footer...</div>}>
       
      </Suspense>
    </>
  );
};

export default DashboardLayout;