"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const appointments = [
    {
        id: 1,
        doctor: "Dr. Anjali Mehta",
        department: "Cardiology",
        date: "2025-06-20",
        time: "10:30 AM",
        status: "Confirmed",
    },
    {
        id: 2,
        doctor: "Dr. Ramesh Kapoor",
        department: "Dermatology",
        date: "2025-06-25",
        time: "2:00 PM",
        status: "Pending",
    },
    {
        id: 3,
        doctor: "Dr. Priya Sharma",
        department: "Orthopedics",
        date: "2025-07-02",
        time: "11:15 AM",
        status: "Cancelled",
    },
];
const Page = () => {
    return (_jsx("div", { className: "min-h-screen bg-gray-50 py-10 px-4", children: _jsxs("div", { className: "max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8", children: [_jsx("h1", { className: "text-3xl font-bold text-center text-blue-700 mb-6", children: "Your Appointments" }), appointments.length === 0 ? (_jsx("p", { className: "text-center text-gray-500", children: "No appointments found." })) : (_jsx("div", { className: "space-y-4", children: appointments.map((appt) => (_jsxs("div", { className: "border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold text-gray-800", children: appt.doctor }), _jsx("p", { className: "text-sm text-gray-600", children: appt.department })] }), _jsxs("div", { className: "text-sm text-gray-500", children: [_jsxs("p", { children: [_jsx("strong", { children: "Date:" }), " ", appt.date] }), _jsxs("p", { children: [_jsx("strong", { children: "Time:" }), " ", appt.time] })] })] }), _jsx("div", { className: "mt-2 text-right", children: _jsx("span", { className: `inline-block px-3 py-1 rounded-full text-sm font-medium ${appt.status === "Confirmed"
                                        ? "bg-green-100 text-green-700"
                                        : appt.status === "Pending"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"}`, children: appt.status }) })] }, appt.id))) }))] }) }));
};
export default Page;
