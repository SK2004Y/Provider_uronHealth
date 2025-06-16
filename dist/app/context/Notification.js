"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";
import { useSelector } from "react-redux";
import { Bell } from "lucide-react";
import { useMarkAllAsReadMutation } from "@/redux/features/patients/notificationApi";
export const NotificationIcon = () => {
    const { socket } = useSocket();
    const user = useSelector((state) => state.auth.user);
    const userId = user?._id;
    const [notifications, setNotifications] = useState([]);
    const [open, setOpen] = useState(false);
    const [markAllAsRead] = useMarkAllAsReadMutation();
    useEffect(() => {
        if (!userId || !socket)
            return;
        // 1. Join user room
        socket.emit("join", userId);
        console.log("Joining socket room for:", userId);
        socket.emit("join", userId);
        // 2. Listen for new notifications
        socket.on("notification", (payload) => {
            setNotifications((prev) => [payload, ...prev]);
            console.log("New notification received:", payload);
        });
        return () => {
            socket.off("notification");
        };
    }, [socket, userId, refetch]);
    const handleToggle = () => {
        const opening = !open;
        setOpen(opening);
        if (opening && notifications.length > 0) {
            // 3. Mark all as read on server
            markAllAsRead(userId);
            // 4. Clear local unread count (or you could refetch)
            setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
        }
    };
    const unreadCount = notifications.filter((n) => !n.isRead).length;
    return (_jsxs("div", { className: "relative", children: [_jsxs("button", { onClick: handleToggle, className: "p-2", "aria-label": "Notifications", children: [_jsx(Bell, {}), unreadCount > 0 && (_jsx("span", { className: "absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-1", children: unreadCount }))] }), open && (_jsx("div", { className: "absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-2 z-50", children: notifications.length === 0 ? (_jsx("p", { className: "text-center text-gray-500", children: "No new notifications" })) : (notifications.map((n) => (_jsxs("div", { className: "border-b last:border-none p-2 hover:bg-gray-100 cursor-pointer", children: [_jsx("p", { className: "text-sm", children: n.message }), _jsx("p", { className: "text-[11px] text-gray-400", children: new Date(n.createdAt).toLocaleTimeString() })] }, n.id)))) }))] }));
};
