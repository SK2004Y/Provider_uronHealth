// src/store/features/patients/notificationApi.ts
import { apiSlice } from "../api/apiSlice";
export const notificationApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        // 🔔 Fetch all notifications for a user
        getNotifications: builder.query({
            query: (userId) => ({
                url: `notification/${userId}`,
                method: "GET",
                credentials: "include",
            }),
        }),
        // ✅ Mark all notifications as read
        markAllAsRead: builder.mutation({
            query: (userId) => ({
                url: `notification/markAllRead/${userId}`,
                method: "PUT",
                credentials: "include",
            }),
        }),
        // ✅ Optional: Mark a single notification as read
        markSingleAsRead: builder.mutation({
            query: (notificationId) => ({
                url: `notification/${notificationId}/read`,
                method: "PATCH",
                credentials: "include",
            }),
        }),
        // ✅ Optional: Delete a notification
        deleteNotification: builder.mutation({
            query: (notificationId) => ({
                url: `notifications/${notificationId}`,
                method: "DELETE",
                credentials: "include",
            }),
        }),
    }),
});
export const { useGetNotificationsQuery, useMarkAllAsReadMutation, useMarkSingleAsReadMutation, useDeleteNotificationMutation, } = notificationApi;
