"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationIcon = void 0;
var react_1 = require("react");
var SocketContext_1 = require("../context/SocketContext");
var react_redux_1 = require("react-redux");
var lucide_react_1 = require("lucide-react");
var notificationApi_1 = require("@/redux/features/patients/notificationApi");
var NotificationIcon = function () {
    var socket = (0, SocketContext_1.useSocket)().socket;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var userId = user === null || user === void 0 ? void 0 : user._id;
    var _a = (0, react_1.useState)([]), notifications = _a[0], setNotifications = _a[1];
    var _b = (0, react_1.useState)(false), open = _b[0], setOpen = _b[1];
    var markAllAsRead = (0, notificationApi_1.useMarkAllAsReadMutation)()[0];
    (0, react_1.useEffect)(function () {
        if (!userId || !socket)
            return;
        // 1. Join user room
        socket.emit("join", userId);
        console.log("Joining socket room for:", userId);
        socket.emit("join", userId);
        // 2. Listen for new notifications
        socket.on("notification", function (payload) {
            setNotifications(function (prev) { return __spreadArray([payload], prev, true); });
            console.log("New notification received:", payload);
        });
        return function () {
            socket.off("notification");
        };
    }, [socket, userId, refetch]);
    var handleToggle = function () {
        var opening = !open;
        setOpen(opening);
        if (opening && notifications.length > 0) {
            // 3. Mark all as read on server
            markAllAsRead(userId);
            // 4. Clear local unread count (or you could refetch)
            setNotifications(function (prev) { return prev.map(function (n) { return (__assign(__assign({}, n), { isRead: true })); }); });
        }
    };
    var unreadCount = notifications.filter(function (n) { return !n.isRead; }).length;
    return (<div className="relative">
      <button onClick={handleToggle} className="p-2" aria-label="Notifications">
        <lucide_react_1.Bell />
        {unreadCount > 0 && (<span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-1">
            {unreadCount}
          </span>)}
      </button>

      {open && (<div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-2 z-50">
          {notifications.length === 0 ? (<p className="text-center text-gray-500">No new notifications</p>) : (notifications.map(function (n) { return (<div key={n.id} className="border-b last:border-none p-2 hover:bg-gray-100 cursor-pointer">
                <p className="text-sm">{n.message}</p>
                <p className="text-[11px] text-gray-400">
                  {new Date(n.createdAt).toLocaleTimeString()}
                </p>
              </div>); }))}
        </div>)}
    </div>);
};
exports.NotificationIcon = NotificationIcon;
