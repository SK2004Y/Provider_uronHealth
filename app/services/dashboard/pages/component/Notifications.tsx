"use client";

import React, { useState } from "react";
import {
  XIcon,
  CheckCircleIcon,
  InfoIcon,
} from "lucide-react";

interface NotificationItem {
  id: number;
  type: "success" | "error" | "info";
  message: string;
}

interface Props {}

const Notification: React.FC<Props> = () => {
  // Dummy data
  const [notifications, setNotifications] = useState<NotificationItem[]>([
  
  ]);

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const typeIcons = {
    success: <CheckCircleIcon className="w-6 h-6 text-green-500" />,
    error: <CheckCircleIcon className="w-6 h-6 text-red-500" />,
    info: <InfoIcon className="w-6 h-6 text-blue-500" />,
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      {/* <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        Notifications
      </h2> */}

      {notifications.length === 0 ? (
        <div className="text-center py-10 text-gray-400 border border-dashed rounded-lg">
          No notifications available
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-center justify-between p-4 rounded-lg shadow-md border-l-4
                ${n.type === "success" ? "bg-green-50 border-green-500" : ""}
                ${n.type === "error" ? "bg-red-50 border-red-500" : ""}
                ${n.type === "info" ? "bg-blue-50 border-blue-500" : ""}
              `}
            >
              <div className="flex items-center gap-3">
                {typeIcons[n.type]}
                <p className="text-gray-700">{n.message}</p>
              </div>
             
            </div>
          ))}
        </div>
      )}

      {/* Optional: Button to add a dummy notification */}
     
    </div>
  );
};

export default Notification;
