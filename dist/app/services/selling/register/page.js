"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRouter } from "next/navigation";
// Define roles you want to show
const roles = [
    "pharmacy",
    "doctor",
    "practitioner",
    "clinic",
    "pathology",
    "radiology",
    "resort",
    "e_clinic",
    "wellness Tour Operator",
    "hospital",
];
const Page = () => {
    const router = useRouter();
    // Handle selection of a role
    const handleSelectRole = (role) => {
        // Optional: Cache the selected role for later use
        localStorage.setItem("selectedRole", role);
        // Redirect with query param (e.g., /register?role=Doctor)
        router.push(`/services/selling/register/${encodeURIComponent(role)}`);
    };
    return (_jsx("div", { className: "min-h-screen  py-10 px-4 ", children: _jsxs("div", { className: "container mx-auto", children: [_jsx("h1", { className: "text-3xl font-bold text-center mb-8", children: "Register as a" }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6", children: roles.map((role) => (_jsx("div", { className: "bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition duration-300 text-center", onClick: () => handleSelectRole(role), children: _jsx("h2", { className: "text-xl font-semibold", children: role.charAt(0).toUpperCase() + role.slice(1) }) }, role))) })] }) }));
};
export default Page;
