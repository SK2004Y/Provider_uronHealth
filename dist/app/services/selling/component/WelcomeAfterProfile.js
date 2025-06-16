"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";
import { VscWorkspaceTrusted } from "react-icons/vsc";
const WelcomeAfterProfile = () => {
    return (_jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] px-4 text-center bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-200", children: [_jsx("div", { className: "flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-green-100 text-green-600", children: _jsx(VscWorkspaceTrusted, { className: "text-3xl" }) }), _jsx("h2", { className: "text-2xl font-semibold text-gray-800", children: "Welcome! to UronHealth" }), _jsx("p", { className: "mt-2 text-gray-600 text-lg max-w-xl", children: "Your profile information has been successfully submitted. \uD83C\uDF89" }), _jsx("p", { className: "mt-1 text-gray-500 text-sm", children: "Our team is currently verifying your details. Once verified, your data will appear in the dashboard." }), _jsxs("div", { className: "mt-6", children: [_jsx("button", { disabled: true, className: "bg-green-500 text-white px-6 py-2 rounded-full text-sm font-medium shadow hover:bg-green-600 transition disabled:opacity-70", children: "Awaiting Verification..." }), _jsx(Link, { href: "/services/dashboard", children: _jsx("button", { className: "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-xl shadow-sm transition duration-300 mr-2", children: "Dashboard" }) })] })] }));
};
export default WelcomeAfterProfile;
