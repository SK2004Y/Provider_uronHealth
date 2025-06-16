"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function NotificationDropdown() {
    const notifications = ["Ambulance request received", "New pharmacy order"];
    return (_jsxs("div", { className: "absolute right-0 mt-2 bg-white shadow-md rounded-md w-72 border z-50", children: [_jsx("div", { className: "p-3 font-semibold border-b", children: "Notifications" }), _jsx("ul", { className: "max-h-60 overflow-y-auto", children: notifications.map((n, idx) => (_jsx("li", { className: "px-4 py-2 hover:bg-gray-100 text-sm text-gray-700", children: n }, idx))) })] }));
}
