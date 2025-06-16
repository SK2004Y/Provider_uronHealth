"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { usePathname } from "next/navigation";
export const NavItemsData = [
    { name: "Home", url: "/services" },
    { name: "AddServices", url: "/services/component/addservices" },
    { name: "About", url: "/services/component/about" },
    { name: "Policy", url: "/services/component/policy" },
    { name: "FAQ", url: "/services/component/faq" },
];
const NavItems = ({ isMobile }) => {
    const pathname = usePathname(); // ✅ read current route
    // helper to decide if this item is active
    const isActive = (url) => {
        // exact match:
        return pathname === url;
        // or for “starts with” (e.g. child routes):
        // return pathname.startsWith(url);
    };
    const renderDesktop = () => (_jsx("div", { className: "hidden 800px:flex md:flex lg:flex sm:flex text-black", children: NavItemsData.map((item) => (_jsx(Link, { href: item.url, passHref: true, children: _jsx("span", { className: `
              text-[18px] px-6 font-Poppins font-[400]
              ${isActive(item.url)
                    ? "dark:text-[#37a39a] text-blue-500"
                    : "text-black"}
            `, children: item.name }) }, item.name))) }));
    const renderMobile = () => (_jsxs("div", { className: "flex flex-col mt-5 ml-5 my-2 gap-4 800px:hidden sm:hidden lg:hidden md:hidden", children: [_jsx("div", { className: "w-full text-center py-6", children: _jsx(Link, { href: "/", passHref: true, children: _jsx("span", { className: "text-[25px] font-Poppins font-[500] text-black", children: "UronHealth" }) }) }), NavItemsData.map((item) => (_jsx(Link, { href: item.url, passHref: true, children: _jsx("span", { className: `
              text-[18px] py-2 font-Poppins font-[400]
              ${isActive(item.url)
                        ? "dark:text-[#37a39a] text-blue-500"
                        : "text-black"}
            `, children: item.name }) }, item.name)))] }));
    return (_jsxs(_Fragment, { children: [renderDesktop(), isMobile && renderMobile()] }));
};
export default NavItems;
