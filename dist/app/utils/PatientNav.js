// "use client";
// import Link from "next/link";
// import React from "react";
// import { usePathname } from "next/navigation"; // ✅ import hook
// import SoSButton from "./sos/SosButton";
// export type NavItem = {
//   name: string;
//   url?: string;
//   action?: React.ReactNode;
// };
// export const NavItemsData: NavItem[] = [
//   { name: "Home", url: "/" },
//   { name: "Insurance", url: "/patient/component/insurance" },
//   { name: "Appointment", url: "/patient/component/appointment" },
//   { name: "FAQ", url: "/patient/faq" },
//   {
//     name: "SoS",
//     action: <SoSButton />,
//   },
// ];
// type Props = {
//   isMobile: boolean;
// };
// const NavItems: React.FC<Props> = ({ isMobile }) => {
//   const pathname = usePathname(); // ✅ get current route
//   const renderItem = (item: NavItem) => {
//     if (item.action) {
//       return (
//         <span key={item.name} className="px-6">
//           {item.action}
//         </span>
//       );
//     }
//     if (item.url) {
//       const isActive = pathname === item.url;
//       return (
//         <Link href={item.url} key={item.name} passHref>
//           <span
//             className={`${
//               isActive ? "dark:text-[#37a39a]  text-blue-500" : "text-black" //text-[crimson]
//             } text-[18px] px-6 font-Poppins font-[400]`}
//           >
//             {item.name}
//           </span>
//         </Link>
//       );
//     }
//     return null;
//   };
//   return (
//     <>
//       <div className="hidden 800px:flex md:flex lg:flex sm:flex text-black">
//         {NavItemsData.map((item) => renderItem(item))}
//       </div>
//       {isMobile && (
//         <div className="flex flex-col mt-5 ml-5 my-2 gap-4 800px:hidden sm:hidden lg:hidden md:hidden">
//           <div className="w-full text-center py-6">
//             <Link href={"/"} passHref>
//               <span className="text-[25px] font-Poppins font-[500] text-black">
//                 UronHealth
//               </span>
//             </Link>
//           </div>
//           {NavItemsData.map((item) => {
//             if (item.action) {
//               return (
//                 <span key={item.name} className="py-2">
//                   {item.action}
//                 </span>
//               );
//             }
//             if (item.url) {
//               const isActive = pathname === item.url;
//               return (
//                 <Link href={item.url} key={item.name} passHref>
//                   <span
//                     className={`${
//                       isActive
//                         ? "dark:text-[#37a39a] text-[crimson]"
//                         : "text-black"
//                     } text-[18px] py-2 font-Poppins font-[400]`}
//                   >
//                     {item.name}
//                   </span>
//                 </Link>
//               );
//             }
//             return null;
//           })}
//         </div>
//       )}
//     </>
//   );
// };
// export default NavItems;
"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SoSButton from "./sos/SosButton";
import NotificationBell from "./sos/NotificationBell"; // ✅ NotificationBell import
import { useSelector } from "react-redux"; // ✅ useSelector import
export const NavItemsData = [
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/patient/contact" },
    { name: "FAQ", url: "/patient/faq" },
    {
        name: "SoS",
        action: _jsx(SoSButton, {}),
    },
];
const NavItems = ({ isMobile }) => {
    const pathname = usePathname();
    const user = useSelector((state) => state.auth.user);
    const userId = user?._id;
    // Render individual nav items or custom actions
    const renderItem = (item) => {
        if (item.action) {
            return (_jsx("span", { className: "px-6", children: item.action }, item.name));
        }
        if (item.url) {
            const isActive = pathname === item.url;
            return (_jsx(Link, { href: item.url, passHref: true, children: _jsx("span", { className: `${isActive ? "dark:text-[#37a39a] text-blue-500" : "text-black"} text-[18px] px-6 font-Poppins font-[400]`, children: item.name }) }, item.name));
        }
        return null;
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "hidden sm:flex md:flex lg:flex text-black items-center gap-2", children: [NavItemsData.map((item) => renderItem(item)), userId && (_jsx("div", { className: "ml-2", children: _jsx(NotificationBell, { userId: userId }) }))] }), isMobile && (_jsxs("div", { className: "flex flex-col mt-5 ml-5 my-2 gap-4 sm:hidden lg:hidden md:hidden", children: [_jsx("div", { className: "w-full text-center py-6", children: _jsx(Link, { href: "/", passHref: true, children: _jsx("span", { className: "text-[25px] font-Poppins font-[500] text-black", children: "UronHealth" }) }) }), NavItemsData.map((item) => {
                        if (item.action) {
                            return (_jsx("span", { className: "py-2", children: item.action }, item.name));
                        }
                        if (item.url) {
                            const isActive = pathname === item.url;
                            return (_jsx(Link, { href: item.url, passHref: true, children: _jsx("span", { className: `${isActive
                                        ? "dark:text-[#37a39a] text-[crimson]"
                                        : "text-black"} text-[18px] py-2 font-Poppins font-[400]`, children: item.name }) }, item.name));
                        }
                        return null;
                    }), userId && (_jsx("div", { className: "mt-2", children: _jsx(NotificationBell, { userId: userId }) }))] }))] }));
};
export default NavItems;
