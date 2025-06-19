"use client";

import React from "react";
import { BadgeCheck, MapPin, User, Calendar, Phone } from "lucide-react";

interface Props {
  service: any; // Ideally, type this properly
}

const ServiceDetailView: React.FC<Props> = ({ service }) => {
  const {
    serviceName,
    description,
    fee,
    estimatedPrice,
    homeServicePrice,
    serviceType,
    category,
    mode,
    location,
    image,
  } = service;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 mt-10 ">
      {/* Header */}
      <div className="bg-white shadow-md rounded-2xl p-6 md:p-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
              {serviceName}
            </h1>
            <p className="mt-2 text-gray-600 capitalize">{category}</p>
          </div>
          <div>
            <span className="text-xl font-semibold text-green-600">
              ₹{fee?.toLocaleString() || estimatedPrice?.toLocaleString()}
            </span>
            {homeServicePrice && (
              <p className="text-sm text-gray-500">
                Home Service: ₹{homeServicePrice}
              </p>
            )}
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {serviceType}
          </span>
          {mode?.map((m: string) => (
            <span
              key={m}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="mt-6 border-t pt-4">
          <p className="text-gray-700 leading-relaxed">{description}</p>
        </div>

        {/* Location */}
        {location?.address && (
          <div className="mt-4 flex items-start gap-2 text-gray-600">
            <MapPin className="w-5 h-5 mt-1 text-blue-500" />
            <p className="text-sm">{location.address}</p>
          </div>
        )}
      </div>

      {/* Specific Fields by Type */}
      {/* <div className="mt-6">
        {serviceType === "doctor" && <DoctorExtra service={service} />}
        {serviceType === "radiology" && <RadiologyExtra service={service} />}
        {serviceType === "ambulance" && <AmbulanceExtra service={service} />}
        {/* Add more if needed */}
      {/* </div> */} 
    </div>
  );
};

export default ServiceDetailView;
