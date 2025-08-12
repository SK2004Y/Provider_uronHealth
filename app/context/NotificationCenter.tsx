"use client";

import React, { useState, useEffect } from "react";
import { Bell, X } from "lucide-react";

// Notification type definition
interface Notification {
  id: number;
  type: "success" | "error" | "info" | "warning";
  message: string;
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Example: Auto-generate notifications (replace with API/socket)
  useEffect(() => {
    const timer = setTimeout(() => {
      addNotification("info", "Welcome to your provider dashboard!");
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Add notification
  const addNotification = (type: Notification["type"], message: string) => {
    setNotifications((prev) => [...prev, { id: Date.now(), type, message }]);
  };

  // Remove notification
  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Color classes for each type
  const typeColors = {
    success: "bg-green-100 text-green-800 border-green-400",
    error: "bg-red-100 text-red-800 border-red-400",
    info: "bg-blue-100 text-blue-800 border-blue-400",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-400",
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-200"
      >
        <Bell className="w-6 h-6" />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
            {notifications.length}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
          <div className="p-3 border-b font-semibold">Notifications</div>
          {notifications.length === 0 ? (
            <div className="p-4 text-gray-500 text-center">
              No notifications
            </div>
          ) : (
            <ul className="max-h-64 overflow-y-auto">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={`flex items-center justify-between p-3 border-b ${
                    typeColors[n.type]
                  }`}
                >
                  <span>{n.message}</span>
                  <button
                    onClick={() => removeNotification(n.id)}
                    className="ml-3 text-gray-600 hover:text-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
