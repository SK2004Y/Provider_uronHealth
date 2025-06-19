"use client";

import React from "react";

interface RadiologyServiceDetailsProps {
  service: {
    serviceName?: string;
    category?: string;
    description?: string;
    fee?: number;
    estimatedPrice?: number;
    image?: { url?: string };
    isAvailable?: boolean;
    lead?: boolean;
    mode?: string[];
    location?: {
      city?: string;
      state?: string;
      pincode?: string;
      address?: string;
    };
    reports?: any[];
    serviceType?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

const RadiologyServiceDetails: React.FC<RadiologyServiceDetailsProps> = ({
  service,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 mt-10">
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col md:flex-row gap-8">
        {/* Left: Image */}
        <div className="w-full md:w-1/2">
          <img
            src={service?.image?.url || "/assests/radiology.jpg"}
            alt={service?.serviceName || "Radiology Service"}
            className="w-full h-64 object-cover rounded-xl shadow"
          />
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold text-blue-800 mb-2">
              {service?.serviceName || "Unnamed Service"}
            </h2>
            <p className="text-gray-600 mb-4">
              {service?.description || "No description available."}
            </p>

            <div className="space-y-1 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Category:</span>{" "}
                {service?.category || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Type:</span>{" "}
                {service?.serviceType || "Radiology"}
              </p>
              <p>
                <span className="font-semibold">Fee:</span> ₹
                {service?.fee?.toLocaleString?.() || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Estimated Price:</span> ₹
                {service?.estimatedPrice?.toLocaleString?.() || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Modes:</span>{" "}
                {service?.mode?.join(", ") || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Location:</span>{" "}
                {service?.location?.address
                  ? `${service.location.address}, ${service.location.city}, ${service.location.state} - ${service.location.pincode}`
                  : "Not provided"}
              </p>
              <p>
                <span className="font-semibold">Availability:</span>{" "}
                {service?.isAvailable ? "Available" : "Unavailable"}
              </p>
              <p>
                <span className="font-semibold">Last Updated:</span>{" "}
                {service?.updatedAt
                  ? new Date(service.updatedAt).toLocaleString()
                  : "Unknown"}
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={() => alert(`Book Now: ${service?.serviceName}`)}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-md"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default RadiologyServiceDetails;
