"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const DashboardLayout = ({ sidebar, children }) => {
    return (_jsxs("div", { className: "flex  overflow-hidden container mx-auto mt-20", style: { height: "calc(100vh - 80px)" }, children: [_jsx("div", { className: "flex-shrink-0", children: sidebar }), _jsx("main", { className: "flex-1 custom-scrollbar  overflow-auto bg-blue-10 p-4 ", children: children })] }));
};
export default DashboardLayout;
