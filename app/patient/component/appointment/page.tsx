"use client";

import React from "react";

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
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Your Appointments
        </h1>

        {appointments.length === 0 ? (
          <p className="text-center text-gray-500">No appointments found.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {appt.doctor}
                    </h2>
                    <p className="text-sm text-gray-600">{appt.department}</p>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>
                      <strong>Date:</strong> {appt.date}
                    </p>
                    <p>
                      <strong>Time:</strong> {appt.time}
                    </p>
                  </div>
                </div>
                <div className="mt-2 text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      appt.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : appt.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {appt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
