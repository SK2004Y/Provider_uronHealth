// "use client";

// import { useLoadUserQuery } from "../../../redux/features/api/apiSlice"; // update with actual path
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";
// import Loader from "./../../component/Loader/Loader";
// import ServiceDashboard from "./pages/ServiceDashboard";

// const ProtectedServiceDashboardPage = () => {
//   const { data: user, isLoading } = useLoadUserQuery({});
//   const router = useRouter();

//   // useEffect(() => {
//   //   if(isLoading){
//   //     <h1>Loading..</h1>
//   //   }
//   //   else if (!isLoading && !user) {
//   //     router.push("/services/auth/login");
//   //   }
//   // }, [isLoading, user, router]);   //

//   if (isLoading || !user) return <Loader />;

//   return <ServiceDashboard />;
// };

// export default ProtectedServiceDashboardPage;




"use client";

import React, { FC, useState, Suspense } from "react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import Header from "../components/SeviceHeader";
import Loader from "../../component/Loader/Loader";
import ServiceDashboard from "./pages/ServiceDashboard";
const Footer = React.lazy(() => import("../../service/home/Footer"));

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
        <Footer />
      </Suspense>
    </>
  );
};

export default DashboardLayout;