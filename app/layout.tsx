


//2nd 
"use client";

import "../app/globals.css";
import { Poppins, Josefin_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Providers from "./Provider";
import { SessionProvider } from "next-auth/react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import Header from "./services/components/SeviceHeader";
import dynamic from "next/dynamic";
import { SocketProvider } from "@/app/context/SocketContext";
import { useState } from "react";

// Lazy load Footer
const Footer = dynamic(() => import("./services/components/Hero/Footer"), {
  ssr: false,
  loading: () => (
    <div className="text-center py-4 text-gray-400">Loading footer...</div>
  ),
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-Poppins",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-Josefin",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="CaJ15TWZPgxDKemY5RGU2pwGLabzJEraVacVsnnQa5M"
        />
      </head>
      <body
        className={`${poppins.variable} ${josefin.variable} !bg-white bg-no-repeat dark:bg-gradient-to-b duration-300 custom-scrollbar overflow-auto`}
      >
        <Providers>
          <SessionProvider>
            <SocketProvider>
              <LayoutWithUserCheck>{children}</LayoutWithUserCheck>
              <Toaster position="top-center" reverseOrder={false} />
            </SocketProvider>
          </SessionProvider>
        </Providers>
      </body>
    </html>
  );
}

function LayoutWithUserCheck({ children }: { children: React.ReactNode }) {
  const { isLoading } = useLoadUserQuery({});
  
  const [open, setOpen] = useState(false);
  const [activeItem] = useState(0);
  const [route, setRoute] = useState("Login");
  return (
    <>
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      {children}
      {!isLoading && <Footer />}
    </>
  );
}
