"use client";
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
const Sidebar = ({ menu, activePage, setActivePage, userName, }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const toggleSidebar = () => setIsCollapsed((prev) => !prev);
    return (_jsxs("aside", { className: `h-full sticky bg-blue-50 from-gray-900 to-gray-800 text-gray-800 ${isCollapsed ? "w-16" : "w-64"} transition-all duration-300 p-4 `, children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [!isCollapsed && (_jsxs("h2", { className: "text-lg font-semibold whitespace-nowrap", children: ["Hello, ", userName] })), _jsx("button", { onClick: toggleSidebar, className: "text-gray-500 hover:text-gray-950 focus:outline-none", children: "\u2630" })] }), _jsx("nav", { className: "flex flex-col gap-2 ", children: menu.map((item) => (_jsxs("button", { onClick: () => setActivePage(item.name), className: `flex items-center gap-3 px-3 py-2 rounded-md transition-all
              ${activePage === item.name
                        ? "bg-gray-700 font-semibold"
                        : "hover:bg-gray-700"}`, children: [_jsx("span", { className: "text-lg text-black", children: item.icon }), !isCollapsed && (_jsx("span", { className: "whitespace-nowrap", children: item.label }))] }, item.name))) })] }));
};
export default Sidebar;
