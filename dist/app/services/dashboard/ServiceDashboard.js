"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { FaTachometerAlt, FaBell, FaCog, FaSignOutAlt, FaPlus, FaEdit, FaTrash, FaToggleOn, FaBars, } from "react-icons/fa";
import { MdLeaderboard } from "react-icons/md";
import { SiGreatlearning } from "react-icons/si";
import { GiGrowth } from "react-icons/gi";
import { BsCashStack } from "react-icons/bs";
import { useSelector } from "react-redux";
import Notification from "../../context/Notification";
export const ServiceDashboard = ({}) => {
    const [activePage, setActivePage] = useState("DashboardKpi");
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [sidebarMini, setSidebarMini] = useState(false);
    const user = useSelector((state) => state.auth.user);
    console.log(`userDatais Dashboard and role is ${user.role} and name is ${user.name}`);
    const menu = [
        { name: "DashboardKpi", icon: _jsx(FaTachometerAlt, {}), label: "Dashboard" },
        { name: "Availability", icon: _jsx(FaToggleOn, {}), label: "Availability" },
        { name: _jsx(Notification, {}), icon: _jsx(FaBell, {}), label: "Notifications" },
        { name: "Earning", icon: _jsx(SiGreatlearning, {}), label: "Earning" },
        { name: "Growth", icon: _jsx(GiGrowth, {}), label: "Growth" },
        { name: "Lead", icon: _jsx(MdLeaderboard, {}), label: "Lead Manager" },
        { name: "Payment", icon: _jsx(BsCashStack, {}), label: "Payment Details" },
        { name: "AddService", icon: _jsx(FaPlus, {}), label: "Add Service" },
        { name: "UpdateService", icon: _jsx(FaEdit, {}), label: "Update Service" },
        { name: "DeleteService", icon: _jsx(FaTrash, {}), label: "Delete Service" },
        { name: "Suggestion", icon: _jsx(FaCog, {}), label: "Suggestion" },
        { name: "Settings", icon: _jsx(FaCog, {}), label: "Settings" },
        { name: "Logout", icon: _jsx(FaSignOutAlt, {}), label: "Logout" },
    ];
    const getWelcomeMessage = () => {
        switch (activePage) {
            case "DashboardKpi":
                return "Welcome to Hospital Dashboard";
            case "Availability":
                return "Welcome Doctor, manage your availability.";
            case "AddService":
                return "Welcome Admin, add new services here.";
            case "UpdateService":
                return "Update your services as needed.";
            case "DeleteService":
                return "Delete services with caution.";
            case "Lead":
                return "View and manage your leads.";
            case "Payment":
                return "Track and manage payment details.";
            case "Earning":
                return "Your earnings overview.";
            case "Growth":
                return "Analyze your growth metrics.";
            case "Notifications":
                return "All your notifications.";
            case "Settings":
                return "Manage your preferences.";
            case "Suggestion":
                return "Suggestions to improve services.";
            case "Logout":
                return "Goodbye! Logging you out.";
            default:
                return "Welcome to Hospital Panel";
        }
    };
    return (_jsxs("div", { className: "min-h-screen flex flex-col sm:flex-row ", children: [_jsxs("header", { className: "sm:hidden flex items-center justify-between bg-blue-800 text-white p-4", children: [_jsx("button", { onClick: () => setMobileSidebarOpen(!mobileSidebarOpen), children: _jsx(FaBars, { className: "text-2xl" }) }), _jsx("h1", { className: "text-lg font-bold", children: "Hospital Panel" })] }), _jsxs("aside", { className: `bg-blue-800 text-white p-2 sm:p-4 flex flex-col fixed sm:static z-40 max-h-screen transition-all duration-300 ease-in-out
        ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0
        ${sidebarMini ? "w-20" : "w-64"}`, children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [!sidebarMini && (_jsxs("h1", { className: "text-lg font-bold whitespace-nowrap text-center", children: ["UronHealth Welcome to ", user.name] })), _jsx("button", { onClick: () => setSidebarMini(!sidebarMini), className: "text-white p-2 hover:bg-blue-700 rounded", children: _jsx(FaBars, { className: "text-xl" }) })] }), _jsx("nav", { className: "flex-1 space-y-2 overflow-y-auto", children: menu.map((item) => (_jsxs("button", { onClick: () => {
                                setActivePage(item.name);
                                setMobileSidebarOpen(false);
                            }, className: `flex items-center gap-2 justify-center sm:justify-start w-full p-2 rounded hover:bg-blue-700 transition-all duration-200 ${activePage === item.name ? "bg-blue-700" : ""}`, children: [_jsx("span", { className: "text-xl", children: item.icon }), !sidebarMini && (_jsx("span", { className: "hidden sm:inline", children: item.label }))] }, item.name))) })] }), mobileSidebarOpen && (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-30 sm:hidden z-30", onClick: () => setMobileSidebarOpen(false) })), _jsxs("main", { className: "flex-1 bg-gray-100 p-4 overflow-y-auto h-screen sm:p-6", children: [_jsx("div", { className: "text-2xl font-semibold mb-6 text-blue-800", children: getWelcomeMessage() }), activePage === "DashboardKpi" && _jsx(UpdateService, {}), activePage === "Availability" && _jsx(DeleteService, {}), activePage === "AddService" && _jsx(UpdateService, {}), activePage === "UpdateService" && _jsx(UpdateService, {}), activePage === "DeleteService" && _jsx(DeleteService, {}), activePage === "Growth" && _jsx(UpdateService, {}), activePage === "Earning" && _jsx(UpdateService, {}), activePage === "Payment" && _jsx(UpdateService, {}), activePage === "Lead" && _jsx(UpdateService, {}), activePage === "Notifications" && _jsx(Notifications, {}), activePage === "Settings" && _jsx(Settings, {}), activePage === "Suggestion" && _jsx(UpdateService, {}), activePage === "Logout" && _jsx(Logout, {})] })] }));
};
// Placeholder Components
function UpdateService() {
    return _jsx("div", { className: "text-black", children: "Update Service Panel" });
}
function DeleteService() {
    return _jsx("div", { className: "text-black", children: "Delete Service Panel" });
}
function Notifications() {
    return _jsx("div", { className: "text-black", children: "Notification Center" });
}
function Settings() {
    return _jsx("div", { className: "text-black", children: "Settings Panel" });
}
function Logout() {
    return _jsx("div", { className: "text-black", children: "You have been logged out." });
}
export default ServiceDashboard;
