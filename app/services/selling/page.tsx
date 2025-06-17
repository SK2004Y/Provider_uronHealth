"use client"
import React from 'react'
import HomePage from '../../service/home/Hero';

interface Props {
    
}

 const page = (props: Props) => {
    return (
        <div>
           <HomePage/>
        </div>
    )
}

export default page;



//2nd
// "use client";

// import "../../../app/globals.css";

// // Import fonts
// import { Poppins } from "next/font/google";
// import { Josefin_Sans } from "next/font/google";

// import { Toaster } from "react-hot-toast";
// import Providers from "../../Provider";
// import { SessionProvider } from "next-auth/react";
// import React, { FC, useState } from "react";
// import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
// import Loader from "../../component/Loader/Loader";
// import Header from "../components/SeviceHeader";
// import Footer from "../../service/home/Footer";
// import { SocketProvider } from "@/app/context/SocketContext";
// import OnboardingHeader from "./component/OnboardingHeader";
// import { useSelector } from "react-redux";
// import { store, persistor } from "../../../redux/store";
// import { PersistGate } from "redux-persist/integration/react";
// import RegisterAs from "./component/RegisterAs";
// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-Poppins",
// });

// const josefin = Josefin_Sans({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-Josefin",
// });

// interface Props {
//   children: React.ReactNode;
// }

// // ✅ SUB-LAYOUT (No html/body)
// const Page: FC<Props> = ({ children }) => {
//   return (
//     <div
//       className={`${poppins.variable} ${josefin.variable} bg-white dark:bg-gradient-to-b duration-300`}
//     >
//       <Providers>
//         <PersistGate loading={null} persistor={persistor}>
//           <SessionProvider>
//             <SocketProvider>
//               <Custom>{children}</Custom>
//               <Toaster position="top-center" reverseOrder={false} />
//             </SocketProvider>
//           </SessionProvider>
//         </PersistGate>
//       </Providers>
//     </div>
//   );
// };

// const Custom: FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { isLoading } = useLoadUserQuery({});
//   const [open, setOpen] = useState(false);
//   const [activeItem] = useState(0);
//   const [route, setRoute] = useState("Login");

//   const currentSteps = useSelector(
//     (state: store) => state.onboarding.currentStep
//   );

//   return isLoading ? (
//     <Loader />
//   ) : (
//     <>
//       <Header
//         open={open}
//         setOpen={setOpen}
//         activeItem={activeItem}
//         setRoute={setRoute}
//         route={route}
//       />
//       <OnboardingHeader currentStep={currentSteps} />

//       <RegisterAs/>

//       {children}

      
//     </>
//   );
// };

// export  default Page;


