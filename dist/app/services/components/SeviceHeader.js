// //remove dark mode
"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { useState, useEffect } from "react";
import { HiOutlineMenuAlt3, HiOutlineUserCircle } from "react-icons/hi";
import NavItems from "../../utils/SerNavItems";
import CustomModel from "../../utils/CustomModel";
import Login from "./Auth/LoginForm";
import SignUp from "./Auth/SignUpForm";
import Verification from "./Auth/VerificationForm";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useSocialAuthMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { useRouter } from "next/navigation";
import { resetOnboarding } from "@/redux/features/onboarding/onboardingSlice";
import { resetAuth } from "@/redux/features/auth/authSlice";
import { persistor } from "@/redux/store";
const Header = ({ open, setOpen, activeItem, route, setRoute, }) => {
    const [setActive] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { data } = useSession();
    const [socialAuth, { isSuccess }] = useSocialAuthMutation();
    const [showDropdown, setShowDropdown] = useState(false);
    const [logout,] = useLogoutMutation();
    const router = useRouter();
    console.log(`user register data serviceheader `, user);
    const handleLogout = async () => {
        try {
            const res = await logout().unwrap();
            console.log(`response logout`, res);
            dispatch(resetOnboarding()); //onboarding reset after logout
            dispatch(resetAuth());
            localStorage.removeItem("token");
            // Optionally redirect or show a message after logout
            router.push("/services");
        }
        catch (err) {
            console.error("Failed to logout:", err);
        }
        finally {
            // ✅ Always run these cleanup steps
            // ✅ Purge redux-persist storage
            persistor.purge().then(() => {
                console.log("Redux state purged.");
                router.push("/");
            });
            localStorage.removeItem("token"); // or whatever token key you're using
            sessionStorage.clear(); // optional
            // Optional: reset Redux store
            // dispatch(resetAuth()); // if you have such a slice action
            router.push("/services"); // or login page
        }
    };
    useEffect(() => {
        if (!user && data) {
            socialAuth({
                emal: data?.user?.email,
                name: data?.user?.name,
                avatar: data.user?.image,
            });
        }
        if (isSuccess) {
            toast.success("Login Successfully");
        }
    }, [data, isSuccess, socialAuth, user]);
    // const [showDropdown, setShowDropdown] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    //handle close after login pop
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest(".dropdown-avatar")) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);
    useEffect(() => {
        const handleScroll = () => {
            setActive(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const handleClose = (e) => {
        if (e.target.id === "screen") {
            setOpenSidebar(false);
        }
    };
    return (_jsx("div", { className: "fixed top-0 left-0 w-full z-50 bg-blue-50 shadow-sm border-b h-[80px]", children: _jsxs("div", { className: "w-full relative container mx-auto px-4 h-full", children: [_jsx("div", { className: `flex justify-between items-center h-full transition-all duration-300 ${isScrolled ? "shadow-sm" : ""}`, children: _jsx("div", { className: "w-[95%] 800px:w-[92%] m-auto py-2 h-full", children: _jsxs("div", { className: "w-full h-[80px] flex items-center justify-between p-3", children: [_jsx("div", { children: _jsx(Link, { href: "/", className: "text-[25px] font-Poppins font-[500] text-black ", children: "UronHealth" }) }), _jsxs("div", { className: "flex items-center text-black", children: [_jsx(NavItems, { activeItem: 0, isMobile: false }), user ? (_jsx(Link, { href: "/services/selling/register", children: _jsx("button", { className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-300 mr-4 hidden", children: "Start Selling" }) })) : (_jsx(Link, { href: "/services/selling/register", children: _jsx("button", { className: "bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-300 mr-4", children: "Start Selling" }) })), user ? (_jsxs("div", { className: "relative dropdown-avatar", children: [_jsx(Image, { src: user.avatar ? user.avatar : "/assests/avatar.png", alt: "User Avatar", className: "w-[30px] h-[30px] rounded-full cursor-pointer", onClick: () => setShowDropdown((prev) => !prev) }), showDropdown && (_jsxs("div", { className: "absolute right-0 mt-2 w-44 bg-white rounded-md shadow-lg border z-50 text-black", children: [_jsx(Link, { href: "/services/dashboard", className: "px-4 py-2 hover:bg-gray-100 block", children: "Dashboard" }), _jsx(Link, { href: "/profile", className: "px-4 py-2 hover:bg-gray-100 block", children: "Profile" }), _jsx(Link, { href: "/settings", className: "px-4 py-2 hover:bg-gray-100 block", children: "Settings" }), _jsx("button", { onClick: handleLogout, className: "text-left w-full px-4 py-2 hover:bg-gray-100 cursor-pointer", children: "Logout" })] }))] })) : (_jsxs(_Fragment, { children: [_jsx(HiOutlineUserCircle, { size: 25, className: "hidden  cursor-pointer text-black", onClick: () => setOpen(true) }), _jsx(Link, { href: "", children: _jsx("button", { className: "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-xl shadow-sm transition duration-300 mr-2", onClick: () => setOpen(true), children: "Login" }) })] })), _jsx("div", { className: "800px:hidden block md:hidden sm:hidden lg:hidden", children: _jsx(HiOutlineMenuAlt3, { size: 25, className: "cursor-pointer  text-black ", onClick: () => setOpenSidebar(true) }) })] })] }) }) }), openSidebar && (_jsx("div", { className: "fixed w-full h-screen top-0 left-0 z-[99999]  bg-opacity-50" // MOD: removed dark:bg-[unset]
                    , onClick: handleClose, id: "screen", children: _jsxs("div", { className: "w-[70%] fixed z-[999999999] h-screen bg-white top-0 right-0  text-black", children: [" ", _jsx(NavItems, { activeItem: 0, isMobile: true }), _jsx(HiOutlineUserCircle, { size: 25, className: "cursor-pointer ml-5 my-2 text-black" // MOD: removed dark:text-white
                                , onClick: () => setOpen(true) }), _jsx("br", {}), _jsx("br", {}), _jsxs("p", { className: "text-[16px] px-2 pl-5 text-black", children: [" ", "Copyright \u00A9 2025 UronHealth"] })] }) })), route === "Login" && open && (_jsx(CustomModel, { open: open, setOpen: setOpen, setRoute: setRoute, activeItem: activeItem, component: Login })), route === "Sign-up" && open && (_jsx(CustomModel, { open: open, setOpen: setOpen, setRoute: setRoute, activeItem: activeItem, component: SignUp })), route === "Verification" && open && (_jsx(CustomModel, { open: open, setOpen: setOpen, setRoute: setRoute, activeItem: activeItem, component: Verification }))] }) }));
};
export default Header;
