// remove dark mode
"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { useState, useEffect } from "react";
import { HiOutlineMenuAlt3, HiOutlineUserCircle } from "react-icons/hi";
import NavItems from "../../utils/PatientNav";
import { useSelector } from "react-redux";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useSocialAuthMutation, useLogoutMutation, } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import LoginPage from "./register/page"; // assuming this is your Login component
// type Props = {};
const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    // const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { data } = useSession();
    const [socialAuth, { isSuccess }] = useSocialAuthMutation();
    const [logout] = useLogoutMutation();
    const router = useRouter();
    console.log(`userlogin data header register`, user);
    // Social login effect
    useEffect(() => {
        if (!user && data) {
            socialAuth({
                email: data?.user?.email,
                name: data?.user?.name,
                avatar: data.user?.image,
            });
        }
        if (isSuccess) {
            toast.success("Login Successfully");
        }
    }, [data, isSuccess, socialAuth, user]);
    // Sticky header on scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            const target = e.target;
            if (!target.closest(".dropdown-avatar")) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);
    const handleLogout = async () => {
        try {
            await logout().unwrap();
            router.push("/");
        }
        catch (err) {
            console.error("Failed to logout:", err);
        }
    };
    // Close mobile sidebar when clicking overlay
    const handleCloseSidebar = (e) => {
        if (e.target.id === "screen") {
            setOpenSidebar(false);
        }
    };
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "fixed top-0 left-0 w-full z-50 bg-blue-50 shadow-sm border-b h-[80px]", children: _jsx("div", { className: "container mx-auto px-4 h-full", children: _jsxs("div", { className: `flex justify-between items-center h-full transition-all duration-300 ${isScrolled ? "shadow-sm" : ""}`, children: [_jsx(Link, { href: "/", className: "text-[25px] font-Poppins font-[500] text-black", children: "UronHealth" }), _jsxs("div", { className: "flex items-center space-x-4", children: [_jsx(NavItems, { activeItem: 0, isMobile: false }), _jsx("div", { className: "800px:hidden sm:hidden md:hidden lg:hidden block ", children: _jsx(HiOutlineMenuAlt3, { size: 25, className: "cursor-pointer text-black", onClick: () => setOpenSidebar(true) }) }), user ? (_jsxs("div", { className: "relative dropdown-avatar flex items-center space-x-2", children: [_jsx(Image, { src: user.avatar || "/assests/avatar.png", alt: "User Avatar", className: "w-[30px] h-[30px] rounded-full cursor-pointer", onClick: () => setShowDropdown((prev) => !prev) }), _jsx("span", { className: "text-gray-700 hidden sm:block md:block lg:block", children: user.name }), showDropdown && (_jsxs("div", { className: "absolute  mt-2 w-44 bg-white rounded-md shadow-lg border z-50 text-black top-7 right-4 ", children: [_jsx(Link, { href: "/profile", className: "px-4 py-2 hover:bg-gray-100 block", children: "Profile" }), _jsx("button", { onClick: handleLogout, className: "text-left w-full px-4 py-2 hover:bg-gray-100 cursor-pointer", children: "Logout" })] }))] })) : (_jsx(HiOutlineUserCircle, { size: 25, className: "cursor-pointer text-black ", onClick: () => setOpen(true) }))] })] }) }) }), openSidebar && (_jsx("div", { className: "fixed w-full h-screen top-0 left-0 z-[99999]  bg-opacity-50", id: "screen", onClick: handleCloseSidebar, children: _jsx("div", { className: "w-[70%] fixed z-[100000] h-screen bg-white top-0 right-0 text-black", children: _jsx(NavItems, { activeItem: 0, isMobile: true }) }) })), open && _jsx(LoginPage, {})] }));
};
export default Header;
