"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
import { FaTachometerAlt, FaBell, FaCog, FaSignOutAlt, FaPlus, FaEdit, FaTrash, FaToggleOn, } from "react-icons/fa";
import { MdLeaderboard } from "react-icons/md";
import { SiGreatlearning } from "react-icons/si";
import { GiGrowth } from "react-icons/gi";
import { BsCashStack } from "react-icons/bs";
import { useSelector } from "react-redux";
import Sidebar from "./../layout/Sidebar";
import dynamic from "next/dynamic";
import DashboardLayout from "./../layout/DashboardLayout";
// Dynamically import NotificationIcon to disable SSR (avoids hydration mismatch)
const NotificationIcon = dynamic(() => import("../../../context/Notification").then((mod) => mod.NotificationIcon), { ssr: false });
// Page Components
import DashboardKpi from "./component/DashboardKpi";
// import Notifications from "./component/Notifications";
import PaymentDetails from "./component/PaymentDetails";
import AddServices from "./component/AddServices";
import AllServices from "./component/AllServices";
const doctorMenu = [
    { name: "DashboardKpi", icon: _jsx(FaTachometerAlt, {}), label: "Dashboard" },
    { name: "Availability", icon: _jsx(FaToggleOn, {}), label: "Availability" },
    // { name: "Notifications", icon: <FaBell />, label: "Notifications icons " },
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
const hospitalMenu = [
    { name: "DashboardKpi", icon: _jsx(FaTachometerAlt, {}), label: "Dashboard" },
    { name: "Notifications", icon: _jsx(FaBell, {}), label: "Notifications" },
    { name: "Payment", icon: _jsx(BsCashStack, {}), label: "Payment Details" },
    { name: "AllService", icon: _jsx(FaPlus, {}), label: "Add Service" },
    { name: "Suggestion", icon: _jsx(FaCog, {}), label: "Suggestion" },
    { name: "Settings", icon: _jsx(FaCog, {}), label: "Settings" },
    { name: "Logout", icon: _jsx(FaSignOutAlt, {}), label: "Logout" },
];
const radiologyMenu = [
    { name: "DashboardKpi", label: "Dashboard KPI" },
    { name: "Notifications", label: "Notifications" },
    { name: "Payment", label: "Payment Details" },
];
const ServiceDashboard = () => {
    const user = useSelector((state) => state.auth.user);
    const [activePage, setActivePage] = useState("DashboardKpi");
    const getMenuByRole = (role) => {
        switch (role) {
            case "doctor":
                return doctorMenu;
            case "radiology":
                return radiologyMenu;
            case "hospital":
                return hospitalMenu;
            default:
                return [];
        }
    };
    const renderPage = () => {
        switch (activePage) {
            case "DashboardKpi":
                return _jsx(DashboardKpi, {});
            case "Notifications":
                return _jsx(NotificationIcon, {});
            case "Payment":
                return _jsx(PaymentDetails, {});
            case "AddService":
                return _jsx(AddServices, {});
            case "AllService":
                return _jsx(AllServices, {});
            default:
                return _jsx("div", { children: "Page Not Found" });
        }
    };
    const menu = getMenuByRole(user.role);
    return (_jsx(DashboardLayout, { sidebar: _jsx(Sidebar, { menu: menu, activePage: activePage, setActivePage: setActivePage, userName: user.name }), children: renderPage() }));
};
export default ServiceDashboard;
