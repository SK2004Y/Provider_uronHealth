"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface RadiologyService {
  _id: string;
  serviceName: string;
  description: string;
  price: number;
  image: { url: string }[];
  location?: {
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  isAvailable?: boolean;
}

interface Props {
  service: RadiologyService;
  onBook: () => void;
}

export default function RadiologyServiceCard({ service, onBook }: Props) {
  const router = useRouter();

  const { _id, serviceName, description, fee,homeServicePrice, image, location, isAvailable,serviceType } =
    service;

  const fullAddress = location
    ? [location.address, location.city, location.state, location.pincode]
        .filter(Boolean)
        .join(", ")
    : "Location unavailable";

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative w-full h-56">
        <Image
          src={image?.[0]?.url || "/images/placeholder-radiology.jpg"}
          alt={serviceName}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col space-y-2">
        <h3 className="text-lg font-semibold text-gray-800">{serviceName}</h3>
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
        <p className="text-sm text-gray-500">{fullAddress}</p>

        {/* Availability */}
        <span
          className={`inline-block text-xs font-medium px-2 py-1 rounded-full w-max ${
            isAvailable
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {isAvailable ? "Available" : "Not Available"}
        </span>

        {/* Price */}
        <div className="text-center">
          <div className="text-blue-700 font-bold text-lg">
            ₹{fee ? fee.toLocaleString() : homeServicePrice?.toLocaleString()}
          </div>

          {homeServicePrice && (
            <div className="text-sm text-gray-600 mt-1">
              Home Service Available: ₹{homeServicePrice.toLocaleString()}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => router.push(`/AllServices/viewservices/${serviceType}/${_id}`)}
            className="flex-1 px-4 py-2 border border-blue-500 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition"
          >
            View Details
          </button>
          <button
            onClick={onBook}
            className="flex-1 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
